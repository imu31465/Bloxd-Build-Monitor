# Changed — Bundle Modifications Report (Part 088 / 102)

- **Updated at**: `2026-12-18T01:20 JST`
- **Part**: `88 / 102` (**414** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 087](part-087.md) · [Part 089 →](part-089.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (awn0ps.888c7eee → kq0h7.48001e13 · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (1134 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 409. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4352-L4353` → after: `L4431-L4432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4431-L4432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4431-L4432) · [Before (L4352-L4353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4352-L4353)

```diff
-           const [Fw, uw, Lw] = [ww - ow.x, Pw - ow.y, Uw - ow.z], Kw = nD[Dw.Kj(Fw, uw, Lw)], tw = null === Kw || void 0 === Kw ? void 0 : Kw.positions.some((ww => ww.id === pw && ww.x === ow.x && ww.y === ow.y && ww.z === ow.z));
-           for (const ww of (tw && Kw ? Kw : ow.main).positions) Dw.Kj(Fw + ww.x, uw + ww.y, Lw + ww.z) === ww.id && jw(Fw + ww.x, uw + ww.y, Lw + ww.z, 0, ww.id)
+           const [TO, HO, aO] = [OO - kO.x, DO - kO.y, MO - kO.z], QO = pS[SO.dQ(TO, HO, aO)], LO = null === QO || void 0 === QO ? void 0 : QO.positions.some((OO => OO.id === uO && OO.x === kO.x && OO.y === kO.y && OO.z === kO.z));
+           for (const OO of (LO && QO ? QO : kO.main).positions) SO.dQ(TO + OO.x, HO + OO.y, aO + OO.z) === OO.id && IO(TO + OO.x, HO + OO.y, aO + OO.z, 0, OO.id)
```

#### 410. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4359` → after: `L4438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4438) · [Before (L4359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4359)

```diff
-             jw(Fw, uw, pw, tw.id, Dw.Kj(Fw, uw, pw))
+             IO(TO, HO, uO, LO.id, SO.dQ(TO, HO, uO))
```

#### 411. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4363` → after: `L4442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4442) · [Before (L4363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4363)

```diff
-           let ow = Dw.Kj(ww, Pw + 1, Uw);
+           let kO = SO.dQ(OO, DO + 1, MO);
```

#### 412. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4375` → after: `L4454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4454) · [Before (L4375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4375)

```diff
-         return 0 !== Dw && 0 !== uw && Fw.blockRootId(ww) === Fw.blockRootId(Pw) ? jw && Uw !== uw ? uw : void 0 : 0 === uw || !jw && 0 !== Uw ? jw ? 0 : void 0 : uw
+         return 0 !== SO && 0 !== HO && TO.blockRootId(OO) === TO.blockRootId(DO) ? IO && MO !== HO ? HO : void 0 : 0 === HO || !IO && 0 !== MO ? IO ? 0 : void 0 : HO
```

#### 413. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4378` → after: `L4457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4457) · [Before (L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4378)

```diff
-     const dD = Ew.$b + Ew.bc * Ew.ic.BYTES,
+     const US = PO.hc + PO.kc * PO.qc.BYTES,
```

#### 414. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4383-L4384` → after: `L4462-L4463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4462-L4463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4462-L4463) · [Before (L4383-L4384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4383-L4384)

```diff
-         kj: 0,
-         gK: null,
+         mI: 0,
+         ca: null,
```

#### 415. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4388` → after: `L4467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4467) · [Before (L4388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4388)

```diff
-         get: () => () => Ew.Sc
+         get: () => () => PO.cd
```

#### 416. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4400` → after: `L4479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4479) · [Before (L4400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4400)

```diff
-         this.deps = ww, this.Ew = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(Ew.bc), this.ids = new Uint16Array(Ew.bc), this.amounts = new Uint16Array(Ew.bc), this.attrRead = new Float64Array(Ew.bc).fill(-1 … [truncated]
+         this.deps = OO, this.WM = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(PO.kc), this.ids = new Uint16Array(PO.kc), this.amounts = new Uint16Array(PO.kc), this.attrRead = new Float64Array(PO.kc).fill(-1 … [truncated]
```

#### 417. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4416` → after: `L4495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4495) · [Before (L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4416)

```diff
-         return Number.isInteger(ww) && ww >= 0 && ww < this.len && 0 !== this.ids[ww] && null !== (Pw = this.facades[ww]) && void 0 !== Pw ? Pw : null
+         return Number.isInteger(OO) && OO >= 0 && OO < this.len && 0 !== this.ids[OO] && null !== (DO = this.facades[OO]) && void 0 !== DO ? DO : null
```

#### 418. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4423` → after: `L4502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4502) · [Before (L4423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4423)

```diff
-         for (let Pw = 0; Pw < Math.min(Ew._c, this.len); Pw++) ww.push(this.slot(Pw));
+         for (let DO = 0; DO < Math.min(PO.qd, this.len); DO++) OO.push(this.slot(DO));
```

#### 419. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4428` → after: `L4507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4507) · [Before (L4428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4428)

```diff
-         for (let Pw = 0; Pw < Math.min(Ew._c - Ew.l, this.len); Pw++) 0 === this.ids[Pw] && ww++;
+         for (let DO = 0; DO < Math.min(PO.qd - PO.j, this.len); DO++) 0 === this.ids[DO] && OO++;
```

#### 420. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4433` → after: `L4512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4512) · [Before (L4433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4433)

```diff
-         for (let Fw = 0; Fw < Math.min(Ew._c, this.len); Fw++) {
+         for (let TO = 0; TO < Math.min(PO.qd, this.len); TO++) {
```

#### 421. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4436` → after: `L4515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4515) · [Before (L4436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4436)

```diff
-           if ((null === Dw || void 0 === Dw ? void 0 : Dw.name) === ww) Pw += null !== (Uw = Dw.amount) && void 0 !== Uw ? Uw : 1
+           if ((null === SO || void 0 === SO ? void 0 : SO.name) === OO) DO += null !== (MO = SO.amount) && void 0 !== MO ? MO : 1
```

#### 422. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4442` → after: `L4521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4521) · [Before (L4442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4442)

```diff
-         return null !== (Pw = this.instances[ww]) && void 0 !== Pw ? Pw : 0
+         return null !== (DO = this.instances[OO]) && void 0 !== DO ? DO : 0
```

#### 423. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4463` → after: `L4542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4542) · [Before (L4463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4463)

```diff
-         this.Ew[0] = ww, this.Ew[1] = Pw, this.Ew[2] = Uw, this.version++
+         this.WM[0] = OO, this.WM[1] = DO, this.WM[2] = MO, this.version++
```

#### 424. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4467-L4469` → after: `L4546-L4548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4546-L4548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4546-L4548) · [Before (L4467-L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4467-L4469)

```diff
-           Pw = Ew.y.inventoryViewPtr(ww, 0),
-           Uw = Ew.y.inventoryVersion(ww, 0),
-           Fw = Ew.y.selectedSlot(ww, 0);
+           DO = PO.q.inventoryViewPtr(OO, 0),
+           MO = PO.q.inventoryVersion(OO, 0),
+           TO = PO.q.selectedSlot(OO, 0);
```

#### 425. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4471` → after: `L4550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4550) · [Before (L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4471)

```diff
-         const Dw = Ew.y.slotIcon(ww, 0);
+         const SO = PO.q.slotIcon(OO, 0);
```

#### 426. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4475` → after: `L4554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4554) · [Before (L4475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4475)

```diff
-           jw = uw ? Math.min(uw.getUint32(0, !0), Ew.bc) : 0;
+           IO = HO ? Math.min(HO.getUint32(0, !0), PO.kc) : 0;
```

#### 427. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4478-L4480` → after: `L4557-L4559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4557-L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4557-L4559) · [Before (L4478-L4480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4478-L4480)

```diff
-         for (let ow = 0; ow < Ew.bc; ow++) {
-           const ww = Ew.$b + ow * Ew.ic.BYTES,
-             Pw = null !== uw && ow < jw ? Ew.ic.item(uw, ww) : 0;
+         for (let kO = 0; kO < PO.kc; kO++) {
+           const OO = PO.hc + kO * PO.qc.BYTES,
+             DO = null !== HO && kO < IO ? PO.qc.item(HO, OO) : 0;
```

#### 428. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4485-L4486` → after: `L4564-L4565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4564-L4565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4564-L4565) · [Before (L4485-L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4485-L4486)

```diff
-           const Uw = Ew.ic.amount(uw, ww),
-             Fw = Ew.ic.attrVersion(uw, ww);
+           const MO = PO.qc.amount(HO, OO),
+             TO = PO.qc.attrVersion(HO, OO);
```

#### 429. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4522` → after: `L4601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4601) · [Before (L4522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4522)

```diff
-           ow += 8 + (0, Qw.we)(Pw);
+           kO += 8 + (0, zO.re)(DO);
```

#### 430. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4548-L4549` → after: `L4627-L4628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4627-L4628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4627-L4628) · [Before (L4548-L4549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4548-L4549)

```diff
-           pw = jw === Ew.Sc ? Ew.Hb : null !== (Dw = null === (uw = this.extras()) || void 0 === uw ? void 0 : uw[1]) && void 0 !== Dw ? Dw : Ew.Hb;
-         return this.settle(jw), pw === Ew.Hb ? null : pw
+           uO = IO === PO.cd ? PO.Gb : null !== (SO = null === (HO = this.extras()) || void 0 === HO ? void 0 : HO[1]) && void 0 !== SO ? SO : PO.Gb;
+         return this.settle(IO), uO === PO.Gb ? null : uO
```

#### 431. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4576` → after: `L4655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4655) · [Before (L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4576)

```diff
-         const pw = uw === Ew.Sc ? null : this.extras();
+         const uO = HO === PO.cd ? null : this.extras();
```

#### 432. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4580-L4581` → after: `L4659-L4660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4659-L4660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4659-L4660) · [Before (L4580-L4581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4580-L4581)

```diff
-             kj: ww,
-             gK: Pw === Ew.Hb ? null : Pw,
+             mI: OO,
+             ca: DO === PO.Gb ? null : DO,
```

#### 433. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4604` → after: `L4683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4683) · [Before (L4604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4604)

```diff
-           if (jw.length > 1024) return uw(new Error(`The crafting station ${ww}'s name is over 1024 bytes`)), null;
+           if (IO.length > 1024) return HO(new Error(`The crafting station ${OO}'s name is over 1024 bytes`)), null;
```

#### 434. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4610-L4611` → after: `L4689-L4690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4689-L4690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4689-L4690) · [Before (L4610-L4611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4610-L4611)

```diff
-           ow = Dw.queries.craftingView(null !== (Fw = null === jw || void 0 === jw ? void 0 : jw.length) && void 0 !== Fw ? Fw : 0, pw ? Pw : 0, pw ? Uw : 0);
-         return ow < Ew.lb.BYTES ? (Dw.reportCorruption(`crafting_view's answer of ${ow} bytes`), null) : Dw.memoryData(Dw.scratch(), ow, 1, "crafting_view's answer")
+           kO = SO.queries.craftingView(null !== (TO = null === IO || void 0 === IO ? void 0 : IO.length) && void 0 !== TO ? TO : 0, uO ? DO : 0, uO ? MO : 0);
+         return kO < PO.cb.BYTES ? (SO.reportCorruption(`crafting_view's answer of ${kO} bytes`), null) : SO.memoryData(SO.scratch(), kO, 1, "crafting_view's answer")
```

#### 435. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4624-L4625` → after: `L4703-L4704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4703-L4704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4703-L4704) · [Before (L4624-L4625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4624-L4625)

```diff
-         if (ww === Ew.Rc)(0, jD.b)();
-         else if (ww !== Ew.Sc) {
+         if (OO === PO._c)(0, HS.c)();
+         else if (OO !== PO.cd) {
```

#### 436. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4628-L4629` → after: `L4707-L4708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4707-L4708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4707-L4708) · [Before (L4628-L4629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4628-L4629)

```diff
-             return (0, jD.b)(), (0, Ew.dg)(ww, Pw, Uw)
-           }(Pw, 0, ww) || this.deps.onError(new Error(`Sync op ${ww}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
+             return (0, HS.c)(), (0, PO.zg)(OO, DO, MO)
+           }(DO, 0, OO) || this.deps.onError(new Error(`Sync op ${OO}'s marker didn't fit the command ring: its send goes after the next frame's commands`))
```

#### 437. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4631` → after: `L4710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4710) · [Before (L4631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4631)

```diff
-         return this.stopped || this.refresh(), ww !== Ew.Sc
+         return this.stopped || this.refresh(), OO !== PO.cd
```

#### 438. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4638` → after: `L4717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4717) · [Before (L4638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4638)

```diff
-       GD = 1.2 * fU.h.UQ,
+       dS = 1.2 * eM.g.Bg,
```

#### 439. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4646` → after: `L4725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4725) · [Before (L4646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4646)

```diff
-       return Pw || (RD.size >= 64 && RD.clear(), Pw = vD.encode(`{"emitRate":${ww}}`), RD.set(ww, Pw)), Pw
+       return DO || (cS.size >= 64 && cS.clear(), DO = qS.encode(`{"emitRate":${OO}}`), cS.set(OO, DO)), DO
```

#### 440. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4650` → after: `L4729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4729) · [Before (L4650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4650)

```diff
-       return Number.isFinite(ww) && ww > 0 ? ww : 0
+       return Number.isFinite(OO) && OO > 0 ? OO : 0
```

#### 441. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4666` → after: `L4745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4745) · [Before (L4666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4666)

```diff
-       return ww.length > Ew.ld.MaxOpts ? (Uw(new Error(`${Pw}'s particle opts are over ${Ew.ld.MaxOpts} bytes of JSON`)), null) : ww
+       return OO.length > PO.Ed.MaxOpts ? (MO(new Error(`${DO}'s particle opts are over ${PO.Ed.MaxOpts} bytes of JSON`)), null) : OO
```

#### 442. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4691-L4692` → after: `L4770-L4771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4770-L4771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4770-L4771) · [Before (L4691-L4692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4691-L4692)

```diff
-           Dw = null !== (Uw = Pw.half) && void 0 !== Uw ? Uw : kD;
-         if (!Fw || this.live >= Ew.ld.MaxLiveKeys || this.nextKey > Ew.ld.MaxKey || !TD(Pw.pos, Dw)) return rD;
+           SO = null !== (MO = DO.half) && void 0 !== MO ? MO : NS;
+         if (!TO || this.live >= PO.Ed.MaxLiveKeys || this.nextKey > PO.Ed.MaxKey || !mS(DO.pos, SO)) return oS;
```

#### 443. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4706-L4708` → after: `L4785-L4787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4785-L4787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4785-L4787) · [Before (L4706-L4708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4706-L4708)

```diff
-               gravity: null !== (Pw = ww.gravity) && void 0 !== Pw ? Pw : kD,
-               dir1: null !== (Uw = ww.dir1) && void 0 !== Uw ? Uw : iD,
-               dir2: null !== (Fw = ww.dir2) && void 0 !== Fw ? Fw : iD,
+               gravity: null !== (DO = OO.gravity) && void 0 !== DO ? DO : NS,
+               dir1: null !== (MO = OO.dir1) && void 0 !== MO ? MO : fS,
+               dir2: null !== (TO = OO.dir2) && void 0 !== TO ? TO : fS,
```

#### 444. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4714-L4715` → after: `L4793-L4794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4793-L4794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4793-L4794) · [Before (L4714-L4715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4714-L4715)

```diff
-           pw = ww.isLocal ? Ew.ld.Local : 0;
-         return jw && (0, Ew.We)(Fw, 0, uw, 0, Ew.ld.PresetNone, pw, CD, yD, jw) ? (this.nextKey++, this.live++, this.started = !0, new XD(this, this.session, uw, ww, Dw)) : rD
+           uO = OO.isLocal ? PO.Ed.Local : 0;
+         return IO && (0, PO.nf)(TO, 0, HO, 0, PO.Ed.PresetNone, uO, hS, rS, IO) ? (this.nextKey++, this.live++, this.started = !0, new VS(this, this.session, HO, OO, SO)) : oS
```

#### 445. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4727` → after: `L4806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4806) · [Before (L4727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4727)

```diff
-         Dw && (0, Ew.Re)(Pw, 0, 0, Ew.ld.PresetNone, Ew.ld.HasBox, 0, CD, yD, Dw)
+         SO && (0, PO.hf)(DO, 0, 0, PO.Ed.PresetNone, PO.Ed.HasBox, 0, hS, rS, SO)
```

#### 446. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4731-L4732` → after: `L4810-L4811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4810-L4811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4810-L4811) · [Before (L4731-L4732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4731-L4732)

```diff
-           Dw = Math.min(Math.floor(Uw), Ew.ld.MaxBurst);
-         if (!Fw || !Object.hasOwn(Ew.Ub, ww) || !(Dw > 0)) return;
+           SO = Math.min(Math.floor(MO), PO.Ed.MaxBurst);
+         if (!TO || !Object.hasOwn(PO.Yb, OO) || !(SO > 0)) return;
```

#### 447. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4735` → after: `L4814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4814) · [Before (L4735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4735)

```diff
-         Number.isFinite(CD[0] + CD[1] + CD[2]) && (0, Ew.Re)(Fw, 0, 0, Ew.Ub[ww], Ew.ld.HasBox, Dw, CD, yD, xD)
+         Number.isFinite(hS[0] + hS[1] + hS[2]) && (0, PO.hf)(TO, 0, 0, PO.Yb[OO], PO.Ed.HasBox, SO, hS, rS, lS)
```

#### 448. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4740` → after: `L4819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4819) · [Before (L4740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4740)

```diff
-         return this.started = !1, this.nextKey = 1, this.live = 0, !ww || (0, Ew.Ye)(ww, 0)
+         return this.started = !1, this.nextKey = 1, this.live = 0, !OO || (0, PO.qf)(OO, 0)
```

#### 449. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4750` → after: `L4829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4829) · [Before (L4750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4750)

```diff
-         Uw && (0, Ew.$e)(Uw, 0, Pw) && this.live--
+         MO && (0, PO.tf)(MO, 0, DO) && this.live--
```

#### 450. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4767` → after: `L4846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4846) · [Before (L4767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4767)

```diff
-           TD(ww, this.half) && (0, Ew.df)(Uw, 0, this.key, Ew.ld.HasBox, CD, yD, xD)
+           mS(OO, this.half) && (0, PO.vf)(MO, 0, this.key, PO.Ed.HasBox, hS, rS, lS)
```

#### 451. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4773` → after: `L4852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4852) · [Before (L4773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4773)

```diff
-         Pw && Uw !== this.rate && (0, Ew.df)(Pw, 0, this.key, 0, kD, kD, OD(Uw)) && (this.rate = Uw, this.emitted ||= Uw > 0)
+         DO && MO !== this.rate && (0, PO.vf)(DO, 0, this.key, 0, NS, NS, JS(MO)) && (this.rate = MO, this.emitted ||= MO > 0)
```

#### 452. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4777-L4778` → after: `L4856-L4857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4856-L4857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4856-L4857) · [Before (L4777-L4778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4777-L4778)

```diff
-           Uw = Math.min(Math.floor(ww), Ew.ld.MaxBurst);
-         Pw && Uw > 0 && (0, Ew.Re)(Pw, 0, this.key, Ew.ld.PresetNone, 0, Uw, kD, kD, xD) && (this.emitted = !0)
+           MO = Math.min(Math.floor(OO), PO.Ed.MaxBurst);
+         DO && MO > 0 && (0, PO.hf)(DO, 0, this.key, PO.Ed.PresetNone, 0, MO, NS, NS, lS) && (this.emitted = !0)
```

#### 453. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4782` → after: `L4861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4861) · [Before (L4782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4782)

```diff
-           Dw = Math.min(Math.floor(Uw), Ew.ld.MaxPoints, Math.floor(Pw.length / 4));
+           SO = Math.min(Math.floor(MO), PO.Ed.MaxPoints, Math.floor(DO.length / 4));
```

#### 454. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4784-L4785` → after: `L4863-L4864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4863-L4864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4863-L4864) · [Before (L4784-L4785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4784-L4785)

```diff
-         const uw = new Uint8Array(Pw.buffer, Pw.byteOffset, Dw * Ew.ld.PointBytes);
-         (0, Ew.Ue)(Fw, 0, this.key, Dw, ww, uw) && (this.emitted = !0)
+         const HO = new Uint8Array(DO.buffer, DO.byteOffset, SO * PO.Ed.PointBytes);
+         (0, PO.lf)(TO, 0, this.key, SO, OO, HO) && (this.emitted = !0)
```

#### 455. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4794` → after: `L4873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4873) · [Before (L4794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4794)

```diff
-         (0, Ew.df)(Uw, 0, this.key, 0, kD, kD, Fw)
+         (0, PO.vf)(MO, 0, this.key, 0, NS, NS, TO)
```

#### 456. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4798` → after: `L4877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4877) · [Before (L4798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4798)

```diff
-         this.stopped = !0, ww && (this.emitted ? (this.rate > 0 && (0, Ew.df)(ww, 0, this.key, 0, kD, kD, OD(0)), setTimeout((() => {
+         this.stopped = !0, OO && (this.emitted ? (this.rate > 0 && (0, PO.vf)(OO, 0, this.key, 0, NS, NS, JS(0)), setTimeout((() => {
```

#### 457. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4812` → after: `L4891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4891) · [Before (L4812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4812)

```diff
-     const ND = bF.s,
+     const bS = GT.r,
```

#### 458. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4823` → after: `L4902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4902) · [Before (L4823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4823)

```diff
-         if (ww !== Ew.Ic && !Aw(Fw[uw])) {
+         if (OO !== PO.Tc && !KO(TO[HO])) {
```

#### 459. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4838` → after: `L4917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4917) · [Before (L4838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4838)

```diff
-       return ww.length >= Pw ? ww : new Int32Array(Math.max(Pw, 2 * ww.length))
+       return OO.length >= DO ? OO : new Int32Array(Math.max(DO, 2 * OO.length))
```

#### 460. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4852` → after: `L4931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4931) · [Before (L4852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4852)

```diff
-           Fw(Ew.Nb.serverId(ow, ww), Fu(ow, ww, Pw)), ww += Ew.Nb.BYTES + (0, Qw.we)(Pw)
+           TO(PO.Nb.serverId(kO, OO), MH(kO, OO, DO)), OO += PO.Nb.BYTES + (0, zO.re)(DO)
```

#### 461. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4867` → after: `L4946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4946) · [Before (L4867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4867)

```diff
-         ew = 0 !== (Ew.Nb.flags(ww, Pw) & Ew.Lb.HasOpts),
+         gO = 0 !== (PO.Nb.flags(OO, DO) & PO.Kb.HasOpts),
```

#### 462. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4871-L4874` → after: `L4950-L4953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4950-L4953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4950-L4953) · [Before (L4871-L4874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4871-L4874)

```diff
-         variation: ow === Ew.Oc ? void 0 : null !== (Fw = null !== (Dw = null === Qw || void 0 === Qw ? void 0 : Qw[ow]) && void 0 !== Dw ? Dw : null === Qw || void 0 === Qw ? void 0 : Qw[0]) && void 0 !== Fw ? Fw : "default",
-         pose: Lw === Ew._b ? void 0 : null !== (uw = Ew.Eb[Lw]) && void 0 !== uw ? uw : Ew.Eb[0],
-         metaInfo: Kw === Ew._b ? void 0 : Ew.Ac[Kw],
-         meshKind: tw === Ew._b ? void 0 : Ew.yc[tw],
+         variation: kO === PO.Xc ? void 0 : null !== (TO = null !== (SO = null === zO || void 0 === zO ? void 0 : zO[kO]) && void 0 !== SO ? SO : null === zO || void 0 === zO ? void 0 : zO[0]) && void 0 !== TO ? TO : "default",
+         pose: aO === PO.ec ? void 0 : null !== (HO = PO.Bb[aO]) && void 0 !== HO ? HO : PO.Bb[0],
+         metaInfo: QO === PO.ec ? void 0 : PO.Lc[QO],
+         meshKind: LO === PO.ec ? void 0 : PO.Ic[LO],
```

#### 463. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4888` → after: `L4967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4967) · [Before (L4888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4888)

```diff
-         this.wanted = Pw ? this.wanted | ww : this.wanted & ~ww;
+         this.wanted = DO ? this.wanted | OO : this.wanted & ~OO;
```

#### 464. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4892` → after: `L4971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4971) · [Before (L4892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4892)

```diff
-         null !== Fw ? (0, Ew.jg)(Fw, 0, Uw ? 1 : 0) ? (this.held = Uw, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
+         null !== TO ? (0, PO.Fg)(TO, 0, MO ? 1 : 0) ? (this.held = MO, this.refused = !1) : this.refused || (this.refused = !0, this.deps.onError(new Error("WatchEntityInfo didn't fit the command ring"))) : this.held = !1
```

#### 465. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4901` → after: `L4980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4980) · [Before (L4901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4901)

```diff
-         return this.complete || this.fill(), null !== (Pw = this.entries.get("string" === typeof ww ? ww : String(ww))) && void 0 !== Pw ? Pw : null
+         return this.complete || this.fill(), null !== (DO = this.entries.get("string" === typeof OO ? OO : String(OO))) && void 0 !== DO ? DO : null
```

#### 466. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4960` → after: `L5039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5039) · [Before (L4960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4960)

```diff
-     var ou = Uw(7782);
+     var uH = MO(7740);
```

#### 467. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4963-L4964` → after: `L5042-L5043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5042-L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5042-L5043) · [Before (L4963-L4964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4963-L4964)

```diff
-       if ("message" !== ww.type || ww.Uj !== ou.xc.NewClientOptions || ww.payloadKind !== Qw.kc.Msgpack) return null;
-       const Pw = (0, aU.b)(ww.payload);
+       if ("message" !== OO.type || OO.xu !== uH.ic.NewClientOptions || OO.payloadKind !== zO.hc.Msgpack) return null;
+       const DO = (0, CM.d)(OO.payload);
```

#### 468. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4968-L4969` → after: `L5047-L5048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5047-L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5047-L5048) · [Before (L4968-L4969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4968-L4969)

```diff
-     var Ku = Uw(824),
-       tu = Uw(42033);
+     var aH = MO(706),
+       QH = MO(42095);
```

#### 469. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4974-L4976` → after: `L5053-L5055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5053-L5055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5053-L5055) · [Before (L4974-L4976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4974-L4976)

```diff
-         case Ew.Od.ToggleMenu: {
-           const ww = Ew.P[Pw];
-           Fw.b.toggleDialog("inventory", null !== ww && void 0 !== ww ? ww : null);
+         case PO.ge.ToggleMenu: {
+           const OO = PO.F[DO];
+           TO.i.toggleDialog("inventory", null !== OO && void 0 !== OO ? OO : null);
```

#### 470. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4979-L4980` → after: `L5058-L5059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5058-L5059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5058-L5059) · [Before (L4979-L4980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4979-L4980)

```diff
-         case Ew.Od.EditBoard:
-           pw.l.Kt("EditBoard", {
+         case PO.ge.EditBoard:
+           uO.k.kL("EditBoard", {
```

#### 471. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4984-L4986` → after: `L5063-L5065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5063-L5065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5063-L5065) · [Before (L4984-L4986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4984-L4986)

```diff
-         case Ew.Od.EditCodeBlock:
-         case Ew.Od.ViewCodeBlock:
-           pw.l.Kt("EditCodeBlock", {
+         case PO.ge.EditCodeBlock:
+         case PO.ge.ViewCodeBlock:
+           uO.k.kL("EditCodeBlock", {
```

#### 472. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4988` → after: `L5067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5067) · [Before (L4988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4988)

```diff
-             canChangePos: ww === Ew.Od.EditCodeBlock,
+             canChangePos: OO === PO.ge.EditCodeBlock,
```

#### 473. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4992-L4993` → after: `L5071-L5072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5071-L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5071-L5072) · [Before (L4992-L4993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4992-L4993)

```diff
-         case Ew.Od.EditCustomLobbyBlock:
-           pw.l.Kt("EditCustomLobbyBlock", {
+         case PO.ge.EditCustomLobbyBlock:
+           uO.k.kL("EditCustomLobbyBlock", {
```

#### 474. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4997-L4998` → after: `L5076-L5077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5076-L5077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5076-L5077) · [Before (L4997-L4998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4997-L4998)

```diff
-         case Ew.Od.OpenIronChest:
-           pw.l.Kt("OpenIronChest", {
+         case PO.ge.OpenIronChest:
+           uO.k.kL("OpenIronChest", {
```

#### 475. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5002-L5003` → after: `L5081-L5082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5081-L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5081-L5082) · [Before (L5002-L5003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5002-L5003)

```diff
-         case Ew.Od.EditNameTag:
-           pw.l.Kt("EditNameTag", null !== (Lw = null === (Kw = uw.held()) || void 0 === Kw || null === (tw = Kw.attributes.customAttributes) || void 0 === tw ? void 0 : tw.text) && void 0 !== Lw ? Lw : "");
+         case PO.ge.EditNameTag:
+           uO.k.kL("EditNameTag", null !== (aO = null === (QO = HO.held()) || void 0 === QO || null === (LO = QO.attributes.customAttributes) || void 0 === LO ? void 0 : LO.text) && void 0 !== aO ? aO : "");
```

#### 476. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5005-L5006` → after: `L5084-L5085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5084-L5085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5084-L5085) · [Before (L5005-L5006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5005-L5006)

```diff
-         case Ew.Od.EditBook: {
-           var ew, Qw, Zw;
+         case PO.ge.EditBook: {
+           var gO, zO, xO;
```

#### 477. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5008-L5010` → after: `L5087-L5089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5087-L5089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5087-L5089) · [Before (L5008-L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5008-L5010)

```diff
-           pw.l.Kt("EditBook", {
-             pages: (0, Ku.K)(null === ww || void 0 === ww || null === (Qw = ww.customAttributes) || void 0 === Qw ? void 0 : Qw.pages),
-             title: null !== (Zw = null === ww || void 0 === ww ? void 0 : ww.customDisplayName) && void 0 !== Zw ? Zw : "Title",
+           uO.k.kL("EditBook", {
+             pages: (0, aH.W)(null === OO || void 0 === OO || null === (zO = OO.customAttributes) || void 0 === zO ? void 0 : zO.pages),
+             title: null !== (xO = null === OO || void 0 === OO ? void 0 : OO.customDisplayName) && void 0 !== xO ? xO : "Title",
```

#### 478. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5015` → after: `L5094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5094) · [Before (L5015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5015)

```diff
-         case Ew.Od.CantChangeBlock:
+         case PO.ge.CantChangeBlock:
```

#### 479. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5019-L5020` → after: `L5098-L5099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5098-L5099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5098-L5099) · [Before (L5019-L5020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5019-L5020)

```diff
-               Dw = ww ? Uw : Fw;
-             (Pw.getClientOption("canChange") || Dw || "You cannot modify this block" !== Uw) && pw.l.Kt("showBottomMessage", {
+               SO = OO ? MO : TO;
+             (DO.getClientOption("canChange") || SO || "You cannot modify this block" !== MO) && uO.k.kL("showBottomMessage", {
```

#### 480. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5026-L5027` → after: `L5105-L5106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5105-L5106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5105-L5106) · [Before (L5026-L5027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5026-L5027)

```diff
-         case Ew.Od.MiddleBarStart:
-           pw.l.Kt("middleScreenBarInitiate", {
+         case PO.ge.MiddleBarStart:
+           uO.k.kL("middleScreenBarInitiate", {
```

#### 481. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5029` → after: `L5108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5108) · [Before (L5029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5029)

```diff
-             WF: 1 === Uw[0],
+             WH: 1 === MO[0],
```

#### 482. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5033-L5034` → after: `L5112-L5113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5112-L5113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5112-L5113) · [Before (L5033-L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5033-L5034)

```diff
-         case Ew.Od.MiddleBarStop:
-           pw.l.Kt("middleScreenBarRemove");
+         case PO.ge.MiddleBarStop:
+           uO.k.kL("middleScreenBarRemove");
```

#### 483. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5036-L5038` → after: `L5115-L5117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5115-L5117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5115-L5117) · [Before (L5036-L5038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5036-L5038)

```diff
-         case Ew.Od.Hitmarker:
-           pw.l.Kt("localGunHitmarker", {
-             DD: 1 === Pw
+         case PO.ge.Hitmarker:
+           uO.k.kL("localGunHitmarker", {
+             SO: 1 === DO
```

#### 484. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5041-L5042` → after: `L5120-L5121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5120-L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5120-L5121) · [Before (L5041-L5042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5041-L5042)

```diff
-         case Ew.Od.ShotsLeft:
-           pw.l.Kt("localPlayerNewShotsLeft", Dw);
+         case PO.ge.ShotsLeft:
+           uO.k.kL("localPlayerNewShotsLeft", SO);
```

#### 485. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5044-L5045` → after: `L5123-L5124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5123-L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5123-L5124) · [Before (L5044-L5045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5044-L5045)

```diff
-         case Ew.Od.AimingOverlay:
-           pw.l.Kt("aimingOverlay", 3 === (3 & Pw) ? "sniper" : "none");
+         case PO.ge.AimingOverlay:
+           uO.k.kL("aimingOverlay", 3 === (3 & DO) ? "sniper" : "none");
```

#### 486. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5047-L5048` → after: `L5126-L5127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5126-L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5126-L5127) · [Before (L5047-L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5047-L5048)

```diff
-         case Ew.Od.BottomMessage:
-           pw.l.Kt("showBottomMessage", JSON.parse(ow()));
+         case PO.ge.BottomMessage:
+           uO.k.kL("showBottomMessage", JSON.parse(kO()));
```

#### 487. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5050-L5051` → after: `L5129-L5130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5129-L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5129-L5130) · [Before (L5050-L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5050-L5051)

```diff
-         case Ew.Od.Crosshair:
-           uw.inaccuracy = (0, AU.c)(Dw), (0, tu.d)().crosshairAccuracy(uw.inaccuracy);
+         case PO.ge.Crosshair:
+           HO.inaccuracy = (0, ZM.e)(SO), (0, QH.d)().crosshairAccuracy(HO.inaccuracy);
```

#### 488. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5053` → after: `L5132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5132) · [Before (L5053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5053)

```diff
-         case Ew.Od.ChargeStage:
+         case PO.ge.ChargeStage:
```

#### 489. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5055-L5056` → after: `L5134-L5135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5134-L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5134-L5135) · [Before (L5055-L5056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5055-L5056)

```diff
-         case Ew.Od.EmoteWheelClose:
-           pw.l.Kt("requestEmoteWheelClose");
+         case PO.ge.EmoteWheelClose:
+           uO.k.kL("requestEmoteWheelClose");
```

#### 490. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5058-L5059` → after: `L5137-L5138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5137-L5138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5137-L5138) · [Before (L5058-L5059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5058-L5059)

```diff
-         case Ew.Od.BlockMined:
-           pw.l.Kt("localBlockMined");
+         case PO.ge.BlockMined:
+           uO.k.kL("localBlockMined");
```

#### 491. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5062` → after: `L5141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5141) · [Before (L5062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5062)

```diff
-           throw new hw.e(`UiEvent of no kind: what ${ww}`)
+           throw new EO.d(`UiEvent of no kind: what ${OO}`)
```

#### 492. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5065-L5070` → after: `L5144-L5149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5144-L5149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5144-L5149) · [Before (L5065-L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5065-L5070)

```diff
-     var Qu = Uw(45344),
-       hu = Uw(38686),
-       Eu = Uw(2662),
-       Zu = Uw(42097),
-       gu = Uw(38707),
-       Wu = Uw(7761);
+     var gH = MO(45410),
+       zH = MO(38950),
+       EH = MO(2634),
+       PH = MO(42182),
+       xH = MO(38979),
+       XH = MO(7725);
```

#### 493. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5095` → after: `L5174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5174) · [Before (L5095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5095)

```diff
-       const uw = () => (Uw = (0, Eu.p)(Uw, Pw()), Uw);
+       const HO = () => (MO = (0, EH.l)(MO, DO()), MO);
```

#### 494. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5103` → after: `L5182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5182) · [Before (L5103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5103)

```diff
-           return null !== Fw && jw.push((0, Eu.r)((ww => {
+           return null !== TO && IO.push((0, EH.m)((OO => {
```

#### 495. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5126` → after: `L5205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5205) · [Before (L5126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5126)

```diff
-         attributes: (0, Qu.e)("Gun" === (0, gu.itemTypeOf)(Pw) ? {
+         attributes: (0, gH.d)("Gun" === (0, xH.itemTypeOf)(DO) ? {
```

#### 496. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5148` → after: `L5227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5227) · [Before (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5148)

```diff
-             displayName: null !== (Fw = Kw.attributes.customDisplayName) && void 0 !== Fw ? Fw : Pw.getDisplayName(tw),
+             displayName: null !== (TO = QO.attributes.customDisplayName) && void 0 !== TO ? TO : DO.getDisplayName(LO),
```

#### 497. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5150` → after: `L5229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5229) · [Before (L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5150)

```diff
-             clipSize: null !== (Dw = null !== (uw = null === (jw = Kw.attributes.customAttributes) || void 0 === jw || null === (pw = jw.gunStats) || void 0 === pw ? void 0 : pw.clipSize) && void 0 !== uw ? uw : null === (ow = Pw.getGunStats(tw)) || void 0 === ow ? void 0 : ow.cl … [truncated]
+             clipSize: null !== (SO = null !== (HO = null === (IO = QO.attributes.customAttributes) || void 0 === IO || null === (uO = IO.gunStats) || void 0 === uO ? void 0 : uO.clipSize) && void 0 !== HO ? HO : null === (kO = DO.getGunStats(LO)) || void 0 === kO ? void 0 : kO.cl … [truncated]
```

#### 498. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5179` → after: `L5258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5258) · [Before (L5179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5179)

```diff
-               const ow = ww.craftingView(Uw.station, pw, null !== (uw = null === (jw = Uw.recipe) || void 0 === jw ? void 0 : jw.ij) && void 0 !== uw ? uw : 0);
+               const kO = OO.craftingView(MO.station, uO, null !== (HO = null === (IO = MO.recipe) || void 0 === IO ? void 0 : IO.BI) && void 0 !== HO ? HO : 0);
```

#### 499. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5185` → after: `L5264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5264) · [Before (L5185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5185)

```diff
-                 let Fw = Ew.lb.BYTES;
+                 let TO = PO.cb.BYTES;
```

#### 500. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5187-L5188` → after: `L5266-L5267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5266-L5267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5266-L5267) · [Before (L5187-L5188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5187-L5188)

```diff
-                 for (let Kw = Ew.lb.recipes(ww, 0); Kw > 0; Kw--) {
-                   const Uw = Ew.fb.flags(ww, Fw),
+                 for (let QO = PO.cb.recipes(OO, 0); QO > 0; QO--) {
+                   const MO = PO.X.flags(OO, TO),
```

#### 501. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5190-L5191` → after: `L5269-L5270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5269-L5270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5269-L5270) · [Before (L5190-L5191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5190-L5191)

```diff
-                       name: Pw.nameOfId(Ew.fb.item(ww, Fw)),
-                       ij: Ew.fb.recipe(ww, Fw),
+                       name: DO.nameOfId(PO.X.item(OO, TO)),
+                       BI: PO.X.recipe(OO, TO),
```

#### 502. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5193-L5195` → after: `L5272-L5274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5272-L5274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5272-L5274) · [Before (L5193-L5195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5193-L5195)

```diff
-                       produces: Ew.fb.produces(ww, Fw),
-                       haveIngredients: 0 !== (Uw & Ew.cb.HaveIngredients),
-                       listed: 0 !== (Uw & Ew.cb.Listed)
+                       produces: PO.X.produces(OO, TO),
+                       haveIngredients: 0 !== (MO & PO.W.HaveIngredients),
+                       listed: 0 !== (MO & PO.W.Listed)
```

#### 503. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5197-L5199` → after: `L5276-L5278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5276-L5278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5276-L5278) · [Before (L5197-L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5197-L5199)

```diff
-                   let jw = Ew.fb.requires(ww, Fw);
-                   for (Fw += Ew.fb.BYTES; jw > 0; jw--) {
-                     const Uw = Ew.gb.items(ww, Fw);
+                   let IO = PO.X.requires(OO, TO);
+                   for (TO += PO.X.BYTES; IO > 0; IO--) {
+                     const MO = PO.Y.items(OO, TO);
```

#### 504. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5201-L5203` → after: `L5280-L5282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5280-L5282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5280-L5282) · [Before (L5201-L5203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5201-L5203)

```diff
-                       items: Bu(ww, Fw + Ew.gb.BYTES, Uw, Pw),
-                       amt: Ew.gb.amount(ww, Fw)
-                     }), Fw += Ew.gb.BYTES + 2 * Uw
+                       items: yH(OO, TO + PO.Y.BYTES, MO, DO),
+                       amt: PO.Y.amount(OO, TO)
+                     }), TO += PO.Y.BYTES + 2 * MO
```

#### 505. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5207-L5208` → after: `L5286-L5287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5286-L5287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5286-L5287) · [Before (L5207-L5208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5207-L5208)

```diff
-                 const uw = Ew.lb.flags(ww, 0);
-                 if (null === Uw.recipe || 0 === (uw & Ew.hb.Detail)) return {
+                 const HO = PO.cb.flags(OO, 0);
+                 if (null === MO.recipe || 0 === (HO & PO._.Detail)) return {
```

#### 506. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5215-L5220` → after: `L5294-L5299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5294-L5299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5294-L5299) · [Before (L5215-L5220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5215-L5220)

```diff
-                 for (let Kw = Ew.lb.ingredients(ww, 0); Kw > 0; Kw--) {
-                   const Uw = Ew.$.item(ww, Fw),
-                     Dw = Ew.$.from(ww, Fw),
-                     uw = Ew.$.amount(ww, Fw);
-                   Fw += Ew.$.BYTES;
-                   const ow = Dw === Ew.L ? null : Bu(ww, Fw, Dw, Pw);
+                 for (let QO = PO.cb.ingredients(OO, 0); QO > 0; QO--) {
+                   const MO = PO.V.item(OO, TO),
+                     SO = PO.V.from(OO, TO),
+                     HO = PO.V.amount(OO, TO);
+                   TO += PO.V.BYTES;
+                   const kO = SO === PO.D ? null : yH(OO, TO, SO, DO);
```

#### 507. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5227` → after: `L5306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5306) · [Before (L5227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5227)

```diff
-                   ij: Lw
+                   BI: aO
```

#### 508. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5234-L5236` → after: `L5313-L5315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5313-L5315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5313-L5315) · [Before (L5234-L5236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5234-L5236)

```diff
-                     ij: Lw,
-                     craftAllTimes: Ew.lb.craftAllTimes(ww, 0),
-                     roomForOne: 0 !== (uw & Ew.hb.RoomForOne),
+                     BI: aO,
+                     craftAllTimes: PO.cb.craftAllTimes(OO, 0),
+                     roomForOne: 0 !== (HO & PO._.RoomForOne),
```

#### 509. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5259` → after: `L5338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5338) · [Before (L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5259)

```diff
-             for (let Pw = 0; Pw < Ew._c; Pw++) Fw.push(du(ww.slot(Pw)));
+             for (let DO = 0; DO < PO.qd; DO++) TO.push(UH(OO.slot(DO)));
```

#### 510. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5269-L5270` → after: `L5348-L5349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5348-L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5348-L5349) · [Before (L5269-L5270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5269-L5270)

```diff
-             if (Uw > Ew._c) {
-               for (let Pw = Ew._c; Pw < Uw; Pw++) pw.push(du(ww.slot(Pw)));
+             if (MO > PO.qd) {
+               for (let DO = PO.qd; DO < MO; DO++) uO.push(UH(OO.slot(DO)));
```

#### 511. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5273-L5274` → after: `L5352-L5353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5352-L5353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5352-L5353) · [Before (L5273-L5274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5273-L5274)

```diff
-                 pos: [...ww.Ew],
-                 numSlots: Uw - Ew._c,
+                 pos: [...OO.WM],
+                 numSlots: MO - PO.qd,
```

#### 512. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5286` → after: `L5365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5365) · [Before (L5286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5286)

```diff
-           }), (0, Eu.h)("creative")),
+           }), (0, EH.i)("creative")),
```

#### 513. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5296` → after: `L5375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5375) · [Before (L5296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5296)

```diff
-           }), (0, Eu.g)("DisplayName", "GunStats")),
+           }), (0, EH.e)("DisplayName", "GunStats")),
```

#### 514. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5312` → after: `L5391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5391) · [Before (L5312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5312)

```diff
-             return (0, Wu.s)((() => {
+             return (0, XH.r)((() => {
```

#### 515. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5319-L5326` → after: `L5398-L5405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5398-L5405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5398-L5405) · [Before (L5319-L5326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5319-L5326)

```diff
-           hotbarSlotRequested: (0, Eu.d)("setSelectedInventorySlotI"),
-           hotbarScrolled: (0, Eu.d)("ScrollInventorySlot"),
-           numberKeyPressed: (0, Eu.d)("numkeyPressed"),
-           inventoryDropRequested: (0, Eu.d)("DropInvenItem"),
-           chestToggled: (0, Eu.d)("chestToggleFromServer"),
-           chestRefreshed: (0, Eu.d)("chestRefreshedFromServer", fu),
-           inventorySynced: (0, Eu.d)("syncedInvenFromServer", fu),
-           enchantingTableOpened: (0, Eu.d)("enchantingTable", (ww => {
+           hotbarSlotRequested: (0, EH.b)("setSelectedInventorySlotI"),
+           hotbarScrolled: (0, EH.b)("ScrollInventorySlot"),
+           numberKeyPressed: (0, EH.b)("numkeyPressed"),
+           inventoryDropRequested: (0, EH.b)("DropInvenItem"),
+           chestToggled: (0, EH.b)("chestToggleFromServer"),
+           chestRefreshed: (0, EH.b)("chestRefreshedFromServer", eH),
+           inventorySynced: (0, EH.b)("syncedInvenFromServer", eH),
+           enchantingTableOpened: (0, EH.b)("enchantingTable", (OO => {
```

#### 516. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5329` → after: `L5408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5408) · [Before (L5329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5329)

```diff
-               Kj: Fw
+               dQ: TO
```

#### 517. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5374` → after: `L5453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5453) · [Before (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5374)

```diff
-             ww.closeChest(), ww.flush(Fw), pw.l.Kt("chestClosedByPlayer")
+             OO.closeChest(), OO.flush(TO), uO.k.kL("chestClosedByPlayer")
```

#### 518. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5382` → after: `L5461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5461) · [Before (L5382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5382)

```diff
-               ij: Fw,
+               BI: TO,
```

#### 519. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5412` → after: `L5491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5491) · [Before (L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5412)

```diff
-               if (!Dw || !Pw.getClientOption("canCraft") || !(0, hu.m)(Fw) || (0, hu.j)(Dw.attributes)) return mu;
+               if (!SO || !DO.getClientOption("canCraft") || !(0, zH.l)(TO) || (0, zH.k)(SO.attributes)) return jH;
```

#### 520. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5416` → after: `L5495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5495) · [Before (L5416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5416)

```diff
-               for (let pw = 0; pw < Zu.f; pw++) {
+               for (let uO = 0; uO < PH.c; uO++) {
```

#### 521. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5459` → after: `L5538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5538) · [Before (L5459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5459)

```diff
-           JR: 0,
+           wq: 0,
```

#### 522. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5462` → after: `L5541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5541) · [Before (L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5462)

```diff
-           lQ: [0, 0, 0]
+           Ez: [0, 0, 0]
```

#### 523. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5478-L5479` → after: `L5557-L5558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5557-L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5557-L5558) · [Before (L5478-L5479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5478-L5479)

```diff
-         if (this.refreshTarget(), this.isBreaking = 0 !== (Ew.y.playerFlags(ww, 0) & Ew.pd.Breaking) && Ew.y.breakingProgress(ww, 0) >= 0, this.isBreaking)
-           for (let Pw = 0; Pw < 3; Pw++) this.breaking[Pw] = Ew.y.breakingPos(ww, 0, Pw)
+         if (this.refreshTarget(), this.isBreaking = 0 !== (PO.q.playerFlags(OO, 0) & PO.Fd.Breaking) && PO.q.breakingProgress(OO, 0) >= 0, this.isBreaking)
+           for (let DO = 0; DO < 3; DO++) this.breaking[DO] = PO.q.breakingPos(OO, 0, DO)
```

#### 524. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5483-L5484` → after: `L5562-L5563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5562-L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5562-L5563) · [Before (L5483-L5484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5483-L5484)

```diff
-           Pw = Ew.y.targetBlockId(ww, 0);
-         if (this.hasTarget = Pw !== Ew.Mc, this.hasTarget) {
+           DO = PO.q.targetBlockId(OO, 0);
+         if (this.hasTarget = DO !== PO.Uc, this.hasTarget) {
```

#### 525. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5486-L5487` → after: `L5565-L5566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5565-L5566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5565-L5566) · [Before (L5486-L5487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5486-L5487)

```diff
-           Uw.JR = Pw;
-           for (let Pw = 0; Pw < 3; Pw++) Uw.position[Pw] = Ew.y.targetBlock(ww, 0, Pw), Uw.normal[Pw] = Ew.y.targetNormal(ww, 0, Pw), Uw.lQ[Pw] = Ew.y.targetAdjacent(ww, 0, Pw)
+           MO.wq = DO;
+           for (let DO = 0; DO < 3; DO++) MO.position[DO] = PO.q.targetBlock(OO, 0, DO), MO.normal[DO] = PO.q.targetNormal(OO, 0, DO), MO.Ez[DO] = PO.q.targetAdjacent(OO, 0, DO)
```

#### 526. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5495-L5498` → after: `L5574-L5577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5574-L5577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5574-L5577) · [Before (L5495-L5498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5495-L5498)

```diff
-     var Yu = Uw(43710),
-       Su = Uw(43685),
-       iu = Uw(41640),
-       ku = Uw(38136);
+     var YH = MO(43824),
+       WH = MO(43807),
+       fH = MO(41688),
+       NH = MO(38587);
```

#### 527. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5523` → after: `L5602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5602) · [Before (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5523)

```diff
-         return (this.game._getTotalBooleanVal() ? xu : 0) | (this.client._getTotalBooleanVal() ? Gu : 0)
+         return (this.game._getTotalBooleanVal() ? lH : 0) | (this.client._getTotalBooleanVal() ? dH : 0)
```

#### 528. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5531-L5532` → after: `L5610-L5611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5610-L5611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5610-L5611) · [Before (L5531-L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5531-L5532)

```diff
-         let Fw = Ew.Ob.Keep;
-         return null !== Uw && (Fw = Uw ? Ew.Ob.On : Ew.Ob.Off), !(!ww || !(0, Ew.le)(ww, 0, Fw, Pw, Uw ? 1 : 0)) && (this.held = Pw, this.movesFly = null, !0)
+         let TO = PO.Pb.Keep;
+         return null !== MO && (TO = MO ? PO.Pb.On : PO.Pb.Off), !(!OO || !(0, PO.Ie)(OO, 0, TO, DO, MO ? 1 : 0)) && (this.held = DO, this.movesFly = null, !0)
```

#### 529. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5535` → after: `L5614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5614) · [Before (L5535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5535)

```diff
-     var Cu = Uw(43891);
+     var hH = MO(44006);
```

#### 530. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5540` → after: `L5619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5619) · [Before (L5540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5540)

```diff
-           x: ow.c,
+           x: kO.d,
```

#### 531. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5548` → after: `L5627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5627) · [Before (L5548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5548)

```diff
-           Pw = Ew.y.viewProj;
+           DO = PO.q.viewProj;
```

#### 532. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5556` → after: `L5635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5635) · [Before (L5556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5556)

```diff
-         for (let Uw = 0; Uw < 3; Uw++) Pw[Uw] = Ew.y.eye(ww, 0, Uw);
+         for (let MO = 0; MO < 3; MO++) DO[MO] = PO.q.eye(OO, 0, MO);
```

#### 533. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5561` → after: `L5640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5640) · [Before (L5561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5561)

```diff
-           Pw = Ew.y.viewProj,
+           DO = PO.q.viewProj,
```

#### 534. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5572` → after: `L5651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5651) · [Before (L5572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5572)

```diff
-         return Ew.y.heading(this.api.apiView, 0)
+         return PO.q.heading(this.api.apiView, 0)
```

#### 535. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5575` → after: `L5654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5654) · [Before (L5575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5575)

```diff
-         return Ew.y.pitch(this.api.apiView, 0)
+         return PO.q.pitch(this.api.apiView, 0)
```

#### 536. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5578` → after: `L5657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5657) · [Before (L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5578)

```diff
-         return Ew.y.tanHalfFovX(this.api.apiView, 0)
+         return PO.q.tanHalfFovX(this.api.apiView, 0)
```

#### 537. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5581` → after: `L5660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5660) · [Before (L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5581)

```diff
-         return Ew.y.tanHalfFovY(this.api.apiView, 0)
+         return PO.q.tanHalfFovY(this.api.apiView, 0)
```

#### 538. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5604-L5606` → after: `L5683-L5685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5683-L5685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5683-L5685) · [Before (L5604-L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5604-L5606)

```diff
-           ow = Ew.y.viewProj,
-           Lw = jw > 0 ? Uw / jw : 0,
-           Kw = jw > 0 ? -Fw / jw : 0,
+           kO = PO.q.viewProj,
+           aO = IO > 0 ? MO / IO : 0,
+           QO = IO > 0 ? -TO / IO : 0,
```

#### 539. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5633` → after: `L5712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5712) · [Before (L5633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5633)

```diff
-         Pw && (0, Cu.b)();
+         DO && (0, hH.e)();
```

#### 540. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5635-L5638` → after: `L5714-L5717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5714-L5717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5714-L5717) · [Before (L5635-L5638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5635-L5638)

```diff
-           Fw = ww[0] - Ew.y.origin(Uw, 0, 0),
-           Dw = ww[1] - Ew.y.origin(Uw, 0, 1),
-           uw = ww[2] - Ew.y.origin(Uw, 0, 2),
-           jw = Ew.y.viewProj;
+           TO = OO[0] - PO.q.origin(MO, 0, 0),
+           SO = OO[1] - PO.q.origin(MO, 0, 1),
+           HO = OO[2] - PO.q.origin(MO, 0, 2),
+           IO = PO.q.viewProj;
```

#### 541. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5642` → after: `L5721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5721) · [Before (L5642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5642)

```diff
-         return (0, ow.g)(ww, Pw, this.screenBandPct.x, this.screenBandPct.y)
+         return (0, kO.h)(OO, DO, this.screenBandPct.x, this.screenBandPct.y)
```

#### 542. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5645` → after: `L5724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5724) · [Before (L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5645)

```diff
-     var Ru = Uw(7800);
+     var cH = MO(7749);
```

#### 543. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5647` → after: `L5726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5726) · [Before (L5647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5647)

```diff
-       cu = new Uint8Array(Ew.S * Ew.R);
+       BH = new Uint8Array(PO.I * PO.G);
```

#### 544. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5660-L5661` → after: `L5739-L5740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5739-L5740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5739-L5740) · [Before (L5660-L5661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5660-L5661)

```diff
-         const Pw = new Uint8Array(Ew.S),
-           Uw = new Uint8Array(Ew.S);
+         const DO = new Uint8Array(PO.I),
+           MO = new Uint8Array(PO.I);
```

#### 545. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5669` → after: `L5748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5748) · [Before (L5669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5669)

```diff
-           if (Fw === Ew.S) break;
+           if (TO === PO.I) break;
```

#### 546. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5673` → after: `L5752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5752) · [Before (L5673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5673)

```diff
-           } = Ou.encodeInto(uw, cu.subarray(Dw, Dw + Ew.R));
+           } = JH.encodeInto(HO, BH.subarray(SO, SO + PO.G));
```

#### 547. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5675-L5676` → after: `L5754-L5755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5754-L5755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5754-L5755) · [Before (L5675-L5676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5675-L5676)

```diff
-           const ow = Ru.m[jw];
-           Pw[Fw] = "number" === typeof ow ? ow : 0, Uw[Fw] = pw, Fw++, Dw += pw
+           const kO = cH.i[IO];
+           DO[TO] = "number" === typeof kO ? kO : 0, MO[TO] = uO, TO++, SO += uO
```

#### 548. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5678` → after: `L5757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5757) · [Before (L5678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5678)

```diff
-         this.held = (0, Ew.Yd)(ww, 0, Fw, Pw, Uw, cu.subarray(0, Dw))
+         this.held = (0, PO.re)(OO, 0, TO, DO, MO, BH.subarray(0, SO))
```

#### 549. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5684-L5685` → after: `L5763-L5764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5763-L5764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5763-L5764) · [Before (L5684-L5685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5684-L5685)

```diff
-       return Fw.length <= Ew.R && function(ww, Pw, Uw, Fw) {
-         return (0, jD.b)(), (0, Ew.ff)(ww, Pw, Uw, Fw)
+       return TO.length <= PO.G && function(OO, DO, MO, TO) {
+         return (0, HS.c)(), (0, PO.yf)(OO, DO, MO, TO)
```

#### 550. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5700-L5702` → after: `L5779-L5781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5779-L5781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5779-L5781) · [Before (L5700-L5702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5700-L5702)

```diff
-         off: Ew.qd.Off,
-         key: Ew.qd.Key,
-         touch: Ew.qd.Touch
+         off: PO.Hd.Off,
+         key: PO.Hd.Key,
+         touch: PO.Hd.Touch
```

#### 551. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5707-L5708` → after: `L5786-L5787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5786-L5787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5786-L5787) · [Before (L5707-L5708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5707-L5708)

```diff
-         this.options = ww, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tic … [truncated]
-           if ((0, hw.i)(ww)) throw ww;
+         this.options = OO, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tic … [truncated]
+           if ((0, EO.k)(OO)) throw OO;
```

#### 552. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5710` → after: `L5789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5789) · [Before (L5710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5710)

```diff
-         }, this.api = ww.api, this.tables = ww.tables, this.onError = null !== (Pw = ww.onError) && void 0 !== Pw ? Pw : ww => {
+         }, this.api = OO.api, this.tables = OO.tables, this.onError = null !== (DO = OO.onError) && void 0 !== DO ? DO : OO => {
```

#### 553. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5763` → after: `L5842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5842) · [Before (L5763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5763)

```diff
-             this.Wt(Pw), null === (Uw = ww.reportCameraFault) || void 0 === Uw || Uw.call(ww, Pw)
+             this.xL(DO), null === (MO = OO.reportCameraFault) || void 0 === MO || MO.call(OO, DO)
```

#### 554. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5771` → after: `L5850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5850) · [Before (L5771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5771)

```diff
-         return this.itemSources ??= Mu(this.items, this.tables, (() => this.localPlayerAlive()), this.Wt), this.itemSources
+         return this.itemSources ??= RH(this.items, this.tables, (() => this.localPlayerAlive()), this.xL), this.itemSources
```

#### 555. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5787` → after: `L5866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5866) · [Before (L5787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5787)

```diff
-         return null !== Pw && (Uw = Pw, Fw = 0, Dw = ww[0], uw = ww[1], jw = ww[2], (0, jD.b)(), (0, Ew.ge)(Uw, Fw, Dw, uw, jw));
+         return null !== DO && (MO = DO, TO = 0, SO = OO[0], HO = OO[1], IO = OO[2], (0, HS.c)(), (0, PO.Be)(MO, TO, SO, HO, IO));
```

#### 556. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5795` → after: `L5874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5874) · [Before (L5795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5795)

```diff
-         return null === Pw ? (this.pendingZoom = ww, !1) : (this.pendingZoom = null, (0, Ew.$f)(Pw, 0, ww, 1))
+         return null === DO ? (this.pendingZoom = OO, !1) : (this.pendingZoom = null, (0, PO.wg)(DO, 0, OO, 1))
```

#### 557. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5799` → after: `L5878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5878) · [Before (L5799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5799)

```diff
-         return null !== Pw && (0, Ew.Vf)(Pw, 0, ww ? 1 : 0)
+         return null !== DO && (0, PO.pg)(DO, 0, OO ? 1 : 0)
```

#### 558. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5803` → after: `L5882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5882) · [Before (L5803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5803)

```diff
-         return null !== ww && (Pw = ww, Uw = 0, (0, jD.b)(), (0, Ew.sf)(Pw, Uw));
+         return null !== OO && (DO = OO, MO = 0, (0, HS.c)(), (0, PO.Kf)(DO, MO));
```

#### 559. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5815` → after: `L5894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5894) · [Before (L5815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5815)

```diff
-         return null !== jw && (0, Ew.Qe)(jw, 0, ww, Pw, Uw, Fw, Dw, uw)
+         return null !== IO && (0, PO.gf)(IO, 0, OO, DO, MO, TO, SO, HO)
```

#### 560. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5819` → after: `L5898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5898) · [Before (L5819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5819)

```diff
-         return null !== Pw && (0, Ew.hg)(Pw, 0, null !== ww && void 0 !== ww ? ww : 1 / 0)
+         return null !== DO && (0, PO.Bg)(DO, 0, null !== OO && void 0 !== OO ? OO : 1 / 0)
```

#### 561. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5824` → after: `L5903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5903) · [Before (L5824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5824)

```diff
-         return null !== Fw && pD(Fw, Uw ? Qw.md : 0, ww, (0, aU.c)(Pw))
+         return null !== TO && IS(TO, MO ? zO.qd : 0, OO, (0, CM.h)(DO))
```

#### 562. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5845` → after: `L5924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5924) · [Before (L5845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5845)

```diff
-         this.overflowGen = Ew.y.eventOverflowGen(Uw, 0), this.resyncOwed = 0 !== Ew.y.eventOverflowMask(Uw, 0), ww.setGameHost(this), ww.setEventWalker((ww => {
+         this.overflowGen = PO.q.eventOverflowGen(MO, 0), this.resyncOwed = 0 !== PO.q.eventOverflowMask(MO, 0), OO.setGameHost(this), OO.setEventWalker((OO => {
```

#### 563. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5853` → after: `L5932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5932) · [Before (L5853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5853)

```diff
-         return "off" === this.promptWatch || this.stopped() ? null : Pj(Ew.y.promptEntity(this.api.apiView, 0))
+         return "off" === this.promptWatch || this.stopped() ? null : OI(PO.q.promptEntity(this.api.apiView, 0))
```

#### 564. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5856` → after: `L5935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5935) · [Before (L5856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5856)

```diff
-         return "touch" !== this.promptWatch || this.stopped() ? Ew.ec.None : Ew.y.interactLabel(this.api.apiView, 0)
+         return "touch" !== this.promptWatch || this.stopped() ? PO.nc.None : PO.q.interactLabel(this.api.apiView, 0)
```

#### 565. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5859` → after: `L5938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5938) · [Before (L5859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5859)

```diff
-         return "touch" !== this.promptWatch || this.stopped() ? 0 : Ew.y.interactIcon(this.api.apiView, 0)
+         return "touch" !== this.promptWatch || this.stopped() ? 0 : PO.q.interactIcon(this.api.apiView, 0)
```

#### 566. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5869` → after: `L5948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5948) · [Before (L5869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5869)

```diff
-         "connection" === ww.type ? ww.phase === Qw.C.Activated && ww.conn !== this.activeConn && ww.conn > this.closedThrough ? (this.endSession(), this.activeConn = ww.conn, this.endGameGrants(), this.dropGameCamera()) : ww.phase !== Qw.C.Left && ww.phase !== Qw.C.Closed || ww.c … [truncated]
+         "connection" === OO.type ? OO.phase === zO.D.Activated && OO.conn !== this.activeConn && OO.conn > this.closedThrough ? (this.endSession(), this.activeConn = OO.conn, this.endGameGrants(), this.dropGameCamera()) : OO.phase !== zO.D.Left && OO.phase !== zO.D.Closed || OO.c … [truncated]
```

#### 567. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5890-L5891` → after: `L5969-L5970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5969-L5970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5969-L5970) · [Before (L5890-L5891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5890-L5891)

```diff
-             if ("message" !== ww.type || ww.Uj !== ou.xc.GameCodeMessage || ww.payloadKind !== Qw.kc.Msgpack) return null;
-             const Pw = (0, aU.b)(ww.payload);
+             if ("message" !== OO.type || OO.xu !== uH.ic.GameCodeMessage || OO.payloadKind !== zO.hc.Msgpack) return null;
+             const DO = (0, CM.d)(OO.payload);
```

#### 568. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5903-L5904` → after: `L5982-L5983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR5982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L5982-L5983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5982-L5983) · [Before (L5903-L5904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5903-L5904)

```diff
-           if ((0, fw.f)(ww)) return void this.guard((() => {
-             (0, fw.d)(ww, Uw)
+           if ((0, yO.i)(OO)) return void this.guard((() => {
+             (0, yO.e)(OO, MO)
```

#### 569. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5938` → after: `L6017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6017) · [Before (L5938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5938)

```diff
-         this.highlightOwed = null === Pw ? !(0, Ew.Ae)(ww, 0, Nu, Nu, 0) : !(0, Ew.Ae)(ww, 0, Pw.pos, Pw.normal, 1)
+         this.highlightOwed = null === DO ? !(0, PO.Ve)(OO, 0, bH, bH, 0) : !(0, PO.Ve)(OO, 0, DO.pos, DO.normal, 1)
```

#### 570. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5951` → after: `L6030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6030) · [Before (L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5951)

```diff
-           Dw = ww.gameNameWithVariation, jw = null !== (Lw = (0, uw.Tb)(Dw)) && void 0 !== Lw ? Lw : void 0, pw = (0, mw.s)(ww.lobbyName), ow = (0, mw.I)(ww.lobbyName)
+           SO = OO.gameNameWithVariation, IO = null !== (aO = (0, HO.Rb)(SO)) && void 0 !== aO ? aO : void 0, uO = (0, eO.q)(OO.lobbyName), kO = (0, eO.H)(OO.lobbyName)
```

#### 571. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5962` → after: `L6041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6041) · [Before (L5962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5962)

```diff
-           tw = null !== (Qw = null === (hw = this.options.gameFactory((0, uw.Wb)(Dw))) || void 0 === hw ? void 0 : hw(ow, pw, jw, Kw)) && void 0 !== Qw ? Qw : {}
+           LO = null !== (zO = null === (EO = this.options.gameFactory((0, HO.Xb)(SO))) || void 0 === EO ? void 0 : EO(kO, uO, IO, QO)) && void 0 !== zO ? zO : {}
```

#### 572. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5964` → after: `L6043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6043) · [Before (L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5964)

```diff
-           this.Wt(nw)
+           this.xL(wO)
```

#### 573. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5975` → after: `L6054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6054) · [Before (L5975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5975)

```diff
-           this.Wt(nw)
+           this.xL(wO)
```

#### 574. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5978` → after: `L6057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6057) · [Before (L5978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L5978)

```diff
-         this.owners = gw, this.tickers = gw.filter((ww => void 0 !== ww.yt)), this.renderers = gw.filter((ww => void 0 !== ww.onAfterRender)), this.receivers = gw.filter((ww => void 0 !== ww.onReceivedMessageFromServer)), this.writeAltVeto(gw), this.writeHooks(gw), this.writePubl … [truncated]
+         this.owners = XO, this.tickers = XO.filter((OO => void 0 !== OO.fL)), this.renderers = XO.filter((OO => void 0 !== OO.onAfterRender)), this.receivers = XO.filter((OO => void 0 !== OO.onReceivedMessageFromServer)), this.writeAltVeto(XO), this.writeHooks(XO), this.writePubl … [truncated]
```

#### 575. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6004` → after: `L6083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6083) · [Before (L6004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6004)

```diff
-           this.round(this.tickers, Uj), (0, Wu.b)(performance.now() - ww)
+           this.round(this.tickers, DI), (0, XH.c)(performance.now() - OO)
```

#### 576. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6014-L6016` → after: `L6093-L6095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6093-L6095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6093-L6095) · [Before (L6014-L6016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6014-L6016)

```diff
-           Fw = Ew.y.frameMs(Uw, 0);
-         iu.j.frame(Fw, Ew.y.heading(Uw, 0), Ew.y.pitch(Uw, 0), iu.g[ww]);
-         const Dw = (0, Wu.l)(ww, Fw);
+           TO = PO.q.frameMs(MO, 0);
+         fH.i.frame(TO, PO.q.heading(MO, 0), PO.q.pitch(MO, 0), fH.f[OO]);
+         const SO = (0, XH.g)(OO, TO);
```

#### 577. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6031` → after: `L6110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6110) · [Before (L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6031)

```diff
-           this.Wt(jw)
+           this.xL(IO)
```

#### 578. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6033` → after: `L6112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6112) · [Before (L6033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6033)

```diff
-         this.showZoom(), this.items.flush(this.Wt), this.writePromptWatch(), this.writeCustomButtons();
+         this.showZoom(), this.items.flush(this.xL), this.writePromptWatch(), this.writeCustomButtons();
```

#### 579. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6035` → after: `L6114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6114) · [Before (L6035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6035)

```diff
-         this.ticks = 0, (0, Wu.h)(uw, ww, Dw, this.Wt)
+         this.ticks = 0, (0, XH.f)(HO, OO, SO, this.xL)
```

#### 580. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6042` → after: `L6121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6121) · [Before (L6042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6042)

```diff
-           Pw = Ew.y.eventOverflowGen(ww, 0),
+           DO = PO.q.eventOverflowGen(OO, 0),
```

#### 581. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6046` → after: `L6125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6125) · [Before (L6046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6046)

```diff
-         const Fw = Ew.y.eventOverflowMask(ww, 0),
+         const TO = PO.q.eventOverflowMask(OO, 0),
```

#### 582. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6048` → after: `L6127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6127) · [Before (L6048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6048)

```diff
-         0 === Fw || null === Dw || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, Ew.ke)(Dw, 0, Fw);
+         0 === TO || null === SO || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, PO.Ge)(SO, 0, TO);
```

#### 583. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6055` → after: `L6134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6134) · [Before (L6055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6055)

```diff
-         if (ww === Ew.Zb.Director) try {
+         if (OO === PO.ac.Director) try {
```

#### 584. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6058` → after: `L6137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6137) · [Before (L6058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6058)

```diff
-           return this.Wt(Lw), Ew.nb.None
+           return this.xL(aO), PO.gb.None
```

#### 585. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6060` → after: `L6139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6139) · [Before (L6060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6060)

```diff
-         if (!this.sessionLive || void 0 !== this.fault) return ww === Ew.Zb.AltVeto ? Ew.p.Allow : 0;
+         if (!this.sessionLive || void 0 !== this.fault) return OO === PO.ac.AltVeto ? PO.k.Allow : 0;
```

#### 586. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6064` → after: `L6143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6143) · [Before (L6064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6064)

```diff
-           throw (0, hw.i)(Lw) && (this.fault = Lw), Lw
+           throw (0, EO.k)(aO) && (this.fault = aO), aO
```

#### 587. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6077-L6078` → after: `L6156-L6157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6156-L6157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6156-L6157) · [Before (L6077-L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6077-L6078)

```diff
-           case Ew.Zb.AltVeto:
-           case Ew.Zb.AltAction: {
+           case PO.ac.AltVeto:
+           case PO.ac.AltAction: {
```

#### 588. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6083` → after: `L6162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6162) · [Before (L6083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6083)

```diff
-             if (ww === Ew.Zb.AltAction) return this.first((ww => {
+             if (OO === PO.ac.AltAction) return this.first((OO => {
```

#### 589. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6091` → after: `L6170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6170) · [Before (L6091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6091)

```diff
-             return "preventAction" === Zw ? Ew.p.Prevent : "preventPlacement" === Zw ? Ew.p.PreventPlacement : Ew.p.Allow
+             return "preventAction" === xO ? PO.k.Prevent : "preventPlacement" === xO ? PO.k.PreventPlacement : PO.k.Allow
```

#### 590. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6093` → after: `L6172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6172) · [Before (L6093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6093)

```diff
-           case Ew.Zb.Click: {
+           case PO.ac.Click: {
```

#### 591. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6095-L6096` → after: `L6174-L6175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6174-L6175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6174-L6175) · [Before (L6095-L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6095-L6096)

```diff
-               Kw = 0 !== (ww & Ew.X.Alt),
-               tw = 0 !== (ww & Ew.X.HasPos),
+               QO = 0 !== (OO & PO.S.Alt),
+               LO = 0 !== (OO & PO.S.HasPos),
```

#### 592. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6100` → after: `L6179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6179) · [Before (L6100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6100)

```diff
-               Ww = 0 !== (ww & Ew.X.Up),
+               pO = 0 !== (OO & PO.S.Up),
```

#### 593. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6102` → after: `L6181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6181) · [Before (L6102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6102)

```diff
-             if (0 === (ww & Ew.X.AttackOnly) && this.first((ww => {
+             if (0 === (OO & PO.S.AttackOnly) && this.first((OO => {
```

#### 594. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6115` → after: `L6194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6194) · [Before (L6115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6115)

```diff
-           case Ew.Zb.ChangeBlock: {
+           case PO.ac.ChangeBlock: {
```

#### 595. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6123` → after: `L6202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6202) · [Before (L6123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6123)

```diff
-           case Ew.Zb.DropItem: {
+           case PO.ac.DropItem: {
```

#### 596. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6131` → after: `L6210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6210) · [Before (L6131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6131)

```diff
-             return this.onError(new Error(`Unknown game call kind ${ww}`)), 0
+             return this.onError(new Error(`Unknown game call kind ${OO}`)), 0
```

#### 597. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6135` → after: `L6214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6214) · [Before (L6135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6135)

```diff
-         const pw = Dw === Ew.Fc ? null : ru.decode(this.api.eventBytes(uw, Math.min(Dw, jw)));
+         const uO = SO === PO.Nc ? null : oH.decode(this.api.eventBytes(HO, Math.min(SO, IO)));
```

#### 598. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6137-L6139` → after: `L6216-L6218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6216-L6218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6216-L6218) · [Before (L6137-L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6137-L6139)

```diff
-           OP: [ww, Pw, Uw],
-           cP: Fw,
-           TP: pw
+           sO: [OO, DO, MO],
+           AO: TO,
+           RO: uO
```

#### 599. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6147` → after: `L6226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6226) · [Before (L6147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6147)

```diff
-         })), this.Kt("blockChangeRefused", null), this.Kt("EditBoard", {
+         })), this.kL("blockChangeRefused", null), this.kL("EditBoard", {
```

#### 600. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6149` → after: `L6228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6228) · [Before (L6149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6149)

```diff
-         }), this.Kt("EditCodeBlock", {
+         }), this.kL("EditCodeBlock", {
```

#### 601. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6155` → after: `L6234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6234) · [Before (L6155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6155)

```diff
-         ww === Ew.jc.ChestOpened ? this.items.chestOpened(Uw, Fw, Dw) : ww !== Ew.jc.Synced && ww !== Ew.jc.ChestClosed && ww !== Ew.jc.ChestRefreshed || this.items.touch(), this.guard((() => {
+         OO === PO.tc.ChestOpened ? this.items.chestOpened(MO, TO, SO) : OO !== PO.tc.Synced && OO !== PO.tc.ChestClosed && OO !== PO.tc.ChestRefreshed || this.items.touch(), this.guard((() => {
```

#### 602. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6158-L6159` → after: `L6237-L6238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6237-L6238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6237-L6238) · [Before (L6158-L6159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6158-L6159)

```diff
-               case Ew.jc.Synced:
-                 pw.l.Kt("syncedInvenFromServer");
+               case PO.tc.Synced:
+                 uO.k.kL("syncedInvenFromServer");
```

#### 603. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6161-L6163` → after: `L6240-L6242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6240-L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6240-L6242) · [Before (L6161-L6163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6161-L6163)

```diff
-               case Ew.jc.ChestOpened:
-               case Ew.jc.ChestClosed:
-                 pw.l.Kt("chestToggleFromServer", ww === Ew.jc.ChestOpened, !0);
+               case PO.tc.ChestOpened:
+               case PO.tc.ChestClosed:
+                 uO.k.kL("chestToggleFromServer", OO === PO.tc.ChestOpened, !0);
```

#### 604. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6165-L6166` → after: `L6244-L6245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6244-L6245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6244-L6245) · [Before (L6165-L6166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6165-L6166)

```diff
-               case Ew.jc.ChestRefreshed:
-                 pw.l.Kt("chestRefreshedFromServer");
+               case PO.tc.ChestRefreshed:
+                 uO.k.kL("chestRefreshedFromServer");
```

#### 605. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6168-L6170` → after: `L6247-L6249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6247-L6249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6247-L6249) · [Before (L6168-L6170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6168-L6170)

```diff
-               case Ew.jc.EnchantingTable:
-                 pw.l.Kt("enchantingTable", {
-                   Kj: Fw,
+               case PO.tc.EnchantingTable:
+                 uO.k.kL("enchantingTable", {
+                   dQ: TO,
```

#### 606. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6174-L6175` → after: `L6253-L6254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6253-L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6253-L6254) · [Before (L6174-L6175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6174-L6175)

```diff
-               case Ew.jc.HotbarRequest:
-                 pw.l.Kt("setSelectedInventorySlotI", Pw, !0);
+               case PO.tc.HotbarRequest:
+                 uO.k.kL("setSelectedInventorySlotI", DO, !0);
```

#### 607. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6177-L6178` → after: `L6256-L6257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6256-L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6256-L6257) · [Before (L6177-L6178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6177-L6178)

```diff
-               case Ew.jc.Scrolled:
-                 pw.l.Kt("ScrollInventorySlot", Pw);
+               case PO.tc.Scrolled:
+                 uO.k.kL("ScrollInventorySlot", DO);
```

#### 608. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6180-L6181` → after: `L6259-L6260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6259-L6260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6259-L6260) · [Before (L6180-L6181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6180-L6181)

```diff
-               case Ew.jc.NumberKey:
-                 pw.l.Kt("numkeyPressed", Pw + 1);
+               case PO.tc.NumberKey:
+                 uO.k.kL("numkeyPressed", DO + 1);
```

#### 609. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6183-L6184` → after: `L6262-L6263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6262-L6263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6262-L6263) · [Before (L6183-L6184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6183-L6184)

```diff
-               case Ew.jc.DropRequested:
-                 pw.l.Kt("DropInvenItem", 0 !== Pw);
+               case PO.tc.DropRequested:
+                 uO.k.kL("DropInvenItem", 0 !== DO);
```

#### 610. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6187` → after: `L6266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6266) · [Before (L6187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6187)

```diff
-                 throw new hw.e(`InventoryEvent of no kind: what ${ww}`)
+                 throw new EO.d(`InventoryEvent of no kind: what ${OO}`)
```

#### 611. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6196` → after: `L6275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6275) · [Before (L6196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6196)

```diff
-         this.Kt("shotPlayer", {
+         this.kL("shotPlayer", {
```

#### 612. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6204` → after: `L6283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6283) · [Before (L6204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6204)

```diff
-         if (0 === (Uw & Qw.Hb.Watched)) this.Kt("closeShopOnDamaged", null);
+         if (0 === (MO & zO.Kb.Watched)) this.kL("closeShopOnDamaged", null);
```

#### 613. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6207-L6208` → after: `L6286-L6287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6286-L6287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6286-L6287) · [Before (L6207-L6208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6207-L6208)

```diff
-           pw.l.Kt("damagedByOtherPlayer", {
-             GF: null,
+           uO.k.kL("damagedByOtherPlayer", {
+             pD: null,
```

#### 614. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6210` → after: `L6289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6289) · [Before (L6210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6210)

```diff
-             Su: ww
+             tM: OO
```

#### 615. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6216-L6217` → after: `L6295-L6296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6295-L6296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6295-L6296) · [Before (L6216-L6217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6216-L6217)

```diff
-           pw.l.Kt("yourAttackHit", {
-             DD: Fw,
+           uO.k.kL("yourAttackHit", {
+             SO: TO,
```

#### 616. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6224` → after: `L6303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6303) · [Before (L6224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6224)

```diff
-         this.localPhysicsType = ww, this.Kt("PlayerPhysicsTypeUpdate", ww)
+         this.localPhysicsType = OO, this.kL("PlayerPhysicsTypeUpdate", OO)
```

#### 617. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6228` → after: `L6307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6307) · [Before (L6228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6228)

```diff
-           ww === Qw.Bd.UPDATE ? (0, Yw.i)(Pw, {
+           OO === zO.Ed.UPDATE ? (0, WO.k)(DO, {
```

#### 618. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6233` → after: `L6312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6312) · [Before (L6233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6233)

```diff
-           }) : Bw.e.remove(Pw)
+           }) : iO.c.remove(DO)
```

#### 619. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6240` → after: `L6319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6319) · [Before (L6240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6240)

```diff
-         this.Kt("showBottomMessage", {
+         this.kL("showBottomMessage", {
```

#### 620. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6247` → after: `L6326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6326) · [Before (L6247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6247)

```diff
-         this.Kt("showBottomMessage", Vu)
+         this.kL("showBottomMessage", tH)
```

#### 621. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6251` → after: `L6330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6330) · [Before (L6251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6251)

```diff
-         !this.zoomUnshown || ww && this.zoomHeld || (this.zoomUnshown = !1, this.Kt("cameraZoomSet", this.zoom)), this.zoomHeld = ww
+         !this.zoomUnshown || OO && this.zoomHeld || (this.zoomUnshown = !1, this.kL("cameraZoomSet", this.zoom)), this.zoomHeld = OO
```

#### 622. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6256-L6260` → after: `L6335-L6339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6335-L6339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6335-L6339) · [Before (L6256-L6260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6256-L6260)

```diff
-             GF: Pw,
-             vF: Uw
-           } = (0, Yu.e)(Su.t, ww);
-           pw.l.Kt("damagedByOtherPlayer", {
-             GF: Pw,
+             pD: DO,
+             wD: MO
+           } = (0, YH.e)(WH.s, OO);
+           uO.k.kL("damagedByOtherPlayer", {
+             pD: DO,
```

#### 623. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6281` → after: `L6360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6360) · [Before (L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6281)

```diff
-                   mode: Ew.Pd.All,
+                   mode: PO.ie.All,
```

#### 624. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6285-L6286` → after: `L6364-L6365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6364-L6365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6364-L6365) · [Before (L6285-L6286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6285-L6286)

```diff
-               } return Fw ? Uw.size > Ew.vc ? {
-               mode: Ew.Pd.All,
+               } return TO ? MO.size > PO.Gc ? {
+               mode: PO.ie.All,
```

#### 625. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6289` → after: `L6368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6368) · [Before (L6289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6289)

```diff
-               mode: Ew.Pd.Filter,
+               mode: PO.ie.Filter,
```

#### 626. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6292` → after: `L6371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6371) · [Before (L6292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6292)

```diff
-               mode: Ew.Pd.Off,
+               mode: PO.ie.Off,
```

#### 627. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6298` → after: `L6377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6377) · [Before (L6298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6298)

```diff
-             mode: Ew.Pd.All,
+             mode: PO.ie.All,
```

#### 628. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6302` → after: `L6381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6381) · [Before (L6302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6302)

```diff
-         if (Uw.mode === Ew.Pd.Off && !this.vetoSet) return;
+         if (MO.mode === PO.ie.Off && !this.vetoSet) return;
```

#### 629. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6304` → after: `L6383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6383) · [Before (L6304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6304)

```diff
-         (0, Ew.Bf)(Pw, 0, Uw.mode, Uw.roots.length, Fw) ? this.vetoSet = Uw.mode !== Ew.Pd.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
+         (0, PO.Vf)(DO, 0, MO.mode, MO.roots.length, TO) ? this.vetoSet = MO.mode !== PO.ie.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
```

#### 630. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6317` → after: `L6396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6396) · [Before (L6317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6317)

```diff
-           for (const Uw of ww) Uw.onPlayerAltAction && (Pw |= 1 << Ew.Zb.AltAction), (Uw.onPlayerClick || Uw.onPlayerClickUp || Uw.onPlayerAttackEntity) && (Pw |= 1 << Ew.Zb.Click), Uw.onPlayerChangeBlock && (Pw |= 1 << Ew.Zb.ChangeBlock), Uw.onPlayerDropItem && (Pw |= 1 << Ew.Zb … [truncated]
+           for (const MO of OO) MO.onPlayerAltAction && (DO |= 1 << PO.ac.AltAction), (MO.onPlayerClick || MO.onPlayerClickUp || MO.onPlayerAttackEntity) && (DO |= 1 << PO.ac.Click), MO.onPlayerChangeBlock && (DO |= 1 << PO.ac.ChangeBlock), MO.onPlayerDropItem && (DO |= 1 << PO.ac … [truncated]
```

#### 631. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6320` → after: `L6399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6399) · [Before (L6320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6320)

```diff
-         (0 !== Uw || this.hooksSet) && ((0, Ew.Lf)(Pw, 0, Uw) ? this.hooksSet = 0 !== Uw : this.onError(new Error("SetHooks didn't fit the command ring")))
+         (0 !== MO || this.hooksSet) && ((0, PO.cg)(DO, 0, MO) ? this.hooksSet = 0 !== MO : this.onError(new Error("SetHooks didn't fit the command ring")))
```

#### 632. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6329` → after: `L6408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6408) · [Before (L6329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6329)

```diff
-         Pw !== this.promptWatchSent && ww && !this.stopped() && (0, Ew.ng)(ww, 0, bu[Pw]) && (this.promptWatchSent = Pw)
+         DO !== this.promptWatchSent && OO && !this.stopped() && (0, PO.Jg)(OO, 0, GH[DO]) && (this.promptWatchSent = DO)
```

#### 633. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6333` → after: `L6412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6412) · [Before (L6333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6333)

```diff
-         Pw && ww !== this.writtenPublicLobby && ((0, Ew.Zf)(Pw, 0, ww ? 1 : 0) ? this.writtenPublicLobby = ww : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
+         DO && OO !== this.writtenPublicLobby && ((0, PO.sg)(DO, 0, OO ? 1 : 0) ? this.writtenPublicLobby = OO : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
```

#### 634. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6337` → after: `L6416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6416) · [Before (L6337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6337)

```diff
-         Pw && ((0, Ew.Qf)(Pw, 0, null === ww ? 0 : 1, null === ww ? Xu : Iu.encode(ww)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
+         DO && ((0, PO.ig)(DO, 0, null === OO ? 0 : 1, null === OO ? VH : vH.encode(OO)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
```

#### 635. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6347` → after: `L6426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6426) · [Before (L6347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6347)

```diff
-             this.Wt(Uw)
+             this.xL(MO)
```

#### 636. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6353` → after: `L6432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6432) · [Before (L6353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6353)

```diff
-           pw.l.Kt(ww, Pw)
+           uO.k.kL(OO, DO)
```

#### 637. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6360` → after: `L6439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6439) · [Before (L6360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6360)

```diff
-           this.Wt(ww)
+           this.xL(OO)
```

#### 638. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6367` → after: `L6446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6446) · [Before (L6367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6367)

```diff
-           this.Wt(ww)
+           this.xL(OO)
```

#### 639. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6372` → after: `L6451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6451) · [Before (L6372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6372)

```diff
-         this.sessionLive = !1, this.localPhysicsType = Mw.k.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
+         this.sessionLive = !1, this.localPhysicsType = jO.q.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
```

#### 640. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6402` → after: `L6481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6481) · [Before (L6402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6402)

```diff
-         void 0 !== Pw && this.Wt(Pw)
+         void 0 !== DO && this.xL(DO)
```

#### 641. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6412` → after: `L6491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6491) · [Before (L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6412)

```diff
-             Uw ? this.onError(Dw) : this.Wt(Dw)
+             MO ? this.onError(SO) : this.xL(SO)
```

#### 642. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6420` → after: `L6499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6499) · [Before (L6420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6420)

```diff
-           this.Wt(Pw)
+           this.xL(DO)
```

#### 643. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6426` → after: `L6505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6505) · [Before (L6426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6426)

```diff
-       return ww === Ew.Gc ? null : String(ww)
+       return OO === PO.Rc ? null : String(OO)
```

#### 644. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6430` → after: `L6509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6509) · [Before (L6430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6430)

```diff
-       ww.yt(Qw.rd)
+       OO.fL(zO.yd)
```

#### 645. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6459-L6462` → after: `L6538-L6541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6538-L6541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6538-L6541) · [Before (L6459-L6462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6459-L6462)

```diff
-     var Kj = Uw(38075),
-       tj = Uw(7858),
-       ej = Uw(12782),
-       Qj = Uw(38098);
+     var aI = MO(38528),
+       QI = MO(7799),
+       LI = MO(13260),
+       gI = MO(38559);
```

#### 646. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6466` → after: `L6545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6545) · [Before (L6466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6466)

```diff
-           src: [...(0, ej.r)(ww).src],
+           src: [...(0, LI.x)(OO).src],
```

#### 647. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6471` → after: `L6550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6550) · [Before (L6471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6471)

```diff
-       return Pw.load = () => (Pw._preload = !0, (0, Qj.g)(ww), Uw()), Pw
+       return DO.load = () => (DO._preload = !0, (0, gI.e)(OO), MO()), DO
```

#### 648. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6499` → after: `L6578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6578) · [Before (L6499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6499)

```diff
-         (0, KF.k)(ww)
+         (0, aT.e)(OO)
```

#### 649. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6502` → after: `L6581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6581) · [Before (L6502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6502)

```diff
-         (0, LF.b)(ww, Pw, Uw)
+         (0, kT.e)(OO, DO, MO)
```

#### 650. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6505` → after: `L6584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6584) · [Before (L6505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6505)

```diff
-     var Wj = Uw(41848);
+     var XI = MO(41918);
```

#### 651. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6517` → after: `L6596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6596) · [Before (L6517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6517)

```diff
-         this.hidesHud !== ww && (this.hidesHud = ww, XU.d.set({
+         this.hidesHud !== OO && (this.hidesHud = OO, VM.e.set({
```

#### 652. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6530` → after: `L6609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6609) · [Before (L6530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6530)

```diff
-       return aj ??= new nj(new Wj.d(Aj)), aj
+       return CI ??= new pI(new XI.g(ZI)), CI
```

#### 653. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6539` → after: `L6618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6618) · [Before (L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6539)

```diff
-       XU.d.get("scriptedCameraFacing") !== ww && XU.d.set({
+       VM.e.get("scriptedCameraFacing") !== OO && VM.e.set({
```

#### 654. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6543-L6548` → after: `L6622-L6627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6622-L6627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6622-L6627) · [Before (L6543-L6548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6543-L6548)

```diff
-     var qj = Uw(12933),
-       Mj = Uw(12857),
-       mj = Uw(43730),
-       fj = Uw(44078),
-       Bj = Uw(6183);
-     const zj = Object.entries(Ew.Xb).reduce(((ww, Pw) => {
+     var AI = MO(9713),
+       RI = MO(9620),
+       jI = MO(43848),
+       eI = MO(44190),
+       yI = MO(6199);
+     const iI = Object.entries(PO.$b).reduce(((OO, DO) => {
```

#### 655. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6555` → after: `L6634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6634) · [Before (L6555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6555)

```diff
-       return 0 !== ((null !== (Uw = ww.itemFlags[Pw]) && void 0 !== Uw ? Uw : 0) & Ew.mc.Stackable)
+       return 0 !== ((null !== (MO = OO.itemFlags[DO]) && void 0 !== MO ? MO : 0) & PO.vc.Stackable)
```

#### 656. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6570` → after: `L6649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6649) · [Before (L6570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6570)

```diff
-           return Uw === Ew.sc ? void 0 : Uw
+           return MO === PO.Ac ? void 0 : MO
```

#### 657. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6574` → after: `L6653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6653) · [Before (L6574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6574)

```diff
-           const Fw = null !== (Uw = ww.itemHarvests[Pw]) && void 0 !== Uw ? Uw : 0;
+           const TO = null !== (MO = OO.itemHarvests[DO]) && void 0 !== MO ? MO : 0;
```

#### 658. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6579-L6580` → after: `L6658-L6659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6658-L6659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6658-L6659) · [Before (L6579-L6580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6579-L6580)

```diff
-           const Dw = null !== (Uw = ww.itemLevels[Pw]) && void 0 !== Uw ? Uw : Ew.sc;
-           return Dw !== Ew.sc ? Dw : null !== (Fw = (0, gu.harvestsNullLevelOf)(Pw)) && void 0 !== Fw ? Fw : void 0
+           const SO = null !== (MO = OO.itemLevels[DO]) && void 0 !== MO ? MO : PO.Ac;
+           return SO !== PO.Ac ? SO : null !== (TO = (0, xH.harvestsNullLevelOf)(DO)) && void 0 !== TO ? TO : void 0
```

#### 659. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6601` → after: `L6680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6680) · [Before (L6601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6601)

```diff
-           if (void 0 === Pw) throw new Error(`No item is named ${ww}, an item's root`);
+           if (void 0 === DO) throw new Error(`No item is named ${OO}, an item's root`);
```

#### 660. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6612-L6619` → after: `L6691-L6698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6691-L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6691-L6698) · [Before (L6612-L6619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6612-L6619)

```diff
-           blockFlags: kj(Dw, Ew.I.BYTES, Ew.I.flags),
-           blockHarvestTypes: kj(Dw, Ew.I.BYTES, Ew.I.harvestType),
-           blockHarvestLevels: kj(Dw, Ew.I.BYTES, Ew.I.harvestLevel),
-           blockAttachedTops: xj(Dw, Ew.I.BYTES, Ew.I.attachedTop),
-           itemFlags: kj(uw, Ew.qc.BYTES, Ew.qc.flags),
-           itemHarvests: kj(uw, Ew.qc.BYTES, Ew.qc.harvests),
-           itemLevels: kj(uw, Ew.qc.BYTES, Ew.qc.level)
-         }, (0, Bj.k)(Object.freeze(Fw)), (0, fj.f)()
+           blockFlags: NI(SO, PO.x.BYTES, PO.x.flags),
+           blockHarvestTypes: NI(SO, PO.x.BYTES, PO.x.harvestType),
+           blockHarvestLevels: NI(SO, PO.x.BYTES, PO.x.harvestLevel),
+           blockAttachedTops: lI(SO, PO.x.BYTES, PO.x.attachedTop),
+           itemFlags: NI(HO, PO.yc.BYTES, PO.yc.flags),
+           itemHarvests: NI(HO, PO.yc.BYTES, PO.yc.harvests),
+           itemLevels: NI(HO, PO.yc.BYTES, PO.yc.level)
+         }, (0, yI.n)(Object.freeze(TO)), (0, eI.e)()
```

#### 661. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6622-L6624` → after: `L6701-L6703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6701-L6703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6701-L6703) · [Before (L6622-L6624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6622-L6624)

```diff
-         if ("number" === typeof ww) return void 0 === (0, Bj.f)(ww) ? void 0 : ww;
-         const Pw = (0, Bj.d)(ww);
-         return void 0 === Pw && Sj.test(ww) ? void 0 === (0, Bj.f)(+ww) ? void 0 : +ww : Pw
+         if ("number" === typeof OO) return void 0 === (0, yI.i)(OO) ? void 0 : OO;
+         const DO = (0, yI.e)(OO);
+         return void 0 === DO && WI.test(OO) ? void 0 === (0, yI.i)(+OO) ? void 0 : +OO : DO
```

#### 662. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6627` → after: `L6706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6706) · [Before (L6627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6627)

```diff
-         if (!ww || ww === qj.b) return qj.c;
+         if (!OO || OO === AI.d) return AI.h;
```

#### 663. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6629` → after: `L6708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6708) · [Before (L6629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6629)

```diff
-         if (void 0 === Pw) throw new Error(`Item ${ww} not found in registry`);
+         if (void 0 === DO) throw new Error(`Item ${OO} not found in registry`);
```

#### 664. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6633` → after: `L6712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6712) · [Before (L6633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6633)

```diff
-         return 0 !== ww && void 0 !== (0, Bj.f)(ww) ? this.metaOf(ww).rootId : ww
+         return 0 !== OO && void 0 !== (0, yI.i)(OO) ? this.metaOf(OO).rootId : OO
```

#### 665. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6636` → after: `L6715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6715) · [Before (L6636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6636)

```diff
-         return this.metas[ww] ??= (0, Mj.i)((0, Bj.f)(ww), ww, this.rootIdOf, (0, gu.rootMetaDescOf)(ww))
+         return this.metas[OO] ??= (0, RI.k)((0, yI.i)(OO), OO, this.rootIdOf, (0, xH.rootMetaDescOf)(OO))
```

#### 666. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6639` → after: `L6718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6718) · [Before (L6639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6639)

```diff
-         if (!ww || ww === qj.b) return 0;
+         if (!OO || OO === AI.d) return 0;
```

#### 667. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6641` → after: `L6720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6720) · [Before (L6641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6641)

```diff
-         if (void 0 === Pw) throw new Error(`Invalid block name. You sent ${ww}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
+         if (void 0 === DO) throw new Error(`Invalid block name. You sent ${OO}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
```

#### 668. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6645` → after: `L6724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6724) · [Before (L6645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6645)

```diff
-         if (!ww || ww === qj.b) return qj.b;
+         if (!OO || OO === AI.d) return AI.d;
```

#### 669. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6647-L6648` → after: `L6726-L6727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6726-L6727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6726-L6727) · [Before (L6647-L6648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6647-L6648)

```diff
-         if (void 0 === Pw) throw new Error(`Item ${ww} not found in registry`);
-         return (0, Bj.f)(Pw)
+         if (void 0 === DO) throw new Error(`Item ${OO} not found in registry`);
+         return (0, yI.i)(DO)
```

#### 670. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6652` → after: `L6731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6731) · [Before (L6652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6652)

```diff
-         if (ww === qj.b) return 0;
+         if (OO === AI.d) return 0;
```

#### 671. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6656-L6657` → after: `L6735-L6736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6735-L6736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6735-L6736) · [Before (L6656-L6657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6656-L6657)

```diff
-             Fw = Pw > 0 ? (0, Bj.d)(ww.slice(0, Pw)) : void 0;
-           Uw = void 0 !== Fw && this.isBlockId(Fw) && (0, gu.rootMetaDescOf)(Fw) === ww ? Fw : void 0
+             TO = DO > 0 ? (0, yI.e)(OO.slice(0, DO)) : void 0;
+           MO = void 0 !== TO && this.isBlockId(TO) && (0, xH.rootMetaDescOf)(TO) === OO ? TO : void 0
```

#### 672. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6660` → after: `L6739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6739) · [Before (L6660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6660)

```diff
-         if (!Pw) throw new Error(`Invalid block name. You sent ${ww}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
+         if (!DO) throw new Error(`Invalid block name. You sent ${OO}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
```

#### 673. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6667` → after: `L6746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6746) · [Before (L6667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6667)

```diff
-         return 0 !== ww && (0, Bj.f)(ww) || qj.b
+         return 0 !== OO && (0, yI.i)(OO) || AI.d
```

#### 674. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6675` → after: `L6754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6754) · [Before (L6675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6675)

```diff
-           name: (0, Bj.f)(Pw),
+           name: (0, yI.i)(DO),
```

#### 675. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6685` → after: `L6764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6764) · [Before (L6685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6685)

```diff
-         if (mj.e.has(Pw)) {
+         if (jI.c.has(DO)) {
```

#### 676. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6701-L6702` → after: `L6780-L6781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6780-L6781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6780-L6781) · [Before (L6701-L6702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6701-L6702)

```diff
-           throw new Error(`ClientApi.${ww} is not available yet in the wasm client (${Pw})`)
-         }(`getItemStat("${ww}")`, `a table of the stat: the wasm client answers ${Object.keys(ij).join(", ")}`), Pw
+           throw new Error(`ClientApi.${OO} is not available yet in the wasm client (${DO})`)
+         }(`getItemStat("${OO}")`, `a table of the stat: the wasm client answers ${Object.keys(fI).join(", ")}`), DO
```

#### 677. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6707` → after: `L6786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6786) · [Before (L6707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6707)

```diff
-         return null !== Dw && void 0 !== Dw || "displayName" !== Pw ? Dw : this.getItemName(ww)
+         return null !== SO && void 0 !== SO || "displayName" !== DO ? SO : this.getItemName(OO)
```

#### 678. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6713` → after: `L6792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6792) · [Before (L6713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6713)

```diff
-         return this.getClientOption(`${ww}GunStats`)
+         return this.getClientOption(`${OO}GunStats`)
```

#### 679. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6720` → after: `L6799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6799) · [Before (L6720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6720)

```diff
-         return 0 !== ((null !== (Pw = this.props.blockFlags[ww]) && void 0 !== Pw ? Pw : 0) & Ew.E.Solid)
+         return 0 !== ((null !== (DO = this.props.blockFlags[OO]) && void 0 !== DO ? DO : 0) & PO.t.Solid)
```

#### 680. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6727` → after: `L6806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6806) · [Before (L6727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6727)

```diff
-         return 0 !== ((null !== (Pw = this.props.blockFlags[ww]) && void 0 !== Pw ? Pw : 0) & Ew.E.Fluid)
+         return 0 !== ((null !== (DO = this.props.blockFlags[OO]) && void 0 !== DO ? DO : 0) & PO.t.Fluid)
```

#### 681. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6731` → after: `L6810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6810) · [Before (L6731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6731)

```diff
-         return 0 !== ((null !== (Pw = this.props.blockFlags[ww]) && void 0 !== Pw ? Pw : 0) & Ew.E.PlaceOver)
+         return 0 !== ((null !== (DO = this.props.blockFlags[OO]) && void 0 !== DO ? DO : 0) & PO.t.PlaceOver)
```

#### 682. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6735` → after: `L6814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6814) · [Before (L6735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6735)

```diff
-         return null !== (Pw = this.props.blockAttachedTops[ww]) && void 0 !== Pw ? Pw : 0
+         return null !== (DO = this.props.blockAttachedTops[OO]) && void 0 !== DO ? DO : 0
```

#### 683. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6752-L6754` → after: `L6831-L6833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6831-L6833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6831-L6833) · [Before (L6752-L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6752-L6754)

```diff
-               for (let ww = 0; ww + Ew.Ad.BYTES <= uw; ww += Ew.Ad.BYTES) pw.push(Object.freeze({
-                 item: Pw.nameOfId(Ew.Ad.item(jw, ww)),
-                 amt: Ew.Ad.amount(jw, ww)
+               for (let OO = 0; OO + PO.Wd.BYTES <= HO; OO += PO.Wd.BYTES) uO.push(Object.freeze({
+                 item: DO.nameOfId(PO.Wd.item(IO, OO)),
+                 amt: PO.Wd.amount(IO, OO)
```

#### 684. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6774-L6780` → after: `L6853-L6860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6853-L6860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6853-L6860) · [Before (L6774-L6780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6774-L6780)

```diff
-     var yj = Uw(41411),
-       Rj = Uw(38617),
-       Oj = Uw(39051),
-       cj = Uw(12450),
-       Tj = Uw(41767),
-       Jj = Uw(42466),
-       Vj = Uw(55270);
+     var rI = MO(41490),
+       cI = MO(38938),
+       JI = MO(39177),
+       BI = MO(12899),
+       mI = MO(41819),
+       FI = MO(1170),
+       tI = MO(42557),
+       oI = MO(55411);
```

#### 685. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6788` → after: `L6868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6868) · [Before (L6788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6788)

```diff
-       return Pw.byteLength < Qw.Ec ? Pw : Pw.subarray(0, Qw.Ec - 1)
+       return DO.byteLength < zO.Dc ? DO : DO.subarray(0, zO.Dc - 1)
```

#### 686. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6796` → after: `L6876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6876) · [Before (L6796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6796)

```diff
-         this.keyframesVersion = rj, this.reloadFrom = null !== (ww = null === (Pw = this.view()) || void 0 === Pw ? void 0 : Pw.version) && void 0 !== ww ? ww : rj
+         this.keyframesVersion = vI, this.reloadFrom = null !== (OO = null === (DO = this.view()) || void 0 === DO ? void 0 : DO.version) && void 0 !== OO ? OO : vI
```

#### 687. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6799` → after: `L6879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6879) · [Before (L6799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6799)

```diff
-         const Pw = 1 === this.deps.core.rww(ww);
+         const DO = 1 === this.deps.core.WOO(OO);
```

#### 688. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6821` → after: `L6901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6901) · [Before (L6821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6821)

```diff
-         this.deps.replay.setCameraMode(Vj.b.indexOf(ww))
+         this.deps.replay.setCameraMode(oI.d.indexOf(OO))
```

#### 689. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6825` → after: `L6905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6905) · [Before (L6825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6825)

```diff
-         const Pw = Ew.y.replayViewPtr(this.deps.apiView(), 0);
+         const DO = PO.q.replayViewPtr(this.deps.apiView(), 0);
```

#### 690. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6827-L6828` → after: `L6907-L6908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6907-L6908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6907-L6908) · [Before (L6827-L6828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6827-L6828)

```diff
-         const Uw = new DataView(this.deps.buffer(), Pw, Ew.ud.BYTES),
-           Fw = Ew.ud.version(Uw, 0),
+         const MO = new DataView(this.deps.buffer(), DO, PO.Nd.BYTES),
+           TO = PO.Nd.version(MO, 0),
```

#### 691. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6831` → after: `L6911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6911) · [Before (L6831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6831)

```diff
-         const uw = Ew.ud.markIn(Uw, 0),
+         const HO = PO.Nd.markIn(MO, 0),
```

#### 692. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6834-L6839` → after: `L6914-L6919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6914-L6919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6914-L6919) · [Before (L6834-L6839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6834-L6839)

```diff
-             state: Ew.ud.state(Uw, 0),
-             cameraMode: null !== (ww = Vj.b[Ew.ud.cameraMode(Uw, 0)]) && void 0 !== ww ? ww : "recording",
-             yt: Ew.ud.yt(Uw, 0),
-             totalTicks: Ew.ud.totalTicks(Uw, 0),
-             speed: Ew.ud.speed(Uw, 0),
-             mark: uw === Ew.td ? null : {
+             state: PO.Nd.state(MO, 0),
+             cameraMode: null !== (OO = oI.d[PO.Nd.cameraMode(MO, 0)]) && void 0 !== OO ? OO : "recording",
+             fL: PO.Nd.fL(MO, 0),
+             totalTicks: PO.Nd.totalTicks(MO, 0),
+             speed: PO.Nd.speed(MO, 0),
+             mark: HO === PO.Jd ? null : {
```

#### 693. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6841` → after: `L6921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6921) · [Before (L6841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6841)

```diff
-               outTick: Ew.ud.markOut(Uw, 0)
+               outTick: PO.Nd.markOut(MO, 0)
```

#### 694. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6843` → after: `L6923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6923) · [Before (L6843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6843)

```diff
-             editVersion: Ew.ud.editVersion(Uw, 0)
+             editVersion: PO.Nd.editVersion(MO, 0)
```

#### 695. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6851` → after: `L6931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6931) · [Before (L6851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6851)

```diff
-         const Pw = this.reloadFrom === rj && ww.state !== Qw.ed.Cropping && ww.state !== Qw.ed.None,
+         const DO = this.reloadFrom === vI && OO.state !== zO.jd.Cropping && OO.state !== zO.jd.None,
```

#### 696. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6856` → after: `L6936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6936) · [Before (L6856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6856)

```diff
-         } = this.deps, Dw = Fw.Bww(), uw = Fw.Je(), jw = [];
+         } = this.deps, SO = TO.POO(), HO = TO.Ng(), IO = [];
```

#### 697. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6858` → after: `L6938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6938) · [Before (L6858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6858)

```diff
-           const ww = new DataView(this.deps.buffer(), uw, Dw * Qw.sc);
+           const OO = new DataView(this.deps.buffer(), HO, SO * zO.pc);
```

#### 698. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6860` → after: `L6940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6940) · [Before (L6860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6860)

```diff
-             const Uw = Pw * Qw.sc,
+             const MO = DO * zO.pc,
```

#### 699. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6863-L6866` → after: `L6943-L6946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6943-L6946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6943-L6946) · [Before (L6863-L6866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6863-L6866)

```diff
-               yt: ww.getUint32(Uw + Qw.Dc, !0),
-               position: [Fw(Qw.Ac), Fw(Qw.Ac + 8), Fw(Qw.Ac + 16)],
-               direction: [Fw(Qw.vc), Fw(Qw.vc + 8), Fw(Qw.vc + 16)],
-               easing: [Fw(Qw.wc), Fw(Qw.wc + 8), Fw(Qw.wc + 16), Fw(Qw.wc + 24)]
+               fL: OO.getUint32(MO + zO.zc, !0),
+               position: [TO(zO.vc), TO(zO.vc + 8), TO(zO.vc + 16)],
+               direction: [TO(zO.tc), TO(zO.tc + 8), TO(zO.tc + 16)],
+               easing: [TO(zO.uc), TO(zO.uc + 8), TO(zO.uc + 16), TO(zO.uc + 24)]
```

#### 700. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6874` → after: `L6954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6954) · [Before (L6874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6874)

```diff
-           Pw = [Ew.y.eye(ww, 0, 0), Ew.y.eye(ww, 0, 1), Ew.y.eye(ww, 0, 2)];
+           DO = [PO.q.eye(OO, 0, 0), PO.q.eye(OO, 0, 1), PO.q.eye(OO, 0, 2)];
```

#### 701. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6878` → after: `L6958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6958) · [Before (L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6878)

```diff
-         }(Ew.y.heading(ww, 0), Ew.y.pitch(ww, 0)))
+         }(PO.q.heading(OO, 0), PO.q.pitch(OO, 0)))
```

#### 702. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6881` → after: `L6961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6961) · [Before (L6881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6881)

```diff
-         return this.deps.replay.setKeyframe(ww.yt, Float64Array.from([...ww.position, ...ww.direction, ...ww.easing]))
+         return this.deps.replay.setKeyframe(OO.fL, Float64Array.from([...OO.position, ...OO.direction, ...OO.easing]))
```

#### 703. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6891` → after: `L6971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6971) · [Before (L6891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6891)

```diff
-         return this.deps.replay.setMark(null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.inTick) && void 0 !== Pw ? Pw : -1, null !== (Uw = null === ww || void 0 === ww ? void 0 : ww.outTick) && void 0 !== Uw ? Uw : -1)
+         return this.deps.replay.setMark(null !== (DO = null === OO || void 0 === OO ? void 0 : OO.inTick) && void 0 !== DO ? DO : -1, null !== (MO = null === OO || void 0 === OO ? void 0 : OO.outTick) && void 0 !== MO ? MO : -1)
```

#### 704. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6908` → after: `L6988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6988) · [Before (L6908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6908)

```diff
-         return null !== Uw && (0, Ew.lf)(Uw, 0, ww, null === Pw ? Ij : Xj.encode(Pw))
+         return null !== MO && (0, PO.Df)(MO, 0, OO, null === DO ? VI : bI.encode(DO))
```

#### 705. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6913` → after: `L6993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6993) · [Before (L6913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6913)

```diff
-         return null !== Dw && (0, Ew.hf)(Dw, 0, Pw, Uw, uw, Xj.encode(ww))
+         return null !== SO && (0, PO.zf)(SO, 0, DO, MO, HO, bI.encode(OO))
```

#### 706. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6917` → after: `L6997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6997) · [Before (L6917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6917)

```diff
-         return null !== Dw && (0, Ew.of)(Dw, 0, ww, Pw, Math.max(0, Uw), Xj.encode(Fw))
+         return null !== SO && (0, PO.Gf)(SO, 0, OO, DO, Math.max(0, MO), bI.encode(TO))
```

#### 707. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6925` → after: `L7005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7005) · [Before (L6925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6925)

```diff
-                 return ww + ou.Gb + (null !== (Uw = null === Pw || void 0 === Pw ? void 0 : Pw.byteLength) && void 0 !== Uw ? Uw : 0)
+                 return OO + uH.xb + (null !== (MO = null === DO || void 0 === DO ? void 0 : DO.byteLength) && void 0 !== MO ? MO : 0)
```

#### 708. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6932` → after: `L7012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7012) · [Before (L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6932)

```diff
-               Fw.setUint16(Dw, null !== (uw = null === jw || void 0 === jw ? void 0 : jw.byteLength) && void 0 !== uw ? uw : Qw.Ec, !0), Dw += ou.Gb, null !== jw && (Uw.set(jw, Dw), Dw += jw.byteLength)
+               TO.setUint16(SO, null !== (HO = null === IO || void 0 === IO ? void 0 : IO.byteLength) && void 0 !== HO ? HO : zO.Dc, !0), SO += uH.xb, null !== IO && (MO.set(IO, SO), SO += IO.byteLength)
```

#### 709. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6936` → after: `L7016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7016) · [Before (L6936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6936)

```diff
-         return null !== uw && (0, Ew.if)(uw, 0, null !== (Fw = ww.id) && void 0 !== Fw ? Fw : Ew.Ic, null !== (Dw = Pw.id) && void 0 !== Dw ? Dw : Ew.Ic, jw)
+         return null !== HO && (0, PO.Cf)(HO, 0, null !== (TO = OO.id) && void 0 !== TO ? TO : PO.Tc, null !== (SO = DO.id) && void 0 !== SO ? SO : PO.Tc, IO)
```

#### 710. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6947` → after: `L7027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7027) · [Before (L6947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6947)

```diff
-         this.deps.core.qww()
+         this.deps.core.aOO()
```

#### 711. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6960` → after: `L7040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7040) · [Before (L6960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6960)

```diff
-         this.deps = ww, this.state = Zu.e, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (Pw = ww.now) && void 0 !== Pw ? Pw : () => performance.now()
+         this.deps = OO, this.state = PH.b, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (DO = OO.now) && void 0 !== DO ? DO : () => performance.now()
```

#### 712. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6971` → after: `L7051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7051) · [Before (L6971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6971)

```diff
-         this.live && (this.viewerShown(!0 === (null === (Pw = (Uw = this.deps).viewerOpen) || void 0 === Pw ? void 0 : Pw.call(Uw))), this.deps.client.recorderSession(ww, (0, Vj.f)()))
+         this.live && (this.viewerShown(!0 === (null === (DO = (MO = this.deps).viewerOpen) || void 0 === DO ? void 0 : DO.call(MO))), this.deps.client.recorderSession(OO, (0, oI.e)()))
```

#### 713. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6978` → after: `L7058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7058) · [Before (L6978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6978)

```diff
-         this.live && (this.state.recording || !0 !== (null === (ww = (Pw = this.deps).viewerOpen) || void 0 === ww ? void 0 : ww.call(Pw))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(Qw.Qc.ToggleRecording)) : this. … [truncated]
+         this.live && (this.state.recording || !0 !== (null === (OO = (DO = this.deps).viewerOpen) || void 0 === OO ? void 0 : OO.call(DO))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(zO.Vc.ToggleRecording)) : this. … [truncated]
```

#### 714. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6981` → after: `L7061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7061) · [Before (L6981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6981)

```diff
-         this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(Qw.Qc.SaveClip) : this.deps.notify(cj.d.appCantSave) : this.deps.notify(cj.d.clippingNotOn)
+         this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(zO.Vc.SaveClip) : this.deps.notify(BI.e.appCantSave) : this.deps.notify(BI.e.clippingNotOn)
```

#### 715. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6984` → after: `L7064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7064) · [Before (L6984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6984)

```diff
-         this.live && this.deps.client.recorderControl(ww ? Qw.Qc.ViewerOpened : Qw.Qc.ViewerClosed)
+         this.live && this.deps.client.recorderControl(OO ? zO.Vc.ViewerOpened : zO.Vc.ViewerClosed)
```

#### 716. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7010` → after: `L7090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7090) · [Before (L7010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7010)

```diff
-         this.deps.client.recorderOption(ww, void 0 === Pw || null === Pw ? null : null !== (Uw = JSON.stringify(Pw)) && void 0 !== Uw ? Uw : null)
+         this.deps.client.recorderOption(OO, void 0 === DO || null === DO ? null : null !== (MO = JSON.stringify(DO)) && void 0 !== MO ? MO : null)
```

#### 717. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7039` → after: `L7119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7119) · [Before (L7039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7039)

```diff
-         } = this.deps, Dw = cj.d;
+         } = this.deps, SO = BI.e;
```

#### 718. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7041` → after: `L7121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7121) · [Before (L7041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7041)

```diff
-           case Qw.Oc.RecordingStarted:
+           case zO.Tc.RecordingStarted:
```

#### 719. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7048-L7049` → after: `L7128-L7129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7128-L7129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7128-L7129) · [Before (L7048-L7049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7048-L7049)

```diff
-           case Qw.Oc.RecordingStopped:
-             this.stopRecording(), this.deps.canDownload() && Fw(Dw.recordingStopped), this.saveState(Qw.Yc.Recording, "saving");
+           case zO.Tc.RecordingStopped:
+             this.stopRecording(), this.deps.canDownload() && TO(SO.recordingStopped), this.saveState(zO.ad.Recording, "saving");
```

#### 720. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7051` → after: `L7131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7131) · [Before (L7051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7051)

```diff
-           case Qw.Oc.RecordingDiscarded:
+           case zO.Tc.RecordingDiscarded:
```

#### 721. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7054` → after: `L7134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7134) · [Before (L7054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7054)

```diff
-           case Qw.Oc.RecordingTurnedOff:
+           case zO.Tc.RecordingTurnedOff:
```

#### 722. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7057` → after: `L7137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7137) · [Before (L7057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7057)

```diff
-           case Qw.Oc.LimitReached:
+           case zO.Tc.LimitReached:
```

#### 723. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7060-L7061` → after: `L7140-L7141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7140-L7141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7140-L7141) · [Before (L7060-L7061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7060-L7061)

```diff
-           case Qw.Oc.ClipSaved:
-             this.saveState(Qw.Yc.Clip, "saving");
+           case zO.Tc.ClipSaved:
+             this.saveState(zO.ad.Clip, "saving");
```

#### 724. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7063` → after: `L7143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7143) · [Before (L7063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7063)

```diff
-           case Qw.Oc.ClipEmpty:
+           case zO.Tc.ClipEmpty:
```

#### 725. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7066` → after: `L7146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7146) · [Before (L7066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7066)

```diff
-           case Qw.Oc.ClippingNotOn:
+           case zO.Tc.ClippingNotOn:
```

#### 726. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7069` → after: `L7149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7149) · [Before (L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7069)

```diff
-           case Qw.Oc.Disallowed:
+           case zO.Tc.Disallowed:
```

#### 727. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7072` → after: `L7152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7152) · [Before (L7072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7072)

```diff
-           case Qw.Oc.ClippingOn:
+           case zO.Tc.ClippingOn:
```

#### 728. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7079` → after: `L7159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7159) · [Before (L7079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7079)

```diff
-           case Qw.Oc.ClippingOff:
+           case zO.Tc.ClippingOff:
```

#### 729. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7086` → after: `L7166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7166) · [Before (L7086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7086)

```diff
-           case Qw.Oc.ClipSettingsChanged:
+           case zO.Tc.ClipSettingsChanged:
```

#### 730. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7092` → after: `L7172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7172) · [Before (L7092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7092)

```diff
-           case Qw.Oc.SaveBusy:
+           case zO.Tc.SaveBusy:
```

#### 731. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7095` → after: `L7175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7175) · [Before (L7095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7095)

```diff
-           case Qw.Oc.CloseViewerFirst:
+           case zO.Tc.CloseViewerFirst:
```

#### 732. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7100-L7101` → after: `L7180-L7181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7180-L7181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7180-L7181) · [Before (L7100-L7101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7100-L7101)

```diff
-         if (!this.deps.canDownload()) return this.saveState(ww, "failed"), void this.deps.notify(cj.d.appCantSave);
-         this.deps.download(Pw), this.saveState(ww, "done"), this.deps.notify(ww === Qw.Yc.Clip ? cj.d.clipSaved : cj.d.recordingSaved)
+         if (!this.deps.canDownload()) return this.saveState(OO, "failed"), void this.deps.notify(BI.e.appCantSave);
+         this.deps.download(DO), this.saveState(OO, "done"), this.deps.notify(OO === zO.ad.Clip ? BI.e.clipSaved : BI.e.recordingSaved)
```

#### 733. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7104` → after: `L7184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7184) · [Before (L7104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7104)

```diff
-         this.saveState(ww, "failed"), this.deps.notify(ww === Qw.Yc.Clip ? cj.d.clipFailed : cj.d.recordingFailed)
+         this.saveState(OO, "failed"), this.deps.notify(OO === zO.ad.Clip ? BI.e.clipFailed : BI.e.recordingFailed)
```

#### 734. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7107` → after: `L7187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7187) · [Before (L7107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7107)

```diff
-         this.recordingSince = null, this.clipTickPending = !1, this.set(Zu.e)
+         this.recordingSince = null, this.clipTickPending = !1, this.set(PH.b)
```

#### 735. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7129` → after: `L7209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7209) · [Before (L7129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7129)

```diff
-         if (Pw + ou.Gb > Uw) return null;
+         if (DO + uH.xb > MO) return null;
```

#### 736. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7131` → after: `L7211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7211) · [Before (L7131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7131)

```diff
-         if (Pw += ou.Gb, Fw !== Qw.Ec) {
+         if (DO += uH.xb, TO !== zO.Dc) {
```

#### 737. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7136` → after: `L7216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7216) · [Before (L7136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7136)

```diff
-       return Pw === Uw ? Dw : null
+       return DO === MO ? SO : null
```

#### 738. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7153` → after: `L7233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7233) · [Before (L7153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7153)

```diff
-               case Qw.$c.Cleared:
+               case zO.ed.Cleared:
```

#### 739. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7155` → after: `L7235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7235) · [Before (L7155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7155)

```diff
-               case Qw.$c.Text:
+               case zO.ed.Text:
```

#### 740. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7157` → after: `L7237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7237) · [Before (L7157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7157)

```diff
-               case Qw.$c.Int:
+               case zO.ed.Int:
```

#### 741. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7159` → after: `L7239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7239) · [Before (L7159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7159)

```diff
-               case Qw.$c.Double:
+               case zO.ed.Double:
```

#### 742. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7174` → after: `L7254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7254) · [Before (L7174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7174)

```diff
-               case Qw.ad.FlyingText: {
+               case zO.id.FlyingText: {
```

#### 743. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7178-L7179` → after: `L7258-L7259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7258-L7259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7258-L7259) · [Before (L7178-L7179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7178-L7179)

```diff
-                   Dw: Uw,
-                   Fw: Fw,
+                   nD: MO,
+                   GD: TO,
```

#### 744. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7184` → after: `L7264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7264) · [Before (L7184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7184)

```diff
-               case Qw.ad.PlayerKilled: {
+               case zO.id.PlayerKilled: {
```

#### 745. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7194` → after: `L7274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7274) · [Before (L7194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7194)

```diff
-               case Qw.ad.Killfeed: {
+               case zO.id.Killfeed: {
```

#### 746. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7236` → after: `L7316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7316) · [Before (L7236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7236)

```diff
-       return (ww, Pw, uw, jw) => !(ww < Qw.U.ReplayFailed || ww > Qw.U.RecorderEvent) && (Uw = Pw, Fw = !0, (0, Ew.Wd)(ww, Pw, uw, jw, Dw) && Fw)
+       return (OO, DO, HO, IO) => !(OO < zO.Y.ReplayFailed || OO > zO.Y.RecorderEvent) && (MO = DO, TO = !0, (0, PO.pe)(OO, DO, HO, IO, SO) && TO)
```

#### 747. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7252` → after: `L7332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7332) · [Before (L7252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7252)

```diff
-               if (Dw + Qw.T > Uw.byteLength) throw new Error(`the recorder module's events end mid-head at ${Dw}`);
+               if (SO + zO.W > MO.byteLength) throw new Error(`the recorder module's events end mid-head at ${SO}`);
```

#### 748. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7256-L7258` → after: `L7336-L7338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7336-L7338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7336-L7338) · [Before (L7256-L7258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7256-L7258)

```diff
-                 pw = Dw + Qw.T;
-               if (pw + jw > Uw.byteLength || !Pw(uw, Fw, pw, jw)) throw new Error(`the recorder module wrote a malformed event ${uw} (${jw} bytes) at ${Dw}`);
-               Dw = pw + (0, Qw.we)(jw)
+                 uO = SO + zO.W;
+               if (uO + IO > MO.byteLength || !DO(HO, TO, uO, IO)) throw new Error(`the recorder module wrote a malformed event ${HO} (${IO} bytes) at ${SO}`);
+               SO = uO + (0, zO.re)(IO)
```

#### 749. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7276` → after: `L7356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7356) · [Before (L7276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7276)

```diff
-         const Uw = null !== (Pw = this.parts.get(ww.save)) && void 0 !== Pw ? Pw : [];
+         const MO = null !== (DO = this.parts.get(OO.save)) && void 0 !== DO ? DO : [];
```

#### 750. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7300` → after: `L7380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7380) · [Before (L7300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7300)

```diff
-       return Uw.e(88).then((() => Uw(66043)))
+       return MO.e(88).then((() => MO(66290)))
```

#### 751. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7321` → after: `L7401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7401) · [Before (L7321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7321)

```diff
-           canDownload: null !== (Pw = ww.canDownload) && void 0 !== Pw ? Pw : () => !0,
+           canDownload: null !== (DO = OO.canDownload) && void 0 !== DO ? DO : () => !0,
```

#### 752. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7327` → after: `L7407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7407) · [Before (L7327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7327)

```diff
-             Pw === Qw.Yc.Edited ? null === (Fw = this.viewer) || void 0 === Fw || Fw.saveDone(Uw) : this.recorder.fileReady(Pw, Uw)
+             DO === zO.ad.Edited ? null === (TO = this.viewer) || void 0 === TO || TO.saveDone(MO) : this.recorder.fileReady(DO, MO)
```

#### 753. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7359` → after: `L7439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7439) · [Before (L7359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7359)

```diff
-               case Qw.Oc.FileDiscarded:
+               case zO.Tc.FileDiscarded:
```

#### 754. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7362` → after: `L7442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7442) · [Before (L7362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7362)

```diff
-               case Qw.Oc.SaveFailed:
+               case zO.Tc.SaveFailed:
```

#### 755. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7365` → after: `L7445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7445) · [Before (L7365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7365)

```diff
-               case Qw.Oc.SaveBusy:
+               case zO.Tc.SaveBusy:
```

#### 756. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7388` → after: `L7468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7468) · [Before (L7388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7388)

```diff
-         return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (ww = this.deps.loadViewer) && void 0 !== ww ? ww : op)().catch((ww => {
+         return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (OO = this.deps.loadViewer) && void 0 !== OO ? OO : uu)().catch((OO => {
```

#### 757. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7406` → after: `L7486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7486) · [Before (L7406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7406)

```diff
-           ww > 0 && this.recorder.yt()
+           OO > 0 && this.recorder.fL()
```

#### 758. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7418` → after: `L7498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7498) · [Before (L7418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7418)

```diff
-         ww === Qw.Yc.Edited ? null === (Pw = this.viewer) || void 0 === Pw || Pw.saveFailed(!1) : this.recorder.failed(ww)
+         OO === zO.ad.Edited ? null === (DO = this.viewer) || void 0 === DO || DO.saveFailed(!1) : this.recorder.failed(OO)
```

#### 759. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7421-L7424` → after: `L7501-L7504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7501-L7504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7501-L7504) · [Before (L7421-L7424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7421-L7424)

```diff
-     var Kp = Uw(43694),
-       tp = Uw(43718),
-       ep = Uw(7791),
-       Qp = Uw(43897);
+     var au = MO(43813),
+       Qu = MO(43830),
+       Lu = MO(7744),
+       gu = MO(44009);
```

#### 760. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7431` → after: `L7511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7511) · [Before (L7431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7431)

```diff
-         const Uw = (0, AU.i)(0, performance.now()),
+         const MO = (0, ZM.m)(0, performance.now()),
```

#### 761. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7433-L7434` → after: `L7513-L7514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7513-L7514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7513-L7514) · [Before (L7433-L7434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7433-L7434)

```diff
-         (0, Qp.k)((() => {
-           (0, AU.k)(Qw.qb.MouseDown, 0, 0, 0, Uw), (0, AU.k)(Qw.qb.MouseMove, 0, ww * Fw, Pw * Fw, 0), (0, AU.k)(Qw.qb.MouseUp, 0, 0, 0, Uw)
+         (0, gu.g)((() => {
+           (0, ZM.r)(zO.rb.MouseDown, 0, 0, 0, MO), (0, ZM.r)(zO.rb.MouseMove, 0, OO * TO, DO * TO, 0), (0, ZM.r)(zO.rb.MouseUp, 0, 0, 0, MO)
```

#### 762. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7439` → after: `L7519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7519) · [Before (L7439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7439)

```diff
-         this.analogue[0] = null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.x) && void 0 !== Pw ? Pw : 0, this.analogue[1] = null !== (Uw = null === ww || void 0 === ww ? void 0 : ww.y) && void 0 !== Uw ? Uw : 0, this.send()
+         this.analogue[0] = null !== (DO = null === OO || void 0 === OO ? void 0 : OO.x) && void 0 !== DO ? DO : 0, this.analogue[1] = null !== (MO = null === OO || void 0 === OO ? void 0 : OO.y) && void 0 !== MO ? MO : 0, this.send()
```

#### 763. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7442-L7443` → after: `L7522-L7523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7522-L7523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7522-L7523) · [Before (L7442-L7443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7442-L7443)

```diff
-         const Uw = "freeCamUp" === ww ? Ew.Pb.Up : Ew.Pb.Down;
-         this.keys = Pw ? this.keys | Uw : this.keys & ~Uw, this.send()
+         const MO = "freeCamUp" === OO ? PO.Qb.Up : PO.Qb.Down;
+         this.keys = DO ? this.keys | MO : this.keys & ~MO, this.send()
```

#### 764. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7450` → after: `L7530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7530) · [Before (L7450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7450)

```diff
-         this.unsent = null !== ww && !(0, Ew.pe)(ww, 0, this.analogue, this.keys)
+         this.unsent = null !== OO && !(0, PO.Me)(OO, 0, this.analogue, this.keys)
```

#### 765. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7453-L7459` → after: `L7533-L7539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7533-L7539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7533-L7539) · [Before (L7453-L7459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7453-L7459)

```diff
-     var Ep = Uw(6499),
-       Zp = Uw(1177),
-       gp = Uw(127),
-       Wp = Uw(12488),
-       np = Uw(38521),
-       sp = Uw(12307),
-       ap = Uw(5790);
+     var Eu = MO(6546),
+       Pu = MO(1105),
+       xu = MO(96),
+       Xu = MO(12941),
+       pu = MO(38877),
+       wu = MO(12768),
+       Cu = MO(5733);
```

#### 766. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7462-L7463` → after: `L7542-L7543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7542-L7543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7542-L7543) · [Before (L7462-L7463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7462-L7463)

```diff
-       const ww = XU.d.get("clientEscMenuOptions"),
-         Pw = (0, Zp.s)(ww);
+       const OO = VM.e.get("clientEscMenuOptions"),
+         DO = (0, Pu.l)(OO);
```

#### 767. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7465` → after: `L7545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7545) · [Before (L7465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7465)

```diff
-         mouse: (0, gp.isMobile)() ? Pw : ww.mouseSensitivity,
+         mouse: (0, xu.isMobile)() ? DO : OO.mouseSensitivity,
```

#### 768. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7467` → after: `L7547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7547) · [Before (L7467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7467)

```diff
-         fovPercent: (0, Zp.m)(ww)
+         fovPercent: (0, Pu.h)(OO)
```

#### 769. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7472` → after: `L7552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7552) · [Before (L7472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7472)

```diff
-       const ww = (0, Wp.b)(),
+       const OO = (0, Xu.e)(),
```

#### 770. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7474` → after: `L7554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7554) · [Before (L7474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7474)

```diff
-       return Pw > 0 ? ww / Pw : 1
+       return DO > 0 ? OO / DO : 1
```

#### 771. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7479` → after: `L7559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7559) · [Before (L7479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7479)

```diff
-         ww.setSoundPrefs(XU.d.get("soundVolume"), XU.d.get("soundOnFromAd"))
+         OO.setSoundPrefs(VM.e.get("soundVolume"), VM.e.get("soundOnFromAd"))
```

#### 772. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7488` → after: `L7568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7568) · [Before (L7488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7488)

```diff
-         } = XU.d.get("clientEscMenuOptions"), jw = {
+         } = VM.e.get("clientEscMenuOptions"), IO = {
```

#### 773. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7495` → after: `L7575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7575) · [Before (L7495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7495)

```diff
-         Uw && (0, Qw.de)(Uw) === (0, Qw.de)(jw) && Uw.fogChunks === Dw || (Uw = jw, ww.setEnvPrefs(Uw))
+         MO && (0, zO.ce)(MO) === (0, zO.ce)(IO) && MO.fogChunks === SO || (MO = IO, OO.setEnvPrefs(MO))
```

#### 774. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7500` → after: `L7580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7580) · [Before (L7500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7500)

```diff
-           const ww = XU.d.get("clientEscMenuOptions");
+           const OO = VM.e.get("clientEscMenuOptions");
```

#### 775. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7502` → after: `L7582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7582) · [Before (L7502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7502)

```diff
-             nametagsHidden: XU.d.get("areNametagsHidden"),
+             nametagsHidden: VM.e.get("areNametagsHidden"),
```

#### 776. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7509` → after: `L7589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7589) · [Before (L7509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7509)

```diff
-             touchWalk: !(0, sp.f)(),
+             touchWalk: !(0, wu.d)(),
```

#### 777. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7511-L7512` → after: `L7591-L7592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7591-L7592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7591-L7592) · [Before (L7511-L7512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7511-L7512)

```diff
-             nametagCutDistance: (0, np.f)(),
-             plainOthers: (0, ap.i)()
+             nametagCutDistance: (0, pu.c)(),
+             plainOthers: (0, Cu.m)()
```

#### 778. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7515` → after: `L7595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7595) · [Before (L7515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7515)

```diff
-         (0, uw.rd)(Dw, Pw) || (Dw = Pw, ww.setUiPrefs(Pw))
+         (0, HO.Ad)(SO, DO) || (SO = DO, OO.setUiPrefs(DO))
```

#### 779. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7520` → after: `L7600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7600) · [Before (L7520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7520)

```diff
-         (0, uw.rd)(ow, Pw) || (ow = Pw, ww.setLookPrefs(Pw))
+         (0, HO.Ad)(kO, DO) || (kO = DO, OO.setLookPrefs(DO))
```

#### 780. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7525` → after: `L7605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7605) · [Before (L7525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7525)

```diff
-       })), (0, pw.o)(sp.c, jw), (0, pw.o)("appManagerUpdated|enabledDebugFeatures", Fw), (0, pw.o)("appManagerUpdated|areNametagsHidden", jw), (0, pw.o)("appManagerUpdated|showDistantNametags", jw), (0, Zp.u)(Lw)];
+       })), (0, uO.o)(wu.b, IO), (0, uO.o)("appManagerUpdated|enabledDebugFeatures", TO), (0, uO.o)("appManagerUpdated|areNametagsHidden", IO), (0, uO.o)("appManagerUpdated|showDistantNametags", IO), (0, Pu.p)(aO)];
```

#### 781. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7530-L7535` → after: `L7610-L7615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7610-L7615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7610-L7615) · [Before (L7530-L7535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7530-L7535)

```diff
-     var Hp = Uw(43864),
-       qp = Uw(43868);
-     var Mp = (0, qp.d)("lend"),
-       mp = (0, qp.d)("starting"),
-       fp = (0, qp.d)("generation"),
-       Bp = (0, qp.d)("end");
+     var su = MO(43985),
+       Au = MO(43989);
+     var Ru = (0, Au.c)("lend"),
+       ju = (0, Au.c)("starting"),
+       eu = (0, Au.c)("generation"),
+       yu = (0, Au.c)("end");
```

#### 782. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7572` → after: `L7652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7652) · [Before (L7572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7572)

```diff
-           0 !== pw ? (new Uint8Array(Pw.buffer, pw, jw.length).set(jw), ww.TPw(Uw.headLen, Fw, Dw) && (uw = "sealing")) : uw = "tooLarge"
+           0 !== uO ? (new Uint8Array(DO.buffer, uO, IO.length).set(IO), OO.YDO(MO.headLen, TO, SO) && (HO = "sealing")) : HO = "tooLarge"
```

#### 783. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7581` → after: `L7661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7661) · [Before (L7581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7581)

```diff
-             Pw = ww.JPw(), Pw > 0 && (Uw = ww.VPw())
+             DO = OO.WDO(), DO > 0 && (MO = OO.fDO())
```

#### 784. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7593` → after: `L7673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7673) · [Before (L7593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7593)

```diff
-           ww.rPw()
+           OO.NDO()
```

#### 785. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7602` → after: `L7682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7682) · [Before (L7602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7602)

```diff
-           ww.rPw()
+           OO.NDO()
```

#### 786. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7629` → after: `L7709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7709) · [Before (L7629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7629)

```diff
-         if (ww.busy() || !ip(ww.memoryBytes(), ww.clipSeconds())) return "Qt";
+         if (OO.busy() || !fu(OO.memoryBytes(), OO.clipSeconds())) return "LL";
```

#### 787. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7637` → after: `L7717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7717) · [Before (L7637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7637)

```diff
-         if (!Uw) return ww.trapped() ? "trapped" : ww.oQ() ? "oQ" : "failed";
+         if (!MO) return OO.trapped() ? "trapped" : OO.Vg() ? "Vg" : "failed";
```

#### 788. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7645-L7685` → after: `L7725-L7769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7725-L7769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7725-L7769) · [Before (L7645-L7685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7645-L7685)

```diff
-       Cp = new Set([Qw.Qc.ToggleRecording, Qw.Qc.SaveClip]);
-     var yp = (0, qp.d)("bindings"),
-       Rp = (0, qp.d)("module"),
-       Op = (0, qp.d)("memory"),
-       cp = (0, qp.d)("trapped"),
-       Tp = (0, qp.d)("oQ"),
-       Jp = (0, qp.d)("recycleDue"),
-       Vp = (0, qp.d)("loading"),
-       rp = (0, qp.d)("generation"),
-       Ip = (0, qp.d)("viewDrawn"),
-       Xp = (0, qp.d)("clip"),
-       Np = (0, qp.d)("session"),
-       bp = (0, qp.d)("control"),
-       wo = (0, qp.d)("deferred"),
-       Po = (0, qp.d)("coreU8"),
-       Uo = (0, qp.d)("coreU32"),
- ... (25 more removed lines; see GitHub link above)
+       hu = new Set([zO.Vc.ToggleRecording, zO.Vc.SaveClip]);
+     var ru = (0, Au.c)("bindings"),
+       cu = (0, Au.c)("module"),
+       Ju = (0, Au.c)("memory"),
+       Bu = (0, Au.c)("trapped"),
+       mu = (0, Au.c)("busyAtStep"),
+       Fu = (0, Au.c)("Vg"),
+       tu = (0, Au.c)("recycleDue"),
+       ou = (0, Au.c)("loading"),
+       vu = (0, Au.c)("generation"),
+       Vu = (0, Au.c)("viewDrawn"),
+       bu = (0, Au.c)("refusedByGame"),
+       Gu = (0, Au.c)("clip"),
+       nu = (0, Au.c)("session"),
+       Ok = (0, Au.c)("control"),
+       Dk = (0, Au.c)("deferred"),
+ ... (29 more added lines; see GitHub link above)
```

#### 789. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7809` → after: `L7906-L7909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7906-L7909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7906-L7909) · [Before (L7809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7809)

```diff
-         (0, Hp.b)(this, Ip)[Ip] = !0, (0, Hp.b)(this, po)[po]() && (0, Hp.b)(this, Lo)[Lo]()
+         (0, su.b)(this, Vu)[Vu] = !0, (0, su.b)(this, Qk)[Qk]()
+       }
+       gateOpened() {
+         (0, su.b)(this, bu)[bu] && (0, su.b)(this, Qk)[Qk]()
```

#### 790. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7815` → after: `L7915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7915) · [Before (L7815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7815)

```diff
-         }, (0, Hp.b)(this, Wo)[Wo](Qw.Nc.Prefs, Sp(ww, Pw)), ww && (0, Hp.b)(this, Ip)[Ip] && (0, Hp.b)(this, Lo)[Lo]()
+         }, (0, su.b)(this, Ck)[Ck](zO.Pc.Prefs, Wu(OO, DO)), (0, su.b)(this, Qk)[Qk]()
```

#### 791. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7822` → after: `L7922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7922) · [Before (L7822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7822)

```diff
-           if (!(0, Hp.b)(this, cp)[cp]) return (0, Hp.b)(this, Rp)[Rp] ? void(0, Hp.b)(this, Wo)[Wo](Qw.Nc.Control, Pw) : ((0, Hp.b)(this, bp)[bp] = Pw, void(0, Hp.b)(this, Lo)[Lo]());
+           if (!(0, su.b)(this, Bu)[Bu]) return (0, su.b)(this, cu)[cu] ? void(0, su.b)(this, Ck)[Ck](zO.Pc.Control, DO) : ((0, su.b)(this, Ok)[Ok] = DO, void(0, su.b)(this, Lk)[Lk]());
```

#### 792. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7824` → after: `L7924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7924) · [Before (L7824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7824)

```diff
-         } else(0, Hp.b)(this, Tp)[Tp] || this.deps.coreCommand(Qw.Nc.Control, Pw)
+         } else(0, su.b)(this, Fu)[Fu] || this.deps.coreCommand(zO.Pc.Control, DO)
```

#### 793. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7830` → after: `L7930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7930) · [Before (L7830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7830)

```diff
-         (0, Hp.b)(this, Wo)[Wo](Qw.Nc.FilePartDone, function(ww, Pw) {
+         (0, su.b)(this, Ck)[Ck](zO.Pc.FilePartDone, function(OO, DO) {
```

#### 794. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7837` → after: `L7937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7937) · [Before (L7837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7837)

```diff
-         return (0, Hp.b)(this, Wo)[Wo](Qw.Nc.FileDone, function(ww) {
+         return (0, su.b)(this, Ck)[Ck](zO.Pc.FileDone, function(OO) {
```

#### 795. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7852` → after: `L7952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7952) · [Before (L7852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7852)

```diff
-         if (!Pw || !Uw) return void(null === ww || void 0 === ww || ww.resolve((0, Hp.b)(this, cp)[cp] ? "trapped" : "Qt"));
+         if (!DO || !MO) return void(null === OO || void 0 === OO || OO.resolve((0, su.b)(this, Bu)[Bu] ? "trapped" : "LL"));
```

#### 796. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7855` → after: `L7955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7955) · [Before (L7855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7855)

```diff
-         } = this.deps, Dw = Fw.dww(2);
+         } = this.deps, SO = TO.uOO(2);
```

#### 797. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7861` → after: `L7961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7961) · [Before (L7861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7861)

```diff
-           Lw = null !== (tw = ww[Dw >>> 2]) && void 0 !== tw ? tw : 0, Kw = null !== (ew = ww[1 + (Dw >>> 2)]) && void 0 !== ew ? ew : 0
+           aO = null !== (LO = OO[SO >>> 2]) && void 0 !== LO ? LO : 0, QO = null !== (gO = OO[1 + (SO >>> 2)]) && void 0 !== gO ? gO : 0
```

#### 798. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7868` → after: `L7968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7968) · [Before (L7868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7868)

```diff
-           uw = Pw.step(), jw = Pw.NPw(), pw = Pw.bPw(), ow = Pw.wUw()
+           HO = DO.step(), IO = DO.qDO(), uO = DO.hDO(), kO = DO.rDO()
```

#### 799. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7870` → after: `L7970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7970) · [Before (L7870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7870)

```diff
-           if (!(0, Hp.b)(this, fo)[fo](Qw)) throw null === ww || void 0 === ww || ww.resolve("Qt"), Qw;
+           if (!(0, su.b)(this, ik)[ik](EO)) throw null === OO || void 0 === OO || OO.resolve("LL"), EO;
```

#### 800. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7874` → after: `L7974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7974) · [Before (L7874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7874)

```diff
-           const ww = Fw.Aww(2, uw);
+           const OO = TO.SOO(2, HO);
```

#### 801. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7882` → after: `L7982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7982) · [Before (L7882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7882)

```diff
-             throw null === ww || void 0 === ww || ww.resolve("Qt"), Qw
+             throw null === OO || void 0 === OO || OO.resolve("LL"), EO
```

#### 802. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7889-L7890` → after: `L7989-L7991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7989-L7991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7989-L7991) · [Before (L7889-L7890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7889-L7890)

```diff
-         if (!(0, Hp.b)(this, po)[po]() && !(0, Hp.b)(this, oo)[oo]()) return (0, Hp.b)(this, no)[no](), void(null === ww || void 0 === ww || ww.resolve("Qt"));
-         null === ww || void 0 === ww || ww.resolve((0, Hp.b)(this, go)[go]())
+         const zO = (0, su.b)(this, ak)[ak]();
+         if (!(0, su.b)(this, kk)[kk]() && !zO) return (0, su.b)(this, Zk)[Zk](), void(null === OO || void 0 === OO || OO.resolve("LL"));
+         zO !== (0, su.b)(this, mu)[mu] && null !== (0, su.b)(this, cu)[cu] && ((0, su.b)(this, mu)[mu] = zO, this.deps.busyOrModuleChanged()), null === OO || void 0 === OO || OO.resolve((0, su.b)(this, wk)[wk]())
```

#### 803. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7898` → after: `L7999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7999) · [Before (L7898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7898)

```diff
-       (0, Hp.b)(this, Wo)[Wo](Qw.Nc.Session, function(ww) {
+       (0, su.b)(this, Ck)[Ck](zO.Pc.Session, function(OO) {
```

#### 804. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7934` → after: `L8039-L8040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8039-L8040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8039-L8040) · [Before (L7934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7934)

```diff
-       !(0, Hp.b)(this, Tp)[Tp] && this.deps.allowed() ? await (0, Hp.b)(this, Ko)[Ko]() : (0, Hp.b)(this, bp)[bp] = null
+       if (!(0, su.b)(this, Fu)[Fu]) return this.deps.allowed() ? void await (0, su.b)(this, gk)[gk]() : ((0, su.b)(this, Ok)[Ok] = null, void((0, su.b)(this, bu)[bu] = !0));
+       (0, su.b)(this, Ok)[Ok] = null
```

#### 805. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7938` → after: `L8044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8044) · [Before (L7938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7938)

```diff
-       return (0, Hp.b)(this, cp)[cp] || (0, Hp.b)(this, Tp)[Tp] ? Promise.resolve(!1) : (0, Hp.b)(this, Rp)[Rp] ? Promise.resolve(!0) : ((0, Hp.b)(this, Vp)[Vp] ??= (0, Hp.b)(this, to)[to](), (0, Hp.b)(this, Vp)[Vp])
+       return (0, su.b)(this, Bu)[Bu] || (0, su.b)(this, Fu)[Fu] ? Promise.resolve(!1) : (0, su.b)(this, cu)[cu] ? Promise.resolve(!0) : ((0, su.b)(this, bu)[bu] = !1, (0, su.b)(this, ou)[ou] ??= (0, su.b)(this, zk)[zk](), (0, su.b)(this, ou)[ou])
```

#### 806. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7950` → after: `L8056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8056) · [Before (L7950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7950)

```diff
-       if (!(0, Hp.b)(this, Rp)[Rp]) return Promise.resolve((0, Hp.b)(this, cp)[cp] ? "trapped" : "Qt");
+       if (!(0, su.b)(this, cu)[cu]) return Promise.resolve((0, su.b)(this, Bu)[Bu] ? "trapped" : "LL");
```

#### 807. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7979` → after: `L8085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8085) · [Before (L7979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7979)

```diff
-           Dw = (0, Hp.b)(this, mo)[mo]((() => Fw.Yww()));
+           SO = (0, su.b)(this, yk)[yk]((() => TO.xOO()));
```

#### 808. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7981-L7982` → after: `L8087-L8088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8087-L8088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8087-L8088) · [Before (L7981-L7982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7981-L7982)

```diff
-         const uw = this.deps.core.Sww();
-         if (Dw !== uw) return await (0, Hp.b)(this, qo)[qo](new Error(`recorder port version ${Dw}, the core's ${uw}`)), !1;
+         const HO = this.deps.core.XOO();
+         if (SO !== HO) return await (0, su.b)(this, jk)[jk](new Error(`recorder port version ${SO}, the core's ${HO}`)), !1;
```

#### 809. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7987` → after: `L8093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8093) · [Before (L7987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7987)

```diff
-         if (!(0, Hp.b)(this, mo)[mo]((() => ((0, Hp.b)(this, Rp)[Rp] = new Pw.PUw, (0, Hp.b)(this, Op)[Op] = Pw.IPw(), !0)))) return !1;
+         if (!(0, su.b)(this, yk)[yk]((() => ((0, su.b)(this, cu)[cu] = new DO.cDO, (0, su.b)(this, Ju)[Ju] = DO.lDO(), !0)))) return !1;
```

#### 810. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7990` → after: `L8096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8096) · [Before (L7990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7990)

```diff
-         return (0, Hp.b)(this, bp)[bp] = null, ww && (0, Hp.b)(this, Wo)[Wo](Qw.Nc.Control, ww), (0, Hp.b)(this, Eo)[Eo]()
+         return (0, su.b)(this, Ok)[Ok] = null, OO && (0, su.b)(this, Ck)[Ck](zO.Pc.Control, OO), (0, su.b)(this, Xk)[Xk]()
```

#### 811. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7997` → after: `L8103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8103) · [Before (L7997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7997)

```diff
-       return this.deps.core.lww(0), 1 === this.deps.core.lww(1) || ((0, Hp.b)(this, no)[no](), this.deps.failed(Gp), !1)
+       return this.deps.core.HOO(0), 1 === this.deps.core.HOO(1) || ((0, su.b)(this, Zk)[Zk](), this.deps.failed(du), !1)
```

#### 812. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8001` → after: `L8107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8107) · [Before (L8001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8001)

```diff
-       (0, Hp.b)(this, Xp)[Xp] && (0, Hp.b)(this, Wo)[Wo](Qw.Nc.Prefs, Sp((0, Hp.b)(this, Xp)[Xp].on, (0, Hp.b)(this, Xp)[Xp].seconds)), (0, Hp.b)(this, Np)[Np] && (0, Hp.b)(this, uo)[uo]((0, Hp.b)(this, Np)[Np])
+       (0, su.b)(this, Gu)[Gu] && (0, su.b)(this, Ck)[Ck](zO.Pc.Prefs, Wu((0, su.b)(this, Gu)[Gu].on, (0, su.b)(this, Gu)[Gu].seconds)), (0, su.b)(this, nu)[nu] && (0, su.b)(this, Ik)[Ik]((0, su.b)(this, nu)[nu])
```

#### 813. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8009` → after: `L8115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8115) · [Before (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8009)

```diff
-           return null !== (ww = null === (Pw = (0, Hp.b)(this, Xp)[Xp]) || void 0 === Pw ? void 0 : Pw.seconds) && void 0 !== ww ? ww : 0
+           return null !== (OO = null === (DO = (0, su.b)(this, Gu)[Gu]) || void 0 === DO ? void 0 : DO.seconds) && void 0 !== OO ? OO : 0
```

#### 814. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8014` → after: `L8120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8120) · [Before (L8014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8014)

```diff
-         oQ: () => (0, Hp.b)(this, Tp)[Tp],
+         Vg: () => (0, su.b)(this, Fu)[Fu],
```

#### 815. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8024` → after: `L8130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8130) · [Before (L8024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8024)

```diff
-         const Dw = Uw.XPw(Pw.length);
+         const SO = MO.dDO(DO.length);
```

#### 816. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8030` → after: `L8136-L8140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8136-L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8136-L8140) · [Before (L8030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8030)

```diff
-       (0, Hp.b)(this, rp)[rp]++, (0, Hp.b)(this, Qo)[Qo]("Qt"), (0, Hp.b)(this, Do)[Do].stop(), this.deps.core.lww(0), (0, Hp.b)(this, so)[so](), (0, Hp.b)(this, cp)[cp] || ((0, Hp.b)(this, yp)[yp] = null, this.deps.unload())
+       (0, su.b)(this, vu)[vu]++, (0, su.b)(this, Pk)[Pk]("LL"), (0, su.b)(this, Hk)[Hk].stop(), this.deps.core.HOO(0), (0, su.b)(this, Uk)[Uk](), (0, su.b)(this, Bu)[Bu] || ((0, su.b)(this, ru)[ru] = null, this.deps.unload()), (0, su.b)(this, Kk)[Kk]()
+     }
+ 
+     function bk() {
+       (0, su.b)(this, mu)[mu] = !1, this.deps.busyOrModuleChanged()
```

#### 817. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8078` → after: `L8188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8188) · [Before (L8078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8078)

```diff
-       return ww instanceof WebAssembly.RuntimeError && ((0, Hp.b)(this, cp)[cp] = !0, (0, Hp.b)(this, Rp)[Rp] = null, (0, Hp.b)(this, Op)[Op] = null, (0, Hp.b)(this, Fo)[Fo] = null, (0, Hp.b)(this, yp)[yp] = null, (0, Hp.b)(this, bp)[bp] = null, (0, Hp.b)(this, Qo)[Qo]("trapped") … [truncated]
+       return OO instanceof WebAssembly.RuntimeError && ((0, su.b)(this, Bu)[Bu] = !0, (0, su.b)(this, cu)[cu] = null, (0, su.b)(this, Ju)[Ju] = null, (0, su.b)(this, Sk)[Sk] = null, (0, su.b)(this, ru)[ru] = null, (0, su.b)(this, Ok)[Ok] = null, (0, su.b)(this, Kk)[Kk](), (0, su. … [truncated]
```

#### 818. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8080` → after: `L8190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8190) · [Before (L8080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8080)

```diff
-     var UL = Uw(55275);
+     var Ia = MO(55414);
```

#### 819. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8082` → after: `L8192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8192) · [Before (L8082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8082)

```diff
-       ["skyblock", () => Uw.e(72).then((() => Uw(66263)))]
+       ["skyblock", () => MO.e(72).then((() => MO(66467)))]
```

#### 820. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8089` → after: `L8199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8199) · [Before (L8089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8089)

```diff
-         if (!Pw) throw new Error(`${ww}'s replay hook module registered no hook`);
+         if (!DO) throw new Error(`${OO}'s replay hook module registered no hook`);
```

#### 821. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8169-L8187` → after: `L8279-L8297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8279-L8297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8279-L8297) · [Before (L8169-L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8169-L8187)

```diff
-     var jL = (0, qp.d)("bindings"),
-       pL = (0, qp.d)("module"),
-       oL = (0, qp.d)("memory"),
-       LL = (0, qp.d)("trapped"),
-       KL = (0, qp.d)("generation"),
-       tL = (0, qp.d)("loading"),
-       eL = (0, qp.d)("lend"),
-       QL = (0, qp.d)("givenUp"),
-       hL = (0, qp.d)("afterSave"),
-       EL = (0, qp.d)("opens"),
-       ZL = (0, qp.d)("saveAskedAt"),
-       gL = (0, qp.d)("unload"),
-       WL = (0, qp.d)("dropModule"),
-       nL = (0, qp.d)("loadFailed"),
-       sL = (0, qp.d)("saveReadsBody"),
-       aL = (0, qp.d)("command"),
- ... (3 more removed lines; see GitHub link above)
+     var Qa = (0, Au.c)("bindings"),
+       La = (0, Au.c)("module"),
+       ga = (0, Au.c)("memory"),
+       za = (0, Au.c)("trapped"),
+       Ea = (0, Au.c)("generation"),
+       Pa = (0, Au.c)("loading"),
+       xa = (0, Au.c)("lend"),
+       Xa = (0, Au.c)("givenUp"),
+       pa = (0, Au.c)("afterSave"),
+       wa = (0, Au.c)("opens"),
+       Ca = (0, Au.c)("saveAskedAt"),
+       Za = (0, Au.c)("unload"),
+       Ka = (0, Au.c)("dropModule"),
+       Ua = (0, Au.c)("loadFailed"),
+       sa = (0, Au.c)("saveReadsBody"),
+       Aa = (0, Au.c)("command"),
+ ... (3 more added lines; see GitHub link above)
```

#### 822. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8247` → after: `L8357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8357) · [Before (L8247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8247)

```diff
-         if ((0, Hp.b)(this, LL)[LL]) return Qw.Xc.ModuleTrap;
+         if ((0, su.b)(this, za)[za]) return zO._c.ModuleTrap;
```
