# Changed — Bundle Modifications Report (Part 060 / 073)

- **Updated at**: `2026-12-01T00:58 JST`
- **Part**: `60 / 73` (**415** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 059](part-059.md) · [Part 061 →](part-061.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (rsoc6a.fa9d956b → u1vbvt.471173eb · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (933 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 194. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1882` → after: `L2191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2191) · [Before (L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1882)

```diff
-         !this.vG && XX >= 0 && XX < this.dh && XX < GX.vc.Max && this.fN(XX, XX + 1)
+         !this.uQ && CC >= 0 && CC < this.mc && CC < QC.lc.Max && this.HQ(CC, CC + 1)
```

#### 195. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1885-L1886` → after: `L2194-L2195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2194-L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2194-L2195) · [Before (L1885-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1885-L1886)

```diff
-         if (this.vG) return;
-         (XX = Math.min(Math.max(Math.floor(XX), 0), this.dh, GX.vc.Max)) > this.count && this.fN(this.count, XX), this.count = XX;
+         if (this.uQ) return;
+         (CC = Math.min(Math.max(Math.floor(CC), 0), this.mc, QC.lc.Max)) > this.count && this.HQ(this.count, CC), this.count = CC;
```

#### 196. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1891` → after: `L2200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2200) · [Before (L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1891)

```diff
-         } = this, aX = this.GnX !== XX, nX = CX[0] !== RX[0] || CX[1] !== RX[1] || CX[2] !== RX[2];
+         } = this, aC = this.oKC !== CC, PC = lC[0] !== DC[0] || lC[1] !== DC[1] || lC[2] !== DC[2];
```

#### 197. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1902-L1904` → after: `L2211-L2213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2211-L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2211-L2213) · [Before (L1902-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1902-L1904)

```diff
-             RX = XX * dR.e,
-             CX = cX * GX.vc.Bytes,
-             aX = 0 !== iX[RX + dR.i] ? GX.vc.Hidden : 0;
+             DC = CC * cD.b,
+             lC = bC * QC.lc.Bytes,
+             aC = 0 !== LC[DC + cD.e] ? QC.lc.Hidden : 0;
```

#### 198. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1907` → after: `L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2216) · [Before (L1907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1907)

```diff
-         if ((0, GX.Pe)(AX, 0, this.key, XX, RX, oX, this.tailOf(oX))) {
+         if ((0, QC.Oe)(AC, 0, this.key, CC, DC, KC, this.tailOf(KC))) {
```

#### 199. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1909` → after: `L2218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2218) · [Before (L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1909)

```diff
-           fX.length = 0, this.GnX = XX, CX[0] = RX[0], CX[1] = RX[1], CX[2] = RX[2]
+           oC.length = 0, this.oKC = CC, lC[0] = DC[0], lC[1] = DC[1], lC[2] = DC[2]
```

#### 200. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1913` → after: `L2222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2222) · [Before (L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1913)

```diff
-         (XX = Math.ceil(XX)) <= this.dh || this.vG || (this.records = (0, OR.c)(this.records, new Float32Array(XX * dR.e)), this.isDirty = (0, OR.c)(this.isDirty, new Uint8Array(XX)), this.tail = new Uint8Array(XX * GX.vc.Bytes), this.tailView = new DataView(this.tail.buffer), th … [truncated]
+         (CC = Math.ceil(CC)) <= this.mc || this.uQ || (this.records = (0, ND.c)(this.records, new Float32Array(CC * cD.b)), this.isDirty = (0, ND.c)(this.isDirty, new Uint8Array(CC)), this.tail = new Uint8Array(CC * QC.lc.Bytes), this.tailView = new DataView(this.tail.buffer), th … [truncated]
```

#### 201. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1916` → after: `L2225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2225) · [Before (L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1916)

```diff
-         this.vG || (this.vG = !0, this.host.vG(this, this.made ? this.key : null))
+         this.uQ || (this.uQ = !0, this.host.uQ(this, this.made ? this.key : null))
```

#### 202. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1925` → after: `L2234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2234) · [Before (L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1925)

```diff
-           this.made = (0, GX.We)(XX, 0, this.key, RX, CX, fX)
+           this.made = (0, QC.Re)(CC, 0, this.key, DC, lC, oC)
```

#### 203. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1930` → after: `L2239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2239) · [Before (L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1930)

```diff
-         const RX = XX * GX.vc.Bytes;
+         const DC = CC * QC.lc.Bytes;
```

#### 204. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1941-L1942` → after: `L2250-L2251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2250-L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2250-L2251) · [Before (L1941-L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1941-L1942)

```diff
-     var ER = CX(677),
-       tR = CX(45510);
+     var Cl = lC(693),
+       Dl = lC(44257);
```

#### 205. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1960-L1961` → after: `L2269-L2270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2269-L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2269-L2270) · [Before (L1960-L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1960-L1961)

```diff
-         return CX = XX, ER.n.includes(CX) ? this.add({
-           lifeform: cX.l.indexOf(XX)
+         return lC = CC, Cl.m.includes(lC) ? this.add({
+           lifeform: bC.k.indexOf(CC)
```

#### 206. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1987` → after: `L2296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2296) · [Before (L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1987)

```diff
-         this.key = XX, this.source = RX, this.scale = CX, this.host = fX, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = XC, this.perch = null, this.owed = 1, this.vG = !1, this.sync()
+         this.key = CC, this.source = DC, this.scale = lC, this.host = oC, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = ol, this.perch = null, this.owed = 1, this.uQ = !1, this.sync()
```

#### 207. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1990` → after: `L2299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2299) · [Before (L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1990)

```diff
-         this.vG || (this.feet[0] = XX[0], this.feet[1] = XX[1], this.feet[2] = XX[2], this.yaw = RX, this.owed |= 2, this.sync())
+         this.uQ || (this.feet[0] = CC[0], this.feet[1] = CC[1], this.feet[2] = CC[2], this.yaw = DC, this.owed |= 2, this.sync())
```

#### 208. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1993` → after: `L2302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2302) · [Before (L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1993)

```diff
-         this.vG || XX === this.visible || (this.visible = XX, this.owed |= 4, this.sync())
+         this.uQ || CC === this.visible || (this.visible = CC, this.owed |= 4, this.sync())
```

#### 209. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1996` → after: `L2305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2305) · [Before (L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1996)

```diff
-         this.vG || XX === this.clip || (this.clip = XX, this.clipBytes = null === XX ? XC : rR.encode(XX), this.owed |= 16, this.sync())
+         this.uQ || CC === this.clip || (this.clip = CC, this.clipBytes = null === CC ? ol : ll.encode(CC), this.owed |= 16, this.sync())
```

#### 210. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1999` → after: `L2308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2308) · [Before (L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1999)

```diff
-         this.vG || (this.perch = XX, this.owed |= 32, this.sync())
+         this.uQ || (this.perch = CC, this.owed |= 32, this.sync())
```

#### 211. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2002` → after: `L2311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2311) · [Before (L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2002)

```diff
-         this.vG || (this.vG = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
+         this.uQ || (this.uQ = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
```

#### 212. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2006` → after: `L2315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2315) · [Before (L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2006)

```diff
-         return this.write(XX) ? (this.host.settled(this, this.vG), !0) : (this.host.owes(this), !1)
+         return this.write(CC) ? (this.host.settled(this, this.uQ), !0) : (this.host.owes(this), !1)
```

#### 213. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2011` → after: `L2320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2320) · [Before (L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2011)

```diff
-           if (!("lifeform" in this.source ? (0, GX.cf)(XX, 0, this.key, this.source.lifeform, this.scale) : (0, GX.we)(XX, 0, this.key, this.source.attachment, this.scale))) return !1;
+           if (!("lifeform" in this.source ? (0, QC._e)(CC, 0, this.key, this.source.lifeform, this.scale) : (0, QC.se)(CC, 0, this.key, this.source.attachment, this.scale))) return !1;
```

#### 214. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2017` → after: `L2326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2326) · [Before (L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2017)

```diff
-         } = this, fX = (2 & RX ? GX.Uc.Pose : 0) | (4 & RX ? GX.Uc.Visible : 0) | (16 & RX ? GX.Uc.Clip : 0) | (32 & RX ? GX.Uc.Perch : 0);
+         } = this, oC = (2 & DC ? QC.Mc.Pose : 0) | (4 & DC ? QC.Mc.Visible : 0) | (16 & DC ? QC.Mc.Clip : 0) | (32 & DC ? QC.Mc.Perch : 0);
```

#### 215. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2020` → after: `L2329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2329) · [Before (L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2020)

```diff
-           if (!(0, GX.$e)(XX, 0, this.key, fX, this.visible ? 1 : 0, CX ? 1 : 0, this.feet, this.yaw, CX ? this.host.serverId(CX.cC) : 0, null !== (aX = null === CX || void 0 === CX ? void 0 : CX.offset) && void 0 !== aX ? aX : RC, null !== (nX = null === CX || void 0 === CX ? vo … [truncated]
+           if (!(0, QC.We)(CC, 0, this.key, oC, this.visible ? 1 : 0, lC ? 1 : 0, this.feet, this.yaw, lC ? this.host.serverId(lC.hP) : 0, null !== (aC = null === lC || void 0 === lC ? void 0 : lC.offset) && void 0 !== aC ? aC : al, null !== (PC = null === lC || void 0 === lC ? vo … [truncated]
```

#### 216. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2024` → after: `L2333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2333) · [Before (L2024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2024)

```diff
-           if (!(0, GX.Ze)(XX, 0, this.key)) return !1;
+           if (!(0, QC.Ue)(CC, 0, this.key)) return !1;
```

#### 217. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2030` → after: `L2339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2339) · [Before (L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2030)

```diff
-     var aC = CX(43010);
+     var Kl = lC(43337);
```

#### 218. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2033` → after: `L2342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2342) · [Before (L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2033)

```diff
-       return (0, aC.c)(), (0, GX.Qf)(XX, RX, CX, fX)
+       return (0, Kl.b)(), (0, QC.Mf)(CC, DC, lC, oC)
```

#### 219. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2035-L2037` → after: `L2344-L2345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2344-L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2344-L2345) · [Before (L2035-L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2035-L2037)

```diff
-     var AC = CX(40765),
-       oC = CX(42575),
-       iC = CX(43020);
+     var vl = lC(43111),
+       bl = lC(43348);
```

#### 220. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2053` → after: `L2361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2361) · [Before (L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2053)

```diff
-       const RX = hR.c[XX],
+       const DC = hD.e[CC],
```

#### 221. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2064` → after: `L2372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2372) · [Before (L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2064)

```diff
-       if (null === XX || void 0 === XX) return GX._c;
+       if (null === CC || void 0 === CC) return QC.Uc;
```

#### 222. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2066` → after: `L2374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2374) · [Before (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2066)

```diff
-       return Number.isInteger(RX) && RX >= -2147483648 && RX <= 2147483647 && String(RX) === String(XX) ? RX : GX._c
+       return Number.isInteger(DC) && DC >= -2147483648 && DC <= 2147483647 && String(DC) === String(CC) ? DC : QC.Uc
```

#### 223. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2070` → after: `L2378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2378) · [Before (L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2070)

```diff
-       return (0, GX.Zf)(XX, 0, RX, null !== CX && void 0 !== CX ? CX : Number.NaN)
+       return (0, QC.Pf)(CC, 0, DC, null !== lC && void 0 !== lC ? lC : Number.NaN)
```

#### 224. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2074-L2077` → after: `L2382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2382) · [Before (L2074-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2074-L2077)

```diff
-         this.deps = XX, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.cameraTurn = new AC.c((() => this.tables.getClientOption … [truncated]
-           var RX, CX;
-           null === (RX = (CX = this.deps).setLocalOptions) || void 0 === RX || RX.call(CX, XX)
-         })), this.mobModels = new CC((() => this.deps.cmd()), uC), this.owedFrees = [], this.pendingStyle = void 0, this.pendingFar = void 0, this.farSet = !1, this.routeMesh = 0, this.routeOffset = 0, this.routeLook = "", this.routeSlide = {
+         this.deps = CC, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new Pl((() => thi … [truncated]
```

#### 225. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2081` → after: `L2386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2386) · [Before (L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2081)

```diff
-           vG: (XX, RX) => {
+           uQ: (CC, DC) => {
```

#### 226. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2090` → after: `L2395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2395) · [Before (L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2090)

```diff
-         if (!this.isLocal(XX)) throw new Error(`Attempted to ${RX} for a player that is not the local player`)
+         if (!this.isLocal(CC)) throw new Error(`Attempted to ${DC} for a player that is not the local player`)
```

#### 227. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2093-L2094` → after: `L2398-L2399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2398-L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2398-L2399) · [Before (L2093-L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2093-L2094)

```diff
-         const RX = this.api.iW(XX);
-         if (!RX) throw new Error(`Entity ${XX} has no replicated position`);
+         const DC = this.api.ZE(CC);
+         if (!DC) throw new Error(`Entity ${CC} has no replicated position`);
```

#### 228. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2112` → after: `L2417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2417) · [Before (L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2112)

```diff
-         this.assertLocal(XX, "open shop"), AX.j.ed("showShopFromServer", {
+         this.assertLocal(CC, "open shop"), AC.h.zb("showShopFromServer", {
```

#### 229. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2114` → after: `L2419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2419) · [Before (L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2114)

```diff
-           VR: CX
+           pP: lC
```

#### 230. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2123` → after: `L2428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2428) · [Before (L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2123)

```diff
-         AX.j.ed("chat", {
+         AC.h.zb("chat", {
```

#### 231. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2132` → after: `L2437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2437) · [Before (L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2132)

```diff
-         return RX === GX._c ? void 0 : (0, sR.j)(this.api, RX)
+         return DC === QC.Uc ? void 0 : (0, YD.i)(this.api, DC)
```

#### 232. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2136` → after: `L2441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2441) · [Before (L2136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2136)

```diff
-         return CX !== GX._c && (0, sR.f)(this.api, CX, RX)
+         return lC !== QC.Uc && (0, YD.f)(this.api, lC, DC)
```

#### 233. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2152-L2153` → after: `L2457-L2458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2457-L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2457-L2458) · [Before (L2152-L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2152-L2153)

```diff
-         if (!Object.hasOwn(GX.kd, CX)) throw new Error(`Unknown other-entity setting ${CX}`);
-         const aX = GX.kd[CX],
+         if (!Object.hasOwn(QC.cd, lC)) throw new Error(`Unknown other-entity setting ${lC}`);
+         const aC = QC.cd[lC],
```

#### 234. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2155-L2157` → after: `L2460-L2462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2460-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2460-L2462) · [Before (L2155-L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2155-L2157)

```diff
-         if (nX === GX._c || !this.deps.beforeWrite()) return;
-         const AX = (0, KX.i)(fX);
-         if (AX.length > 16384) throw new Error(`The other-entity setting ${CX}'s value is over 16384 bytes`);
+         if (PC === QC.Uc || !this.deps.beforeWrite()) return;
+         const AC = (0, FC.e)(oC);
+         if (AC.length > 16384) throw new Error(`The other-entity setting ${lC}'s value is over 16384 bytes`);
```

#### 235. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2170` → after: `L2475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2475) · [Before (L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2170)

```diff
-         if (1 === GX.vb.headingIsDrawn(RX, 0)) return GX.vb.heading(RX, 0);
+         if (1 === QC.nb.headingIsDrawn(DC, 0)) return QC.nb.heading(DC, 0);
```

#### 236. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2172` → after: `L2477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2477) · [Before (L2172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2172)

```diff
-         return this.isLocal(XX) && 0 === (GX.v.playerFlags(CX, 0) & GX.Kd.FreeCam) ? GX.v.heading(CX, 0) : null
+         return this.isLocal(CC) && 0 === (QC.v.playerFlags(lC, 0) & QC.wd.FreeCam) ? QC.v.heading(lC, 0) : null
```

#### 237. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2176-L2177` → after: `L2481-L2482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2481-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2481-L2482) · [Before (L2176-L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2176-L2177)

```diff
-           CX = RX ? GX.vb.eyeHeight(RX, 0) : 0;
-         return CX > 0 ? CX : null
+           lC = DC ? QC.nb.eyeHeight(DC, 0) : 0;
+         return lC > 0 ? lC : null
```

#### 238. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2181` → after: `L2486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2486) · [Before (L2181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2181)

```diff
-         return RX === GX._c || this.api.queries.directorEntity(RX) < GX.vb.BYTES ? null : this.api.scratchData(GX.vb.BYTES, "the drawn DirectorEntity")
+         return DC === QC.Uc || this.api.queries.directorEntity(DC) < QC.nb.BYTES ? null : this.api.scratchData(QC.nb.BYTES, "the drawn DirectorEntity")
```

#### 239. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2185` → after: `L2490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2490) · [Before (L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2185)

```diff
-         return RX !== GX._c && 1 === this.api.queries.entityDrawn(RX)
+         return DC !== QC.Uc && 1 === this.api.queries.entityDrawn(DC)
```

#### 240. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2188` → after: `L2493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2493) · [Before (L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2188)

```diff
-         return iC.g.ids()
+         return bl.c.ids()
```

#### 241. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2192` → after: `L2497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2497) · [Before (L2192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2192)

```diff
-         return null !== (RX = (0, iC.j)(XX)) && void 0 !== RX ? RX : null
+         return null !== (DC = (0, bl.g)(CC)) && void 0 !== DC ? DC : null
```

#### 242. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2196-L2198` → after: `L2501-L2503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2501-L2503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2501-L2503) · [Before (L2196-L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2196-L2198)

```diff
-         return 0 === (XX & GX.Kd.Replay) && this.api.readDrawnPosition(this.api.localId, dC) ? {
-           onGround: 0 !== (XX & GX.Kd.OnGround),
-           jumpHeld: 0 !== (XX & GX.Kd.JumpHeld)
+         return 0 === (CC & QC.wd.Replay) && this.api.readDrawnPosition(this.api.localId, kl) ? {
+           onGround: 0 !== (CC & QC.wd.OnGround),
+           jumpHeld: 0 !== (CC & QC.wd.JumpHeld)
```

#### 243. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2202` → after: `L2507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2507) · [Before (L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2202)

```diff
-         return (0, PR.s)(this.deps.localPhysicsType())
+         return (0, kD.x)(this.deps.localPhysicsType())
```

#### 244. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2204-L2205` → after: `L2509-L2510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2509-L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2509-L2510) · [Before (L2204-L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2204-L2205)

```diff
-       ACX(XX) {
-         return this.isLocal(XX) ? this.items.ii() : null
+       joC(CC) {
+         return this.isLocal(CC) ? this.items.eK() : null
```

#### 245. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2215` → after: `L2520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2520) · [Before (L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2215)

```diff
-         return !1 === this.api.isAlive(this.api.localId) ? null : this.items.ii()
+         return !1 === this.api.isAlive(this.api.localId) ? null : this.items.eK()
```

#### 246. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2219` → after: `L2524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2524) · [Before (L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2219)

```diff
-         const CX = (0, NR.b)(fX.d.get("crosshairGameView"), fX.d.get("crosshairShownOverride"));
+         const lC = (0, rD.e)(oC.e.get("crosshairGameView"), oC.e.get("crosshairShownOverride"));
```

#### 247. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2224-L2226` → after: `L2529-L2531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2529-L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2529-L2531) · [Before (L2224-L2226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2224-L2226)

```diff
-           oX = 0 === (GX.v.playerFlags(this.api.apiView, 0) & GX.Kd.ZoomFirstPerson),
-           iX = null !== (RX = this.tables.getClientOption("gunshotOrigin")) && void 0 !== RX ? RX : null;
-         return (0, NR.e)({
+           KC = 0 === (QC.v.playerFlags(this.api.apiView, 0) & QC.wd.ZoomFirstPerson),
+           LC = null !== (DC = this.tables.getClientOption("gunshotOrigin")) && void 0 !== DC ? DC : null;
+         return (0, rD.j)({
```

#### 248. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2229` → after: `L2534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2534) · [Before (L2229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2229)

```diff
-         }, oX, (0, eR.c)(), iX)
+         }, KC, (0, yD.b)(), LC)
```

#### 249. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2232` → after: `L2537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2537) · [Before (L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2232)

```diff
-         fX.d.set({
+         oC.e.set({
```

#### 250. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2249` → after: `L2554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2554) · [Before (L2249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2249)

```diff
-         if (this.isLocal(XX)) return 0 !== (GX.v.playerFlags(this.api.apiView, 0) & GX.Kd.Crouching);
+         if (this.isLocal(CC)) return 0 !== (QC.v.playerFlags(this.api.apiView, 0) & QC.wd.Crouching);
```

#### 251. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2251` → after: `L2556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2556) · [Before (L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2251)

```diff
-         return RX !== GX._c && 1 === this.api.queries.entityCrouching(RX)
+         return DC !== QC.Uc && 1 === this.api.queries.entityCrouching(DC)
```

#### 252. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2257` → after: `L2562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2562) · [Before (L2257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2257)

```diff
-         return 0 !== (GX.v.playerFlags(this.api.apiView, 0) & GX.Kd.AttemptingBreak)
+         return 0 !== (QC.v.playerFlags(this.api.apiView, 0) & QC.wd.AttemptingBreak)
```

#### 253. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2260` → after: `L2565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2565) · [Before (L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2260)

```diff
-         return this.live.qXX()
+         return this.live.KlC()
```

#### 254. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2264` → after: `L2569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2569) · [Before (L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2264)

```diff
-         for (let RX = 0; RX < 3; RX++) PC.origin[RX] = GX.v.fRX(XX, 0, RX), PC.direction[RX] = GX.v.actionDir(XX, 0, RX);
+         for (let DC = 0; DC < 3; DC++) rl.origin[DC] = QC.v.wlC(CC, 0, DC), rl.direction[DC] = QC.v.actionDir(CC, 0, DC);
```

#### 255. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2280-L2281` → after: `L2585-L2586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2585-L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2585-L2586) · [Before (L2280-L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2280-L2281)

```diff
-       pRX(XX, RX, CX, fX, aX) {
-         return 1 === this.api.queries.terrainBlocked(fX, XX, RX, CX, uC(null !== aX && void 0 !== aX ? aX : null))
+       GlC(CC, DC, lC, oC, aC) {
+         return 1 === this.api.queries.terrainBlocked(oC, CC, DC, lC, nl(null !== aC && void 0 !== aC ? aC : null))
```

#### 256. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2296` → after: `L2601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2601) · [Before (L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2296)

```diff
-         return this.chunks.eo(XX, RX, CX)
+         return this.chunks.xK(CC, DC, lC)
```

#### 257. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2302` → after: `L2607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2607) · [Before (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2302)

```diff
-         return 1 === fX ? AX : AX.rate(fX)
+         return 1 === oC ? AC : AC.rate(oC)
```

#### 258. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2311-L2314` → after: `L2616-L2619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2616-L2619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2616-L2619) · [Before (L2311-L2314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2311-L2314)

```diff
-         if (!AX) return FR.b;
-         const oX = null === CX || void 0 === CX ? void 0 : CX.tC,
-           iX = null !== (aX = null === CX || void 0 === CX ? void 0 : CX.maxHearDist) && void 0 !== aX ? aX : GR.d,
-           LX = null !== (nX = null === CX || void 0 === CX ? void 0 : CX.refDistance) && void 0 !== nX ? nX : GR.g;
+         if (!AC) return ID.e;
+         const KC = null === lC || void 0 === lC ? void 0 : lC.FC,
+           LC = null !== (aC = null === lC || void 0 === lC ? void 0 : lC.maxHearDist) && void 0 !== aC ? aC : QD.f,
+           vC = null !== (PC = null === lC || void 0 === lC ? void 0 : lC.refDistance) && void 0 !== PC ? PC : QD.i;
```

#### 259. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2320` → after: `L2625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2625) · [Before (L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2320)

```diff
-             if (!this.api.readPosition(XX, LC)) return FR.b;
+             if (!this.api.readPosition(CC, cl)) return ID.e;
```

#### 260. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2333` → after: `L2638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2638) · [Before (L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2333)

```diff
-         return Number.isFinite(cC[0] + cC[1] + cC[2]) ? cC : null
+         return Number.isFinite(hl[0] + hl[1] + hl[2]) ? hl : null
```

#### 261. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2336` → after: `L2641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2641) · [Before (L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2336)

```diff
-         if (!Number.isInteger(fX) || fX < 0 || fX > 65535) throw new Error(`Invalid block id ${fX}`);
+         if (!Number.isInteger(oC) || oC < 0 || oC > 65535) throw new Error(`Invalid block id ${oC}`);
```

#### 262. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2342` → after: `L2647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2647) · [Before (L2342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2342)

```diff
-         if (1 === this.api.queries.jU(aX, nX, AX, fX)) {
+         if (1 === this.api.queries.zy(aC, PC, AC, oC)) {
```

#### 263. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2371` → after: `L2676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2676) · [Before (L2371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2371)

```diff
-                 look: GX.ac.FlatOnTop,
+                 look: QC.Pb.FlatOnTop,
```

#### 264. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2374` → after: `L2679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2679) · [Before (L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2374)

```diff
-                 look: GX.ac.FlatOpaque,
+                 look: QC.Pb.FlatOpaque,
```

#### 265. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2377` → after: `L2682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2682) · [Before (L2377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2377)

```diff
-                 look: GX.ac.Flat,
+                 look: QC.Pb.Flat,
```

#### 266. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2382` → after: `L2687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2687) · [Before (L2382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2382)

```diff
-                 look: GX.ac.Chevrons, colour: [...(0, bR.e)(XX.colour), XX.alpha]
+                 look: QC.Pb.Chevrons, colour: [...(0, iD.b)(CC.colour), CC.alpha]
```

#### 267. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2386` → after: `L2691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2691) · [Before (L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2386)

```diff
-                 look: GX.ac.FurnaceFire, colour: [1, 1, 1, 1]
+                 look: QC.Pb.FurnaceFire, colour: [1, 1, 1, 1]
```

#### 268. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2398` → after: `L2703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2703) · [Before (L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2398)

```diff
-             const RX = null !== (oX = XX.uvs) && void 0 !== oX ? oX : [];
+             const DC = null !== (KC = CC.uvs) && void 0 !== KC ? KC : [];
```

#### 269. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2401` → after: `L2706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2706) · [Before (L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2401)

```diff
-               AX.setFloat32(4 * (3 * CX + XX), null !== (iX = RX[XX]) && void 0 !== iX ? iX : 0, !0)
+               AC.setFloat32(4 * (3 * lC + CC), null !== (LC = DC[CC]) && void 0 !== LC ? LC : 0, !0)
```

#### 270. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2406-L2407` → after: `L2711-L2712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2711-L2712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2711-L2712) · [Before (L2406-L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2406-L2407)

```diff
-         }(XX, (0, dR.m)(RX));
-         return (0, GX.Ie)(aX, 0, fX, nX, AX, CX, oX, XX.indices.length, iX) && this.liveMeshes.add(fX), fX
+         }(CC, (0, cD.h)(DC));
+         return (0, QC.Fe)(aC, 0, oC, PC, AC, lC, KC, CC.indices.length, LC) && this.liveMeshes.add(oC), oC
```

#### 271. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2414-L2416` → after: `L2719-L2721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2719-L2721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2719-L2721) · [Before (L2414-L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2414-L2416)

```diff
-         RX.anchor && (aX |= GX.cc.Anchor, GC[0] = RX.anchor[0], GC[1] = RX.anchor[1], GC[2] = RX.anchor[2]), void 0 !== RX.visible && (aX |= GX.cc.Visible), RX.uvOffset && (aX |= GX.cc.UvOffset, NC[0] = RX.uvOffset[0], NC[1] = RX.uvOffset[1]);
-         const nX = null !== (CX = RX.visibility) && void 0 !== CX ? CX : 1;
-         void 0 !== RX.visibility && (aX |= GX.cc.Visibility), RX.scale && (aX |= GX.cc.Scale, eC[0] = RX.scale[0], eC[1] = RX.scale[1], eC[2] = RX.scale[2]), 0 !== aX && (0, GX.Le)(fX, 0, XX, aX, RX.visible ? 1 : 0, GC, NC, nX, eC)
+         DC.anchor && (aC |= QC.Tb.Anchor, yl[0] = DC.anchor[0], yl[1] = DC.anchor[1], yl[2] = DC.anchor[2]), void 0 !== DC.visible && (aC |= QC.Tb.Visible), DC.uvOffset && (aC |= QC.Tb.UvOffset, il[0] = DC.uvOffset[0], il[1] = DC.uvOffset[1]);
+         const PC = null !== (lC = DC.visibility) && void 0 !== lC ? lC : 1;
+         void 0 !== DC.visibility && (aC |= QC.Tb.Visibility), DC.scale && (aC |= QC.Tb.Scale, Xl[0] = DC.scale[0], Xl[1] = DC.scale[1], Xl[2] = DC.scale[2]), 0 !== aC && (0, QC.Le)(oC, 0, CC, aC, DC.visible ? 1 : 0, yl, il, PC, Xl)
```

#### 272. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2420` → after: `L2725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2725) · [Before (L2420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2420)

```diff
-         RX && !(0, GX.Ke)(RX, 0, XX) || this.liveMeshes.delete(XX)
+         DC && !(0, QC.Je)(DC, 0, CC) || this.liveMeshes.delete(CC)
```

#### 273. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2449` → after: `L2754-L2757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2754-L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2754-L2757) · [Before (L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2449)

```diff
-           this.cameraTurn.dispose()
+           this.writeTurn({
+             direction: [0, 0, 0],
+             ms: 0
+           })
```

#### 274. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2472` → after: `L2780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2780) · [Before (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2472)

```diff
-         const RX = `${XX.colour} ${XX.alpha}`;
+         const DC = `${CC.colour} ${CC.alpha}`;
```

#### 275. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2510` → after: `L2818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2818) · [Before (L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2510)

```diff
-         if (0 === XX.length && void 0 === this.pendingStyle && void 0 === this.pendingFar) return;
+         if (0 === CC.length && void 0 === this.pendingStyle && void 0 === this.pendingFar && void 0 === this.pendingTurn) return;
```

#### 276. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2512` → after: `L2820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2820) · [Before (L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2512)

```diff
-         if (!RX) return XX.length = 0, void(this.pendingFar = void 0);
+         if (!DC) return CC.length = 0, this.pendingFar = void 0, void(this.pendingTurn = void 0);
```

#### 277. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2514` → after: `L2822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2822) · [Before (L2514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2514)

```diff
-         for (; CX < XX.length && (0, GX.Se)(RX, 0, XX[CX]);) CX++;
+         for (; lC < CC.length && (0, QC.Pe)(DC, 0, CC[lC]);) lC++;
```

#### 278. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2518` → after: `L2826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2826) · [Before (L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2518)

```diff
-           (fX ? (0, GX._f)(RX, 0, fX.width, fX.alpha, 1, fX.endAtSolidFace ? 1 : 0) : (0, GX._f)(RX, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
+           (oC ? (0, QC.Qf)(DC, 0, oC.width, oC.alpha, 1, oC.endAtSolidFace ? 1 : 0) : (0, QC.Qf)(DC, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
```

#### 279. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2521` → after: `L2829-L2831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2829-L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2829-L2831) · [Before (L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2521)

```diff
-         void 0 !== aX && (0, GX.Vf)(RX, 0, null !== aX && void 0 !== aX ? aX : 0, null === aX ? 1 : 0) && (this.pendingFar = void 0)
+         void 0 !== aC && (0, QC.Of)(DC, 0, null !== aC && void 0 !== aC ? aC : 0, null === aC ? 1 : 0) && (this.pendingFar = void 0);
+         const PC = this.pendingTurn;
+         void 0 !== PC && (0, QC.le)(DC, 0, PC.direction, PC.ms) && (this.pendingTurn = void 0)
```

#### 280. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2526` → after: `L2836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2836) · [Before (L2526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2526)

```diff
-         CX && fX !== GX._c && (0, GX.cg)(CX, 0, fX, RX)
+         lC && oC !== QC.Uc && (0, QC.Yf)(lC, 0, oC, DC)
```

#### 281. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2531` → after: `L2841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2841) · [Before (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2531)

```diff
-         CX && fX !== GX._c && jC(CX, fX, RX)
+         lC && oC !== QC.Uc && wl(lC, oC, DC)
```

#### 282. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2547` → after: `L2857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2857) · [Before (L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2547)

```diff
-         return RX !== GX._c && 1 === this.api.queries.entityInteractable(RX)
+         return DC !== QC.Uc && 1 === this.api.queries.entityInteractable(DC)
```

#### 283. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2560` → after: `L2870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2870) · [Before (L2560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2560)

```diff
-           return null !== XX && void 0 !== XX ? XX : null
+           return null !== CC && void 0 !== CC ? CC : null
```

#### 284. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2576` → after: `L2886-L2893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2886-L2893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2886-L2893) · [Before (L2576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2576)

```diff
-         this.cameraTurn.turn(XX, RX)
+         this.writeTurn({
+           direction: [CC[0], CC[1], CC[2]],
+           ms: DC
+         })
+       }
+       writeTurn(CC) {
+         const DC = this.deps.cmd();
+         this.pendingTurn = DC && !(0, QC.le)(DC, 0, CC.direction, CC.ms) ? CC : void 0
```

#### 285. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2581` → after: `L2898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2898) · [Before (L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2581)

```diff
-         RX && CX !== GX._c && (0, GX.se)(RX, 0, CX)
+         DC && lC !== QC.Uc && (0, QC.pe)(DC, 0, lC)
```

#### 286. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2586-L2588` → after: `L2903-L2905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2903-L2905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2903-L2905) · [Before (L2586-L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2586-L2588)

```diff
-         return null !== CX && nC(CX, 0, oC.e.Chat, (0, KX.i)((0, oC.l)({
-           bA: XX,
-           QA: RX
+         return null !== lC && Ll(lC, 0, vl.b.Chat, (0, FC.e)((0, vl.h)({
+           IA: CC,
+           eA: DC
```

#### 287. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2592` → after: `L2909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2909) · [Before (L2592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2592)

```diff
-         XX.length <= 119 && this.sendChat(`/${XX}`)
+         CC.length <= 119 && this.sendChat(`/${CC}`)
```

#### 288. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2600` → after: `L2917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2917) · [Before (L2600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2600)

```diff
-           oX = aX.eo(XX, RX, CX),
+           KC = aC.xK(CC, DC, lC),
```

#### 289. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2603-L2604` → after: `L2920-L2921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2920-L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2920-L2921) · [Before (L2603-L2604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2603-L2604)

```diff
-           const [fX, nX, LX] = [XX - iX.x, RX - iX.y, CX - iX.z], cX = QC[aX.eo(fX, nX, LX)], dX = null === cX || void 0 === cX ? void 0 : cX.positions.some((XX => XX.id === oX && XX.x === iX.x && XX.y === iX.y && XX.z === iX.z));
-           for (const XX of (dX && cX ? cX : iX.main).positions) aX.eo(fX + XX.x, nX + XX.y, LX + XX.z) === XX.id && AX(fX + XX.x, nX + XX.y, LX + XX.z, 0, XX.id)
+           const [oC, PC, vC] = [CC - LC.x, DC - LC.y, lC - LC.z], bC = El[aC.xK(oC, PC, vC)], cC = null === bC || void 0 === bC ? void 0 : bC.positions.some((CC => CC.id === KC && CC.x === LC.x && CC.y === LC.y && CC.z === LC.z));
+           for (const CC of (cC && bC ? bC : LC.main).positions) aC.xK(oC + CC.x, PC + CC.y, vC + CC.z) === CC.id && AC(oC + CC.x, PC + CC.y, vC + CC.z, 0, CC.id)
```

#### 290. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2610` → after: `L2927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2927) · [Before (L2610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2610)

```diff
-             AX(fX, nX, oX, dX.id, aX.eo(fX, nX, oX))
+             AC(oC, PC, KC, cC.id, aC.xK(oC, PC, KC))
```

#### 291. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2614` → after: `L2931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2931) · [Before (L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2614)

```diff
-           let iX = aX.eo(XX, RX + 1, CX);
+           let LC = aC.xK(CC, DC + 1, lC);
```

#### 292. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2626` → after: `L2943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2943) · [Before (L2626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2626)

```diff
-         return 0 !== aX && 0 !== nX && fX.blockRootId(XX) === fX.blockRootId(RX) ? AX && CX !== nX ? nX : void 0 : 0 === nX || !AX && 0 !== CX ? AX ? 0 : void 0 : nX
+         return 0 !== aC && 0 !== PC && oC.blockRootId(CC) === oC.blockRootId(DC) ? AC && lC !== PC ? PC : void 0 : 0 === PC || !AC && 0 !== lC ? AC ? 0 : void 0 : PC
```

#### 293. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2629` → after: `L2946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2946) · [Before (L2629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2629)

```diff
-     const zC = GX.nc + GX.rc * GX.Bc.BYTES,
+     const jl = QC.gc + QC.kc * QC.sc.BYTES,
```

#### 294. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2634-L2635` → after: `L2951-L2952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2951-L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2951-L2952) · [Before (L2634-L2635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2634-L2635)

```diff
-         Jo: 0,
-         Nd: null,
+         jK: 0,
+         LL: null,
```

#### 295. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2639` → after: `L2956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2956) · [Before (L2639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2639)

```diff
-         get: () => () => GX.jd
+         get: () => () => QC.ad
```

#### 296. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2651` → after: `L2968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2968) · [Before (L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2651)

```diff
-         this.deps = XX, this.Ya = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(GX.rc), this.ids = new Uint16Array(GX.rc), this.amounts = new Uint16Array(GX.rc), this.attrRead = new Float64Array(GX.rc).fill(-1 … [truncated]
+         this.deps = CC, this.RC = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(QC.kc), this.ids = new Uint16Array(QC.kc), this.amounts = new Uint16Array(QC.kc), this.attrRead = new Float64Array(QC.kc).fill(-1 … [truncated]
```

#### 297. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2667` → after: `L2984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2984) · [Before (L2667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2667)

```diff
-         return Number.isInteger(XX) && XX >= 0 && XX < this.len && 0 !== this.ids[XX] && null !== (RX = this.facades[XX]) && void 0 !== RX ? RX : null
+         return Number.isInteger(CC) && CC >= 0 && CC < this.len && 0 !== this.ids[CC] && null !== (DC = this.facades[CC]) && void 0 !== DC ? DC : null
```

#### 298. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2674` → after: `L2991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2991) · [Before (L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2674)

```diff
-         for (let RX = 0; RX < Math.min(GX.qd, this.len); RX++) XX.push(this.slot(RX));
+         for (let DC = 0; DC < Math.min(QC.jd, this.len); DC++) CC.push(this.slot(DC));
```

#### 299. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2679` → after: `L2996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2996) · [Before (L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2679)

```diff
-         for (let RX = 0; RX < Math.min(GX.qd - GX.i, this.len); RX++) 0 === this.ids[RX] && XX++;
+         for (let DC = 0; DC < Math.min(QC.jd - QC.i, this.len); DC++) 0 === this.ids[DC] && CC++;
```

#### 300. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2684` → after: `L3001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3001) · [Before (L2684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2684)

```diff
-         for (let fX = 0; fX < Math.min(GX.qd, this.len); fX++) {
+         for (let oC = 0; oC < Math.min(QC.jd, this.len); oC++) {
```

#### 301. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2687` → after: `L3004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3004) · [Before (L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2687)

```diff
-           if ((null === aX || void 0 === aX ? void 0 : aX.name) === XX) RX += null !== (CX = aX.amount) && void 0 !== CX ? CX : 1
+           if ((null === aC || void 0 === aC ? void 0 : aC.name) === CC) DC += null !== (lC = aC.amount) && void 0 !== lC ? lC : 1
```

#### 302. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2693` → after: `L3010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3010) · [Before (L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2693)

```diff
-         return null !== (RX = this.instances[XX]) && void 0 !== RX ? RX : 0
+         return null !== (DC = this.instances[CC]) && void 0 !== DC ? DC : 0
```

#### 303. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2714` → after: `L3031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3031) · [Before (L2714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2714)

```diff
-         this.Ya[0] = XX, this.Ya[1] = RX, this.Ya[2] = CX, this.version++
+         this.RC[0] = CC, this.RC[1] = DC, this.RC[2] = lC, this.version++
```

#### 304. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2726` → after: `L3043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3043) · [Before (L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2726)

```diff
-           AX = nX ? Math.min(nX.getUint32(0, !0), GX.rc) : 0;
+           AC = PC ? Math.min(PC.getUint32(0, !0), QC.kc) : 0;
```

#### 305. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2729-L2731` → after: `L3046-L3048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3046-L3048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3046-L3048) · [Before (L2729-L2731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2729-L2731)

```diff
-         for (let iX = 0; iX < GX.rc; iX++) {
-           const XX = GX.nc + iX * GX.Bc.BYTES,
-             RX = null !== nX && iX < AX ? GX.Bc.item(nX, XX) : 0;
+         for (let LC = 0; LC < QC.kc; LC++) {
+           const CC = QC.gc + LC * QC.sc.BYTES,
+             DC = null !== PC && LC < AC ? QC.sc.item(PC, CC) : 0;
```

#### 306. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2736-L2737` → after: `L3053-L3054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3053-L3054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3053-L3054) · [Before (L2736-L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2736-L2737)

```diff
-           const CX = GX.Bc.amount(nX, XX),
-             fX = GX.Bc.attrVersion(nX, XX);
+           const lC = QC.sc.amount(PC, CC),
+             oC = QC.sc.attrVersion(PC, CC);
```

#### 307. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2799-L2800` → after: `L3116-L3117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3116-L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3116-L3117) · [Before (L2799-L2800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2799-L2800)

```diff
-           oX = AX === GX.jd ? GX.Nb : null !== (aX = null === (nX = this.extras()) || void 0 === nX ? void 0 : nX[1]) && void 0 !== aX ? aX : GX.Nb;
-         return this.settle(AX), oX === GX.Nb ? null : oX
+           KC = AC === QC.ad ? QC.Bb : null !== (aC = null === (PC = this.extras()) || void 0 === PC ? void 0 : PC[1]) && void 0 !== aC ? aC : QC.Bb;
+         return this.settle(AC), KC === QC.Bb ? null : KC
```

#### 308. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2827` → after: `L3144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3144) · [Before (L2827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2827)

```diff
-         const oX = nX === GX.jd ? null : this.extras();
+         const KC = PC === QC.ad ? null : this.extras();
```

#### 309. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2831-L2832` → after: `L3148-L3149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3148-L3149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3148-L3149) · [Before (L2831-L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2831-L2832)

```diff
-             Jo: XX,
-             Nd: RX === GX.Nb ? null : RX,
+             jK: CC,
+             LL: DC === QC.Bb ? null : DC,
```

#### 310. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2855` → after: `L3172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3172) · [Before (L2855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2855)

```diff
-           if (AX.length > 1024) return nX(new Error(`The crafting station ${XX}'s name is over 1024 bytes`)), null;
+           if (AC.length > 1024) return PC(new Error(`The crafting station ${CC}'s name is over 1024 bytes`)), null;
```

#### 311. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2861-L2862` → after: `L3178-L3179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3178-L3179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3178-L3179) · [Before (L2861-L2862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2861-L2862)

```diff
-           iX = aX.queries.craftingView(null !== (fX = null === AX || void 0 === AX ? void 0 : AX.length) && void 0 !== fX ? fX : 0, oX ? RX : 0, oX ? CX : 0);
-         return iX < GX.nb.BYTES ? (aX.reportCorruption(`crafting_view's answer of ${iX} bytes`), null) : aX.memoryData(aX.scratch(), iX, 1, "crafting_view's answer")
+           LC = aC.queries.craftingView(null !== (oC = null === AC || void 0 === AC ? void 0 : AC.length) && void 0 !== oC ? oC : 0, KC ? DC : 0, KC ? lC : 0);
+         return LC < QC.ib.BYTES ? (aC.reportCorruption(`crafting_view's answer of ${LC} bytes`), null) : aC.memoryData(aC.scratch(), LC, 1, "crafting_view's answer")
```

#### 312. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2875-L2876` → after: `L3192-L3193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3192-L3193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3192-L3193) · [Before (L2875-L2876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2875-L2876)

```diff
-         if (XX === GX.gd)(0, aC.c)();
-         else if (XX !== GX.jd) {
+         if (CC === QC.$c)(0, Kl.b)();
+         else if (CC !== QC.ad) {
```

#### 313. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2879-L2880` → after: `L3196-L3197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3196-L3197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3196-L3197) · [Before (L2879-L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2879-L2880)

```diff
-             return (0, aC.c)(), (0, GX.ng)(XX, RX, CX)
-           }(RX, 0, XX) || this.deps.onError(new Error(`Sync op ${XX}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
+             return (0, Kl.b)(), (0, QC.cg)(CC, DC, lC)
+           }(DC, 0, CC) || this.deps.onError(new Error(`Sync op ${CC}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
```

#### 314. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2882` → after: `L3199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3199) · [Before (L2882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2882)

```diff
-         return this.stopped || this.refresh(), XX !== GX.jd
+         return this.stopped || this.refresh(), CC !== QC.ad
```

#### 315. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2889` → after: `L3206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3206) · [Before (L2889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2889)

```diff
-       mC = 1.2 * QR.d.Gb,
+       Fl = 1.2 * XD.c.ii,
```

#### 316. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2897` → after: `L3214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3214) · [Before (L2897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2897)

```diff
-       return RX || (lC.size >= 64 && lC.clear(), RX = vC.encode(`{"emitRate":${XX}}`), lC.set(XX, RX)), RX
+       return DC || (Hl.size >= 64 && Hl.clear(), DC = Jl.encode(`{"emitRate":${CC}}`), Hl.set(CC, DC)), DC
```

#### 317. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2901` → after: `L3218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3218) · [Before (L2901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2901)

```diff
-       return Number.isFinite(XX) && XX > 0 ? XX : 0
+       return Number.isFinite(CC) && CC > 0 ? CC : 0
```

#### 318. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2917` → after: `L3234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3234) · [Before (L2917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2917)

```diff
-       return XX.length > GX.Hd.MaxOpts ? (CX(new Error(`${RX}'s particle opts are over ${GX.Hd.MaxOpts} bytes of JSON`)), null) : XX
+       return CC.length > QC.sd.MaxOpts ? (lC(new Error(`${DC}'s particle opts are over ${QC.sd.MaxOpts} bytes of JSON`)), null) : CC
```

#### 319. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2941-L2942` → after: `L3258-L3259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3258-L3259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3258-L3259) · [Before (L2941-L2942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2941-L2942)

```diff
-           aX = null !== (CX = RX.half) && void 0 !== CX ? CX : yC;
-         if (!fX || this.live >= GX.Hd.MaxLiveKeys || this.nextKey > GX.Hd.MaxKey || !IC(RX.pos, aX)) return sC;
+           aC = null !== (lC = DC.half) && void 0 !== lC ? lC : ql;
+         if (!oC || this.live >= QC.sd.MaxLiveKeys || this.nextKey > QC.sd.MaxKey || !fl(DC.pos, aC)) return zl;
```

#### 320. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2948` → after: `L3265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3265) · [Before (L2948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2948)

```diff
-               dh: XX.dh,
+               mc: CC.mc,
```

#### 321. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2956-L2958` → after: `L3273-L3275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3273-L3275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3273-L3275) · [Before (L2956-L2958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2956-L2958)

```diff
-               gravity: null !== (RX = XX.gravity) && void 0 !== RX ? RX : yC,
-               dir1: null !== (CX = XX.dir1) && void 0 !== CX ? CX : xC,
-               dir2: null !== (fX = XX.dir2) && void 0 !== fX ? fX : xC,
+               gravity: null !== (DC = CC.gravity) && void 0 !== DC ? DC : ql,
+               dir1: null !== (lC = CC.dir1) && void 0 !== lC ? lC : el,
+               dir2: null !== (oC = CC.dir2) && void 0 !== oC ? oC : el,
```

#### 322. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2964` → after: `L3281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3281) · [Before (L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2964)

```diff
-         return AX && (0, GX.rf)(fX, 0, nX, 0, GX.Hd.PresetNone, 0, KC, qC, AX) ? (this.nextKey++, this.live++, this.started = !0, new gC(this, this.session, nX, XX, aX)) : sC
+         return AC && (0, QC.kf)(oC, 0, PC, 0, QC.sd.PresetNone, 0, Ol, Vl, AC) ? (this.nextKey++, this.live++, this.started = !0, new Nl(this, this.session, PC, CC, aC)) : zl
```

#### 323. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2976` → after: `L3293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3293) · [Before (L2976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2976)

```diff
-         aX && (0, GX.jf)(RX, 0, 0, GX.Hd.PresetNone, GX.Hd.HasBox, 0, KC, qC, aX)
+         aC && (0, QC.ef)(DC, 0, 0, QC.sd.PresetNone, QC.sd.HasBox, 0, Ol, Vl, aC)
```

#### 324. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2980-L2981` → after: `L3297-L3298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3297-L3298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3297-L3298) · [Before (L2980-L2981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2980-L2981)

```diff
-           aX = Math.min(Math.floor(CX), GX.Hd.MaxBurst);
-         if (!fX || !Object.hasOwn(GX.ec, XX) || !(aX > 0)) return;
+           aC = Math.min(Math.floor(lC), QC.sd.MaxBurst);
+         if (!oC || !Object.hasOwn(QC.Wb, CC) || !(aC > 0)) return;
```

#### 325. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2984` → after: `L3301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3301) · [Before (L2984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2984)

```diff
-         Number.isFinite(KC[0] + KC[1] + KC[2]) && (0, GX.jf)(fX, 0, 0, GX.ec[XX], GX.Hd.HasBox, aX, KC, qC, kC)
+         Number.isFinite(Ol[0] + Ol[1] + Ol[2]) && (0, QC.ef)(oC, 0, 0, QC.Wb[CC], QC.sd.HasBox, aC, Ol, Vl, tl)
```

#### 326. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2989` → after: `L3306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3306) · [Before (L2989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2989)

```diff
-         return this.started = !1, this.nextKey = 1, this.live = 0, !XX || (0, GX.tf)(XX, 0)
+         return this.started = !1, this.nextKey = 1, this.live = 0, !CC || (0, QC.of)(CC, 0)
```

#### 327. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2996` → after: `L3313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3313) · [Before (L2996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2996)

```diff
-         CX && (0, GX.uf)(CX, 0, RX) && this.live--
+         lC && (0, QC.qf)(lC, 0, DC) && this.live--
```

#### 328. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3013` → after: `L3330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3330) · [Before (L3013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3013)

```diff
-           IC(XX, this.half) && (0, GX.xf)(CX, 0, this.key, GX.Hd.HasBox, KC, qC, kC)
+           fl(CC, this.half) && (0, QC.uf)(lC, 0, this.key, QC.sd.HasBox, Ol, Vl, tl)
```

#### 329. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3019` → after: `L3336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3336) · [Before (L3019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3019)

```diff
-         RX && CX !== this.rate && (0, GX.xf)(RX, 0, this.key, 0, yC, yC, YC(CX)) && (this.rate = CX, this.emitted ||= CX > 0)
+         DC && lC !== this.rate && (0, QC.uf)(DC, 0, this.key, 0, ql, ql, Wl(lC)) && (this.rate = lC, this.emitted ||= lC > 0)
```

#### 330. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3023-L3024` → after: `L3340-L3341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3340-L3341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3340-L3341) · [Before (L3023-L3024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3023-L3024)

```diff
-           CX = Math.min(Math.floor(XX), GX.Hd.MaxBurst);
-         RX && CX > 0 && (0, GX.jf)(RX, 0, this.key, GX.Hd.PresetNone, 0, CX, yC, yC, kC) && (this.emitted = !0)
+           lC = Math.min(Math.floor(CC), QC.sd.MaxBurst);
+         DC && lC > 0 && (0, QC.ef)(DC, 0, this.key, QC.sd.PresetNone, 0, lC, ql, ql, tl) && (this.emitted = !0)
```

#### 331. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3028` → after: `L3345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3345) · [Before (L3028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3028)

```diff
-           aX = Math.min(Math.floor(CX), GX.Hd.MaxPoints, Math.floor(RX.length / 4));
+           aC = Math.min(Math.floor(lC), QC.sd.MaxPoints, Math.floor(DC.length / 4));
```

#### 332. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3030-L3031` → after: `L3347-L3348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3347-L3348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3347-L3348) · [Before (L3030-L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3030-L3031)

```diff
-         const nX = new Uint8Array(RX.buffer, RX.byteOffset, aX * GX.Hd.PointBytes);
-         (0, GX.nf)(fX, 0, this.key, aX, XX, nX) && (this.emitted = !0)
+         const PC = new Uint8Array(DC.buffer, DC.byteOffset, aC * QC.sd.PointBytes);
+         (0, QC.gf)(oC, 0, this.key, aC, CC, PC) && (this.emitted = !0)
```

#### 333. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3040` → after: `L3357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3357) · [Before (L3040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3040)

```diff
-         (0, GX.xf)(CX, 0, this.key, 0, yC, yC, fX)
+         (0, QC.uf)(lC, 0, this.key, 0, ql, ql, oC)
```

#### 334. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3044` → after: `L3361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3361) · [Before (L3044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3044)

```diff
-         this.stopped = !0, XX && (this.emitted ? (this.rate > 0 && (0, GX.xf)(XX, 0, this.key, 0, yC, yC, YC(0)), setTimeout((() => {
+         this.stopped = !0, CC && (this.emitted ? (this.rate > 0 && (0, QC.uf)(CC, 0, this.key, 0, ql, ql, Wl(0)), setTimeout((() => {
```

#### 335. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3066` → after: `L3383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3383) · [Before (L3066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3066)

```diff
-         if (XX !== GX._c && !jX(fX[nX])) {
+         if (CC !== QC.Uc && !xC(oC[PC])) {
```

#### 336. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3081` → after: `L3398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3398) · [Before (L3081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3081)

```diff
-       return XX.length >= RX ? XX : new Int32Array(Math.max(RX, 2 * XX.length))
+       return CC.length >= DC ? CC : new Int32Array(Math.max(DC, 2 * CC.length))
```

#### 337. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3093-L3095` → after: `L3410-L3412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3410-L3412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3410-L3412) · [Before (L3093-L3095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3093-L3095)

```diff
-         for (let XX = 0; XX + GX.Ub.BYTES <= oX;) {
-           const RX = GX.Ub.len(iX, XX);
-           fX(GX.Ub.serverId(iX, XX), Cf(iX, XX, RX)), XX += GX.Ub.BYTES + (0, hX.pe)(RX)
+         for (let CC = 0; CC + QC.Ib.BYTES <= KC;) {
+           const DC = QC.Ib.len(LC, CC);
+           oC(QC.Ib.serverId(LC, CC), Po(LC, CC, DC)), CC += QC.Ib.BYTES + (0, hC.pe)(DC)
```

#### 338. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3103` → after: `L3420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3420) · [Before (L3103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3103)

```diff
-       const AX = GX.Ub.kind(XX, RX),
+       const AC = QC.Ib.kind(CC, DC),
```

#### 339. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3106-L3110` → after: `L3423-L3427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3423-L3427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3423-L3427) · [Before (L3106-L3110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3106-L3110)

```diff
-       const iX = GX.Ub.variation(XX, RX),
-         LX = GX.Ub.pose(XX, RX),
-         cX = GX.Ub.meta(XX, RX),
-         dX = GX.Ub.mesh(XX, RX),
-         hX = 0 !== (GX.Ub.flags(XX, RX) & GX.Rb.HasOpts),
+       const LC = QC.Ib.variation(CC, DC),
+         vC = QC.Ib.pose(CC, DC),
+         bC = QC.Ib.meta(CC, DC),
+         cC = QC.Ib.mesh(CC, DC),
+         hC = 0 !== (QC.Ib.flags(CC, DC) & QC.Hb.HasOpts),
```

#### 340. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3114-L3118` → after: `L3431-L3435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3431-L3435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3431-L3435) · [Before (L3114-L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3114-L3118)

```diff
-         variation: iX === GX.dd ? void 0 : null !== (fX = null !== (aX = null === PX || void 0 === PX ? void 0 : PX[iX]) && void 0 !== aX ? aX : null === PX || void 0 === PX ? void 0 : PX[0]) && void 0 !== fX ? fX : "default",
-         pose: LX === GX.kc ? void 0 : null !== (nX = GX.Jb[LX]) && void 0 !== nX ? nX : GX.Jb[0],
-         metaInfo: cX === GX.kc ? void 0 : GX.Tc[cX],
-         meshKind: dX === GX.kc ? void 0 : GX.Qc[dX],
-         meshOpts: hX ? tC.decode(new Uint8Array(XX.buffer, XX.byteOffset + RX + GX.Ub.BYTES, CX)) : void 0
+         variation: LC === QC.Yc ? void 0 : null !== (oC = null !== (aC = null === kC || void 0 === kC ? void 0 : kC[LC]) && void 0 !== aC ? aC : null === kC || void 0 === kC ? void 0 : kC[0]) && void 0 !== oC ? oC : "default",
+         pose: vC === QC.cc ? void 0 : null !== (PC = QC.wb[vC]) && void 0 !== PC ? PC : QC.wb[0],
+         metaInfo: bC === QC.cc ? void 0 : QC.Lc[bC],
+         meshKind: cC === QC.cc ? void 0 : QC.Ic[cC],
+         meshOpts: hC ? Co.decode(new Uint8Array(CC.buffer, CC.byteOffset + DC + QC.Ib.BYTES, lC)) : void 0
```

#### 341. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3125` → after: `L3442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3442) · [Before (L3125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3125)

```diff
-         this.deps = XX, this.wanted = 0, this.ii = !1, this.refused = !1
+         this.deps = CC, this.wanted = 0, this.eK = !1, this.refused = !1
```

#### 342. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3128` → after: `L3445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3445) · [Before (L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3128)

```diff
-         return this.ii
+         return this.eK
```

#### 343. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3131` → after: `L3448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3448) · [Before (L3131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3131)

```diff
-         this.wanted = RX ? this.wanted | XX : this.wanted & ~XX;
+         this.wanted = DC ? this.wanted | CC : this.wanted & ~CC;
```

#### 344. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3133` → after: `L3450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3450) · [Before (L3133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3133)

```diff
-         if (CX === this.ii) return;
+         if (lC === this.eK) return;
```

#### 345. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3135` → after: `L3452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3452) · [Before (L3135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3135)

```diff
-         null !== fX ? (0, GX.ug)(fX, 0, CX ? 1 : 0) ? (this.ii = CX, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.ii = !1
+         null !== oC ? (0, QC.ig)(oC, 0, lC ? 1 : 0) ? (this.eK = lC, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.eK = !1
```

#### 346. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3144` → after: `L3461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3461) · [Before (L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3144)

```diff
-         return this.complete || this.fill(), null !== (RX = this.entries.get("string" === typeof XX ? XX : String(XX))) && void 0 !== RX ? RX : null
+         return this.complete || this.fill(), null !== (DC = this.entries.get("string" === typeof CC ? CC : String(CC))) && void 0 !== DC ? DC : null
```

#### 347. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3203` → after: `L3520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3520) · [Before (L3203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3203)

```diff
-     var of = CX(5538);
+     var bo = lC(5932);
```

#### 348. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3206-L3207` → after: `L3523-L3524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3523-L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3523-L3524) · [Before (L3206-L3207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3206-L3207)

```diff
-       if ("message" !== XX.type || XX.bA !== of.sc.NewClientOptions || XX.payloadKind !== hX.fc.Msgpack) return null;
-       const RX = (0, KX.e)(XX.payload);
+       if ("message" !== CC.type || CC.IA !== bo.kc.NewClientOptions || CC.payloadKind !== hC.hc.Msgpack) return null;
+       const DC = (0, FC.d)(CC.payload);
```

#### 349. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3211-L3212` → after: `L3528-L3529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3528-L3529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3528-L3529) · [Before (L3211-L3212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3211-L3212)

```diff
-     var df = CX(1329),
-       hf = CX(38163);
+     var ho = lC(1370),
+       ko = lC(38785);
```

#### 350. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3217-L3219` → after: `L3534-L3536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3534-L3536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3534-L3536) · [Before (L3217-L3219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3217-L3219)

```diff
-         case GX.he.ToggleMenu: {
-           const XX = GX.L[RX];
-           AX.j.ed("toggleMenu", void 0 === XX ? "inventory" : `inventory|${XX}`);
+         case QC.Wd.ToggleMenu: {
+           const CC = QC.H[DC];
+           AC.h.zb("toggleMenu", void 0 === CC ? "inventory" : `inventory|${CC}`);
```

#### 351. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3222-L3223` → after: `L3539-L3540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3539-L3540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3539-L3540) · [Before (L3222-L3223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3222-L3223)

```diff
-         case GX.he.EditBoard:
-           AX.j.ed("EditBoard", {
+         case QC.Wd.EditBoard:
+           AC.h.zb("EditBoard", {
```

#### 352. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3227-L3229` → after: `L3544-L3546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3544-L3546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3544-L3546) · [Before (L3227-L3229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3227-L3229)

```diff
-         case GX.he.EditCodeBlock:
-         case GX.he.ViewCodeBlock:
-           AX.j.ed("EditCodeBlock", {
+         case QC.Wd.EditCodeBlock:
+         case QC.Wd.ViewCodeBlock:
+           AC.h.zb("EditCodeBlock", {
```

#### 353. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3231` → after: `L3548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3548) · [Before (L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3231)

```diff
-             canChangePos: XX === GX.he.EditCodeBlock
+             canChangePos: CC === QC.Wd.EditCodeBlock
```

#### 354. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3234-L3235` → after: `L3551-L3552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3551-L3552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3551-L3552) · [Before (L3234-L3235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3234-L3235)

```diff
-         case GX.he.EditCustomLobbyBlock:
-           AX.j.ed("EditCustomLobbyBlock", {
+         case QC.Wd.EditCustomLobbyBlock:
+           AC.h.zb("EditCustomLobbyBlock", {
```

#### 355. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3239-L3240` → after: `L3556-L3557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3556-L3557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3556-L3557) · [Before (L3239-L3240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3239-L3240)

```diff
-         case GX.he.OpenIronChest:
-           AX.j.ed("OpenIronChest", {
+         case QC.Wd.OpenIronChest:
+           AC.h.zb("OpenIronChest", {
```

#### 356. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3244-L3245` → after: `L3561-L3562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3561-L3562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3561-L3562) · [Before (L3244-L3245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3244-L3245)

```diff
-         case GX.he.EditNameTag:
-           AX.j.ed("EditNameTag", null !== (iX = null === (LX = aX.ii()) || void 0 === LX || null === (cX = LX.attributes.customAttributes) || void 0 === cX ? void 0 : cX.text) && void 0 !== iX ? iX : "");
+         case QC.Wd.EditNameTag:
+           AC.h.zb("EditNameTag", null !== (LC = null === (vC = aC.eK()) || void 0 === vC || null === (bC = vC.attributes.customAttributes) || void 0 === bC ? void 0 : bC.text) && void 0 !== LC ? LC : "");
```

#### 357. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3247-L3252` → after: `L3564-L3569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3564-L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3564-L3569) · [Before (L3247-L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3247-L3252)

```diff
-         case GX.he.EditBook: {
-           var dX, hX, NX;
-           const XX = null === (dX = aX.ii()) || void 0 === dX ? void 0 : dX.attributes;
-           AX.j.ed("EditBook", {
-             pages: (0, df.N)(null === XX || void 0 === XX || null === (hX = XX.customAttributes) || void 0 === hX ? void 0 : hX.pages),
-             title: null !== (NX = null === XX || void 0 === XX ? void 0 : XX.customDisplayName) && void 0 !== NX ? NX : "Title",
+         case QC.Wd.EditBook: {
+           var cC, hC, rC;
+           const CC = null === (cC = aC.eK()) || void 0 === cC ? void 0 : cC.attributes;
+           AC.h.zb("EditBook", {
+             pages: (0, ho.T)(null === CC || void 0 === CC || null === (hC = CC.customAttributes) || void 0 === hC ? void 0 : hC.pages),
+             title: null !== (rC = null === CC || void 0 === CC ? void 0 : CC.customDisplayName) && void 0 !== rC ? rC : "Title",
```

#### 358. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3257` → after: `L3574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3574) · [Before (L3257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3257)

```diff
-         case GX.he.CantChangeBlock:
+         case QC.Wd.CantChangeBlock:
```

#### 359. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3261-L3262` → after: `L3578-L3579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3578-L3579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3578-L3579) · [Before (L3261-L3262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3261-L3262)

```diff
-               aX = XX ? CX : fX;
-             (RX.getClientOption("canChange") || aX || "You cannot modify this block" !== CX) && AX.j.ed("showBottomMessage", {
+               aC = CC ? lC : oC;
+             (DC.getClientOption("canChange") || aC || "You cannot modify this block" !== lC) && AC.h.zb("showBottomMessage", {
```

#### 360. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3268-L3269` → after: `L3585-L3586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3585-L3586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3585-L3586) · [Before (L3268-L3269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3268-L3269)

```diff
-         case GX.he.MiddleBarStart:
-           AX.j.ed("middleScreenBarInitiate", {
+         case QC.Wd.MiddleBarStart:
+           AC.h.zb("middleScreenBarInitiate", {
```

#### 361. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3271` → after: `L3588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3588) · [Before (L3271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3271)

```diff
-             Qn: 1 === CX[0],
+             WP: 1 === lC[0],
```

#### 362. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3275-L3276` → after: `L3592-L3593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3592-L3593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3592-L3593) · [Before (L3275-L3276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3275-L3276)

```diff
-         case GX.he.MiddleBarStop:
-           AX.j.ed("middleScreenBarRemove");
+         case QC.Wd.MiddleBarStop:
+           AC.h.zb("middleScreenBarRemove");
```

#### 363. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3278-L3280` → after: `L3595-L3597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3595-L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3595-L3597) · [Before (L3278-L3280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3278-L3280)

```diff
-         case GX.he.Hitmarker:
-           AX.j.ed("localGunHitmarker", {
-             MR: 1 === RX
+         case QC.Wd.Hitmarker:
+           AC.h.zb("localGunHitmarker", {
+             OP: 1 === DC
```

#### 364. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3283-L3284` → after: `L3600-L3601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3600-L3601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3600-L3601) · [Before (L3283-L3284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3283-L3284)

```diff
-         case GX.he.ShotsLeft:
-           AX.j.ed("localPlayerNewShotsLeft", fX);
+         case QC.Wd.ShotsLeft:
+           AC.h.zb("localPlayerNewShotsLeft", oC);
```

#### 365. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3286-L3287` → after: `L3603-L3604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3603-L3604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3603-L3604) · [Before (L3286-L3287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3286-L3287)

```diff
-         case GX.he.AimingOverlay:
-           AX.j.ed("aimingOverlay", 3 === (3 & RX) ? "sniper" : "none");
+         case QC.Wd.AimingOverlay:
+           AC.h.zb("aimingOverlay", 3 === (3 & DC) ? "sniper" : "none");
```

#### 366. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3289-L3290` → after: `L3606-L3607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3606-L3607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3606-L3607) · [Before (L3289-L3290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3289-L3290)

```diff
-         case GX.he.BottomMessage:
-           AX.j.ed("showBottomMessage", JSON.parse(oX()));
+         case QC.Wd.BottomMessage:
+           AC.h.zb("showBottomMessage", JSON.parse(KC()));
```

#### 367. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3292-L3293` → after: `L3609-L3610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3609-L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3609-L3610) · [Before (L3292-L3293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3292-L3293)

```diff
-         case GX.he.Crosshair:
-           aX.inaccuracy = (0, qX.d)(fX), (0, hf.c)().crosshairAccuracy(aX.inaccuracy);
+         case QC.Wd.Crosshair:
+           aC.inaccuracy = (0, JC.d)(oC), (0, ko.b)().crosshairAccuracy(aC.inaccuracy);
```

#### 368. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3295` → after: `L3612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3612) · [Before (L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3295)

```diff
-         case GX.he.ChargeStage:
+         case QC.Wd.ChargeStage:
```

#### 369. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3297-L3298` → after: `L3614-L3615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3614-L3615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3614-L3615) · [Before (L3297-L3298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3297-L3298)

```diff
-         case GX.he.EmoteWheelClose:
-           AX.j.ed("requestEmoteWheelClose");
+         case QC.Wd.EmoteWheelClose:
+           AC.h.zb("requestEmoteWheelClose");
```

#### 370. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3300-L3301` → after: `L3617-L3618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3617-L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3617-L3618) · [Before (L3300-L3301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3300-L3301)

```diff
-         case GX.he.BlockMined:
-           AX.j.ed("localBlockMined");
+         case QC.Wd.BlockMined:
+           AC.h.zb("localBlockMined");
```

#### 371. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3304` → after: `L3621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3621) · [Before (L3304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3304)

```diff
-           throw new PX.b(`UiEvent of no kind: what ${XX}`)
+           throw new kC.d(`UiEvent of no kind: what ${CC}`)
```

#### 372. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3307-L3312` → after: `L3624-L3629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3624-L3629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3624-L3629) · [Before (L3307-L3312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3307-L3312)

```diff
-     var Gf = CX(39528),
-       Nf = CX(35495),
-       ef = CX(2183),
-       bf = CX(38262),
-       Qf = CX(35503),
-       Tf = CX(5525);
+     var ro = lC(40090),
+       yo = lC(35833),
+       io = lC(2250),
+       Xo = lC(38862),
+       Ro = lC(35846),
+       Eo = lC(5912);
```

#### 373. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3336` → after: `L3653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3653) · [Before (L3336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3336)

```diff
-       const nX = () => (CX = (0, ef.r)(CX, RX()), CX);
+       const PC = () => (lC = (0, io.o)(lC, DC()), lC);
```

#### 374. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3344` → after: `L3661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3661) · [Before (L3344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3344)

```diff
-           return null !== fX && AX.push((0, ef.u)((XX => {
+           return null !== oC && AC.push((0, io.r)((CC => {
```

#### 375. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3367` → after: `L3684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3684) · [Before (L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3367)

```diff
-         attributes: (0, Gf.e)("Gun" === (0, Qf.itemTypeOf)(RX) ? {
+         attributes: (0, ro.d)("Gun" === (0, Ro.itemTypeOf)(DC) ? {
```

#### 376. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3389` → after: `L3706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3706) · [Before (L3389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3389)

```diff
-             displayName: null !== (fX = cX.attributes.customDisplayName) && void 0 !== fX ? fX : RX.getDisplayName(dX),
+             displayName: null !== (oC = bC.attributes.customDisplayName) && void 0 !== oC ? oC : DC.getDisplayName(cC),
```

#### 377. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3391` → after: `L3708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3708) · [Before (L3391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3391)

```diff
-             clipSize: null !== (aX = null !== (nX = null === (AX = cX.attributes.customAttributes) || void 0 === AX || null === (oX = AX.gunStats) || void 0 === oX ? void 0 : oX.clipSize) && void 0 !== nX ? nX : null === (iX = RX.getGunStats(dX)) || void 0 === iX ? void 0 : iX.cl … [truncated]
+             clipSize: null !== (aC = null !== (PC = null === (AC = bC.attributes.customAttributes) || void 0 === AC || null === (KC = AC.gunStats) || void 0 === KC ? void 0 : KC.clipSize) && void 0 !== PC ? PC : null === (LC = DC.getGunStats(cC)) || void 0 === LC ? void 0 : LC.cl … [truncated]
```

#### 378. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3420` → after: `L3737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3737) · [Before (L3420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3420)

```diff
-               const iX = XX.craftingView(CX.station, oX, null !== (nX = null === (AX = CX.recipe) || void 0 === AX ? void 0 : AX.Zo) && void 0 !== nX ? nX : 0);
+               const LC = CC.craftingView(lC.station, KC, null !== (PC = null === (AC = lC.recipe) || void 0 === AC ? void 0 : AC.uK) && void 0 !== PC ? PC : 0);
```

#### 379. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3426` → after: `L3743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3743) · [Before (L3426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3426)

```diff
-                 let fX = GX.nb.BYTES;
+                 let oC = QC.ib.BYTES;
```

#### 380. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3428-L3429` → after: `L3745-L3746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3745-L3746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3745-L3746) · [Before (L3428-L3429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3428-L3429)

```diff
-                 for (let cX = GX.nb.recipes(XX, 0); cX > 0; cX--) {
-                   const CX = GX.fb.flags(XX, fX),
+                 for (let bC = QC.ib.recipes(CC, 0); bC > 0; bC--) {
+                   const lC = QC.eb.flags(CC, oC),
```

#### 381. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3431-L3432` → after: `L3748-L3749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3748-L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3748-L3749) · [Before (L3431-L3432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3431-L3432)

```diff
-                       name: RX.nameOfId(GX.fb.item(XX, fX)),
-                       Zo: GX.fb.recipe(XX, fX),
+                       name: DC.nameOfId(QC.eb.item(CC, oC)),
+                       uK: QC.eb.recipe(CC, oC),
```

#### 382. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3434` → after: `L3751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3751) · [Before (L3434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3434)

```diff
-                       produces: GX.fb.produces(XX, fX),
+                       produces: QC.eb.produces(CC, oC),
```

#### 383. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3438-L3440` → after: `L3755-L3757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3755-L3757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3755-L3757) · [Before (L3438-L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3438-L3440)

```diff
-                   let AX = GX.fb.requires(XX, fX);
-                   for (fX += GX.fb.BYTES; AX > 0; AX--) {
-                     const CX = GX.hb.items(XX, fX);
+                   let AC = QC.eb.requires(CC, oC);
+                   for (oC += QC.eb.BYTES; AC > 0; AC--) {
+                     const lC = QC.fb.items(CC, oC);
```

#### 384. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3442-L3444` → after: `L3759-L3761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3759-L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3759-L3761) · [Before (L3442-L3444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3442-L3444)

```diff
-                       items: Uf(XX, fX + GX.hb.BYTES, CX, RX),
-                       amt: GX.hb.amount(XX, fX)
-                     }), fX += GX.hb.BYTES + 2 * CX
+                       items: Mo(CC, oC + QC.fb.BYTES, lC, DC),
+                       amt: QC.fb.amount(CC, oC)
+                     }), oC += QC.fb.BYTES + 2 * lC
```

#### 385. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3448-L3449` → after: `L3765-L3766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3765-L3766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3765-L3766) · [Before (L3448-L3449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3448-L3449)

```diff
-                 const nX = GX.nb.flags(XX, 0);
-                 if (null === CX.recipe || 0 === (nX & GX.jb.Detail)) return {
+                 const PC = QC.ib.flags(CC, 0);
+                 if (null === lC.recipe || 0 === (PC & QC.hb.Detail)) return {
```

#### 386. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3456-L3461` → after: `L3773-L3778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3773-L3778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3773-L3778) · [Before (L3456-L3461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3456-L3461)

```diff
-                 for (let cX = GX.nb.ingredients(XX, 0); cX > 0; cX--) {
-                   const CX = GX._.item(XX, fX),
-                     aX = GX._.from(XX, fX),
-                     nX = GX._.amount(XX, fX);
-                   fX += GX._.BYTES;
-                   const iX = aX === GX.J ? null : Uf(XX, fX, aX, RX);
+                 for (let bC = QC.ib.ingredients(CC, 0); bC > 0; bC--) {
+                   const lC = QC.ab.item(CC, oC),
+                     aC = QC.ab.from(CC, oC),
+                     PC = QC.ab.amount(CC, oC);
+                   oC += QC.ab.BYTES;
+                   const LC = aC === QC.F ? null : Mo(CC, oC, aC, DC);
```

#### 387. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3468` → after: `L3785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3785) · [Before (L3468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3468)

```diff
-                   Zo: LX
+                   uK: vC
```

#### 388. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3475-L3477` → after: `L3792-L3794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3792-L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3792-L3794) · [Before (L3475-L3477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3475-L3477)

```diff
-                     Zo: LX,
-                     craftAllTimes: GX.nb.craftAllTimes(XX, 0),
-                     roomForOne: 0 !== (nX & GX.jb.RoomForOne),
+                     uK: vC,
+                     craftAllTimes: QC.ib.craftAllTimes(CC, 0),
+                     roomForOne: 0 !== (PC & QC.hb.RoomForOne),
```

#### 389. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3500` → after: `L3817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3817) · [Before (L3500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3500)

```diff
-             for (let RX = 0; RX < GX.qd; RX++) fX.push(Zf(XX.slot(RX)));
+             for (let DC = 0; DC < QC.jd; DC++) oC.push(So(CC.slot(DC)));
```

#### 390. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3510-L3511` → after: `L3827-L3828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3827-L3828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3827-L3828) · [Before (L3510-L3511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3510-L3511)

```diff
-             if (CX > GX.qd) {
-               for (let RX = GX.qd; RX < CX; RX++) oX.push(Zf(XX.slot(RX)));
+             if (lC > QC.jd) {
+               for (let DC = QC.jd; DC < lC; DC++) KC.push(So(CC.slot(DC)));
```

#### 391. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3514-L3515` → after: `L3831-L3832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3831-L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3831-L3832) · [Before (L3514-L3515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3514-L3515)

```diff
-                 pos: [...XX.Ya],
-                 numSlots: CX - GX.qd,
+                 pos: [...CC.RC],
+                 numSlots: lC - QC.jd,
```

#### 392. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3527` → after: `L3844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3844) · [Before (L3527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3527)

```diff
-           }), (0, ef.m)("creative")),
+           }), (0, io.i)("creative")),
```

#### 393. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3537` → after: `L3854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3854) · [Before (L3537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3537)

```diff
-           }), (0, ef.l)("DisplayName", "GunStats")),
+           }), (0, io.h)("DisplayName", "GunStats")),
```

#### 394. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3542` → after: `L3859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3859) · [Before (L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3542)

```diff
-             const fX = null === (RX = XX.ii()) || void 0 === RX ? void 0 : RX.typeObj,
+             const oC = null === (DC = CC.eK()) || void 0 === DC ? void 0 : DC.typeObj,
```

#### 395. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3551` → after: `L3868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3868) · [Before (L3551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3551)

```diff
-             return (0, Tf.w)((() => {
+             return (0, Eo.v)((() => {
```

#### 396. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3558-L3565` → after: `L3875-L3882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3875-L3882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3875-L3882) · [Before (L3558-L3565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3558-L3565)

```diff
-           hotbarSlotRequested: (0, ef.d)("setSelectedInventorySlotI"),
-           hotbarScrolled: (0, ef.d)("ScrollInventorySlot"),
-           numberKeyPressed: (0, ef.d)("numkeyPressed"),
-           inventoryDropRequested: (0, ef.d)("DropInvenItem"),
-           chestToggled: (0, ef.d)("chestToggleFromServer"),
-           chestRefreshed: (0, ef.d)("chestRefreshedFromServer", Mf),
-           inventorySynced: (0, ef.d)("syncedInvenFromServer", Mf),
-           enchantingTableOpened: (0, ef.d)("enchantingTable", (XX => {
+           hotbarSlotRequested: (0, io.c)("setSelectedInventorySlotI"),
+           hotbarScrolled: (0, io.c)("ScrollInventorySlot"),
+           numberKeyPressed: (0, io.c)("numkeyPressed"),
+           inventoryDropRequested: (0, io.c)("DropInvenItem"),
+           chestToggled: (0, io.c)("chestToggleFromServer"),
+           chestRefreshed: (0, io.c)("chestRefreshedFromServer", To),
+           inventorySynced: (0, io.c)("syncedInvenFromServer", To),
+           enchantingTableOpened: (0, io.c)("enchantingTable", (CC => {
```

#### 397. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3568` → after: `L3885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3885) · [Before (L3568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3568)

```diff
-               eo: fX
+               xK: oC
```

#### 398. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3613` → after: `L3930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3930) · [Before (L3613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3613)

```diff
-             XX.closeChest(), XX.flush(fX), AX.j.ed("chestClosedByPlayer")
+             CC.closeChest(), CC.flush(oC), AC.h.zb("chestClosedByPlayer")
```

#### 399. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3621` → after: `L3938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3938) · [Before (L3621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3621)

```diff
-               Zo: fX,
+               uK: oC,
```

#### 400. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3651` → after: `L3968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3968) · [Before (L3651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3651)

```diff
-               if (!aX || !RX.getClientOption("canCraft") || !(0, Nf.m)(fX) || (0, Nf.j)(aX.attributes)) return Vf;
+               if (!aC || !DC.getClientOption("canCraft") || !(0, yo.s)(oC) || (0, yo.p)(aC.attributes)) return Uo;
```

#### 401. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3663` → after: `L3980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR3980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L3980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3980) · [Before (L3663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3663)

```diff
-                 } = (0, Nf.g)(fX, oX);
+                 } = (0, yo.f)(oC, KC);
```

#### 402. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3698` → after: `L4015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4015) · [Before (L3698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3698)

```diff
-           R7: 0,
+           ACC: 0,
```

#### 403. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3701` → after: `L4018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4018) · [Before (L3701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3701)

```diff
-           Ze: [0, 0, 0]
+           Ry: [0, 0, 0]
```

#### 404. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3708` → after: `L4025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4025) · [Before (L3708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3708)

```diff
-       qXX() {
+       KlC() {
```

#### 405. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3717` → after: `L4034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4034) · [Before (L3717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3717)

```diff
-         if (this.refreshTarget(), this.isBreaking = 0 !== (GX.v.playerFlags(XX, 0) & GX.Kd.Breaking) && GX.v.breakingProgress(XX, 0) >= 0, this.isBreaking)
+         if (this.refreshTarget(), this.isBreaking = 0 !== (QC.v.playerFlags(CC, 0) & QC.wd.Breaking) && QC.v.breakingProgress(CC, 0) >= 0, this.isBreaking)
```

#### 406. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3723` → after: `L4040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4040) · [Before (L3723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3723)

```diff
-         if (this.hasTarget = RX !== GX.$c, this.hasTarget) {
+         if (this.hasTarget = DC !== QC.Xc, this.hasTarget) {
```

#### 407. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3725-L3726` → after: `L4042-L4043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4042-L4043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4042-L4043) · [Before (L3725-L3726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3725-L3726)

```diff
-           CX.R7 = RX;
-           for (let RX = 0; RX < 3; RX++) CX.position[RX] = GX.v.targetBlock(XX, 0, RX), CX.normal[RX] = GX.v.targetNormal(XX, 0, RX), CX.Ze[RX] = GX.v.targetAdjacent(XX, 0, RX)
+           lC.ACC = DC;
+           for (let DC = 0; DC < 3; DC++) lC.position[DC] = QC.v.targetBlock(CC, 0, DC), lC.normal[DC] = QC.v.targetNormal(CC, 0, DC), lC.Ry[DC] = QC.v.targetAdjacent(CC, 0, DC)
```

#### 408. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3734-L3737` → after: `L4051-L4054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4051-L4054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4051-L4054) · [Before (L3734-L3737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3734-L3737)

```diff
-     var xf = CX(42605),
-       yf = CX(42596),
-       kf = CX(37805),
-       mf = CX(37899);
+     var eo = lC(43150),
+       qo = lC(43129),
+       to = lC(38441),
+       Fo = lC(38541);
```

#### 409. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3742` → after: `L4059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4059) · [Before (L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3742)

```diff
-         this.game = new mf.c, this.client = new mf.c, this.ii = 0, this.movesFly = null
+         this.game = new Fo.f, this.client = new Fo.f, this.eK = 0, this.movesFly = null
```

#### 410. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3756` → after: `L4073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4073) · [Before (L3756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3756)

```diff
-         this.game = new mf.c, this.movesFly = null
+         this.game = new Fo.f, this.movesFly = null
```

#### 411. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3762` → after: `L4079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4079) · [Before (L3762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3762)

```diff
-         return (this.game._getTotalBooleanVal() ? vf : 0) | (this.client._getTotalBooleanVal() ? Kf : 0)
+         return (this.game._getTotalBooleanVal() ? Jo : 0) | (this.client._getTotalBooleanVal() ? Oo : 0)
```

#### 412. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3769-L3771` → after: `L4086-L4088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4086-L4088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4086-L4088) · [Before (L3769-L3771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3769-L3771)

```diff
-         if (RX === this.ii && null === CX) return !0;
-         let fX = GX.Xb.Keep;
-         return null !== CX && (fX = CX ? GX.Xb.On : GX.Xb.Off), !(!XX || !(0, GX.Ce)(XX, 0, fX, RX, CX ? 1 : 0)) && (this.ii = RX, this.movesFly = null, !0)
+         if (DC === this.eK && null === lC) return !0;
+         let oC = QC.Mb.Keep;
+         return null !== lC && (oC = lC ? QC.Mb.On : QC.Mb.Off), !(!CC || !(0, QC.ze)(CC, 0, oC, DC, lC ? 1 : 0)) && (this.eK = DC, this.movesFly = null, !0)
```

#### 413. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3778` → after: `L4096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4096) · [Before (L3778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3778)

```diff
-           x: oX.e,
+           x: KC.b,
```

#### 414. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3822` → after: `L4140-L4143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4140-L4143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4140-L4143) · [Before (L3822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3822)

```diff
-         this.clip(XX);
+         return this.screenPos(CC, !0)
+       }
+       screenPos(CC, DC) {
+         this.clip(CC, DC);
```

#### 415. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3840-L3841` → after: `L4161-L4162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4161-L4162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4161-L4162) · [Before (L3840-L3841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3840-L3841)

```diff
-           iX = nX > 0 ? RX / nX : 0,
-           LX = nX > 0 ? -CX / nX : 0,
+           vC = AC > 0 ? lC / AC : 0,
+           bC = AC > 0 ? -oC / AC : 0,
```

#### 416. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3853` → after: `L4174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4174) · [Before (L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3853)

```diff
-         return this.projectWorldPosToScreenPos(CX)
+         return this.screenPos(lC, !1)
```

#### 417. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3856` → after: `L4177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4177) · [Before (L3856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3856)

```diff
-         this.clip(XX);
+         this.clip(CC, !0);
```

#### 418. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3867` → after: `L4188-L4189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4188-L4189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4188-L4189) · [Before (L3867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3867)

```diff
-       clip(XX) {
+       clip(CC, DC) {
+         DC && (0, Ho.c)();
```

#### 419. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3876` → after: `L4198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4198) · [Before (L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3876)

```diff
-         return (0, oX.g)(XX, RX, this.screenBandPct.x, this.screenBandPct.y)
+         return (0, KC.e)(CC, DC, this.screenBandPct.x, this.screenBandPct.y)
```

#### 420. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3879` → after: `L4201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4201) · [Before (L3879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3879)

```diff
-     var Yf = CX(5548);
+     var mo = lC(5943);
```

#### 421. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3881` → after: `L4203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4203) · [Before (L3881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3881)

```diff
-       If = new Uint8Array(GX.P * GX.M);
+       Go = new Uint8Array(QC.L * QC.J);
```

#### 422. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3884` → after: `L4206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4206) · [Before (L3884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3884)

```diff
-         this.buttons = [], this.ii = !0
+         this.buttons = [], this.eK = !0
```

#### 423. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3887` → after: `L4209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4209) · [Before (L3887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3887)

```diff
-         this.buttons = XX, this.ii = !1
+         this.buttons = CC, this.eK = !1
```

#### 424. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3890` → after: `L4212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4212) · [Before (L3890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3890)

```diff
-         this.ii = 0 === this.buttons.length
+         this.eK = 0 === this.buttons.length
```

#### 425. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3893-L3895` → after: `L4215-L4217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4215-L4217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4215-L4217) · [Before (L3893-L3895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3893-L3895)

```diff
-         if (this.ii) return;
-         const RX = new Uint8Array(GX.P),
-           CX = new Uint8Array(GX.P);
+         if (this.eK) return;
+         const DC = new Uint8Array(QC.L),
+           lC = new Uint8Array(QC.L);
```

#### 426. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3903` → after: `L4225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4225) · [Before (L3903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3903)

```diff
-           if (fX === GX.P) break;
+           if (oC === QC.L) break;
```

#### 427. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3907` → after: `L4229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4229) · [Before (L3907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3907)

```diff
-           } = Df.encodeInto(nX, If.subarray(aX, aX + GX.M));
+           } = fo.encodeInto(PC, Go.subarray(aC, aC + QC.J));
```

#### 428. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3909-L3910` → after: `L4231-L4232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4231-L4232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4231-L4232) · [Before (L3909-L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3909-L3910)

```diff
-           const iX = Yf.l[AX];
-           RX[fX] = "number" === typeof iX ? iX : 0, CX[fX] = oX, fX++, aX += oX
+           const LC = mo.n[AC];
+           DC[oC] = "number" === typeof LC ? LC : 0, lC[oC] = KC, oC++, aC += KC
```

#### 429. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3912` → after: `L4234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4234) · [Before (L3912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3912)

```diff
-         this.ii = (0, GX.re)(XX, 0, fX, RX, CX, If.subarray(0, aX))
+         this.eK = (0, QC.he)(CC, 0, oC, DC, lC, Go.subarray(0, aC))
```

#### 430. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3918-L3919` → after: `L4240-L4241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4240-L4241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4240-L4241) · [Before (L3918-L3919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3918-L3919)

```diff
-       return fX.length <= GX.M && function(XX, RX, CX, fX) {
-         return (0, aC.c)(), (0, GX.Af)(XX, RX, CX, fX)
+       return oC.length <= QC.J && function(CC, DC, lC, oC) {
+         return (0, Kl.b)(), (0, QC.wf)(CC, DC, lC, oC)
```

#### 431. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3922` → after: `L4244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4244) · [Before (L3922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3922)

```diff
-     var sf = CX(40874);
+     var Yo = lC(41345);
```

#### 432. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3928-L3930` → after: `L4250-L4252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4250-L4252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4250-L4252) · [Before (L3928-L3930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3928-L3930)

```diff
-         off: GX.Nd.Off,
-         key: GX.Nd.Key,
-         touch: GX.Nd.Touch
+         off: QC.yd.Off,
+         key: QC.yd.Key,
+         touch: QC.yd.Touch
```

#### 433. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3935-L3936` → after: `L4257-L4258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4257-L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4257-L4258) · [Before (L3935-L3936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3935-L3936)

```diff
-         this.options = XX, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tic … [truncated]
-           if ((0, PX.f)(XX)) throw XX;
+         this.options = CC, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tic … [truncated]
+           if ((0, kC.g)(CC)) throw CC;
```

#### 434. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3938` → after: `L4260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4260) · [Before (L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3938)

```diff
-         }, this.api = XX.api, this.tables = XX.tables, this.onError = null !== (RX = XX.onError) && void 0 !== RX ? RX : XX => {
+         }, this.api = CC.api, this.tables = CC.tables, this.onError = null !== (DC = CC.onError) && void 0 !== DC ? DC : CC => {
```

#### 435. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3991` → after: `L4312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4312) · [Before (L3991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3991)

```diff
-             this.Wd(RX), null === (CX = XX.reportCameraFault) || void 0 === CX || CX.call(XX, RX)
+             this.Pc(DC), null === (lC = CC.reportCameraFault) || void 0 === lC || lC.call(CC, DC)
```

#### 436. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3999` → after: `L4320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4320) · [Before (L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L3999)

```diff
-         return this.itemSources ??= Bf(this.items, this.tables, (() => this.localPlayerAlive()), this.Wd), this.itemSources
+         return this.itemSources ??= Zo(this.items, this.tables, (() => this.localPlayerAlive()), this.Pc), this.itemSources
```

#### 437. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4015` → after: `L4336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4336) · [Before (L4015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4015)

```diff
-         return null !== RX && (CX = RX, fX = 0, aX = XX[0], nX = XX[1], AX = XX[2], (0, aC.c)(), (0, GX.ve)(CX, fX, aX, nX, AX));
+         return null !== DC && (lC = DC, oC = 0, aC = CC[0], PC = CC[1], AC = CC[2], (0, Kl.b)(), (0, QC.re)(lC, oC, aC, PC, AC));
```

#### 438. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4023` → after: `L4344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4344) · [Before (L4023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4023)

```diff
-         return null === RX ? (this.pendingZoom = XX, !1) : (this.pendingZoom = null, (0, GX.kg)(RX, 0, XX, 1))
+         return null === DC ? (this.pendingZoom = CC, !1) : (this.pendingZoom = null, (0, QC.bg)(DC, 0, CC, 1))
```

#### 439. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4027` → after: `L4348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4348) · [Before (L4027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4027)

```diff
-         return null !== RX && (0, GX.dg)(RX, 0, XX ? 1 : 0)
+         return null !== DC && (0, QC._f)(DC, 0, CC ? 1 : 0)
```

#### 440. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4031` → after: `L4352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4352) · [Before (L4031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4031)

```diff
-         return null !== XX && (RX = XX, CX = 0, (0, aC.c)(), (0, GX.Nf)(RX, CX));
+         return null !== CC && (DC = CC, lC = 0, (0, Kl.b)(), (0, QC.Hf)(DC, lC));
```

#### 441. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4043` → after: `L4364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4364) · [Before (L4043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4043)

```diff
-         return null !== AX && (0, GX.gf)(AX, 0, XX, RX, CX, fX, aX, nX)
+         return null !== AC && (0, QC.af)(AC, 0, CC, DC, lC, oC, aC, PC)
```

#### 442. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4047` → after: `L4368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4368) · [Before (L4047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4047)

```diff
-         return null !== RX && (0, GX.qg)(RX, 0, null !== XX && void 0 !== XX ? XX : 1 / 0)
+         return null !== DC && (0, QC.fg)(DC, 0, null !== CC && void 0 !== CC ? CC : 1 / 0)
```

#### 443. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4052` → after: `L4373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4373) · [Before (L4052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4052)

```diff
-         return null !== fX && nC(fX, CX ? hX.ud : 0, XX, (0, KX.i)(RX))
+         return null !== oC && Ll(oC, lC ? hC.vd : 0, CC, (0, FC.e)(DC))
```

#### 444. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4084` → after: `L4405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4405) · [Before (L4084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4084)

```diff
-         return "touch" !== this.promptWatch || this.stopped() ? GX.zc.None : GX.v.interactLabel(this.api.apiView, 0)
+         return "touch" !== this.promptWatch || this.stopped() ? QC.oc.None : QC.v.interactLabel(this.api.apiView, 0)
```

#### 445. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4097` → after: `L4418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4418) · [Before (L4097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4097)

```diff
-         "connection" === XX.type ? XX.phase === hX.G.Activated && XX.conn !== this.activeConn && XX.conn > this.closedThrough ? (this.endSession(), this.activeConn = XX.conn, this.endGameGrants(), this.dropGameCamera()) : XX.phase !== hX.G.Left && XX.phase !== hX.G.Closed || XX.c … [truncated]
+         "connection" === CC.type ? CC.phase === hC.C.Activated && CC.conn !== this.activeConn && CC.conn > this.closedThrough ? (this.endSession(), this.activeConn = CC.conn, this.endGameGrants(), this.dropGameCamera()) : CC.phase !== hC.C.Left && CC.phase !== hC.C.Closed || CC.c … [truncated]
```

#### 446. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4118-L4119` → after: `L4439-L4440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4439-L4440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4439-L4440) · [Before (L4118-L4119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4118-L4119)

```diff
-             if ("message" !== XX.type || XX.bA !== of.sc.GameCodeMessage || XX.payloadKind !== hX.fc.Msgpack) return null;
-             const RX = (0, KX.e)(XX.payload);
+             if ("message" !== CC.type || CC.IA !== bo.kc.GameCodeMessage || CC.payloadKind !== hC.hc.Msgpack) return null;
+             const DC = (0, FC.d)(CC.payload);
```

#### 447. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4132` → after: `L4453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4453) · [Before (L4132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4132)

```diff
-             (0, MX.b)(XX, CX)
+             (0, UC.c)(CC, lC)
```

#### 448. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4166` → after: `L4487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4487) · [Before (L4166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4166)

```diff
-         this.highlightOwed = null === RX ? !(0, GX.Oe)(XX, 0, tf, tf, 0) : !(0, GX.Oe)(XX, 0, RX.pos, RX.normal, 1)
+         this.highlightOwed = null === DC ? !(0, QC.Me)(CC, 0, Da, Da, 0) : !(0, QC.Me)(CC, 0, DC.pos, DC.normal, 1)
```

#### 449. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4179` → after: `L4500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4500) · [Before (L4179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4179)

```diff
-           aX = XX.gameNameWithVariation, nX = null !== (iX = (0, pX.hc)(aX)) && void 0 !== iX ? iX : void 0, AX = (0, BX.s)(XX.lobbyName), oX = (0, BX.E)(XX.lobbyName)
+           aC = CC.gameNameWithVariation, PC = null !== (LC = (0, BC.Vb)(aC)) && void 0 !== LC ? LC : void 0, AC = (0, sC.s)(CC.lobbyName), KC = (0, sC.E)(CC.lobbyName)
```

#### 450. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4190` → after: `L4511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4511) · [Before (L4190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4190)

```diff
-           cX = null !== (hX = null === (PX = this.options.gameFactory((0, pX.jc)(aX))) || void 0 === PX ? void 0 : PX(oX, AX, nX, LX)) && void 0 !== hX ? hX : {}
+           bC = null !== (hC = null === (kC = this.options.gameFactory((0, BC._b)(aC))) || void 0 === kC ? void 0 : kC(KC, AC, PC, vC)) && void 0 !== hC ? hC : {}
```

#### 451. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4192` → after: `L4513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4513) · [Before (L4192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4192)

```diff
-           this.Wd(QX)
+           this.Pc(XC)
```

#### 452. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4196` → after: `L4517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4517) · [Before (L4196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4196)

```diff
-           dX = (0, VX.d)(null === (GX = (NX = this.options).defaultPlugins) || void 0 === GX ? void 0 : GX.call(NX, oX, AX, nX, LX), cX.plugins)
+           cC = (0, ZC.c)(null === (QC = (rC = this.options).defaultPlugins) || void 0 === QC ? void 0 : QC.call(rC, KC, AC, PC, vC), bC.plugins)
```

#### 453. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4198` → after: `L4519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4519) · [Before (L4198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4198)

```diff
-           this.Wd(QX)
+           this.Pc(XC)
```

#### 454. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4201` → after: `L4522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4522) · [Before (L4201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4201)

```diff
-         this.owners = eX, this.tickers = eX.filter((XX => void 0 !== XX.Id)), this.renderers = eX.filter((XX => void 0 !== XX.onAfterRender)), this.receivers = eX.filter((XX => void 0 !== XX.onReceivedMessageFromServer)), this.writeAltVeto(eX), this.writeHooks(eX), this.writePubl … [truncated]
+         this.owners = yC, this.tickers = yC.filter((CC => void 0 !== CC.jc)), this.renderers = yC.filter((CC => void 0 !== CC.onAfterRender)), this.receivers = yC.filter((CC => void 0 !== CC.onReceivedMessageFromServer)), this.writeAltVeto(yC), this.writeHooks(yC), this.writePubl … [truncated]
```

#### 455. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4227` → after: `L4548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4548) · [Before (L4227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4227)

```diff
-           this.round(this.tickers, Ca), (0, Tf.e)(performance.now() - XX)
+           this.round(this.tickers, Pa), (0, Eo.d)(performance.now() - CC)
```

#### 456. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4238-L4239` → after: `L4559-L4560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4559-L4560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4559-L4560) · [Before (L4238-L4239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4238-L4239)

```diff
-         kf.k.frame(fX, GX.v.heading(CX, 0), GX.v.pitch(CX, 0), kf.i[XX]);
-         const aX = (0, Tf.k)(XX, fX);
+         to.l.frame(oC, QC.v.heading(lC, 0), QC.v.pitch(lC, 0), to.i[CC]);
+         const aC = (0, Eo.g)(CC, oC);
```

#### 457. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4243` → after: `L4564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4564) · [Before (L4243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4243)

```diff
-             (0, hf.c)().turnDamageIndicators(XX.cameraHeading), (0, hf.c)().turnSoundCues(XX.cameraHeading)
+             (0, ko.b)().turnDamageIndicators(CC.cameraHeading), (0, ko.b)().turnSoundCues(CC.cameraHeading)
```

#### 458. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4254` → after: `L4575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4575) · [Before (L4254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4254)

```diff
-           this.Wd(AX)
+           this.Pc(AC)
```

#### 459. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4256` → after: `L4577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4577) · [Before (L4256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4256)

```diff
-         this.showZoom(), this.items.flush(this.Wd), this.writePromptWatch(), this.writeCustomButtons();
+         this.showZoom(), this.items.flush(this.Pc), this.writePromptWatch(), this.writeCustomButtons();
```

#### 460. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4258` → after: `L4579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4579) · [Before (L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4258)

```diff
-         this.ticks = 0, (0, Tf.h)(nX, XX, aX, this.Wd)
+         this.ticks = 0, (0, Eo.f)(PC, CC, aC, this.Pc)
```

#### 461. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4271` → after: `L4592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4592) · [Before (L4271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4271)

```diff
-         0 === fX || null === aX || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, GX.ye)(aX, 0, fX);
+         0 === oC || null === aC || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, QC.ve)(aC, 0, oC);
```

#### 462. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4278` → after: `L4599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4599) · [Before (L4278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4278)

```diff
-         if (XX === GX.hc.Director) try {
+         if (CC === QC.ac.Director) try {
```

#### 463. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4281` → after: `L4602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4602) · [Before (L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4281)

```diff
-           return this.Wd(LX), GX.qb.None
+           return this.Pc(vC), QC.jb.None
```

#### 464. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4283` → after: `L4604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4604) · [Before (L4283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4283)

```diff
-         if (!this.sessionLive || void 0 !== this.fault) return XX === GX.hc.AltVeto ? GX.m.Allow : 0;
+         if (!this.sessionLive || void 0 !== this.fault) return CC === QC.ac.AltVeto ? QC.l.Allow : 0;
```

#### 465. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4287` → after: `L4608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4608) · [Before (L4287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4287)

```diff
-           throw (0, PX.f)(LX) && (this.fault = LX), LX
+           throw (0, kC.g)(vC) && (this.fault = vC), vC
```

#### 466. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4300-L4301` → after: `L4621-L4622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4621-L4622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4621-L4622) · [Before (L4300-L4301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4300-L4301)

```diff
-           case GX.hc.AltVeto:
-           case GX.hc.AltAction: {
+           case QC.ac.AltVeto:
+           case QC.ac.AltAction: {
```

#### 467. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4306` → after: `L4627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4627) · [Before (L4306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4306)

```diff
-             if (XX === GX.hc.AltAction) return this.first((XX => {
+             if (CC === QC.ac.AltAction) return this.first((CC => {
```

#### 468. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4314` → after: `L4635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4635) · [Before (L4314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4314)

```diff
-             return "preventAction" === eX ? GX.m.Prevent : "preventPlacement" === eX ? GX.m.PreventPlacement : GX.m.Allow
+             return "preventAction" === yC ? QC.l.Prevent : "preventPlacement" === yC ? QC.l.PreventPlacement : QC.l.Allow
```

#### 469. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4316` → after: `L4637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4637) · [Before (L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4316)

```diff
-           case GX.hc.Click: {
+           case QC.ac.Click: {
```

#### 470. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4318-L4319` → after: `L4639-L4640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4639-L4640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4639-L4640) · [Before (L4318-L4319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4318-L4319)

```diff
-               cX = 0 !== (XX & GX.U.Alt),
-               dX = 0 !== (XX & GX.U.HasPos),
+               bC = 0 !== (CC & QC.X.Alt),
+               cC = 0 !== (CC & QC.X.HasPos),
```

#### 471. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4323` → after: `L4644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4644) · [Before (L4323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4323)

```diff
-               QX = 0 !== (XX & GX.U.Up),
+               XC = 0 !== (CC & QC.X.Up),
```

#### 472. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4325` → after: `L4646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4646) · [Before (L4325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4325)

```diff
-             if (0 === (XX & GX.U.AttackOnly) && this.first((XX => {
+             if (0 === (CC & QC.X.AttackOnly) && this.first((CC => {
```

#### 473. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4338` → after: `L4659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4659) · [Before (L4338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4338)

```diff
-           case GX.hc.ChangeBlock: {
+           case QC.ac.ChangeBlock: {
```

#### 474. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4346` → after: `L4667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4667) · [Before (L4346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4346)

```diff
-           case GX.hc.DropItem: {
+           case QC.ac.DropItem: {
```

#### 475. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4354` → after: `L4675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4675) · [Before (L4354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4354)

```diff
-             return this.onError(new Error(`Unknown game call kind ${XX}`)), 0
+             return this.onError(new Error(`Unknown game call kind ${CC}`)), 0
```

#### 476. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4358` → after: `L4679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4679) · [Before (L4358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4358)

```diff
-         const oX = aX === GX.Xc ? null : Of.decode(this.api.eventBytes(nX, Math.min(aX, AX)));
+         const KC = aC === QC.Qc ? null : No.decode(this.api.eventBytes(PC, Math.min(aC, AC)));
```

#### 477. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4360-L4362` → after: `L4681-L4683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4681-L4683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4681-L4683) · [Before (L4360-L4362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4360-L4362)

```diff
-           cR: [XX, RX, CX],
-           dR: fX,
-           hR: oX
+           co: [CC, DC, lC],
+           ho: oC,
+           ko: KC
```

#### 478. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4370` → after: `L4691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4691) · [Before (L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4370)

```diff
-         })), this.ed("blockChangeRefused", null), this.ed("EditBoard", {
+         })), this.zb("blockChangeRefused", null), this.zb("EditBoard", {
```

#### 479. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4372` → after: `L4693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4693) · [Before (L4372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4372)

```diff
-         }), this.ed("EditCodeBlock", {
+         }), this.zb("EditCodeBlock", {
```

#### 480. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4378` → after: `L4699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4699) · [Before (L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4378)

```diff
-         XX === GX.Cc.ChestOpened ? this.items.chestOpened(CX, fX, aX) : XX !== GX.Cc.Synced && XX !== GX.Cc.ChestClosed && XX !== GX.Cc.ChestRefreshed || this.items.touch(), this.guard((() => {
+         CC === QC.tc.ChestOpened ? this.items.chestOpened(lC, oC, aC) : CC !== QC.tc.Synced && CC !== QC.tc.ChestClosed && CC !== QC.tc.ChestRefreshed || this.items.touch(), this.guard((() => {
```

#### 481. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4381-L4382` → after: `L4702-L4703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4702-L4703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4702-L4703) · [Before (L4381-L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4381-L4382)

```diff
-               case GX.Cc.Synced:
-                 AX.j.ed("syncedInvenFromServer");
+               case QC.tc.Synced:
+                 AC.h.zb("syncedInvenFromServer");
```

#### 482. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4384-L4386` → after: `L4705-L4707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4705-L4707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4705-L4707) · [Before (L4384-L4386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4384-L4386)

```diff
-               case GX.Cc.ChestOpened:
-               case GX.Cc.ChestClosed:
-                 AX.j.ed("chestToggleFromServer", XX === GX.Cc.ChestOpened, !0);
+               case QC.tc.ChestOpened:
+               case QC.tc.ChestClosed:
+                 AC.h.zb("chestToggleFromServer", CC === QC.tc.ChestOpened, !0);
```

#### 483. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4388-L4389` → after: `L4709-L4710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4709-L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4709-L4710) · [Before (L4388-L4389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4388-L4389)

```diff
-               case GX.Cc.ChestRefreshed:
-                 AX.j.ed("chestRefreshedFromServer");
+               case QC.tc.ChestRefreshed:
+                 AC.h.zb("chestRefreshedFromServer");
```

#### 484. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4391-L4393` → after: `L4712-L4714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4712-L4714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4712-L4714) · [Before (L4391-L4393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4391-L4393)

```diff
-               case GX.Cc.EnchantingTable:
-                 AX.j.ed("enchantingTable", {
-                   eo: fX,
+               case QC.tc.EnchantingTable:
+                 AC.h.zb("enchantingTable", {
+                   xK: oC,
```

#### 485. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4397-L4398` → after: `L4718-L4719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4718-L4719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4718-L4719) · [Before (L4397-L4398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4397-L4398)

```diff
-               case GX.Cc.HotbarRequest:
-                 AX.j.ed("setSelectedInventorySlotI", RX, !0);
+               case QC.tc.HotbarRequest:
+                 AC.h.zb("setSelectedInventorySlotI", DC, !0);
```

#### 486. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4400-L4401` → after: `L4721-L4722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4721-L4722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4721-L4722) · [Before (L4400-L4401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4400-L4401)

```diff
-               case GX.Cc.Scrolled:
-                 AX.j.ed("ScrollInventorySlot", RX);
+               case QC.tc.Scrolled:
+                 AC.h.zb("ScrollInventorySlot", DC);
```

#### 487. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4403-L4404` → after: `L4724-L4725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4724-L4725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4724-L4725) · [Before (L4403-L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4403-L4404)

```diff
-               case GX.Cc.NumberKey:
-                 AX.j.ed("numkeyPressed", RX + 1);
+               case QC.tc.NumberKey:
+                 AC.h.zb("numkeyPressed", DC + 1);
```

#### 488. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4406-L4407` → after: `L4727-L4728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4727-L4728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4727-L4728) · [Before (L4406-L4407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4406-L4407)

```diff
-               case GX.Cc.DropRequested:
-                 AX.j.ed("DropInvenItem", 0 !== RX);
+               case QC.tc.DropRequested:
+                 AC.h.zb("DropInvenItem", 0 !== DC);
```

#### 489. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4410` → after: `L4731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4731) · [Before (L4410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4410)

```diff
-                 throw new PX.b(`InventoryEvent of no kind: what ${XX}`)
+                 throw new kC.d(`InventoryEvent of no kind: what ${CC}`)
```

#### 490. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4419` → after: `L4740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4740) · [Before (L4419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4419)

```diff
-         this.ed("shotPlayer", {
+         this.zb("shotPlayer", {
```

#### 491. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4427-L4429` → after: `L4748-L4750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4748-L4750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4748-L4750) · [Before (L4427-L4429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4427-L4429)

```diff
-         this.ed("closeShopOnDamaged", null), this.guard((() => {
-           AX.j.ed("damagedByOtherPlayer", {
-             ja: null,
+         this.zb("closeShopOnDamaged", null), this.guard((() => {
+           AC.h.zb("damagedByOtherPlayer", {
+             ro: null,
```

#### 492. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4431` → after: `L4752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4752) · [Before (L4431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4431)

```diff
-             ka: XX
+             ca: CC
```

#### 493. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4437-L4438` → after: `L4758-L4759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4758-L4759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4758-L4759) · [Before (L4437-L4438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4437-L4438)

```diff
-           AX.j.ed("yourAttackHit", {
-             MR: fX,
+           AC.h.zb("yourAttackHit", {
+             OP: oC,
```

#### 494. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4445` → after: `L4766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4766) · [Before (L4445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4445)

```diff
-         this.localPhysicsType = XX, this.ed("PlayerPhysicsTypeUpdate", XX)
+         this.localPhysicsType = CC, this.zb("PlayerPhysicsTypeUpdate", CC)
```

#### 495. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4449` → after: `L4770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4770) · [Before (L4449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4449)

```diff
-           XX === hX.Gd.UPDATE ? (0, FX.j)(RX, {
+           CC === hC.Id.UPDATE ? (0, dC.f)(DC, {
```

#### 496. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4454` → after: `L4775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4775) · [Before (L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4454)

```diff
-           }) : UX.b.remove(RX)
+           }) : TC.e.remove(DC)
```

#### 497. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4461` → after: `L4782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4782) · [Before (L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4461)

```diff
-         this.ed("showBottomMessage", {
+         this.zb("showBottomMessage", {
```

#### 498. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4468` → after: `L4789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4789) · [Before (L4468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4468)

```diff
-         this.ed("showBottomMessage", sf.e)
+         this.zb("showBottomMessage", Yo.d)
```

#### 499. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4472` → after: `L4793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4793) · [Before (L4472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4472)

```diff
-         !this.zoomUnshown || XX && this.zoomHeld || (this.zoomUnshown = !1, this.ed("cameraZoomSet", this.zoom)), this.zoomHeld = XX
+         !this.zoomUnshown || CC && this.zoomHeld || (this.zoomUnshown = !1, this.zb("cameraZoomSet", this.zoom)), this.zoomHeld = CC
```

#### 500. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4477-L4481` → after: `L4798-L4802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4798-L4802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4798-L4802) · [Before (L4477-L4481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4477-L4481)

```diff
-             ja: RX,
-             Sa: CX
-           } = (0, xf.b)(yf.p, XX);
-           AX.j.ed("damagedByOtherPlayer", {
-             ja: RX,
+             ro: DC,
+             yo: lC
+           } = (0, eo.e)(qo.s, CC);
+           AC.h.zb("damagedByOtherPlayer", {
+             ro: DC,
```

#### 501. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4502` → after: `L4823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4823) · [Before (L4502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4502)

```diff
-                   mode: GX.le.All,
+                   mode: QC._d.All,
```

#### 502. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4506-L4507` → after: `L4827-L4828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4827-L4828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4827-L4828) · [Before (L4506-L4507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4506-L4507)

```diff
-               } return fX ? CX.size > GX.Oc ? {
-               mode: GX.le.All,
+               } return oC ? lC.size > QC.Gc ? {
+               mode: QC._d.All,
```

#### 503. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4510` → after: `L4831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4831) · [Before (L4510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4510)

```diff
-               mode: GX.le.Filter,
+               mode: QC._d.Filter,
```

#### 504. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4513` → after: `L4834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4834) · [Before (L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4513)

```diff
-               mode: GX.le.Off,
+               mode: QC._d.Off,
```

#### 505. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4519` → after: `L4840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4840) · [Before (L4519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4519)

```diff
-             mode: GX.le.All,
+             mode: QC._d.All,
```

#### 506. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4523` → after: `L4844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4844) · [Before (L4523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4523)

```diff
-         if (CX.mode === GX.le.Off && !this.vetoSet) return;
+         if (lC.mode === QC._d.Off && !this.vetoSet) return;
```

#### 507. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4525` → after: `L4846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4846) · [Before (L4525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4525)

```diff
-         (0, GX.Uf)(RX, 0, CX.mode, CX.roots.length, fX) ? this.vetoSet = CX.mode !== GX.le.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
+         (0, QC.Nf)(DC, 0, lC.mode, lC.roots.length, oC) ? this.vetoSet = lC.mode !== QC._d.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
```

#### 508. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4538` → after: `L4859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4859) · [Before (L4538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4538)

```diff
-           for (const CX of XX) CX.onPlayerAltAction && (RX |= 1 << GX.hc.AltAction), (CX.onPlayerClick || CX.onPlayerClickUp || CX.onPlayerAttackEntity) && (RX |= 1 << GX.hc.Click), CX.onPlayerChangeBlock && (RX |= 1 << GX.hc.ChangeBlock), CX.onPlayerDropItem && (RX |= 1 << GX.hc … [truncated]
+           for (const lC of CC) lC.onPlayerAltAction && (DC |= 1 << QC.ac.AltAction), (lC.onPlayerClick || lC.onPlayerClickUp || lC.onPlayerAttackEntity) && (DC |= 1 << QC.ac.Click), lC.onPlayerChangeBlock && (DC |= 1 << QC.ac.ChangeBlock), lC.onPlayerDropItem && (DC |= 1 << QC.ac … [truncated]
```

#### 509. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4541` → after: `L4862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4862) · [Before (L4541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4541)

```diff
-         (0 !== CX || this.hooksSet) && ((0, GX.ag)(RX, 0, CX) ? this.hooksSet = 0 !== CX : this.onError(new Error("SetHooks didn't fit the command ring")))
+         (0 !== lC || this.hooksSet) && ((0, QC.Sf)(DC, 0, lC) ? this.hooksSet = 0 !== lC : this.onError(new Error("SetHooks didn't fit the command ring")))
```

#### 510. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4550` → after: `L4871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4871) · [Before (L4550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4550)

```diff
-         RX !== this.promptWatchSent && XX && !this.stopped() && (0, GX.yg)(XX, 0, rf[RX]) && (this.promptWatchSent = RX)
+         DC !== this.promptWatchSent && CC && !this.stopped() && (0, QC.lg)(CC, 0, la[DC]) && (this.promptWatchSent = DC)
```

#### 511. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4554` → after: `L4875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4875) · [Before (L4554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4554)

```diff
-         RX && XX !== this.writtenPublicLobby && ((0, GX.gg)(RX, 0, XX ? 1 : 0) ? this.writtenPublicLobby = XX : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
+         DC && CC !== this.writtenPublicLobby && ((0, QC.$f)(DC, 0, CC ? 1 : 0) ? this.writtenPublicLobby = CC : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
```

#### 512. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4558` → after: `L4879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4879) · [Before (L4558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4558)

```diff
-         RX && ((0, GX.bg)(RX, 0, null === XX ? 0 : 1, null === XX ? Ef : gf.encode(XX)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
+         DC && ((0, QC.Vf)(DC, 0, null === CC ? 0 : 1, null === CC ? Ca : po.encode(CC)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
```

#### 513. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4568` → after: `L4889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4889) · [Before (L4568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4568)

```diff
-             this.Wd(CX)
+             this.Pc(lC)
```

#### 514. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4574` → after: `L4895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4895) · [Before (L4574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4574)

```diff
-           AX.j.ed(XX, RX)
+           AC.h.zb(CC, DC)
```

#### 515. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4581` → after: `L4902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4902) · [Before (L4581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4581)

```diff
-           this.Wd(XX)
+           this.Pc(CC)
```

#### 516. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4588` → after: `L4909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4909) · [Before (L4588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4588)

```diff
-           this.Wd(XX)
+           this.Pc(CC)
```

#### 517. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4593` → after: `L4914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4914) · [Before (L4593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4593)

```diff
-         this.sessionLive = !1, this.localPhysicsType = JX.p.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
+         this.sessionLive = !1, this.localPhysicsType = SC.k.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
```

#### 518. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4623` → after: `L4944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4944) · [Before (L4623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4623)

```diff
-         void 0 !== RX && this.Wd(RX)
+         void 0 !== DC && this.Pc(DC)
```

#### 519. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4633` → after: `L4954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4954) · [Before (L4633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4633)

```diff
-             CX ? this.onError(aX) : this.Wd(aX)
+             lC ? this.onError(aC) : this.Pc(aC)
```

#### 520. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4641` → after: `L4962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4962) · [Before (L4641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4641)

```diff
-           this.Wd(RX)
+           this.Pc(DC)
```

#### 521. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4647` → after: `L4968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4968) · [Before (L4647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4647)

```diff
-       return XX === GX.Zc ? null : String(XX)
+       return CC === QC.Tc ? null : String(CC)
```

#### 522. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4651` → after: `L4972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4972) · [Before (L4651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4651)

```diff
-       XX.Id(hX.zd)
+       CC.jc(hC.Cd)
```

#### 523. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4675-L4678` → after: `L4996-L5000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4996-L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4996-L5000) · [Before (L4675-L4678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4675-L4678)

```diff
-     var na = CX(37849),
-       Aa = CX(5599),
-       oa = CX(37839),
-       ia = CX(37877);
+     var La = lC(38491),
+       va = lC(5990),
+       ba = lC(38527),
+       ca = lC(38480),
+       ha = lC(38521);
```

#### 524. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4682` → after: `L5004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5004) · [Before (L4682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4682)

```diff
-           src: [...(0, oa.u)(XX).src],
+           src: [...(0, ca.y)(CC).src],
```

#### 525. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4687` → after: `L5009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5009) · [Before (L4687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4687)

```diff
-       return RX.load = () => (RX._preload = !0, (0, ia.e)(XX), CX()), RX
+       return DC.load = () => (DC._preload = !0, (0, ha.d)(CC), lC()), DC
```

#### 526. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4715-L4716` → after: `L5040-L5041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5040-L5041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5040-L5041) · [Before (L4715-L4716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4715-L4716)

```diff
-     var Pa = CX(38104),
-       Ga = CX(40858);
+     var ia = lC(38728),
+       Xa = lC(41330);
```

#### 527. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4725` → after: `L5050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5050) · [Before (L4725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4725)

```diff
-       return ea ??= new Ga.e(new Pa.h(ba)), ea
+       return Ea ??= new Xa.b(new ia.h(xa)), Ea
```

#### 528. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4734` → after: `L5059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5059) · [Before (L4734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4734)

```diff
-       fX.d.get("scriptedCameraFacing") !== XX && fX.d.set({
+       oC.e.get("scriptedCameraFacing") !== CC && oC.e.set({
```

#### 529. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4738-L4743` → after: `L5063-L5068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5063-L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5063-L5068) · [Before (L4738-L4743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4738-L4743)

```diff
-     var ja = CX(5786),
-       Sa = CX(5745),
-       za = CX(40894),
-       Wa = CX(43047),
-       Za = CX(4511);
-     const Ja = Object.entries(GX.fc).reduce(((XX, RX) => {
+     var ja = lC(10813),
+       Sa = lC(10749),
+       Ba = lC(41366),
+       sa = lC(43386),
+       Za = lC(4738);
+     const Ua = Object.entries(QC.Zb).reduce(((CC, DC) => {
```

#### 530. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4750` → after: `L5075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5075) · [Before (L4750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4750)

```diff
-       return 0 !== ((null !== (CX = XX.itemFlags[RX]) && void 0 !== CX ? CX : 0) & GX.Fc.Stackable)
+       return 0 !== ((null !== (lC = CC.itemFlags[DC]) && void 0 !== lC ? lC : 0) & QC.xc.Stackable)
```

#### 531. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4764` → after: `L5089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5089) · [Before (L4764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4764)

```diff
-           return CX === GX.Jc ? void 0 : CX
+           return lC === QC.Cc ? void 0 : lC
```

#### 532. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4768` → after: `L5093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5093) · [Before (L4768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4768)

```diff
-           const fX = null !== (CX = XX.itemHarvests[RX]) && void 0 !== CX ? CX : 0;
+           const oC = null !== (lC = CC.itemHarvests[DC]) && void 0 !== lC ? lC : 0;
```

#### 533. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4773-L4774` → after: `L5098-L5099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5098-L5099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5098-L5099) · [Before (L4773-L4774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4773-L4774)

```diff
-           const aX = null !== (CX = XX.itemLevels[RX]) && void 0 !== CX ? CX : GX.Jc;
-           return aX !== GX.Jc ? aX : null !== (fX = (0, Qf.harvestsNullLevelOf)(RX)) && void 0 !== fX ? fX : void 0
+           const aC = null !== (lC = CC.itemLevels[DC]) && void 0 !== lC ? lC : QC.Cc;
+           return aC !== QC.Cc ? aC : null !== (oC = (0, Ro.harvestsNullLevelOf)(DC)) && void 0 !== oC ? oC : void 0
```

#### 534. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4795` → after: `L5120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5120) · [Before (L4795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4795)

```diff
-           if (void 0 === RX) throw new Error(`No item is named ${XX}, an item's root`);
+           if (void 0 === DC) throw new Error(`No item is named ${CC}, an item's root`);
```

#### 535. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4806-L4813` → after: `L5131-L5138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5131-L5138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5131-L5138) · [Before (L4806-L4813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4806-L4813)

```diff
-           blockFlags: Ma(aX, GX.G.BYTES, GX.G.flags),
-           blockHarvestTypes: Ma(aX, GX.G.BYTES, GX.G.harvestType),
-           blockHarvestLevels: Ma(aX, GX.G.BYTES, GX.G.harvestLevel),
-           blockAttachedTops: Ua(aX, GX.G.BYTES, GX.G.attachedTop),
-           itemFlags: Ma(nX, GX.Ic.BYTES, GX.Ic.flags),
-           itemHarvests: Ma(nX, GX.Ic.BYTES, GX.Ic.harvests),
-           itemLevels: Ma(nX, GX.Ic.BYTES, GX.Ic.level)
-         }, (0, Za.m)(Object.freeze(fX)), (0, Wa.f)()
+           blockFlags: Ia(aC, QC.B.BYTES, QC.B.flags),
+           blockHarvestTypes: Ia(aC, QC.B.BYTES, QC.B.harvestType),
+           blockHarvestLevels: Ia(aC, QC.B.BYTES, QC.B.harvestLevel),
+           blockAttachedTops: ea(aC, QC.B.BYTES, QC.B.attachedTop),
+           itemFlags: Ia(PC, QC.Ac.BYTES, QC.Ac.flags),
+           itemHarvests: Ia(PC, QC.Ac.BYTES, QC.Ac.harvests),
+           itemLevels: Ia(PC, QC.Ac.BYTES, QC.Ac.level)
+         }, (0, Za.l)(Object.freeze(oC)), (0, sa.c)()
```

#### 536. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4816-L4818` → after: `L5141-L5143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5141-L5143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5141-L5143) · [Before (L4816-L4818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4816-L4818)

```diff
-         if ("number" === typeof XX) return void 0 === (0, Za.h)(XX) ? void 0 : XX;
-         const RX = (0, Za.e)(XX);
-         return void 0 === RX && Ba.test(XX) ? void 0 === (0, Za.h)(+XX) ? void 0 : +XX : RX
+         if ("number" === typeof CC) return void 0 === (0, Za.g)(CC) ? void 0 : CC;
+         const DC = (0, Za.c)(CC);
+         return void 0 === DC && da.test(CC) ? void 0 === (0, Za.g)(+CC) ? void 0 : +CC : DC
```

#### 537. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4821` → after: `L5146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5146) · [Before (L4821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4821)

```diff
-         if (!XX || XX === ja.d) return ja.e;
+         if (!CC || CC === ja.c) return ja.e;
```

#### 538. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4823` → after: `L5148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5148) · [Before (L4823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4823)

```diff
-         if (void 0 === RX) throw new Error(`Item ${XX} not found in registry`);
+         if (void 0 === DC) throw new Error(`Item ${CC} not found in registry`);
```

#### 539. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4827` → after: `L5152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5152) · [Before (L4827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4827)

```diff
-         return 0 !== XX && void 0 !== (0, Za.h)(XX) ? this.metaOf(XX).rootId : XX
+         return 0 !== CC && void 0 !== (0, Za.g)(CC) ? this.metaOf(CC).rootId : CC
```

#### 540. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4830` → after: `L5155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5155) · [Before (L4830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4830)

```diff
-         return this.metas[XX] ??= (0, Sa.k)((0, Za.h)(XX), XX, this.rootIdOf, (0, Qf.rootMetaDescOf)(XX))
+         return this.metas[CC] ??= (0, Sa.g)((0, Za.g)(CC), CC, this.rootIdOf, (0, Ro.rootMetaDescOf)(CC))
```

#### 541. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4833` → after: `L5158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5158) · [Before (L4833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4833)

```diff
-         if (!XX || XX === ja.d) return 0;
+         if (!CC || CC === ja.c) return 0;
```

#### 542. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4835` → after: `L5160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5160) · [Before (L4835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4835)

```diff
-         if (void 0 === RX) throw new Error(`Invalid block name. You sent ${XX}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
+         if (void 0 === DC) throw new Error(`Invalid block name. You sent ${CC}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
```

#### 543. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4839` → after: `L5164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5164) · [Before (L4839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4839)

```diff
-         if (!XX || XX === ja.d) return ja.d;
+         if (!CC || CC === ja.c) return ja.c;
```

#### 544. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4841-L4842` → after: `L5166-L5167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5166-L5167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5166-L5167) · [Before (L4841-L4842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4841-L4842)

```diff
-         if (void 0 === RX) throw new Error(`Item ${XX} not found in registry`);
-         return (0, Za.h)(RX)
+         if (void 0 === DC) throw new Error(`Item ${CC} not found in registry`);
+         return (0, Za.g)(DC)
```

#### 545. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4846` → after: `L5171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5171) · [Before (L4846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4846)

```diff
-         if (XX === ja.d) return 0;
+         if (CC === ja.c) return 0;
```

#### 546. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4850-L4851` → after: `L5175-L5176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5175-L5176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5175-L5176) · [Before (L4850-L4851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4850-L4851)

```diff
-             fX = RX > 0 ? (0, Za.e)(XX.slice(0, RX)) : void 0;
-           CX = void 0 !== fX && this.isBlockId(fX) && (0, Qf.rootMetaDescOf)(fX) === XX ? fX : void 0
+             oC = DC > 0 ? (0, Za.c)(CC.slice(0, DC)) : void 0;
+           lC = void 0 !== oC && this.isBlockId(oC) && (0, Ro.rootMetaDescOf)(oC) === CC ? oC : void 0
```

#### 547. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4854` → after: `L5179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5179) · [Before (L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4854)

```diff
-         if (!RX) throw new Error(`Invalid block name. You sent ${XX}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
+         if (!DC) throw new Error(`Invalid block name. You sent ${CC}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
```

#### 548. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4861` → after: `L5186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5186) · [Before (L4861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4861)

```diff
-         return 0 !== XX && (0, Za.h)(XX) || ja.d
+         return 0 !== CC && (0, Za.g)(CC) || ja.c
```

#### 549. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4869` → after: `L5194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5194) · [Before (L4869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4869)

```diff
-           name: (0, Za.h)(RX),
+           name: (0, Za.g)(DC),
```

#### 550. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4881` → after: `L5206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5206) · [Before (L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4881)

```diff
-             fX = this.options.get((0, za.g)(CX, RX));
+             oC = this.options.get((0, Ba.d)(lC, DC));
```

#### 551. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4895-L4896` → after: `L5220-L5221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5220-L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5220-L5221) · [Before (L4895-L4896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4895-L4896)

```diff
-           throw new Error(`ClientApi.${XX} is not available yet in the wasm client (${RX})`)
-         }(`getItemStat("${XX}")`, `a table of the stat: the wasm client answers ${Object.keys(Va).join(", ")}`), RX
+           throw new Error(`ClientApi.${CC} is not available yet in the wasm client (${DC})`)
+         }(`getItemStat("${CC}")`, `a table of the stat: the wasm client answers ${Object.keys(Ma).join(", ")}`), DC
```

#### 552. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4901` → after: `L5226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5226) · [Before (L4901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4901)

```diff
-         return null !== aX && void 0 !== aX || "displayName" !== RX ? aX : this.getItemName(XX)
+         return null !== aC && void 0 !== aC || "displayName" !== DC ? aC : this.getItemName(CC)
```

#### 553. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4907` → after: `L5232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5232) · [Before (L4907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4907)

```diff
-         return this.getClientOption(`${XX}GunStats`)
+         return this.getClientOption(`${CC}GunStats`)
```

#### 554. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4914` → after: `L5239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5239) · [Before (L4914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4914)

```diff
-         return 0 !== ((null !== (RX = this.props.blockFlags[XX]) && void 0 !== RX ? RX : 0) & GX.D.Solid)
+         return 0 !== ((null !== (DC = this.props.blockFlags[CC]) && void 0 !== DC ? DC : 0) & QC.z.Solid)
```

#### 555. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4921` → after: `L5246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5246) · [Before (L4921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4921)

```diff
-         return 0 !== ((null !== (RX = this.props.blockFlags[XX]) && void 0 !== RX ? RX : 0) & GX.D.Fluid)
+         return 0 !== ((null !== (DC = this.props.blockFlags[CC]) && void 0 !== DC ? DC : 0) & QC.z.Fluid)
```

#### 556. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4925` → after: `L5250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5250) · [Before (L4925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4925)

```diff
-         return 0 !== ((null !== (RX = this.props.blockFlags[XX]) && void 0 !== RX ? RX : 0) & GX.D.PlaceOver)
+         return 0 !== ((null !== (DC = this.props.blockFlags[CC]) && void 0 !== DC ? DC : 0) & QC.z.PlaceOver)
```

#### 557. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4929` → after: `L5254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5254) · [Before (L4929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4929)

```diff
-         return null !== (RX = this.props.blockAttachedTops[XX]) && void 0 !== RX ? RX : 0
+         return null !== (DC = this.props.blockAttachedTops[CC]) && void 0 !== DC ? DC : 0
```

#### 558. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4946-L4948` → after: `L5271-L5273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5271-L5273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5271-L5273) · [Before (L4946-L4948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4946-L4948)

```diff
-               for (let XX = 0; XX + GX.Xd.BYTES <= nX; XX += GX.Xd.BYTES) oX.push(Object.freeze({
-                 item: RX.nameOfId(GX.Xd.item(AX, XX)),
-                 amt: GX.Xd.amount(AX, XX)
+               for (let CC = 0; CC + QC.Jd.BYTES <= PC; CC += QC.Jd.BYTES) KC.push(Object.freeze({
+                 item: DC.nameOfId(QC.Jd.item(AC, CC)),
+                 amt: QC.Jd.amount(AC, CC)
```

#### 559. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4968-L4974` → after: `L5293-L5299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5293-L5299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5293-L5299) · [Before (L4968-L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4968-L4974)

```diff
-     var ka = CX(42766),
-       ma = CX(38419),
-       va = CX(38402),
-       Ka = CX(38409),
-       qa = CX(38018),
-       la = CX(42870),
-       Ya = CX(54978);
+     var Ja = lC(38282),
+       Oa = lC(39004),
+       Va = lC(35934),
+       Ha = lC(10340),
+       Wa = lC(38638),
+       ma = lC(43212),
+       fa = lC(52453);
```

#### 560. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4982` → after: `L5307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5307) · [Before (L4982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4982)

```diff
-       return RX.byteLength < hX.Ec ? RX : RX.subarray(0, hX.Ec - 1)
+       return DC.byteLength < hC.Gc ? DC : DC.subarray(0, hC.Gc - 1)
```

#### 561. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4990` → after: `L5315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5315) · [Before (L4990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4990)

```diff
-         this.keyframesVersion = Da, this.reloadFrom = null !== (XX = null === (RX = this.view()) || void 0 === RX ? void 0 : RX.version) && void 0 !== XX ? XX : Da
+         this.keyframesVersion = Ga, this.reloadFrom = null !== (CC = null === (DC = this.view()) || void 0 === DC ? void 0 : DC.version) && void 0 !== CC ? CC : Ga
```

#### 562. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4993` → after: `L5318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5318) · [Before (L4993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4993)

```diff
-         const RX = 1 === this.deps.core.SnX(XX);
+         const DC = 1 === this.deps.core.XAC(CC);
```

#### 563. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5014` → after: `L5339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5339) · [Before (L5014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5014)

```diff
-         this.deps.replay.setCameraMode(Ya.c.indexOf(XX))
+         this.deps.replay.setCameraMode(fa.b.indexOf(CC))
```

#### 564. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5020-L5021` → after: `L5345-L5346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5345-L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5345-L5346) · [Before (L5020-L5021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5020-L5021)

```diff
-         const CX = new DataView(this.deps.buffer(), RX, GX.Pd.BYTES),
-           fX = GX.Pd.version(CX, 0),
+         const lC = new DataView(this.deps.buffer(), DC, QC.Cd.BYTES),
+           oC = QC.Cd.version(lC, 0),
```

#### 565. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5024` → after: `L5349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5349) · [Before (L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5024)

```diff
-         const nX = GX.Pd.markIn(CX, 0),
+         const PC = QC.Cd.markIn(lC, 0),
```

#### 566. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5027-L5032` → after: `L5352-L5357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5352-L5357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5352-L5357) · [Before (L5027-L5032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5027-L5032)

```diff
-             state: GX.Pd.state(CX, 0),
-             cameraMode: null !== (XX = Ya.c[GX.Pd.cameraMode(CX, 0)]) && void 0 !== XX ? XX : "recording",
-             Id: GX.Pd.Id(CX, 0),
-             totalTicks: GX.Pd.totalTicks(CX, 0),
-             speed: GX.Pd.speed(CX, 0),
-             mark: nX === GX.Od ? null : {
+             state: QC.Cd.state(lC, 0),
+             cameraMode: null !== (CC = fa.b[QC.Cd.cameraMode(lC, 0)]) && void 0 !== CC ? CC : "recording",
+             jc: QC.Cd.jc(lC, 0),
+             totalTicks: QC.Cd.totalTicks(lC, 0),
+             speed: QC.Cd.speed(lC, 0),
+             mark: PC === QC.zd ? null : {
```

#### 567. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5034` → after: `L5359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5359) · [Before (L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5034)

```diff
-               outTick: GX.Pd.markOut(CX, 0)
+               outTick: QC.Cd.markOut(lC, 0)
```

#### 568. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5036` → after: `L5361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5361) · [Before (L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5036)

```diff
-             editVersion: GX.Pd.editVersion(CX, 0)
+             editVersion: QC.Cd.editVersion(lC, 0)
```

#### 569. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5049` → after: `L5374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5374) · [Before (L5049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5049)

```diff
-         } = this.deps, aX = fX.znX(), nX = fX.ob(), AX = [];
+         } = this.deps, aC = oC.CAC(), PC = oC.bi(), AC = [];
```

#### 570. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5051` → after: `L5376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5376) · [Before (L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5051)

```diff
-           const XX = new DataView(this.deps.buffer(), nX, aX * hX.oc);
+           const CC = new DataView(this.deps.buffer(), PC, aC * hC.rc);
```

#### 571. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5053` → after: `L5378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5378) · [Before (L5053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5053)

```diff
-             const CX = RX * hX.oc,
+             const lC = DC * hC.rc,
```

#### 572. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5056-L5059` → after: `L5381-L5384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5381-L5384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5381-L5384) · [Before (L5056-L5059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5056-L5059)

```diff
-               Id: XX.getUint32(CX + hX.Ac, !0),
-               position: [fX(hX.zc), fX(hX.zc + 8), fX(hX.zc + 16)],
-               direction: [fX(hX.rc), fX(hX.rc + 8), fX(hX.rc + 16)],
-               easing: [fX(hX.vc), fX(hX.vc + 8), fX(hX.vc + 16), fX(hX.vc + 24)]
+               jc: CC.getUint32(lC + hC.Dc, !0),
+               position: [oC(hC.Cc), oC(hC.Cc + 8), oC(hC.Cc + 16)],
+               direction: [oC(hC.vc), oC(hC.vc + 8), oC(hC.vc + 16)],
+               easing: [oC(hC.yc), oC(hC.yc + 8), oC(hC.yc + 16), oC(hC.yc + 24)]
```

#### 573. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5074` → after: `L5399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5399) · [Before (L5074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5074)

```diff
-         return this.deps.replay.setKeyframe(XX.Id, Float64Array.from([...XX.position, ...XX.direction, ...XX.easing]))
+         return this.deps.replay.setKeyframe(CC.jc, Float64Array.from([...CC.position, ...CC.direction, ...CC.easing]))
```

#### 574. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5084` → after: `L5409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5409) · [Before (L5084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5084)

```diff
-         return this.deps.replay.setMark(null !== (RX = null === XX || void 0 === XX ? void 0 : XX.inTick) && void 0 !== RX ? RX : -1, null !== (CX = null === XX || void 0 === XX ? void 0 : XX.outTick) && void 0 !== CX ? CX : -1)
+         return this.deps.replay.setMark(null !== (DC = null === CC || void 0 === CC ? void 0 : CC.inTick) && void 0 !== DC ? DC : -1, null !== (lC = null === CC || void 0 === CC ? void 0 : CC.outTick) && void 0 !== lC ? lC : -1)
```

#### 575. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5101` → after: `L5426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5426) · [Before (L5101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5101)

```diff
-         return null !== CX && (0, GX.If)(CX, 0, XX, null === RX ? Ia : wa.encode(RX))
+         return null !== lC && (0, QC.Df)(lC, 0, CC, null === DC ? ga : za.encode(DC))
```

#### 576. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5106` → after: `L5431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5431) · [Before (L5106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5106)

```diff
-         return null !== aX && (0, GX.Ef)(aX, 0, RX, CX, nX, wa.encode(XX))
+         return null !== aC && (0, QC.yf)(aC, 0, DC, lC, PC, za.encode(CC))
```

#### 577. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5110` → after: `L5435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5435) · [Before (L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5110)

```diff
-         return null !== aX && (0, GX.Mf)(aX, 0, XX, RX, Math.max(0, CX), wa.encode(fX))
+         return null !== aC && (0, QC.Ff)(aC, 0, CC, DC, Math.max(0, lC), za.encode(oC))
```

#### 578. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5118` → after: `L5443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5443) · [Before (L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5118)

```diff
-                 return XX + of.Eb + (null !== (CX = null === RX || void 0 === RX ? void 0 : RX.byteLength) && void 0 !== CX ? CX : 0)
+                 return CC + bo.Ab + (null !== (lC = null === DC || void 0 === DC ? void 0 : DC.byteLength) && void 0 !== lC ? lC : 0)
```

#### 579. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5125` → after: `L5450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5450) · [Before (L5125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5125)

```diff
-               fX.setUint16(aX, null !== (nX = null === AX || void 0 === AX ? void 0 : AX.byteLength) && void 0 !== nX ? nX : hX.Ec, !0), aX += of.Eb, null !== AX && (CX.set(AX, aX), aX += AX.byteLength)
+               oC.setUint16(aC, null !== (PC = null === AC || void 0 === AC ? void 0 : AC.byteLength) && void 0 !== PC ? PC : hC.Gc, !0), aC += bo.Ab, null !== AC && (lC.set(AC, aC), aC += AC.byteLength)
```

#### 580. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5129` → after: `L5454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5454) · [Before (L5129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5129)

```diff
-         return null !== nX && (0, GX.Gf)(nX, 0, null !== (fX = XX.id) && void 0 !== fX ? fX : GX._c, null !== (aX = RX.id) && void 0 !== aX ? aX : GX._c, AX)
+         return null !== PC && (0, QC.zf)(PC, 0, null !== (oC = CC.id) && void 0 !== oC ? oC : QC.Uc, null !== (aC = DC.id) && void 0 !== aC ? aC : QC.Uc, AC)
```

#### 581. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5140` → after: `L5465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5465) · [Before (L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5140)

```diff
-         this.deps.core.WnX()
+         this.deps.core.gPC()
```

#### 582. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5153` → after: `L5478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5478) · [Before (L5153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5153)

```diff
-         this.deps = XX, this.state = bf.c, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (RX = XX.now) && void 0 !== RX ? RX : () => performance.now()
+         this.deps = CC, this.state = Xo.c, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (DC = CC.now) && void 0 !== DC ? DC : () => performance.now()
```

#### 583. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5164` → after: `L5489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5489) · [Before (L5164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5164)

```diff
-         this.live && (this.viewerShown(!0 === (null === (RX = (CX = this.deps).viewerOpen) || void 0 === RX ? void 0 : RX.call(CX))), this.deps.client.recorderSession(XX, (0, Ya.f)()))
+         this.live && (this.viewerShown(!0 === (null === (DC = (lC = this.deps).viewerOpen) || void 0 === DC ? void 0 : DC.call(lC))), this.deps.client.recorderSession(CC, (0, fa.e)()))
```

#### 584. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5171` → after: `L5496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5496) · [Before (L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5171)

```diff
-         this.live && (this.state.recording || !0 !== (null === (XX = (RX = this.deps).viewerOpen) || void 0 === XX ? void 0 : XX.call(RX))) ? (this.releaseOptions(), this.deps.client.recorderControl(hX.Vc.ToggleRecording)) : this.deps.notify(Ka.b.closeViewerFirst)
+         this.live && (this.state.recording || !0 !== (null === (CC = (DC = this.deps).viewerOpen) || void 0 === CC ? void 0 : CC.call(DC))) ? (this.releaseOptions(), this.deps.client.recorderControl(hC.Xc.ToggleRecording)) : this.deps.notify(Ha.d.closeViewerFirst)
```

#### 585. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5174` → after: `L5499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5499) · [Before (L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5174)

```diff
-         this.live ? this.deps.client.recorderControl(hX.Vc.SaveClip) : this.deps.notify(Ka.b.clippingNotOn)
+         this.live ? this.deps.client.recorderControl(hC.Xc.SaveClip) : this.deps.notify(Ha.d.clippingNotOn)
```

#### 586. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5177` → after: `L5502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5502) · [Before (L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5177)

```diff
-         this.live && this.deps.client.recorderControl(XX ? hX.Vc.ViewerOpened : hX.Vc.ViewerClosed)
+         this.live && this.deps.client.recorderControl(CC ? hC.Xc.ViewerOpened : hC.Xc.ViewerClosed)
```

#### 587. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5200` → after: `L5525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5525) · [Before (L5200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5200)

```diff
-         this.deps.client.recorderOption(XX, void 0 === RX || null === RX ? null : null !== (CX = JSON.stringify(RX)) && void 0 !== CX ? CX : null)
+         this.deps.client.recorderOption(CC, void 0 === DC || null === DC ? null : null !== (lC = JSON.stringify(DC)) && void 0 !== lC ? lC : null)
```

#### 588. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5229` → after: `L5554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5554) · [Before (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5229)

```diff
-         } = this.deps, aX = Ka.b;
+         } = this.deps, aC = Ha.d;
```

#### 589. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5231` → after: `L5556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5556) · [Before (L5231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5231)

```diff
-           case hX.Rc.RecordingStarted:
+           case hC.Wc.RecordingStarted:
```

#### 590. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5238` → after: `L5563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5563) · [Before (L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5238)

```diff
-           case hX.Rc.RecordingStopped:
+           case hC.Wc.RecordingStopped:
```

#### 591. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5241` → after: `L5566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5566) · [Before (L5241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5241)

```diff
-           case hX.Rc.RecordingDiscarded:
+           case hC.Wc.RecordingDiscarded:
```

#### 592. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5244` → after: `L5569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5569) · [Before (L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5244)

```diff
-           case hX.Rc.RecordingTurnedOff:
+           case hC.Wc.RecordingTurnedOff:
```

#### 593. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5247` → after: `L5572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5572) · [Before (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5247)

```diff
-           case hX.Rc.LimitReached:
+           case hC.Wc.LimitReached:
```

#### 594. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5250` → after: `L5575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5575) · [Before (L5250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5250)

```diff
-           case hX.Rc.ClipSaved:
+           case hC.Wc.ClipSaved:
```

#### 595. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5253` → after: `L5578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5578) · [Before (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5253)

```diff
-           case hX.Rc.ClipEmpty:
+           case hC.Wc.ClipEmpty:
```

#### 596. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5256` → after: `L5581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5581) · [Before (L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5256)

```diff
-           case hX.Rc.ClippingNotOn:
+           case hC.Wc.ClippingNotOn:
```

#### 597. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5259` → after: `L5584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5584) · [Before (L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5259)

```diff
-           case hX.Rc.Disallowed:
+           case hC.Wc.Disallowed:
```

#### 598. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5262` → after: `L5587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5587) · [Before (L5262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5262)

```diff
-           case hX.Rc.ClippingOn:
+           case hC.Wc.ClippingOn:
```

#### 599. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5269` → after: `L5594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5594) · [Before (L5269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5269)

```diff
-           case hX.Rc.ClippingOff:
+           case hC.Wc.ClippingOff:
```

#### 600. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5276` → after: `L5601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5601) · [Before (L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5276)

```diff
-           case hX.Rc.ClipSettingsChanged:
+           case hC.Wc.ClipSettingsChanged:
```

#### 601. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5282` → after: `L5607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5607) · [Before (L5282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5282)

```diff
-           case hX.Rc.SaveBusy:
+           case hC.Wc.SaveBusy:
```

#### 602. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5285` → after: `L5610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5610) · [Before (L5285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5285)

```diff
-           case hX.Rc.CloseViewerFirst:
+           case hC.Wc.CloseViewerFirst:
```

#### 603. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5290` → after: `L5615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5615) · [Before (L5290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5290)

```diff
-         this.deps.download(RX), this.saveState(XX, "done"), this.deps.notify(XX === hX.gd.Clip ? Ka.b.clipSaved : Ka.b.recordingSaved)
+         this.deps.download(DC), this.saveState(CC, "done"), this.deps.notify(CC === hC.gd.Clip ? Ha.d.clipSaved : Ha.d.recordingSaved)
```

#### 604. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5293` → after: `L5618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5618) · [Before (L5293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5293)

```diff
-         this.saveState(XX, "failed"), this.deps.notify(XX === hX.gd.Clip ? Ka.b.clipFailed : Ka.b.recordingFailed)
+         this.saveState(CC, "failed"), this.deps.notify(CC === hC.gd.Clip ? Ha.d.clipFailed : Ha.d.recordingFailed)
```

#### 605. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5318` → after: `L5643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5643) · [Before (L5318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5318)

```diff
-         if (RX + of.Eb > CX) return null;
+         if (DC + bo.Ab > lC) return null;
```

#### 606. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5320` → after: `L5645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5645) · [Before (L5320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5320)

```diff
-         if (RX += of.Eb, fX !== hX.Ec) {
+         if (DC += bo.Ab, oC !== hC.Gc) {
```

#### 607. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5325` → after: `L5650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5650) · [Before (L5325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5325)

```diff
-       return RX === CX ? aX : null
+       return DC === lC ? aC : null
```

#### 608. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5342` → after: `L5667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5667) · [Before (L5342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5342)

```diff
-               case hX.id.Cleared:
+               case hC.jd.Cleared:
```
