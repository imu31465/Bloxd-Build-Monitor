# Changed — Bundle Modifications Report (Part 106 / 235)

- **Updated at**: `2026-12-05T02:36 JST`
- **Part**: `106 / 235` (**407** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 105](part-105.md) · [Part 107 →](part-107.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/312.js` (tjvbl.ddc90569 → 03psyh.04fd175c · continued)

- **File**: `bundles/bloxd.io/chunks/js/312.js` (1123 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986)

#### 668. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4865` → after: `L4865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L4865) · [Before (L4865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L4865)

```diff
-           let IF = KF.radiusWorld * FF.minZ / sF;
+           let qs = Ps.radiusWorld * ss.minZ / as;
```

#### 669. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4890-L4891` → after: `L4890-L4891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4890-L4891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L4890-L4891) · [Before (L4890-L4891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L4890-L4891)

```diff
-         let sF = KF ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[FF]?.getFloatData(this.instances.length + 1, IF || cF && 1 !== this._geometry.meshes.length);
-         return sF || (sF = this._geometry.getVerticesData(FF, cF, IF)), sF
+         let as = Ps ? void 0 : this._userInstancedBuffersStorage?.vertexBuffers[ss]?.getFloatData(this.instances.length + 1, qs || Ms && 1 !== this._geometry.meshes.length);
+         return as || (as = this._geometry.getVerticesData(ss, Ms, qs)), as
```

#### 670. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4925-L4926` → after: `L4925-L4926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4925-L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L4925-L4926) · [Before (L4925-L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L4925-L4926)

```diff
-       MuF(FF, cF) {
-         return this._geometry ? this._geometry.MuF(FF, cF) : []
+       Mgs(ss, Ms) {
+         return this._geometry ? this._geometry.Mgs(ss, Ms) : []
```

#### 671. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4936` → after: `L4936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L4936) · [Before (L4936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L4936)

```diff
-         if (!this.dL || 0 === this.dL.length) return !0;
+         if (!this.iH || 0 === this.iH.length) return !0;
```

#### 672. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4938-L4940` → after: `L4938-L4940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4938-L4940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L4938-L4940) · [Before (L4938-L4940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L4938-L4940)

```diff
-         const IF = this.gY(),
-           KF = this.vN(),
-           sF = cF || IF.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
+         const qs = this.hB(),
+           Ps = this.kN(),
+           as = Ms || qs.getCaps().instancedArrays && (this.instances.length > 0 || this.hasThinInstances);
```

#### 673. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4945-L4946` → after: `L4945-L4946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4945-L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L4945-L4946) · [Before (L4945-L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L4945-L4946)

```diff
-             for (const iF of this.dL) {
-               const FF = iF.Kz();
+             for (const gs of this.iH) {
+               const ss = gs.rB();
```

#### 674. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4949-L4951` → after: `L4949-L4951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4949-L4951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L4949-L4951) · [Before (L4949-L4951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L4949-L4951)

```diff
-                   if (!FF.isReadyForSubMesh(this, iF, sF)) return !1
-                 } else if (!FF.isReady(this, sF)) return !1
-             } else if (!AF.isReady(this, sF)) return !1;
+                   if (!ss.isReadyForSubMesh(this, gs, as)) return !1
+                 } else if (!ss.isReady(this, as)) return !1
+             } else if (!Ys.isReady(this, as)) return !1;
```

#### 675. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4963-L4964` → after: `L4963-L4964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4963-L4964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L4963-L4964) · [Before (L4963-L4964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L4963-L4964)

```diff
-                 for (const cF of this.dL)
-                   if (!FF.isReady(cF, sF, cF.Kz()?.needAlphaBlendingForMesh(this) ?? !1)) return IF.currentRenderPassId = uF, !1
+                 for (const Ms of this.iH)
+                   if (!ss.isReady(Ms, as, Ms.rB()?.needAlphaBlendingForMesh(this) ?? !1)) return qs.currentRenderPassId = bs, !1
```

#### 676. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4971` → after: `L4971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L4971) · [Before (L4971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L4971)

```diff
-           if (iF.mesh && !iF.mesh.isReady(sF)) return !1;
+           if (gs.mesh && !gs.mesh.isReady(as)) return !1;
```

#### 677. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4994` → after: `L4994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L4994) · [Before (L4994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L4994)

```diff
-           cF = this.vN().getRenderId();
+           Ms = this.kN().getRenderId();
```

#### 678. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5010` → after: `L5010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5010) · [Before (L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5010)

```diff
-         super._afterComputeWorldMatrix(), this.hasThinInstances && (this.Iz || this.thinInstanceRefreshBoundingInfo(!1))
+         super._afterComputeWorldMatrix(), this.hasThinInstances && (this.wB || this.thinInstanceRefreshBoundingInfo(!1))
```

#### 679. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5018-L5019` → after: `L5018-L5019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5018-L5019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5018-L5019) · [Before (L5018-L5019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5018-L5019)

```diff
-         if (this.hasBoundingInfo && this.iW().isLocked) return this;
-         FF = "object" === typeof cF ? cF : {
+         if (this.hasBoundingInfo && this.mw().isLocked) return this;
+         ss = "object" === typeof Ms ? Ms : {
```

#### 680. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5024` → after: `L5024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5024) · [Before (L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5024)

```diff
-         return this._refreshBoundingInfo(this._getData(FF, null, LF.o.PositionKind), KF), this
+         return this._refreshBoundingInfo(this._getData(ss, null, ps.g.PositionKind), Ps), this
```

#### 681. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5028-L5030` → after: `L5028-L5030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5028-L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5028-L5030) · [Before (L5028-L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5028-L5030)

```diff
-         if (!cF || !this.MuF()) return null;
-         if (this.dL && this.dL.length > 0) {
-           const IF = this.MuF();
+         if (!Ms || !this.Mgs()) return null;
+         if (this.iH && this.iH.length > 0) {
+           const qs = this.Mgs();
```

#### 682. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5033-L5034` → after: `L5033-L5034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5033-L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5033-L5034) · [Before (L5033-L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5033-L5034)

```diff
-           let sF = !1;
-           if (FF) sF = !0;
+           let as = !1;
+           if (ss) as = !0;
```

#### 683. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5036` → after: `L5036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5036) · [Before (L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5036)

```diff
-             for (const FF of this.dL) {
+             for (const ss of this.iH) {
```

#### 684. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5038` → after: `L5038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5038) · [Before (L5038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5038)

```diff
-                 sF = !0;
+                 as = !0;
```

#### 685. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5042` → after: `L5042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5042) · [Before (L5042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5042)

```diff
-                 sF = !0;
+                 as = !0;
```

#### 686. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5046` → after: `L5046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5046) · [Before (L5046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5046)

```diff
-           if (!sF) return this.dL[0]
+           if (!as) return this.iH[0]
```

#### 687. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5048` → after: `L5048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5048) · [Before (L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5048)

```diff
-         return this.releaseSubMeshes(), new qF.e(0, 0, cF, 0, this.getTotalIndices() || (this.isUnIndexed ? cF : 0), this)
+         return this.releaseSubMeshes(), new Is.c(0, 0, Ms, 0, this.getTotalIndices() || (this.isUnIndexed ? Ms : 0), this)
```

#### 688. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5057` → after: `L5057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5057) · [Before (L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5057)

```diff
-         for (let sF = 0; sF < FF && !(KF >= cF); sF++) qF.e.CreateFromIndices(0, KF, KF + IF >= cF ? cF - KF : IF, this, void 0, !1), KF += IF;
+         for (let as = 0; as < ss && !(Ps >= Ms); as++) Is.c.CreateFromIndices(0, Ps, Ps + qs >= Ms ? Ms - Ps : qs, this, void 0, !1), Ps += qs;
```

#### 689. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5065` → after: `L5065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5065) · [Before (L5065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5065)

```diff
-           const KF = new CF.d;
+           const Ps = new Hs.e;
```

#### 690. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5067-L5068` → after: `L5067-L5068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5067-L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5067-L5068) · [Before (L5067-L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5067-L5068)

```diff
-           const sF = this.vN();
-           new xF.d(xF.d.RandomId(), sF, KF, IF, this)
+           const as = this.kN();
+           new Ks.e(Ks.e.RandomId(), as, Ps, qs, this)
```

#### 691. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5083` → after: `L5083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5083) · [Before (L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5083)

```diff
-         return this._geometry || (this._geometry = xF.d.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(FF, IF, cF), this
+         return this._geometry || (this._geometry = Ks.e.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(ss, qs, Ms), this
```

#### 692. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5090` → after: `L5090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5090) · [Before (L5090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5090)

```diff
-         const IF = this.getVerticesData(LF.o.PositionKind);
+         const qs = this.getVerticesData(ps.g.PositionKind);
```

#### 693. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5092-L5094` → after: `L5092-L5094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5092-L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5092-L5094) · [Before (L5092-L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5092-L5094)

```diff
-         if (FF(IF), this.updateVerticesData(LF.o.PositionKind, IF, !1, !1), cF) {
-           const FF = this.MuF(),
-             cF = this.getVerticesData(LF.o.NormalKind);
+         if (ss(qs), this.updateVerticesData(ps.g.PositionKind, qs, !1, !1), Ms) {
+           const ss = this.Mgs(),
+             Ms = this.getVerticesData(ps.g.NormalKind);
```

#### 694. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5096` → after: `L5096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5096) · [Before (L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5096)

```diff
-           CF.d.ComputeNormals(IF, FF, cF), this.updateVerticesData(LF.o.NormalKind, cF, !1, !1)
+           Hs.e.ComputeNormals(qs, ss, Ms), this.updateVerticesData(ps.g.NormalKind, Ms, !1, !1)
```

#### 695. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5104` → after: `L5104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5104) · [Before (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5104)

```diff
-           cF = this._geometry.copy(xF.d.RandomId());
+           Ms = this._geometry.copy(Ks.e.RandomId());
```

#### 696. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5109-L5110` → after: `L5109-L5110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5109-L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5109-L5110) · [Before (L5109-L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5109-L5110)

```diff
-           sF = this._geometry;
-         sF || (sF = new xF.d(xF.d.RandomId(), this.vN(), void 0, void 0, this)), sF.setIndexBuffer(FF, cF, IF, KF)
+           as = this._geometry;
+         as || (as = new Ks.e(Ks.e.RandomId(), this.kN(), void 0, void 0, this)), as.setIndexBuffer(ss, Ms, qs, Ps)
```

#### 697. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5118` → after: `L5118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5118) · [Before (L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5118)

```diff
-           const KF = new CF.d;
+           const Ps = new Hs.e;
```

#### 698. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5120-L5121` → after: `L5120-L5121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5120-L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5120-L5121) · [Before (L5120-L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5120-L5121)

```diff
-           const sF = this.vN();
-           new xF.d(xF.d.RandomId(), sF, KF, IF, this, cF)
+           const as = this.kN();
+           new Ks.e(Ks.e.RandomId(), as, Ps, qs, this, Ms)
```

#### 699. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5135` → after: `L5135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5135) · [Before (L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5135)

```diff
-         const sF = this.vN().gY();
+         const as = this.kN().hB();
```

#### 700. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5138` → after: `L5138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5138) · [Before (L5138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5138)

```diff
-           if (this._getRenderingFillMode(IF) === PF.c.WireFrameFillMode) AF = FF._getLinesIndexBuffer(this.MuF(), sF);
+           if (this._getRenderingFillMode(qs) === ks.b.WireFrameFillMode) Ys = ss._getLinesIndexBuffer(this.Mgs(), as);
```

#### 701. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5141` → after: `L5141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5141) · [Before (L5141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5141)

```diff
-           case PF.c.PointFillMode:
+           case ks.b.PointFillMode:
```

#### 702. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5144-L5145` → after: `L5144-L5145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5144-L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5144-L5145) · [Before (L5144-L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5144-L5145)

```diff
-           case PF.c.WireFrameFillMode:
-             AF = FF._getLinesIndexBuffer(this.MuF(), sF);
+           case ks.b.WireFrameFillMode:
+             Ys = ss._getLinesIndexBuffer(this.Mgs(), as);
```

#### 703. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5148` → after: `L5148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5148) · [Before (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5148)

```diff
-           case PF.c.TriangleFillMode:
+           case ks.b.TriangleFillMode:
```

#### 704. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5168-L5171` → after: `L5168-L5171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5168-L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5168-L5171) · [Before (L5168-L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5168-L5171)

```diff
-         const KF = this.vN().gY(),
-           sF = KF._currentMaterialContext,
-           AF = sF && sF.useVertexPulling;
-         return this._unIndexed && cF !== PF.c.WireFrameFillMode || cF == PF.c.PointFillMode ? KF.drawArraysType(cF, FF.verticesStart, FF.verticesCount, this.forcedInstanceCount || IF) : cF == PF.c.WireFrameFillMode ? KF.drawElementsType(cF, 0, FF._linesIndexCount, this.forcedInst … [truncated]
+         const Ps = this.kN().hB(),
+           as = Ps._currentMaterialContext,
+           Ys = as && as.useVertexPulling;
+         return this._unIndexed && Ms !== ks.b.WireFrameFillMode || Ms == ks.b.PointFillMode ? Ps.drawArraysType(Ms, ss.verticesStart, ss.verticesCount, this.forcedInstanceCount || qs) : Ms == ks.b.WireFrameFillMode ? Ps.drawElementsType(Ms, 0, ss._linesIndexCount, this.forcedInst … [truncated]
```

#### 705. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5192-L5194` → after: `L5192-L5194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5192-L5194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5192-L5194) · [Before (L5192-L5194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5192-L5194)

```diff
-         const KF = this.vN(),
-           sF = KF._isInIntermediateRendering(),
-           AF = sF ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
+         const Ps = this.kN(),
+           as = Ps._isInIntermediateRendering(),
+           Ys = as ? this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate : this._internalAbstractMeshDataInfo._onlyForInstances,
```

#### 706. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5199` → after: `L5199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5199) · [Before (L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5199)

```diff
-             iF = sF ? cF.intermediateDefaultRenderId : cF.defaultRenderId;
+             gs = as ? Ms.intermediateDefaultRenderId : Ms.defaultRenderId;
```

#### 707. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5204` → after: `L5204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5204) · [Before (L5204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5204)

```diff
-       _updateInstancedBuffers(FF, cF, IF, KF, sF, AF) {
+       _updateInstancedBuffers(ss, Ms, qs, Ps, as, Ys) {
```

#### 708. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5220-L5221` → after: `L5220-L5221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5220-L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5220-L5221) · [Before (L5220-L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5220-L5221)

```diff
-             this._scene.needsPreviousWorldMatrices && (oF.masterMeshPreviousWorldMatrix ? (oF.masterMeshPreviousWorldMatrix.copyToArray(bF.instancesPreviousData, kF), oF.masterMeshPreviousWorldMatrix.vy(cF)) : (oF.masterMeshPreviousWorldMatrix = cF.clone(), oF.masterMeshPreviousW … [truncated]
-             const FF = cF.fuF();
+             this._scene.needsPreviousWorldMatrices && (Fs.masterMeshPreviousWorldMatrix ? (Fs.masterMeshPreviousWorldMatrix.copyToArray(vs.instancesPreviousData, ds), Fs.masterMeshPreviousWorldMatrix.uL(Ms)) : (Fs.masterMeshPreviousWorldMatrix = Ms.clone(), Fs.masterMeshPreviousW … [truncated]
+             const ss = Ms.mbs();
```

#### 709. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5225` → after: `L5225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5225) · [Before (L5225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5225)

```diff
-             if (gF.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && FF.Kz()?.needAlphaBlendingForMesh(FF.getRenderingMesh())) {
+             if (ms.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && ss.rB()?.needAlphaBlendingForMesh(ss.getRenderingMesh())) {
```

#### 710. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5229` → after: `L5229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5229) · [Before (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5229)

```diff
-                 IF._distanceToCamera = MF.o.Distance(IF.iW().foF.centerWorld, FF)
+                 qs._distanceToCamera = Es.l.Distance(qs.mw().Yzs.centerWorld, ss)
```

#### 711. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5236-L5237` → after: `L5236-L5237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5236-L5237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5236-L5237) · [Before (L5236-L5237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5236-L5237)

```diff
-               IF.copyToArray(bF.instancesData, kF), this._scene.needsPreviousWorldMatrices && (cF._previousWorldMatrix ? (cF._previousWorldMatrix.copyToArray(bF.instancesPreviousData, kF), cF._previousWorldMatrix.vy(IF)) : (cF._previousWorldMatrix = IF.clone(), cF._previousWorldM … [truncated]
-               const KF = IF.fuF();
+               qs.copyToArray(vs.instancesData, ds), this._scene.needsPreviousWorldMatrices && (Ms._previousWorldMatrix ? (Ms._previousWorldMatrix.copyToArray(vs.instancesPreviousData, ds), Ms._previousWorldMatrix.uL(qs)) : (Ms._previousWorldMatrix = qs.clone(), Ms._previousWorldM … [truncated]
+               const Ps = qs.mbs();
```

#### 712. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5244` → after: `L5244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5244) · [Before (L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5244)

```diff
-           if (rF && rF.dispose(), GF && GF.dispose(), rF = new LF.e(KF, bF.instancesData, !0, 16, !1, !0), bF.instancesBuffer = rF, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
+           if (zs && zs.dispose(), Xs && Xs.dispose(), zs = new ps.d(Ps, vs.instancesData, !0, 16, !1, !0), vs.instancesBuffer = zs, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
```

#### 713. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5249` → after: `L5249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5249) · [Before (L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5249)

```diff
-               vertexArrayObjects: this.gY().getCaps().vertexArrayObject ? {} : void 0
+               vertexArrayObjects: this.hB().getCaps().vertexArrayObject ? {} : void 0
```

#### 714. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5256` → after: `L5256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5256) · [Before (L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5256)

```diff
-           FF.world0 = rF.createVertexBuffer("world0", 0, 4), FF.world1 = rF.createVertexBuffer("world1", 4, 4), FF.world2 = rF.createVertexBuffer("world2", 8, 4), FF.world3 = rF.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (GF = new LF.e(KF, bF.i … [truncated]
+           ss.world0 = zs.createVertexBuffer("world0", 0, 4), ss.world1 = zs.createVertexBuffer("world1", 4, 4), ss.world2 = zs.createVertexBuffer("world2", 8, 4), ss.world3 = zs.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (Xs = new ps.d(Ps, vs.i … [truncated]
```

#### 715. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5258` → after: `L5258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5258) · [Before (L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5258)

```diff
-         this._processInstancedBuffers(uF, YF), AF && void 0 !== sF && (this.vN()._activeIndices.addCount(FF.indexCount * QF, !1), KF._currentDrawContext && (KF._currentDrawContext.useInstancing = !0), this._bind(FF, AF, sF), this._draw(FF, sF, QF)), !this._scene.needsPreviousWorl … [truncated]
+         this._processInstancedBuffers(bs, Bs), Ys && void 0 !== as && (this.kN()._activeIndices.addCount(ss.indexCount * os, !1), Ps._currentDrawContext && (Ps._currentDrawContext.useInstancing = !0), this._bind(ss, Ys, as), this._draw(ss, as, os)), !this._scene.needsPreviousWorl … [truncated]
```

#### 716. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5260` → after: `L5260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5260) · [Before (L5260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5260)

```diff
-       _renderWithInstances(FF, cF, IF, KF, sF) {
+       _renderWithInstances(ss, Ms, qs, Ps, as) {
```

#### 717. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5267` → after: `L5267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5267) · [Before (L5267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5267)

```diff
-         return iF.instancesData && bF == iF.instancesBufferSize || (iF.instancesData = new Float32Array(iF.instancesBufferSize / 4)), (this._scene.needsPreviousWorldMatrices && !iF.instancesPreviousData || bF != iF.instancesBufferSize) && (iF.instancesPreviousData = new Float32Ar … [truncated]
+         return gs.instancesData && vs == gs.instancesBufferSize || (gs.instancesData = new Float32Array(gs.instancesBufferSize / 4)), (this._scene.needsPreviousWorldMatrices && !gs.instancesPreviousData || vs != gs.instancesBufferSize) && (gs.instancesPreviousData = new Float32Ar … [truncated]
```

#### 718. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5270-L5271` → after: `L5270-L5271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5270-L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5270-L5271) · [Before (L5270-L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5270-L5271)

```diff
-         const sF = this._thinInstanceDataStorage?.instancesCount ?? 0;
-         this.vN()._activeIndices.addCount(FF.indexCount * sF, !1), KF._currentDrawContext && (KF._currentDrawContext.useInstancing = !0), this._bind(FF, IF, cF), this._draw(FF, cF, sF), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && … [truncated]
+         const as = this._thinInstanceDataStorage?.instancesCount ?? 0;
+         this.kN()._activeIndices.addCount(ss.indexCount * as, !1), Ps._currentDrawContext && (Ps._currentDrawContext.useInstancing = !0), this._bind(ss, qs, Ms), this._draw(ss, Ms, as), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && … [truncated]
```

#### 719. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5274-L5276` → after: `L5274-L5276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5274-L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5274-L5276) · [Before (L5274-L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5274-L5276)

```diff
-       _processRendering(FF, cF, IF, KF, sF, AF, uF, iF) {
-         const bF = this.vN(),
-           oF = bF.gY();
+       _processRendering(ss, Ms, qs, Ps, as, Ys, bs, gs) {
+         const vs = this.kN(),
+           Fs = vs.hB();
```

#### 720. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5278` → after: `L5278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5278) · [Before (L5278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5278)

```diff
-         if (AF) this._renderWithInstances(cF, KF, sF, IF, oF);
+         if (Ys) this._renderWithInstances(Ms, Ps, as, qs, Fs);
```

#### 721. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5282-L5283` → after: `L5282-L5283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5282-L5283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5282-L5283) · [Before (L5282-L5283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5282-L5283)

```diff
-           sF.renderSelf[cF._id] && (uF && uF(!1, FF.getWorldMatrix(), iF), IF++, this._draw(cF, KF, this._instanceDataStorage.overridenInstanceCount));
-           const AF = sF.visibleInstances[cF._id];
+           as.renderSelf[Ms._id] && (bs && bs(!1, ss.getWorldMatrix(), gs), qs++, this._draw(Ms, Ps, this._instanceDataStorage.overridenInstanceCount));
+           const Ys = as.visibleInstances[Ms._id];
```

#### 722. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5327-L5328` → after: `L5327-L5328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5327-L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5327-L5328) · [Before (L5327-L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5327-L5328)

```diff
-         if (this.dL) {
-           for (let FF = 0; FF < this.dL.length; FF++) this._getInstancesRenderList(FF);
+         if (this.iH) {
+           for (let ss = 0; ss < this.iH.length; ss++) this._getInstancesRenderList(ss);
```

#### 723. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5340-L5341` → after: `L5340-L5341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5340-L5341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5340-L5341) · [Before (L5340-L5341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5340-L5341)

```diff
-         let sF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-         const AF = this._scene.gY(),
+         let as = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
+         const Ys = this._scene.hB(),
```

#### 724. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5343` → after: `L5343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5343) · [Before (L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5343)

```diff
-         if (void 0 !== FF && (AF.currentRenderPassId = FF), KF)(!sF || sF && KF.isInFrustum(this._scene._frustumPlanes)) && this.render(KF, !!cF, IF);
+         if (void 0 !== ss && (Ys.currentRenderPassId = ss), Ps)(!as || as && Ps.isInFrustum(this._scene._frustumPlanes)) && this.render(Ps, !!Ms, qs);
```

#### 725. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5345-L5347` → after: `L5345-L5347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5345-L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5345-L5347) · [Before (L5345-L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5345-L5347)

```diff
-           for (let iF = 0; iF < this.dL.length; iF++) {
-             const FF = this.dL[iF];
-             (!sF || sF && FF.isInFrustum(this._scene._frustumPlanes)) && this.render(FF, !!cF, IF)
+           for (let gs = 0; gs < this.iH.length; gs++) {
+             const ss = this.iH[gs];
+             (!as || as && ss.isInFrustum(this._scene._frustumPlanes)) && this.render(ss, !!Ms, qs)
```

#### 726. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5352-L5353` → after: `L5352-L5353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5352-L5353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5352-L5353) · [Before (L5352-L5353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5352-L5353)

```diff
-         if (!this.dL) return this;
-         for (const FF of this.dL) this.render(FF, !1);
+         if (!this.iH) return this;
+         for (const ss of this.iH) this.render(ss, !1);
```

#### 727. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5357-L5358` → after: `L5357-L5358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5357-L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5357-L5358) · [Before (L5357-L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5357-L5358)

```diff
-         const KF = this.vN(),
-           sF = KF.gY();
+         const Ps = this.kN(),
+           as = Ps.hB();
```

#### 728. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5362` → after: `L5362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5362) · [Before (L5362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5362)

```diff
-           iF = this._occlusionDataStorage && -1 !== this._occlusionDataStorage.occlusionForRenderPassId && this._occlusionDataStorage.occlusionForRenderPassId !== sF.currentRenderPassId;
+           gs = this._occlusionDataStorage && -1 !== this._occlusionDataStorage.occlusionForRenderPassId && this._occlusionDataStorage.occlusionForRenderPassId !== as.currentRenderPassId;
```

#### 729. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5373` → after: `L5373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5373) · [Before (L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5373)

```diff
-           YF = FF.Kz();
+           Bs = ss.rB();
```

#### 730. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5385` → after: `L5385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5385) · [Before (L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5385)

```diff
-           if (1 === FF.alphaModes.length) sF.setAlphaMode(FF.alphaMode);
+           if (1 === ss.alphaModes.length) as.setAlphaMode(ss.alphaMode);
```

#### 731. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5389` → after: `L5389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5389) · [Before (L5389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5389)

```diff
-               sF.setAlphaMode(void 0 !== IF ? IF : 2, !1, cF)
+               as.setAlphaMode(void 0 !== qs ? qs : 2, !1, Ms)
```

#### 732. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5403` → after: `L5403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5403) · [Before (L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5403)

```diff
-           SF = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), FF < 0 && (SF = SF === PF.c.ClockWiseSideOrientation ? PF.c.CounterClockWiseSideOrientation : PF.c.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = SF
+           ts = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), ss < 0 && (ts = ts === ks.b.ClockWiseSideOrientation ? ks.b.CounterClockWiseSideOrientation : ks.b.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = ts
```

#### 733. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5406` → after: `L5406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5406) · [Before (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5406)

```diff
-         this._internalMeshDataInfo._effectiveMaterial.forceDepthWrite && sF.setDepthWrite(!0);
+         this._internalMeshDataInfo._effectiveMaterial.forceDepthWrite && as.setDepthWrite(!0);
```

#### 734. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5413` → after: `L5413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5413) · [Before (L5413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5413)

```diff
-           TF.e._BindAttachmentsForEffect(sF, BF) && (!tF.backFaceCulling && tF.separateCullingPass && (sF.setState(!0, tF.zOffset, !1, !VF, tF.cullBackFaces, tF.stencil, tF.zOffsetUnits), this._processRendering(this, FF, BF, RF, bF, kF, this._onBeforeDraw, this._internalMeshDataI … [truncated]
+           xs.d._BindAttachmentsForEffect(as, is) && (!Zs.backFaceCulling && Zs.separateCullingPass && (as.setState(!0, Zs.zOffset, !1, !Gs, Zs.cullBackFaces, Zs.stencil, Zs.zOffsetUnits), this._processRendering(this, ss, is, Us, vs, ds, this._onBeforeDraw, this._internalMeshDataI … [truncated]
```

#### 735. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5415` → after: `L5415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5415) · [Before (L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5415)

```diff
-           TF.e._RestoreAttachments(sF)
+           xs.d._RestoreAttachments(as)
```

#### 736. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5427-L5428` → after: `L5427-L5428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5427-L5428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5427-L5428) · [Before (L5427-L5428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5427-L5428)

```diff
-         const sF = FF.Kz();
-         if (!sF || sF !== IF._cachedMaterial || void 0 === sF._canBindRunFollower) return !1;
+         const as = ss.rB();
+         if (!as || as !== qs._cachedMaterial || void 0 === as._canBindRunFollower) return !1;
```

#### 737. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5438` → after: `L5438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5438) · [Before (L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5438)

```diff
-         if (void 0 !== oF && oF !== aF.e.OCCLUSION_TYPE_NONE || !sF._canBindRunFollower(IF, KF, this, FF, uF)) return !1;
+         if (void 0 !== Fs && Fs !== ns.d.OCCLUSION_TYPE_NONE || !as._canBindRunFollower(qs, Ps, this, ss, bs)) return !1;
```

#### 738. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5448-L5449` → after: `L5448-L5449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5448-L5449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5448-L5449) · [Before (L5448-L5449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5448-L5449)

```diff
-         if (bF._effectiveMaterial = sF, cF)
-           if (1 === sF.alphaModes.length) KF.setAlphaMode(sF.alphaMode);
+         if (vs._effectiveMaterial = as, Ms)
+           if (1 === as.alphaModes.length) Ps.setAlphaMode(as.alphaMode);
```

#### 739. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5451-L5453` → after: `L5451-L5453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5451-L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5451-L5453) · [Before (L5451-L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5451-L5453)

```diff
-             for (let zF = 0; zF < sF.alphaModes.length; zF++) {
-               const FF = sF.alphaModes[zF];
-               KF.setAlphaMode(void 0 !== FF ? FF : 2, !1, zF)
+             for (let Os = 0; Os < as.alphaModes.length; Os++) {
+               const ss = as.alphaModes[Os];
+               Ps.setAlphaMode(void 0 !== ss ? ss : 2, !1, Os)
```

#### 740. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5455` → after: `L5455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5455) · [Before (L5455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5455)

```diff
-         if (sF.backFaceCulling || null !== sF.sideOrientation || sF._twoSidedLighting) {
+         if (as.backFaceCulling || null !== as.sideOrientation || as._twoSidedLighting) {
```

#### 741. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5457-L5458` → after: `L5457-L5458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5457-L5458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5457-L5458) · [Before (L5457-L5458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5457-L5458)

```diff
-           let cF = sF._getEffectiveOrientation(this);
-           FF < 0 && (cF = cF === PF.c.ClockWiseSideOrientation ? PF.c.CounterClockWiseSideOrientation : PF.c.ClockWiseSideOrientation), bF._effectiveSideOrientation = cF
+           let Ms = as._getEffectiveOrientation(this);
+           ss < 0 && (Ms = Ms === ks.b.ClockWiseSideOrientation ? ks.b.CounterClockWiseSideOrientation : ks.b.ClockWiseSideOrientation), vs._effectiveSideOrientation = Ms
```

#### 742. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5460-L5462` → after: `L5460-L5462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5460-L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5460-L5462) · [Before (L5460-L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5460-L5462)

```diff
-         sF._preBind(AF, bF._effectiveSideOrientation), sF.forceDepthWrite && KF.setDepthWrite(!0);
-         const YF = sF.fillMode;
-         return iF || this._bind(FF, uF, YF, !1), sF._bindRunFollower(this.getWorldMatrix(), this, FF, uF), this._processRendering(this, FF, uF, YF, QF, iF, this._onBeforeDraw, sF), sF.unbind(), 2 === IF.performancePriority && this._freeze(), !0
+         as._preBind(Ys, vs._effectiveSideOrientation), as.forceDepthWrite && Ps.setDepthWrite(!0);
+         const Bs = as.fillMode;
+         return gs || this._bind(ss, bs, Bs, !1), as._bindRunFollower(this.getWorldMatrix(), this, ss, bs), this._processRendering(this, ss, bs, Bs, os, gs, this._onBeforeDraw, as), as.unbind(), 2 === qs.performancePriority && this._freeze(), !0
```

#### 743. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5465` → after: `L5465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5465) · [Before (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5465)

```diff
-         this.isVerticesDataPresent(LF.o.MatricesWeightsKind) && (this.isVerticesDataPresent(LF.o.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
+         this.isVerticesDataPresent(ps.g.MatricesWeightsKind) && (this.isVerticesDataPresent(ps.g.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
```

#### 744. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5468` → after: `L5468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5468) · [Before (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5468)

```diff
-         const FF = this.getVerticesData(LF.o.MatricesWeightsKind),
+         const ss = this.getVerticesData(ps.g.MatricesWeightsKind),
```

#### 745. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5478` → after: `L5478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5478) · [Before (L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5478)

```diff
-         this.setVerticesData(LF.o.MatricesWeightsKind, FF)
+         this.setVerticesData(ps.g.MatricesWeightsKind, ss)
```

#### 746. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5481-L5482` → after: `L5481-L5482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5481-L5482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5481-L5482) · [Before (L5481-L5482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5481-L5482)

```diff
-         const FF = this.getVerticesData(LF.o.MatricesWeightsExtraKind),
-           cF = this.getVerticesData(LF.o.MatricesWeightsKind),
+         const ss = this.getVerticesData(ps.g.MatricesWeightsExtraKind),
+           Ms = this.getVerticesData(ps.g.MatricesWeightsKind),
```

#### 747. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5488-L5489` → after: `L5488-L5489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5488-L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5488-L5489) · [Before (L5488-L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5488-L5489)

```diff
-             const sF = 1 / IF;
-             cF[KF] *= sF, cF[KF + 1] *= sF, cF[KF + 2] *= sF, cF[KF + 3] *= sF, FF[KF] *= sF, FF[KF + 1] *= sF, FF[KF + 2] *= sF, FF[KF + 3] *= sF
+             const as = 1 / qs;
+             Ms[Ps] *= as, Ms[Ps + 1] *= as, Ms[Ps + 2] *= as, Ms[Ps + 3] *= as, ss[Ps] *= as, ss[Ps + 1] *= as, ss[Ps + 2] *= as, ss[Ps + 3] *= as
```

#### 748. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5492` → after: `L5492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5492) · [Before (L5492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5492)

```diff
-         this.setVerticesData(LF.o.MatricesWeightsKind, cF), this.setVerticesData(LF.o.MatricesWeightsKind, FF)
+         this.setVerticesData(ps.g.MatricesWeightsKind, Ms), this.setVerticesData(ps.g.MatricesWeightsKind, ss)
```

#### 749. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5495-L5496` → after: `L5495-L5496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5495-L5496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5495-L5496) · [Before (L5495-L5496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5495-L5496)

```diff
-         const FF = this.getVerticesData(LF.o.MatricesWeightsExtraKind),
-           cF = this.getVerticesData(LF.o.MatricesWeightsKind);
+         const ss = this.getVerticesData(ps.g.MatricesWeightsExtraKind),
+           Ms = this.getVerticesData(ps.g.MatricesWeightsKind);
```

#### 750. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5500` → after: `L5500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5500) · [Before (L5500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5500)

```diff
-           MG: "not skinned"
+           mz: "not skinned"
```

#### 751. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5504` → after: `L5504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5504) · [Before (L5504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5504)

```diff
-           sF = 0,
+           as = 0,
```

#### 752. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5514-L5515` → after: `L5514-L5515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5514-L5515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5514-L5515) · [Before (L5514-L5515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5514-L5515)

```diff
-           for (let sF = 1; sF < iF; sF++) {
-             const AF = sF < 4 ? cF[QF + sF] : FF[QF + sF - 4];
+           for (let as = 1; as < gs; as++) {
+             const Ys = as < 4 ? Ms[os + as] : ss[os + as - 4];
```

#### 753. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5518` → after: `L5518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5518) · [Before (L5518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5518)

```diff
-           if (bF[rF]++, rF > AF && (AF = rF), 0 === oF) sF++;
+           if (vs[zs]++, zs > Ys && (Ys = zs), 0 === Fs) as++;
```

#### 754. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5522` → after: `L5522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5522) · [Before (L5522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5522)

```diff
-             for (let sF = 0; sF < iF; sF++) KF += sF < 4 ? Math.abs(cF[QF + sF] - cF[QF + sF] * IF) : Math.abs(FF[QF + sF - 4] - FF[QF + sF - 4] * IF);
+             for (let as = 0; as < gs; as++) Ps += as < 4 ? Math.abs(Ms[os + as] - Ms[os + as] * qs) : Math.abs(ss[os + as - 4] - ss[os + as - 4] * qs);
```

#### 755. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5527-L5528` → after: `L5527-L5528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5527-L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5527-L5528) · [Before (L5527-L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5527-L5528)

```diff
-           rF = this.getVerticesData(LF.o.MatricesIndicesKind),
-           GF = this.getVerticesData(LF.o.MatricesIndicesExtraKind);
+           zs = this.getVerticesData(ps.g.MatricesIndicesKind),
+           Xs = this.getVerticesData(ps.g.MatricesIndicesExtraKind);
```

#### 756. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5537-L5538` → after: `L5537-L5538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5537-L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5537-L5538) · [Before (L5537-L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5537-L5538)

```diff
-           valid: 0 === sF && 0 === uF && 0 === kF,
-           MG: "Number of Weights = " + IF / 4 + "\nMaximum influences = " + AF + "\nMissing Weights = " + sF + "\nNot Sorted = " + KF + "\nNot Normalized = " + uF + "\nWeightCounts = [" + bF + "]\nNumber of bones = " + oF + "\nBad Bone Indices = " + kF
+           valid: 0 === as && 0 === bs && 0 === ds,
+           mz: "Number of Weights = " + qs / 4 + "\nMaximum influences = " + Ys + "\nMissing Weights = " + as + "\nNot Sorted = " + Ps + "\nNot Normalized = " + bs + "\nWeightCounts = [" + vs + "]\nNumber of bones = " + Fs + "\nBad Bone Indices = " + ds
```

#### 757. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5542` → after: `L5542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5542) · [Before (L5542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5542)

```diff
-         const FF = this.vN();
+         const ss = this.kN();
```

#### 758. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5555` → after: `L5555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5555) · [Before (L5555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5555)

```diff
-             FF.removePendingData(this), FF.Ix || lF.e.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${IF}`)
+             ss.removePendingData(this), ss.WK || As.e.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${qs}`)
```

#### 759. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5563` → after: `L5563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5563) · [Before (L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5563)

```diff
-         const cF = this.vN().materials;
+         const Ms = this.kN().materials;
```

#### 760. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5567` → after: `L5567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5567) · [Before (L5567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5567)

```diff
-         const KF = this.vN().multiMaterials;
+         const Ps = this.kN().multiMaterials;
```

#### 761. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5577-L5578` → after: `L5577-L5578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5577-L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5577-L5578) · [Before (L5577-L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5577-L5578)

```diff
-         if (!this.isVerticesDataPresent(LF.o.PositionKind)) return this;
-         const cF = this.dL.splice(0);
+         if (!this.isVerticesDataPresent(ps.g.PositionKind)) return this;
+         const Ms = this.iH.splice(0);
```

#### 762. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5580-L5586` → after: `L5580-L5586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5580-L5586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5580-L5586) · [Before (L5580-L5586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5580-L5586)

```diff
-         let IF = this.getVerticesData(LF.o.PositionKind);
-         const KF = MF.o.Zero();
-         let sF;
-         for (sF = 0; sF < IF.length; sF += 3) MF.o.TransformCoordinatesFromFloatsToRef(IF[sF], IF[sF + 1], IF[sF + 2], FF, KF).toArray(IF, sF);
-         if (this.setVerticesData(LF.o.PositionKind, IF, this.getVertexBuffer(LF.o.PositionKind).isUpdatable()), this.isVerticesDataPresent(LF.o.NormalKind)) {
-           for (IF = this.getVerticesData(LF.o.NormalKind), sF = 0; sF < IF.length; sF += 3) MF.o.TransformNormalFromFloatsToRef(IF[sF], IF[sF + 1], IF[sF + 2], FF, KF).normalize().toArray(IF, sF);
-           this.setVerticesData(LF.o.NormalKind, IF, this.getVertexBuffer(LF.o.NormalKind).isUpdatable())
+         let qs = this.getVerticesData(ps.g.PositionKind);
+         const Ps = Es.l.Zero();
+         let as;
+         for (as = 0; as < qs.length; as += 3) Es.l.TransformCoordinatesFromFloatsToRef(qs[as], qs[as + 1], qs[as + 2], ss, Ps).toArray(qs, as);
+         if (this.setVerticesData(ps.g.PositionKind, qs, this.getVertexBuffer(ps.g.PositionKind).isUpdatable()), this.isVerticesDataPresent(ps.g.NormalKind)) {
+           for (qs = this.getVerticesData(ps.g.NormalKind), as = 0; as < qs.length; as += 3) Es.l.TransformNormalFromFloatsToRef(qs[as], qs[as + 1], qs[as + 2], ss, Ps).normalize().toArray(qs, as);
+           this.setVerticesData(ps.g.NormalKind, qs, this.getVertexBuffer(ps.g.NormalKind).isUpdatable())
```

#### 763. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5588-L5590` → after: `L5588-L5590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5588-L5590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5588-L5590) · [Before (L5588-L5590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5588-L5590)

```diff
-         if (this.isVerticesDataPresent(LF.o.TangentKind)) {
-           for (IF = this.getVerticesData(LF.o.TangentKind), sF = 0; sF < IF.length; sF += 4) MF.o.TransformNormalFromFloatsToRef(IF[sF], IF[sF + 1], IF[sF + 2], FF, KF).normalize().toArray(IF, sF);
-           this.setVerticesData(LF.o.TangentKind, IF, this.getVertexBuffer(LF.o.TangentKind).isUpdatable())
+         if (this.isVerticesDataPresent(ps.g.TangentKind)) {
+           for (qs = this.getVerticesData(ps.g.TangentKind), as = 0; as < qs.length; as += 4) Es.l.TransformNormalFromFloatsToRef(qs[as], qs[as + 1], qs[as + 2], ss, Ps).normalize().toArray(qs, as);
+           this.setVerticesData(ps.g.TangentKind, qs, this.getVertexBuffer(ps.g.TangentKind).isUpdatable())
```

#### 764. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5592` → after: `L5592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5592) · [Before (L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5592)

```diff
-         return FF.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.dL = cF, this
+         return ss.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.iH = Ms, this
```

#### 765. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5614` → after: `L5614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5614) · [Before (L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5614)

```diff
-           return EF.source = this, EF.doNotCloneChildren = IF.doNotCloneChildren, EF.clonePhysicsImpostor = IF.clonePhysicsImpostor, EF.cloneThinInstances = IF.cloneThinInstances, new gF(FF, this.vN(), EF)
+           return rs.source = this, rs.doNotCloneChildren = qs.doNotCloneChildren, rs.clonePhysicsImpostor = qs.clonePhysicsImpostor, rs.cloneThinInstances = qs.cloneThinInstances, new ms(ss, this.kN(), rs)
```

#### 766. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5616` → after: `L5616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5616) · [Before (L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5616)

```diff
-         return new gF(FF, this.vN(), cF, this, IF, KF)
+         return new ms(ss, this.kN(), Ms, this, qs, Ps)
```

#### 767. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5630` → after: `L5630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5630) · [Before (L5630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5630)

```diff
-           const FF = this.vN().meshes;
+           const ss = this.kN().meshes;
```

#### 768. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5641` → after: `L5641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5641) · [Before (L5641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5641)

```diff
-       applyDisplacementMap(FF, cF, IF, KF, sF, AF) {
+       applyDisplacementMap(ss, Ms, qs, Ps, as, Ys) {
```

#### 769. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5644-L5645` → after: `L5644-L5645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5644-L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5644-L5645) · [Before (L5644-L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5644-L5645)

```diff
-         const bF = this.vN();
-         return (0, VF.o)(FF, (FF => {
+         const vs = this.kN();
+         return (0, Gs.p)(ss, (ss => {
```

#### 770. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5648` → after: `L5648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5648) · [Before (L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5648)

```diff
-             oF = this.gY().createCanvas(iF, bF).getContext("2d");
+             Fs = this.hB().createCanvas(gs, vs).getContext("2d");
```

#### 771. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5651` → after: `L5651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5651) · [Before (L5651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5651)

```diff
-           this.applyDisplacementMapFromBuffer(rF, iF, bF, cF, IF, sF, AF, uF), KF && KF(this)
+           this.applyDisplacementMapFromBuffer(zs, gs, vs, Ms, qs, as, Ys, bs), Ps && Ps(this)
```

#### 772. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5654` → after: `L5654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5654) · [Before (L5654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5654)

```diff
-       applyDisplacementMapFromBuffer(FF, cF, IF, KF, sF, AF, uF) {
+       applyDisplacementMapFromBuffer(ss, Ms, qs, Ps, as, Ys, bs) {
```

#### 773. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5656-L5663` → after: `L5656-L5663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5656-L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5656-L5663) · [Before (L5656-L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5656-L5663)

```diff
-         if (!this.isVerticesDataPresent(LF.o.PositionKind) || !this.isVerticesDataPresent(LF.o.NormalKind) || !this.isVerticesDataPresent(LF.o.UVKind)) return lF.e.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
-         const bF = this.getVerticesData(LF.o.PositionKind, !0, !0),
-           oF = this.getVerticesData(LF.o.NormalKind),
-           rF = this.getVerticesData(LF.o.UVKind);
-         let GF = MF.o.Zero();
-         const kF = MF.o.Zero(),
-           QF = MF.n.Zero();
-         AF = AF || MF.n.Zero(), uF = uF || new MF.n(1, 1);
+         if (!this.isVerticesDataPresent(ps.g.PositionKind) || !this.isVerticesDataPresent(ps.g.NormalKind) || !this.isVerticesDataPresent(ps.g.UVKind)) return As.e.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
+         const vs = this.getVerticesData(ps.g.PositionKind, !0, !0),
+           Fs = this.getVerticesData(ps.g.NormalKind),
+           zs = this.getVerticesData(ps.g.UVKind);
+         let Xs = Es.l.Zero();
+         const ds = Es.l.Zero(),
+           os = Es.k.Zero();
+         Ys = Ys || Es.k.Zero(), bs = bs || new Es.k(1, 1);
```

#### 774. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5665` → after: `L5665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5665) · [Before (L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5665)

```diff
-           MF.o.FromArrayToRef(bF, YF, GF), MF.o.FromArrayToRef(oF, YF, kF), MF.n.FromArrayToRef(rF, YF / 3 * 2, QF);
+           Es.l.FromArrayToRef(vs, Bs, Xs), Es.l.FromArrayToRef(Fs, Bs, ds), Es.k.FromArrayToRef(zs, Bs / 3 * 2, os);
```

#### 775. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5668` → after: `L5668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5668) · [Before (L5668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5668)

```diff
-           kF.normalize(), kF.scaleInPlace(KF + (sF - KF) * zF), GF = GF.add(kF), GF.toArray(bF, YF)
+           ds.normalize(), ds.scaleInPlace(Ps + (as - Ps) * Os), Xs = Xs.add(ds), Xs.toArray(vs, Bs)
```

#### 776. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5670` → after: `L5670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5670) · [Before (L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5670)

```diff
-         return CF.d.ComputeNormals(bF, this.MuF(), oF), iF ? (this.setVerticesData(LF.o.PositionKind, bF), this.setVerticesData(LF.o.NormalKind, oF), this.setVerticesData(LF.o.UVKind, rF)) : (this.updateVerticesData(LF.o.PositionKind, bF), this.updateVerticesData(LF.o.NormalKind, … [truncated]
+         return Hs.e.ComputeNormals(vs, this.Mgs(), Fs), gs ? (this.setVerticesData(ps.g.PositionKind, vs), this.setVerticesData(ps.g.NormalKind, Fs), this.setVerticesData(ps.g.UVKind, zs)) : (this.updateVerticesData(ps.g.PositionKind, vs), this.updateVerticesData(ps.g.NormalKind, … [truncated]
```

#### 777. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5675` → after: `L5675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5675) · [Before (L5675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5675)

```diff
-         const sF = this.sideOrientation === (this._scene.useRightHandedSystem ? 1 : 0);
+         const as = this.sideOrientation === (this._scene.useRightHandedSystem ? 1 : 0);
```

#### 778. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5677-L5679` → after: `L5677-L5679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5677-L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5677-L5679) · [Before (L5677-L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5677-L5679)

```diff
-           const uF = MF.o.FromArray(cF, 3 * FF[AF]),
-             iF = MF.o.FromArray(cF, 3 * FF[AF + 1]),
-             bF = MF.o.FromArray(cF, 3 * FF[AF + 2]),
+           const bs = Es.l.FromArray(Ms, 3 * ss[Ys]),
+             gs = Es.l.FromArray(Ms, 3 * ss[Ys + 1]),
+             vs = Es.l.FromArray(Ms, 3 * ss[Ys + 2]),
```

#### 779. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5682-L5683` → after: `L5682-L5683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5682-L5683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5682-L5683) · [Before (L5682-L5683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5682-L5683)

```diff
-             GF = MF.o.Normalize(MF.o.Cross(oF, rF));
-           sF && GF.scaleInPlace(-1);
+             Xs = Es.l.Normalize(Es.l.Cross(Fs, zs));
+           as && Xs.scaleInPlace(-1);
```

#### 780. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5691` → after: `L5691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5691) · [Before (L5691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5691)

```diff
-           IF = this.MuF(!1, !0),
+           qs = this.Mgs(!1, !0),
```

#### 781. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5693` → after: `L5693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5693) · [Before (L5693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5693)

```diff
-           sF = (FF, cF) => {
+           as = (ss, Ms) => {
```

#### 782. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5695` → after: `L5695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5695) · [Before (L5695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5695)

```diff
-             let sF = 0;
+             let as = 0;
```

#### 783. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5697` → after: `L5697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5697) · [Before (L5697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5697)

```diff
-               for (let uF = 0; uF < cF; uF++) KF[sF++] = FF[IF[AF] * cF + uF];
+               for (let bs = 0; bs < Ms; bs++) Ps[as++] = ss[qs[Ys] * Ms + bs];
```

#### 784. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5700-L5701` → after: `L5700-L5701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5700-L5701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5700-L5701) · [Before (L5700-L5701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5700-L5701)

```diff
-           AF = this.iW(),
-           uF = this.geometry ? this.dL.slice(0) : [];
+           Ys = this.mw(),
+           bs = this.geometry ? this.iH.slice(0) : [];
```

#### 785. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5706-L5709` → after: `L5706-L5709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5706-L5709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5706-L5709) · [Before (L5706-L5709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5706-L5709)

```diff
-           if (FF && iF === LF.o.NormalKind) {
-             const FF = this._getFlattenedNormals(IF, KF[LF.o.PositionKind]);
-             this.setVerticesData(LF.o.NormalKind, FF, cF.isUpdatable(), AF)
-           } else this.setVerticesData(iF, sF(KF[iF], AF), cF.isUpdatable(), AF)
+           if (ss && gs === ps.g.NormalKind) {
+             const ss = this._getFlattenedNormals(qs, Ps[ps.g.PositionKind]);
+             this.setVerticesData(ps.g.NormalKind, ss, Ms.isUpdatable(), Ys)
+           } else this.setVerticesData(gs, as(Ps[gs], Ys), Ms.isUpdatable(), Ys)
```

#### 786. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5715` → after: `L5715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5715) · [Before (L5715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5715)

```diff
-             KF.EoF(sF(AF, 3));
+             Ps.nzs(as(Ys, 3));
```

#### 787. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5717` → after: `L5717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5717) · [Before (L5717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5717)

```diff
-             uF && KF.setNormals(FF ? this._getFlattenedNormals(IF, AF) : sF(uF, 3));
+             bs && Ps.setNormals(ss ? this._getFlattenedNormals(qs, Ys) : as(bs, 3));
```

#### 788. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5719` → after: `L5719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5719) · [Before (L5719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5719)

```diff
-             iF && KF.setTangents(sF(iF, 3));
+             gs && Ps.setTangents(as(gs, 3));
```

#### 789. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5721` → after: `L5721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5721) · [Before (L5721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5721)

```diff
-             bF && KF.setUVs(sF(bF, 2));
+             vs && Ps.setUVs(as(vs, 2));
```

#### 790. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5723` → after: `L5723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5723) · [Before (L5723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5723)

```diff
-             oF && KF.setColors(sF(oF, 4))
+             Fs && Ps.setColors(as(Fs, 4))
```

#### 791. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5730-L5731` → after: `L5730-L5731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5730-L5731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5730-L5731) · [Before (L5730-L5731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5730-L5731)

```diff
-           const FF = iF.iW();
-           qF.e.AddToMesh(iF.materialIndex, iF.indexStart, iF.indexCount, iF.indexStart, iF.indexCount, this).setBoundingInfo(FF)
+           const ss = gs.mw();
+           Is.c.AddToMesh(gs.materialIndex, gs.indexStart, gs.indexCount, gs.indexStart, gs.indexCount, this).setBoundingInfo(ss)
```

#### 792. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5743` → after: `L5743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5743) · [Before (L5743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5743)

```diff
-         const cF = CF.d.ExtractFromMesh(this);
+         const Ms = Hs.e.ExtractFromMesh(this);
```

#### 793. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5745` → after: `L5745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5745) · [Before (L5745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5745)

```diff
-         if (FF && this.isVerticesDataPresent(LF.o.NormalKind) && cF.normals) {
+         if (ss && this.isVerticesDataPresent(ps.g.NormalKind) && Ms.normals) {
```

#### 794. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5747` → after: `L5747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5747) · [Before (L5747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5747)

```diff
-           this.setVerticesData(LF.o.NormalKind, cF.normals, this.isVertexBufferUpdatable(LF.o.NormalKind))
+           this.setVerticesData(ps.g.NormalKind, Ms.normals, this.isVertexBufferUpdatable(ps.g.NormalKind))
```

#### 795. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5752` → after: `L5752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5752) · [Before (L5752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5752)

```diff
-           this.setIndices(cF.indices, null, this.isVertexBufferUpdatable(LF.o.PositionKind), !0)
+           this.setIndices(Ms.indices, null, this.isVertexBufferUpdatable(ps.g.PositionKind), !0)
```

#### 796. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5758` → after: `L5758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5758) · [Before (L5758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5758)

```diff
-         const cF = CF.d.ExtractFromMesh(this),
+         const Ms = Hs.e.ExtractFromMesh(this),
```

#### 797. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5761` → after: `L5761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5761) · [Before (L5761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5761)

```diff
-           sF = cF.uvs && !Array.isArray(cF.uvs) && Array.from ? Array.from(cF.uvs) : cF.uvs,
+           as = Ms.uvs && !Array.isArray(Ms.uvs) && Array.from ? Array.from(Ms.uvs) : Ms.uvs,
```

#### 798. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5764` → after: `L5764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5764) · [Before (L5764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5764)

```diff
-           cF.indices = IF, cF.positions = KF, sF && (cF.uvs = sF), AF && (cF.normals = AF);
+           Ms.indices = qs, Ms.positions = Ps, as && (Ms.uvs = as), Ys && (Ms.normals = Ys);
```

#### 799. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5769-L5771` → after: `L5769-L5771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5769-L5771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5769-L5771) · [Before (L5769-L5771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5769-L5771)

```diff
-           const rF = new MF.o(0, 0, 0),
-             GF = new MF.o(0, 0, 0),
-             kF = new MF.n(0, 0),
+           const zs = new Es.l(0, 0, 0),
+             Xs = new Es.l(0, 0, 0),
+             ds = new Es.k(0, 0),
```

#### 800. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5776` → after: `L5776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5776) · [Before (L5776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5776)

```diff
-           sF && (JF = sF.length), AF && (SF = AF.length);
+           as && (Ds = as.length), Ys && (ts = Ys.length);
```

#### 801. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5781-L5782` → after: `L5781-L5782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5781-L5782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5781-L5782) · [Before (L5781-L5782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5781-L5782)

```diff
-                 zF[bF][oF] = [], rF.x = (KF[3 * oF] - KF[3 * bF]) / uF, rF.y = (KF[3 * oF + 1] - KF[3 * bF + 1]) / uF, rF.z = (KF[3 * oF + 2] - KF[3 * bF + 2]) / uF, AF && (GF.x = (AF[3 * oF] - AF[3 * bF]) / uF, GF.y = (AF[3 * oF + 1] - AF[3 * bF + 1]) / uF, GF.z = (AF[3 * oF + 2 … [truncated]
-                 for (let FF = 1; FF < uF; FF++) zF[bF][oF].push(KF.length / 3), KF[VF++] = KF[3 * bF] + FF * rF.x, KF[VF++] = KF[3 * bF + 1] + FF * rF.y, KF[VF++] = KF[3 * bF + 2] + FF * rF.z, AF && (AF[SF++] = AF[3 * bF] + FF * GF.x, AF[SF++] = AF[3 * bF + 1] + FF * GF.y, AF[SF+ … [truncated]
+                 Os[vs][Fs] = [], zs.x = (Ps[3 * Fs] - Ps[3 * vs]) / bs, zs.y = (Ps[3 * Fs + 1] - Ps[3 * vs + 1]) / bs, zs.z = (Ps[3 * Fs + 2] - Ps[3 * vs + 2]) / bs, Ys && (Xs.x = (Ys[3 * Fs] - Ys[3 * vs]) / bs, Xs.y = (Ys[3 * Fs + 1] - Ys[3 * vs + 1]) / bs, Xs.z = (Ys[3 * Fs + 2 … [truncated]
+                 for (let ss = 1; ss < bs; ss++) Os[vs][Fs].push(Ps.length / 3), Ps[Gs++] = Ps[3 * vs] + ss * zs.x, Ps[Gs++] = Ps[3 * vs + 1] + ss * zs.y, Ps[Gs++] = Ps[3 * vs + 2] + ss * zs.z, Ys && (Ys[ts++] = Ys[3 * vs] + ss * Xs.x, Ys[ts++] = Ys[3 * vs + 1] + ss * Xs.y, Ys[ts+ … [truncated]
```

#### 802. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5787-L5788` → after: `L5787-L5788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5787-L5788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5787-L5788) · [Before (L5787-L5788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5787-L5788)

```diff
-               iF[cF][0] = zF[IF[FF]][IF[FF + 1]][cF], iF[cF][cF] = zF[IF[FF]][IF[FF + 2]][cF], rF.x = (KF[3 * iF[cF][cF]] - KF[3 * iF[cF][0]]) / cF, rF.y = (KF[3 * iF[cF][cF] + 1] - KF[3 * iF[cF][0] + 1]) / cF, rF.z = (KF[3 * iF[cF][cF] + 2] - KF[3 * iF[cF][0] + 2]) / cF, AF && ( … [truncated]
-               for (let FF = 1; FF < cF; FF++) iF[cF][FF] = KF.length / 3, KF[VF++] = KF[3 * iF[cF][0]] + FF * rF.x, KF[VF++] = KF[3 * iF[cF][0] + 1] + FF * rF.y, KF[VF++] = KF[3 * iF[cF][0] + 2] + FF * rF.z, AF && (AF[SF++] = AF[3 * iF[cF][0]] + FF * GF.x, AF[SF++] = AF[3 * iF[cF … [truncated]
+               gs[Ms][0] = Os[qs[ss]][qs[ss + 1]][Ms], gs[Ms][Ms] = Os[qs[ss]][qs[ss + 2]][Ms], zs.x = (Ps[3 * gs[Ms][Ms]] - Ps[3 * gs[Ms][0]]) / Ms, zs.y = (Ps[3 * gs[Ms][Ms] + 1] - Ps[3 * gs[Ms][0] + 1]) / Ms, zs.z = (Ps[3 * gs[Ms][Ms] + 2] - Ps[3 * gs[Ms][0] + 2]) / Ms, Ys && ( … [truncated]
+               for (let ss = 1; ss < Ms; ss++) gs[Ms][ss] = Ps.length / 3, Ps[Gs++] = Ps[3 * gs[Ms][0]] + ss * zs.x, Ps[Gs++] = Ps[3 * gs[Ms][0] + 1] + ss * zs.y, Ps[Gs++] = Ps[3 * gs[Ms][0] + 2] + ss * zs.z, Ys && (Ys[ts++] = Ys[3 * gs[Ms][0]] + ss * Xs.x, Ys[ts++] = Ys[3 * gs[Ms … [truncated]
```

#### 803. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5797` → after: `L5797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5797) · [Before (L5797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5797)

```diff
-           cF.indices = QF, cF.applyToMesh(this, this.isVertexBufferUpdatable(LF.o.PositionKind))
+           Ms.indices = os, Ms.applyToMesh(this, this.isVertexBufferUpdatable(ps.g.PositionKind))
```

#### 804. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5801` → after: `L5801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5801) · [Before (L5801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5801)

```diff
-         const FF = CF.d.ExtractFromMesh(this),
+         const ss = Hs.e.ExtractFromMesh(this),
```

#### 805. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5805` → after: `L5805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5805) · [Before (L5805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5805)

```diff
-           sF = FF.colors,
+           as = ss.colors,
```

#### 806. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5834-L5835` → after: `L5834-L5835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5834-L5835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5834-L5835) · [Before (L5834-L5835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5834-L5835)

```diff
-                   if (null !== sF && void 0 !== sF)
-                     for (let cF = 0; cF < 4; cF++) kF.push(sF[4 * RF[FF] + cF]);
+                   if (null !== as && void 0 !== as)
+                     for (let Ms = 0; Ms < 4; Ms++) ds.push(as[4 * Us[ss] + Ms]);
```

#### 807. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5851` → after: `L5851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5851) · [Before (L5851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5851)

```diff
-           CF.d.ComputeNormals(oF, rF, pF), FF.positions = oF, FF.indices = rF, FF.normals = pF, null !== cF && void 0 !== cF && (FF.uvs = GF), null !== sF && void 0 !== sF && (FF.colors = kF), null !== AF && void 0 !== AF && (FF.matricesIndices = QF), null !== uF && void 0 !== uF … [truncated]
+           Hs.e.ComputeNormals(Fs, zs, Qs), ss.positions = Fs, ss.indices = zs, ss.normals = Qs, null !== Ms && void 0 !== Ms && (ss.uvs = Xs), null !== as && void 0 !== as && (ss.colors = ds), null !== Ys && void 0 !== Ys && (ss.matricesIndices = os), null !== bs && void 0 !== bs … [truncated]
```

#### 808. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5855` → after: `L5855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5855) · [Before (L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5855)

```diff
-         throw (0, OF.j)("InstancedMesh")
+         throw (0, Rs.m)("InstancedMesh")
```

#### 809. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5858` → after: `L5858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5858) · [Before (L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5858)

```diff
-         throw (0, OF.j)("PhysicsImpostor")
+         throw (0, Rs.m)("PhysicsImpostor")
```

#### 810. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5871-L5872` → after: `L5871-L5872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5871-L5872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5871-L5872) · [Before (L5871-L5872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5871-L5872)

```diff
-         const cF = this.MuF(),
-           IF = this.getVerticesData(LF.o.PositionKind);
+         const Ms = this.Mgs(),
+           qs = this.getVerticesData(ps.g.PositionKind);
```

#### 811. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5875-L5876` → after: `L5875-L5876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5875-L5876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5875-L5876) · [Before (L5875-L5876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5875-L5876)

```diff
-         for (let AF = 0; AF < IF.length; AF += 3) KF.push(MF.o.FromArray(IF, AF));
-         const sF = [];
+         for (let Ys = 0; Ys < qs.length; Ys += 3) Ps.push(Es.l.FromArray(qs, Ys));
+         const as = [];
```

#### 812. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5883` → after: `L5883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5883) · [Before (L5883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5883)

```diff
-               sF[cF] = AF;
+               as[Ms] = Ys;
```

#### 813. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5888-L5890` → after: `L5888-L5890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5888-L5890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5888-L5890) · [Before (L5888-L5890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5888-L5890)

```diff
-           for (let FF = 0; FF < cF.length; ++FF) cF[FF] = sF[cF[FF]] || cF[FF];
-           const IF = this.dL.slice(0);
-           this.setIndices(cF), this.dL = IF, FF && FF(this)
+           for (let ss = 0; ss < Ms.length; ++ss) Ms[ss] = as[Ms[ss]] || Ms[ss];
+           const qs = this.iH.slice(0);
+           this.setIndices(Ms), this.iH = qs, ss && ss(this)
```

#### 814. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5895` → after: `L5895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5895) · [Before (L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5895)

```diff
-         FF.name = this.name, FF.id = this.id, FF.uniqueId = this.uniqueId, FF.type = this.getClassName(), RF.d && RF.d.HasTags(this) && (FF.tags = RF.d.GetTags(this)), FF.position = this.position.fuF(), this.rotationQuaternion ? FF.rotationQuaternion = this.rotationQuaternion.fuF … [truncated]
+         ss.name = this.name, ss.id = this.id, ss.uniqueId = this.uniqueId, ss.type = this.getClassName(), Us.d && Us.d.HasTags(this) && (ss.tags = Us.d.GetTags(this)), ss.position = this.position.mbs(), this.rotationQuaternion ? ss.rotationQuaternion = this.rotationQuaternion.mbs … [truncated]
```

#### 815. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5897-L5901` → after: `L5897-L5901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5897-L5901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5897-L5901) · [Before (L5897-L5901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5897-L5901)

```diff
-         if (cF && this.dL) {
-           FF.geometryUniqueId = cF.uniqueId, FF.geometryId = cF.id, FF.dL = [];
-           for (let cF = 0; cF < this.dL.length; cF++) {
-             const IF = this.dL[cF];
-             FF.dL.push({
+         if (Ms && this.iH) {
+           ss.geometryUniqueId = Ms.uniqueId, ss.geometryId = Ms.id, ss.iH = [];
+           for (let Ms = 0; Ms < this.iH.length; Ms++) {
+             const qs = this.iH[Ms];
+             ss.iH.push({
```

#### 816. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5910` → after: `L5910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5910) · [Before (L5910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5910)

```diff
-         if (this.material ? this.material.doNotSerialize || (FF.materialUniqueId = this.material.uniqueId, FF.materialId = this.material.id) : (this.material = null, FF.materialUniqueId = this._scene.defaultMaterial.uniqueId, FF.materialId = this._scene.defaultMaterial.id), this. … [truncated]
+         if (this.material ? this.material.doNotSerialize || (ss.materialUniqueId = this.material.uniqueId, ss.materialId = this.material.id) : (this.material = null, ss.materialUniqueId = this._scene.defaultMaterial.uniqueId, ss.materialId = this._scene.defaultMaterial.id), this. … [truncated]
```

#### 817. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5912` → after: `L5912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5912) · [Before (L5912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5912)

```diff
-           cF && (FF.physicsMass = cF.getParam("Cu"), FF.physicsFriction = cF.getParam("friction"), FF.physicsRestitution = cF.getParam("Cu"), FF.physicsImpostor = cF.type)
+           Ms && (ss.physicsMass = Ms.getParam("Wb"), ss.physicsFriction = Ms.getParam("friction"), ss.physicsRestitution = Ms.getParam("Wb"), ss.physicsImpostor = Ms.type)
```

#### 818. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5923` → after: `L5923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5923) · [Before (L5923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5923)

```diff
-             rB: cF.rB,
+             MJ: Ms.MJ,
```

#### 819. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5925-L5926` → after: `L5925-L5926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5925-L5926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5925-L5926) · [Before (L5925-L5926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5925-L5926)

```diff
-             position: cF.position.fuF(),
-             HG: cF.HG.fuF()
+             position: Ms.position.mbs(),
+             oX: Ms.oX.mbs()
```

#### 820. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5928` → after: `L5928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5928) · [Before (L5928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5928)

```diff
-           if (cF.parent && cF.parent._serializeAsParent(KF), cF.rotationQuaternion ? KF.rotationQuaternion = cF.rotationQuaternion.fuF() : cF.rotation && (KF.rotation = cF.rotation.fuF()), this.vN()._getComponent(UF.d.NAME_PHYSICSENGINE)) {
+           if (Ms.parent && Ms.parent._serializeAsParent(Ps), Ms.rotationQuaternion ? Ps.rotationQuaternion = Ms.rotationQuaternion.mbs() : Ms.rotation && (Ps.rotation = Ms.rotation.mbs()), this.kN()._getComponent(ys.d.NAME_PHYSICSENGINE)) {
```

#### 821. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5930` → after: `L5930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5930) · [Before (L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5930)

```diff
-             FF && (KF.physicsMass = FF.getParam("Cu"), KF.physicsFriction = FF.getParam("friction"), KF.physicsRestitution = FF.getParam("Cu"), KF.physicsImpostor = FF.type)
+             ss && (Ps.physicsMass = ss.getParam("Wb"), Ps.physicsFriction = ss.getParam("friction"), Ps.physicsRestitution = ss.getParam("Wb"), Ps.physicsImpostor = ss.type)
```

#### 822. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5932` → after: `L5932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5932) · [Before (L5932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5932)

```diff
-           cF.metadata && (KF.metadata = cF.metadata), cF.actionManager && (KF.actions = cF.actionManager.serialize(cF.name)), FF.instances.push(KF), yF.b.AppendSerializedAnimations(cF, KF), KF.xB = cF.serializeAnimationRanges()
+           Ms.metadata && (Ps.metadata = Ms.metadata), Ms.actionManager && (Ps.actions = Ms.actionManager.serialize(Ms.name)), ss.instances.push(Ps), ls.e.AppendSerializedAnimations(Ms, Ps), Ps.GJ = Ms.serializeAnimationRanges()
```

#### 823. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5938` → after: `L5938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5938) · [Before (L5938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5938)

```diff
-             enablePicking: this.LsF
+             enablePicking: this.PYs
```

#### 824. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5948` → after: `L5948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5948) · [Before (L5948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5948)

```diff
-         return yF.b.AppendSerializedAnimations(this, FF), FF.xB = this.serializeAnimationRanges(), FF.layerMask = this.layerMask, FF.alphaIndex = this.alphaIndex, FF.hasVertexAlpha = this.hasVertexAlpha, FF.overlayAlpha = this.overlayAlpha, FF.overlayColor = this.overlayColor.fuF … [truncated]
+         return ls.e.AppendSerializedAnimations(this, ss), ss.GJ = this.serializeAnimationRanges(), ss.layerMask = this.layerMask, ss.alphaIndex = this.alphaIndex, ss.hasVertexAlpha = this.hasVertexAlpha, ss.overlayAlpha = this.overlayAlpha, ss.overlayColor = this.overlayColor.mbs … [truncated]
```

#### 825. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5961-L5963` → after: `L5961-L5963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5961-L5963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5961-L5963) · [Before (L5961-L5963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5961-L5963)

```diff
-             this.geometry.setVerticesData(LF.o.PositionKind + cF, KF, !1, 3);
-             const sF = IF.getNormals();
-             sF && this.geometry.setVerticesData(LF.o.NormalKind + cF, sF, !1, 3);
+             this.geometry.setVerticesData(ps.g.PositionKind + Ms, Ps, !1, 3);
+             const as = qs.getNormals();
+             as && this.geometry.setVerticesData(ps.g.NormalKind + Ms, as, !1, 3);
```

#### 826. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5965` → after: `L5965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5965) · [Before (L5965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5965)

```diff
-             AF && this.geometry.setVerticesData(LF.o.TangentKind + cF, AF, !1, 3);
+             Ys && this.geometry.setVerticesData(ps.g.TangentKind + Ms, Ys, !1, 3);
```

#### 827. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5967` → after: `L5967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5967) · [Before (L5967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5967)

```diff
-             uF && this.geometry.setVerticesData(LF.o.UVKind + "_" + cF, uF, !1, 2);
+             bs && this.geometry.setVerticesData(ps.g.UVKind + "_" + Ms, bs, !1, 2);
```

#### 828. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5969` → after: `L5969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5969) · [Before (L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5969)

```diff
-             iF && this.geometry.setVerticesData(LF.o.UV2Kind + "_" + cF, iF, !1, 2);
+             gs && this.geometry.setVerticesData(ps.g.UV2Kind + "_" + Ms, gs, !1, 2);
```

#### 829. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5971` → after: `L5971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5971) · [Before (L5971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5971)

```diff
-             bF && this.geometry.setVerticesData(LF.o.ColorKind + cF, bF, !1, 4)
+             vs && this.geometry.setVerticesData(ps.g.ColorKind + Ms, vs, !1, 4)
```

#### 830. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5975` → after: `L5975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5975) · [Before (L5975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5975)

```diff
-           for (; this.geometry.isVerticesDataPresent(LF.o.PositionKind + FF);) this.geometry.removeVerticesData(LF.o.PositionKind + FF), this.geometry.isVerticesDataPresent(LF.o.NormalKind + FF) && this.geometry.removeVerticesData(LF.o.NormalKind + FF), this.geometry.isVerticesDa … [truncated]
+           for (; this.geometry.isVerticesDataPresent(ps.g.PositionKind + ss);) this.geometry.removeVerticesData(ps.g.PositionKind + ss), this.geometry.isVerticesDataPresent(ps.g.NormalKind + ss) && this.geometry.removeVerticesData(ps.g.NormalKind + ss), this.geometry.isVerticesDa … [truncated]
```

#### 831. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5979-L5980` → after: `L5979-L5980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5979-L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5979-L5980) · [Before (L5979-L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5979-L5980)

```diff
-         let KF, sF = !1;
-         if (FF.type && "LinesMesh" === FF.type ? KF = gF._LinesMeshParser(FF, cF) : FF.type && "GroundMesh" === FF.type ? KF = gF._GroundMeshParser(FF, cF) : FF.type && "GoldbergMesh" === FF.type ? KF = gF._GoldbergMeshParser(FF, cF) : FF.type && "GreasedLineMesh" === FF.type ? K … [truncated]
+         let Ps, as = !1;
+         if (ss.type && "LinesMesh" === ss.type ? Ps = ms._LinesMeshParser(ss, Ms) : ss.type && "GroundMesh" === ss.type ? Ps = ms._GroundMeshParser(ss, Ms) : ss.type && "GoldbergMesh" === ss.type ? Ps = ms._GoldbergMeshParser(ss, Ms) : ss.type && "GreasedLineMesh" === ss.type ? P … [truncated]
```

#### 832. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5983-L5984` → after: `L5983-L5984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5983-L5984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5983-L5984) · [Before (L5983-L5984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5983-L5984)

```diff
-               sF = (0, HF.e)("BABYLON.Animation");
-             sF && KF.animations.push(sF.Parse(IF))
+               as = (0, fs.b)("BABYLON.Animation");
+             as && Ps.animations.push(as.Parse(qs))
```

#### 833. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5995-L5996` → after: `L5995-L5996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5995-L5996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5995-L5996) · [Before (L5995-L5996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5995-L5996)

```diff
-               sF = KF.createInstance(IF.name);
-             if (IF.id && (sF.id = IF.id), RF.d && (IF.tags ? RF.d.AddTagsTo(sF, IF.tags) : RF.d.AddTagsTo(sF, FF.tags)), sF.position = MF.o.FromArray(IF.position), void 0 !== IF.metadata && (sF.metadata = IF.metadata), void 0 !== IF.parentId && (sF._waitingParentId = IF.parentId) … [truncated]
+               as = Ps.createInstance(qs.name);
+             if (qs.id && (as.id = qs.id), Us.d && (qs.tags ? Us.d.AddTagsTo(as, qs.tags) : Us.d.AddTagsTo(as, ss.tags)), as.position = Es.l.FromArray(qs.position), void 0 !== qs.metadata && (as.metadata = qs.metadata), void 0 !== qs.parentId && (as._waitingParentId = qs.parentId) … [truncated]
```

#### 834. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L5999-L6000` → after: `L5999-L6000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R5999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L5999-L6000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L5999-L6000) · [Before (L5999-L6000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L5999-L6000)

```diff
-                   KF = (0, HF.e)("BABYLON.Animation");
-                 KF && sF.animations.push(KF.Parse(cF))
+                   Ps = (0, fs.b)("BABYLON.Animation");
+                 Ps && as.animations.push(Ps.Parse(Ms))
```

#### 835. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6002` → after: `L6002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6002) · [Before (L6002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6002)

```diff
-               DF.c.ParseAnimationRanges(sF, IF, cF), IF.autoAnimate && cF.beginAnimation(sF, IF.autoAnimateFrom, IF.autoAnimateTo, IF.autoAnimateLoop, IF.autoAnimateSpeed || 1)
+               Ss.c.ParseAnimationRanges(as, qs, Ms), qs.autoAnimate && Ms.beginAnimation(as, qs.autoAnimateFrom, qs.autoAnimateTo, qs.autoAnimateLoop, qs.autoAnimateSpeed || 1)
```

#### 836. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6007` → after: `L6007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6007) · [Before (L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6007)

```diff
-           if (KF.LsF = !!cF.enablePicking, cF.matrixData ? (KF.mIF("matrix", new Float32Array(cF.matrixData), 16, !1), KF._thinInstanceDataStorage.matrixBufferSize = cF.matrixBufferSize, KF._thinInstanceDataStorage.instancesCount = cF.instancesCount) : KF._thinInstanceDataStorage … [truncated]
+           if (Ps.PYs = !!Ms.enablePicking, Ms.matrixData ? (Ps.bPs("matrix", new Float32Array(Ms.matrixData), 16, !1), Ps._thinInstanceDataStorage.matrixBufferSize = Ms.matrixBufferSize, Ps._thinInstanceDataStorage.instancesCount = Ms.instancesCount) : Ps._thinInstanceDataStorage … [truncated]
```

#### 837. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6009` → after: `L6009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6009) · [Before (L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6009)

```diff
-             for (const FF in cF.data) KF.mIF(FF, new Float32Array(cF.data[FF]), cF.strides[FF], !1), KF._userThinInstanceBuffersStorage.sizes[FF] = cF.sizes[FF]
+             for (const ss in Ms.data) Ps.bPs(ss, new Float32Array(Ms.data[ss]), Ms.strides[ss], !1), Ps._userThinInstanceBuffersStorage.sizes[ss] = Ms.sizes[ss]
```

#### 838. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6017` → after: `L6017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6017) · [Before (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6017)

```diff
-           const cF = this.getVerticesData(LF.o.PositionKind);
+           const Ms = this.getVerticesData(ps.g.PositionKind);
```

#### 839. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6019` → after: `L6019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6019) · [Before (L6019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6019)

```diff
-           FF._sourcePositions = new Float32Array(cF), this.isVertexBufferUpdatable(LF.o.PositionKind) || this.setVerticesData(LF.o.PositionKind, cF, !0)
+           ss._sourcePositions = new Float32Array(Ms), this.isVertexBufferUpdatable(ps.g.PositionKind) || this.setVerticesData(ps.g.PositionKind, Ms, !0)
```

#### 840. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6026` → after: `L6026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6026) · [Before (L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6026)

```diff
-           const cF = this.getVerticesData(LF.o.NormalKind);
+           const Ms = this.getVerticesData(ps.g.NormalKind);
```

#### 841. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6028` → after: `L6028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6028) · [Before (L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6028)

```diff
-           FF._sourceNormals = new Float32Array(cF), this.isVertexBufferUpdatable(LF.o.NormalKind) || this.setVerticesData(LF.o.NormalKind, cF, !0)
+           ss._sourceNormals = new Float32Array(Ms), this.isVertexBufferUpdatable(ps.g.NormalKind) || this.setVerticesData(ps.g.NormalKind, Ms, !0)
```

#### 842. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6034-L6038` → after: `L6034-L6038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6034-L6038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6034-L6038) · [Before (L6034-L6038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6034-L6038)

```diff
-         if (this.geometry._softwareSkinningFrameId == this.vN().getFrameId()) return this;
-         if (this.geometry._softwareSkinningFrameId = this.vN().getFrameId(), !this.isVerticesDataPresent(LF.o.PositionKind)) return this;
-         if (!this.isVerticesDataPresent(LF.o.MatricesIndicesKind)) return this;
-         if (!this.isVerticesDataPresent(LF.o.MatricesWeightsKind)) return this;
-         const cF = this.isVerticesDataPresent(LF.o.NormalKind),
+         if (this.geometry._softwareSkinningFrameId == this.kN().getFrameId()) return this;
+         if (this.geometry._softwareSkinningFrameId = this.kN().getFrameId(), !this.isVerticesDataPresent(ps.g.PositionKind)) return this;
+         if (!this.isVerticesDataPresent(ps.g.MatricesIndicesKind)) return this;
+         if (!this.isVerticesDataPresent(ps.g.MatricesWeightsKind)) return this;
+         const Ms = this.isVerticesDataPresent(ps.g.NormalKind),
```

#### 843. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6041-L6042` → after: `L6041-L6042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6041-L6042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6041-L6042) · [Before (L6041-L6042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6041-L6042)

```diff
-           const FF = this.dL.slice();
-           this.setPositionsForCPUSkinning(), this.dL = FF
+           const ss = this.iH.slice();
+           this.setPositionsForCPUSkinning(), this.iH = ss
```

#### 844. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6045` → after: `L6045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6045) · [Before (L6045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6045)

```diff
-         let KF = this.getVerticesData(LF.o.PositionKind);
+         let Ps = this.getVerticesData(ps.g.PositionKind);
```

#### 845. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6048` → after: `L6048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6048) · [Before (L6048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6048)

```diff
-         let sF = this.getVerticesData(LF.o.NormalKind);
+         let as = this.getVerticesData(ps.g.NormalKind);
```

#### 846. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6050-L6051` → after: `L6050-L6051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6050-L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6050-L6051) · [Before (L6050-L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6050-L6051)

```diff
-           if (!sF) return this;
-           sF instanceof Float32Array || (sF = new Float32Array(sF))
+           if (!as) return this;
+           as instanceof Float32Array || (as = new Float32Array(as))
```

#### 847. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6053-L6054` → after: `L6053-L6054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6053-L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6053-L6054) · [Before (L6053-L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6053-L6054)

```diff
-         const AF = this.getVerticesData(LF.o.MatricesIndicesKind),
-           uF = this.getVerticesData(LF.o.MatricesWeightsKind);
+         const Ys = this.getVerticesData(ps.g.MatricesIndicesKind),
+           bs = this.getVerticesData(ps.g.MatricesWeightsKind);
```

#### 848. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6057-L6058` → after: `L6057-L6058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6057-L6058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6057-L6058) · [Before (L6057-L6058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6057-L6058)

```diff
-           bF = iF ? this.getVerticesData(LF.o.MatricesIndicesExtraKind) : null,
-           oF = iF ? this.getVerticesData(LF.o.MatricesWeightsExtraKind) : null,
+           vs = gs ? this.getVerticesData(ps.g.MatricesIndicesExtraKind) : null,
+           Fs = gs ? this.getVerticesData(ps.g.MatricesWeightsExtraKind) : null,
```

#### 849. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6060-L6062` → after: `L6060-L6062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6060-L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6060-L6062) · [Before (L6060-L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6060-L6062)

```diff
-           GF = MF.o.Zero(),
-           kF = new MF.e,
-           QF = new MF.e;
+           Xs = Es.l.Zero(),
+           ds = new Es.c,
+           os = new Es.c;
```

#### 850. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6066` → after: `L6066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6066) · [Before (L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6066)

```diff
-           for (YF = 0; YF < 4; YF++) FF = uF[zF + YF], FF > 0 && (MF.e.FromFloat32ArrayToRefScaled(rF, Math.floor(16 * AF[zF + YF]), FF, QF), kF.addToSelf(QF));
+           for (Bs = 0; Bs < 4; Bs++) ss = bs[Os + Bs], ss > 0 && (Es.c.FromFloat32ArrayToRefScaled(zs, Math.floor(16 * Ys[Os + Bs]), ss, os), ds.addToSelf(os));
```

#### 851. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6068-L6069` → after: `L6068-L6069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6068-L6069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6068-L6069) · [Before (L6068-L6069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6068-L6069)

```diff
-             for (YF = 0; YF < 4; YF++) FF = oF[zF + YF], FF > 0 && (MF.e.FromFloat32ArrayToRefScaled(rF, Math.floor(16 * bF[zF + YF]), FF, QF), kF.addToSelf(QF));
-           MF.o.TransformCoordinatesFromFloatsToRef(IF._sourcePositions[BF], IF._sourcePositions[BF + 1], IF._sourcePositions[BF + 2], kF, GF), GF.toArray(KF, BF), cF && (MF.o.TransformNormalFromFloatsToRef(IF._sourceNormals[BF], IF._sourceNormals[BF + 1], IF._sourceNormals[BF + 2 … [truncated]
+             for (Bs = 0; Bs < 4; Bs++) ss = Fs[Os + Bs], ss > 0 && (Es.c.FromFloat32ArrayToRefScaled(zs, Math.floor(16 * vs[Os + Bs]), ss, os), ds.addToSelf(os));
+           Es.l.TransformCoordinatesFromFloatsToRef(qs._sourcePositions[is], qs._sourcePositions[is + 1], qs._sourcePositions[is + 2], ds, Xs), Xs.toArray(Ps, is), Ms && (Es.l.TransformNormalFromFloatsToRef(qs._sourceNormals[is], qs._sourceNormals[is + 1], qs._sourceNormals[is + 2 … [truncated]
```

#### 852. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6071` → after: `L6071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6071) · [Before (L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6071)

```diff
-         return this.updateVerticesData(LF.o.PositionKind, KF), cF && this.updateVerticesData(LF.o.NormalKind, sF), this
+         return this.updateVerticesData(ps.g.PositionKind, Ps), Ms && this.updateVerticesData(ps.g.NormalKind, as), this
```

#### 853. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6077` → after: `L6077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6077) · [Before (L6077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6077)

```diff
-           const FF = KF.iW().boundingBox;
+           const ss = Ps.mw().boundingBox;
```

#### 854. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6084-L6085` → after: `L6084-L6085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6084-L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6084-L6085) · [Before (L6084-L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6084-L6085)

```diff
-           min: MF.o.Zero(),
-           max: MF.o.Zero()
+           min: Es.l.Zero(),
+           max: Es.l.Zero()
```

#### 855. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6090` → after: `L6090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6090) · [Before (L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6090)

```diff
-         return MF.o.Center(cF.min, cF.max)
+         return Es.l.Center(Ms.min, Ms.max)
```

#### 856. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6096` → after: `L6096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6096) · [Before (L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6096)

```diff
-           sF = arguments.length > 4 ? arguments[4] : void 0,
+           as = arguments.length > 4 ? arguments[4] : void 0,
```

#### 857. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6098` → after: `L6098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6098) · [Before (L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6098)

```diff
-         return (0, pF.l)(gF._MergeMeshesCoroutine(FF, cF, IF, KF, sF, AF, !1))
+         return (0, Qs.h)(ms._MergeMeshesCoroutine(ss, Ms, qs, Ps, as, Ys, !1))
```

#### 858. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6104` → after: `L6104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6104) · [Before (L6104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6104)

```diff
-           sF = arguments.length > 4 ? arguments[4] : void 0,
+           as = arguments.length > 4 ? arguments[4] : void 0,
```

#### 859. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6106` → after: `L6106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6106) · [Before (L6106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6106)

```diff
-         return await (0, pF.k)(gF._MergeMeshesCoroutine(FF, cF, IF, KF, sF, AF, !0), (0, pF.e)())
+         return await (0, Qs.g)(ms._MergeMeshesCoroutine(ss, Ms, qs, Ps, as, Ys, !0), (0, Qs.d)())
```

#### 860. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6111` → after: `L6111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6111) · [Before (L6111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6111)

```diff
-           sF = arguments.length > 3 ? arguments[3] : void 0,
+           as = arguments.length > 3 ? arguments[3] : void 0,
```

#### 861. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6129` → after: `L6129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6129) · [Before (L6129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6129)

```diff
-           if (IF.Gw) return lF.e.Warn("Cannot merge instance meshes."), null;
+           if (qs.yN) return As.e.Warn("Cannot merge instance meshes."), null;
```

#### 862. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6136-L6140` → after: `L6136-L6140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6136-L6140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6136-L6140) · [Before (L6136-L6140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6136-L6140)

```diff
-                 if (cF instanceof dF.e) {
-                   for (let FF = 0; FF < cF.jIF.length; FF++) oF.indexOf(cF.jIF[FF]) < 0 && oF.push(cF.jIF[FF]);
-                   for (let KF = 0; KF < IF.dL.length; KF++) rF.push(oF.indexOf(cF.jIF[IF.dL[KF].materialIndex])), GF.push({
-                     start: FF + IF.dL[KF].indexStart,
-                     count: IF.dL[KF].indexCount
+                 if (Ms instanceof Ls.b) {
+                   for (let ss = 0; ss < Ms.zPs.length; ss++) Fs.indexOf(Ms.zPs[ss]) < 0 && Fs.push(Ms.zPs[ss]);
+                   for (let Ps = 0; Ps < qs.iH.length; Ps++) zs.push(Fs.indexOf(Ms.zPs[qs.iH[Ps].materialIndex])), Xs.push({
+                     start: ss + qs.iH[Ps].indexStart,
+                     count: qs.iH[Ps].indexCount
```

#### 863. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6144-L6146` → after: `L6144-L6146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6144-L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6144-L6146) · [Before (L6144-L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6144-L6146)

```diff
-                   for (let KF = 0; KF < IF.dL.length; KF++) rF.push(oF.indexOf(cF)), GF.push({
-                     start: FF + IF.dL[KF].indexStart,
-                     count: IF.dL[KF].indexCount
+                   for (let Ps = 0; Ps < qs.iH.length; Ps++) zs.push(Fs.indexOf(Ms)), Xs.push({
+                     start: ss + qs.iH[Ps].indexStart,
+                     count: qs.iH[Ps].indexCount
```

#### 864. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6150-L6152` → after: `L6150-L6152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6150-L6152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6150-L6152) · [Before (L6150-L6152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6150-L6152)

```diff
-                 for (let cF = 0; cF < IF.dL.length; cF++) rF.push(0), GF.push({
-                   start: FF + IF.dL[cF].indexStart,
-                   count: IF.dL[cF].indexCount
+                 for (let Ms = 0; Ms < qs.iH.length; Ms++) zs.push(0), Xs.push({
+                   start: ss + qs.iH[Ms].indexStart,
+                   count: qs.iH[Ms].indexCount
```

#### 865. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6172` → after: `L6172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6172) · [Before (L6172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6172)

```diff
-               vertexData: CF.d.ExtractFromMesh(FF, !1, !1),
+               vertexData: Hs.e.ExtractFromMesh(ss, !1, !1),
```

#### 866. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6187-L6188` → after: `L6187-L6188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6187-L6188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6187-L6188) · [Before (L6187-L6188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6187-L6188)

```diff
-         sF || (sF = new gF(bF.name + "_merged", bF.vN()));
-         const tF = VF._applyToCoroutine(sF, void 0, iF);
+         as || (as = new ms(vs.name + "_merged", vs.kN()));
+         const Zs = Gs._applyToCoroutine(as, void 0, gs);
```

#### 867. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6191` → after: `L6191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6191) · [Before (L6191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6191)

```diff
-         if (sF.checkCollisions = bF.checkCollisions, sF.sideOrientation = bF.sideOrientation, IF)
+         if (as.checkCollisions = vs.checkCollisions, as.sideOrientation = vs.sideOrientation, qs)
```

#### 868. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6194-L6196` → after: `L6194-L6196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6194-L6196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6194-L6196) · [Before (L6194-L6196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6194-L6196)

```diff
-           for (sF.releaseSubMeshes(), cF = 0; cF < GF.length;) qF.e.CreateFromIndices(0, GF[cF].start, GF[cF].count, sF, void 0, !1), cF++;
-           for (const FF of sF.dL) FF.refreshBoundingInfo();
-           sF.computeWorldMatrix(!0)
+           for (as.releaseSubMeshes(), Ms = 0; Ms < Xs.length;) Is.c.CreateFromIndices(0, Xs[Ms].start, Xs[Ms].count, as, void 0, !1), Ms++;
+           for (const ss of as.iH) ss.refreshBoundingInfo();
+           as.computeWorldMatrix(!0)
```

#### 869. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6199-L6206` → after: `L6199-L6206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6199-L6206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6199-L6206) · [Before (L6199-L6206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6199-L6206)

```diff
-           const FF = new dF.e(bF.name + "_merged", bF.vN());
-           FF.jIF = oF;
-           for (let cF = 0; cF < sF.dL.length; cF++) sF.dL[cF].materialIndex = rF[cF];
-           sF.material = FF
-         } else sF.material = bF.material;
-         return sF
-       }
-       qIF(FF) {
+           const ss = new Ls.b(vs.name + "_merged", vs.kN());
+           ss.zPs = Fs;
+           for (let Ms = 0; Ms < as.iH.length; Ms++) as.iH[Ms].materialIndex = zs[Ms];
+           as.material = ss
+         } else as.material = vs.material;
+         return as
+       }
+       Vqs(ss) {
```

#### 870. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6209` → after: `L6209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6209) · [Before (L6209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6209)

```diff
-       TIF(FF) {
+       rqs(ss) {
```

#### 871. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6220` → after: `L6220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6220) · [Before (L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6220)

```diff
-         return this._scene.useRightHandedSystem && this.sideOrientation === PF.c.CounterClockWiseSideOrientation
+         return this._scene.useRightHandedSystem && this.sideOrientation === ks.b.CounterClockWiseSideOrientation
```

#### 872. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6223-L6224` → after: `L6223-L6224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6223-L6224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6223-L6224) · [Before (L6223-L6224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6223-L6224)

```diff
-         const cF = this.vN();
-         return cF.forcePointsCloud ? PF.c.PointFillMode : cF.forceWireframe ? PF.c.WireFrameFillMode : this.overrideRenderingFillMode ?? FF
+         const Ms = this.kN();
+         return Ms.forcePointsCloud ? ks.b.PointFillMode : Ms.forceWireframe ? ks.b.WireFrameFillMode : this.overrideRenderingFillMode ?? ss
```

#### 873. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6229` → after: `L6229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6229) · [Before (L6229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6229)

```diff
-       static CreateRibbon(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
+       static CreateRibbon(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
```

#### 874. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6232` → after: `L6232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6232) · [Before (L6232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6232)

```diff
-       static CreateDisc(FF, cF, IF, KF, sF, AF) {
+       static CreateDisc(ss, Ms, qs, Ps, as, Ys) {
```

#### 875. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6235` → after: `L6235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6235) · [Before (L6235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6235)

```diff
-       static CreateBox(FF, cF, IF, KF, sF) {
+       static CreateBox(ss, Ms, qs, Ps, as) {
```

#### 876. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6238` → after: `L6238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6238) · [Before (L6238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6238)

```diff
-       static CreateSphere(FF, cF, IF, KF, sF, AF) {
+       static CreateSphere(ss, Ms, qs, Ps, as, Ys) {
```

#### 877. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6244` → after: `L6244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6244) · [Before (L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6244)

```diff
-       static CreateCylinder(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
+       static CreateCylinder(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
```

#### 878. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6247` → after: `L6247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6247) · [Before (L6247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6247)

```diff
-       static CreateTorus(FF, cF, IF, KF, sF, AF, uF) {
+       static CreateTorus(ss, Ms, qs, Ps, as, Ys, bs) {
```

#### 879. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6250` → after: `L6250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6250) · [Before (L6250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6250)

```diff
-       static CreateTorusKnot(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF) {
+       static CreateTorusKnot(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs) {
```

#### 880. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6253` → after: `L6253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6253) · [Before (L6253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6253)

```diff
-       static CreateLines(FF, cF, IF, KF, sF) {
+       static CreateLines(ss, Ms, qs, Ps, as) {
```

#### 881. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6256` → after: `L6256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6256) · [Before (L6256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6256)

```diff
-       static CreateDashedLines(FF, cF, IF, KF, sF, AF, uF, iF) {
+       static CreateDashedLines(ss, Ms, qs, Ps, as, Ys, bs, gs) {
```

#### 882. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6259` → after: `L6259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6259) · [Before (L6259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6259)

```diff
-       static CreatePolygon(FF, cF, IF, KF, sF, AF, uF) {
+       static CreatePolygon(ss, Ms, qs, Ps, as, Ys, bs) {
```

#### 883. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6262` → after: `L6262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6262) · [Before (L6262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6262)

```diff
-       static ExtrudePolygon(FF, cF, IF, KF, sF, AF, uF, iF) {
+       static ExtrudePolygon(ss, Ms, qs, Ps, as, Ys, bs, gs) {
```

#### 884. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6265` → after: `L6265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6265) · [Before (L6265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6265)

```diff
-       static ExtrudeShape(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF) {
+       static ExtrudeShape(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs) {
```

#### 885. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6268` → after: `L6268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6268) · [Before (L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6268)

```diff
-       static ExtrudeShapeCustom(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF, GF) {
+       static ExtrudeShapeCustom(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs, Xs) {
```

#### 886. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6271` → after: `L6271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6271) · [Before (L6271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6271)

```diff
-       static CreateLathe(FF, cF, IF, KF, sF, AF, uF) {
+       static CreateLathe(ss, Ms, qs, Ps, as, Ys, bs) {
```

#### 887. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6274` → after: `L6274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6274) · [Before (L6274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6274)

```diff
-       static CreatePlane(FF, cF, IF, KF, sF) {
+       static CreatePlane(ss, Ms, qs, Ps, as) {
```

#### 888. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6277` → after: `L6277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6277) · [Before (L6277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6277)

```diff
-       static CreateGround(FF, cF, IF, KF, sF, AF) {
+       static CreateGround(ss, Ms, qs, Ps, as, Ys) {
```

#### 889. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6280` → after: `L6280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6280) · [Before (L6280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6280)

```diff
-       static CreateTiledGround(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
+       static CreateTiledGround(ss, Ms, qs, Ps, as, Ys, bs, gs, vs) {
```

#### 890. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6283` → after: `L6283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6283) · [Before (L6283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6283)

```diff
-       static CreateGroundFromHeightMap(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF, rF) {
+       static CreateGroundFromHeightMap(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs, zs) {
```

#### 891. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6286` → after: `L6286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6286) · [Before (L6286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6286)

```diff
-       static CreateTube(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF) {
+       static CreateTube(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs) {
```

#### 892. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6295` → after: `L6295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6295) · [Before (L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6295)

```diff
-       static CreateDecal(FF, cF, IF, KF, sF, AF) {
+       static CreateDecal(ss, Ms, qs, Ps, as, Ys) {
```

#### 893. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6305-L6306` → after: `L6305-L6306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6305-L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6305-L6306) · [Before (L6305-L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6305-L6306)

```diff
-     gF.FRONTSIDE = CF.d.FRONTSIDE, gF.BACKSIDE = CF.d.BACKSIDE, gF.DOUBLESIDE = CF.d.DOUBLESIDE, gF.DEFAULTSIDE = CF.d.DEFAULTSIDE, gF.NO_CAP = 0, gF.CAP_START = 1, gF.CAP_END = 2, gF.CAP_ALL = 3, gF.NO_FLIP = 0, gF.FLIP_TILE = 1, gF.ROTATE_TILE = 2, gF.FLIP_ROW = 3, gF.ROTATE_RO … [truncated]
-       throw (0, OF.j)("GroundMesh")
+     ms.FRONTSIDE = Hs.e.FRONTSIDE, ms.BACKSIDE = Hs.e.BACKSIDE, ms.DOUBLESIDE = Hs.e.DOUBLESIDE, ms.DEFAULTSIDE = Hs.e.DEFAULTSIDE, ms.NO_CAP = 0, ms.CAP_START = 1, ms.CAP_END = 2, ms.CAP_ALL = 3, ms.NO_FLIP = 0, ms.FLIP_TILE = 1, ms.ROTATE_TILE = 2, ms.FLIP_ROW = 3, ms.ROTATE_RO … [truncated]
+       throw (0, Rs.m)("GroundMesh")
```

#### 894. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6308` → after: `L6308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6308) · [Before (L6308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6308)

```diff
-       throw (0, OF.j)("GoldbergMesh")
+       throw (0, Rs.m)("GoldbergMesh")
```

#### 895. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6310` → after: `L6310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6310) · [Before (L6310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6310)

```diff
-       throw (0, OF.j)("LinesMesh")
+       throw (0, Rs.m)("LinesMesh")
```

#### 896. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6312` → after: `L6312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6312) · [Before (L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6312)

```diff
-       throw (0, OF.j)("GreasedLineMesh")
+       throw (0, Rs.m)("GreasedLineMesh")
```

#### 897. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6314` → after: `L6314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6314) · [Before (L6314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6314)

```diff
-       throw (0, OF.j)("GreasedLineRibbonMesh")
+       throw (0, Rs.m)("GreasedLineRibbonMesh")
```

#### 898. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6316` → after: `L6316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6316) · [Before (L6316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6316)

```diff
-       throw (0, OF.j)("TrailMesh")
+       throw (0, Rs.m)("TrailMesh")
```

#### 899. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6318` → after: `L6318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6318) · [Before (L6318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6318)

```diff
-       throw (0, OF.j)("GaussianSplattingMesh")
+       throw (0, Rs.m)("GaussianSplattingMesh")
```

#### 900. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6320` → after: `L6320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6320) · [Before (L6320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6320)

```diff
-       throw (0, OF.j)("GaussianSplattingPartProxyMesh")
+       throw (0, Rs.m)("GaussianSplattingPartProxyMesh")
```

#### 901. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6322` → after: `L6322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6322) · [Before (L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6322)

```diff
-       throw (0, OF.j)("GaussianSplattingCompoundMesh")
+       throw (0, Rs.m)("GaussianSplattingCompoundMesh")
```

#### 902. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6327-L6328` → after: `L6327-L6328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6327-L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6327-L6328) · [Before (L6327-L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6327-L6328)

```diff
-       WF || (WF = !0, (0, HF.i)("BABYLON.Mesh", gF))
-     }(KF = gF.prototype).FW ?? (KF.FW = (0, OF.h)("Mesh", "FW")), (sF = gF.prototype).simplify ?? (sF.simplify = (0, OF.h)("Mesh", "simplify")), (AF = gF.prototype).thinInstanceAdd ?? (AF.thinInstanceAdd = (0, OF.h)("Mesh", "thinInstanceAdd")), (uF = gF.prototype).thinInstanceAdd … [truncated]
+       sM || (sM = !0, (0, fs.e)("BABYLON.Mesh", ms))
+     }(Ps = ms.prototype).Jw ?? (Ps.Jw = (0, Rs.k)("Mesh", "Jw")), (as = ms.prototype).simplify ?? (as.simplify = (0, Rs.k)("Mesh", "simplify")), (Ys = ms.prototype).thinInstanceAdd ?? (Ys.thinInstanceAdd = (0, Rs.k)("Mesh", "thinInstanceAdd")), (bs = ms.prototype).thinInstanceAdd … [truncated]
```

#### 903. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6330` → after: `L6330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6330) · [Before (L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6330)

```diff
-   43880: (FF, cF, IF) => {
+   43956: (ss, Ms, qs) => {
```

#### 904. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6332` → after: `L6332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6332) · [Before (L6332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6332)

```diff
-       d: () => YF
+       e: () => Bs
```

#### 905. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6334-L6343` → after: `L6334-L6343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6334-L6343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6334-L6343) · [Before (L6334-L6343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6334-L6343)

```diff
-     var KF = IF(43459),
-       sF = IF(40071),
-       AF = IF(43592),
-       uF = IF(43351),
-       iF = IF(40184),
-       bF = IF(41720),
-       oF = IF(43467),
-       rF = IF(43872),
-       GF = IF(43513),
-       kF = IF(43762);
+     var Ps = qs(43529),
+       as = qs(40067),
+       Ys = qs(43680),
+       bs = qs(43408),
+       gs = qs(40196),
+       vs = qs(41789),
+       Fs = qs(43533),
+       zs = qs(43950),
+       Xs = qs(43593),
+       ds = qs(43834);
```

#### 906. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6350` → after: `L6350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6350) · [Before (L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6350)

```diff
-           this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, rF.h)(this._applyToCoroutine.bind(this)), this.uniqueId = FF._UniqueIdGenerator, FF._UniqueIdGenerator++
+           this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, zs.e)(this._applyToCoroutine.bind(this)), this.uniqueId = ss._UniqueIdGenerator, ss._UniqueIdGenerator++
```

#### 907. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6353-L6354` → after: `L6353-L6354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6353-L6354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6353-L6354) · [Before (L6353-L6354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6353-L6354)

```diff
-           switch (FF.length || bF.e.Warn(`Setting vertex data kind '${cF}' with an empty array`), cF) {
-             case AF.o.PositionKind:
+           switch (ss.length || vs.e.Warn(`Setting vertex data kind '${Ms}' with an empty array`), Ms) {
+             case Ys.g.PositionKind:
```

#### 908. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6357` → after: `L6357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6357) · [Before (L6357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6357)

```diff
-             case AF.o.NormalKind:
+             case Ys.g.NormalKind:
```

#### 909. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6360` → after: `L6360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6360) · [Before (L6360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6360)

```diff
-             case AF.o.TangentKind:
+             case Ys.g.TangentKind:
```

#### 910. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6363` → after: `L6363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6363) · [Before (L6363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6363)

```diff
-             case AF.o.UVKind:
+             case Ys.g.UVKind:
```

#### 911. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6366` → after: `L6366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6366) · [Before (L6366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6366)

```diff
-             case AF.o.UV2Kind:
+             case Ys.g.UV2Kind:
```

#### 912. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6369` → after: `L6369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6369) · [Before (L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6369)

```diff
-             case AF.o.UV3Kind:
+             case Ys.g.UV3Kind:
```

#### 913. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6372` → after: `L6372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6372) · [Before (L6372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6372)

```diff
-             case AF.o.UV4Kind:
+             case Ys.g.UV4Kind:
```

#### 914. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6375` → after: `L6375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6375) · [Before (L6375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6375)

```diff
-             case AF.o.UV5Kind:
+             case Ys.g.UV5Kind:
```

#### 915. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6378` → after: `L6378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6378) · [Before (L6378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6378)

```diff
-             case AF.o.UV6Kind:
+             case Ys.g.UV6Kind:
```

#### 916. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6381` → after: `L6381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6381) · [Before (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6381)

```diff
-             case AF.o.ColorKind:
+             case Ys.g.ColorKind:
```

#### 917. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6384` → after: `L6384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6384) · [Before (L6384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6384)

```diff
-             case AF.o.MatricesIndicesKind:
+             case Ys.g.MatricesIndicesKind:
```

#### 918. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6387` → after: `L6387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6387) · [Before (L6387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6387)

```diff
-             case AF.o.MatricesWeightsKind:
+             case Ys.g.MatricesWeightsKind:
```

#### 919. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6390` → after: `L6390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6390) · [Before (L6390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6390)

```diff
-             case AF.o.MatricesIndicesExtraKind:
+             case Ys.g.MatricesIndicesExtraKind:
```

#### 920. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6393` → after: `L6393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6393) · [Before (L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6393)

```diff
-             case AF.o.MatricesWeightsExtraKind:
+             case Ys.g.MatricesWeightsExtraKind:
```

#### 921. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6411` → after: `L6411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6411) · [Before (L6411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6411)

```diff
-           if (this.positions && (FF.setVerticesData(AF.o.PositionKind, this.positions, cF), IF && (yield)), this.normals && (FF.setVerticesData(AF.o.NormalKind, this.normals, cF), IF && (yield)), this.tangents && (FF.setVerticesData(AF.o.TangentKind, this.tangents, cF), IF && (yi … [truncated]
+           if (this.positions && (ss.setVerticesData(Ys.g.PositionKind, this.positions, Ms), qs && (yield)), this.normals && (ss.setVerticesData(Ys.g.NormalKind, this.normals, Ms), qs && (yield)), this.tangents && (ss.setVerticesData(Ys.g.TangentKind, this.tangents, Ms), qs && (yi … [truncated]
```

#### 922. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6413` → after: `L6413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6413) · [Before (L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6413)

```diff
-             FF.setVerticesData(AF.o.ColorKind, this.colors, cF, KF), this.hasVertexAlpha && void 0 !== FF.hasVertexAlpha && (FF.hasVertexAlpha = !0), IF && (yield)
+             ss.setVerticesData(Ys.g.ColorKind, this.colors, Ms, Ps), this.hasVertexAlpha && void 0 !== ss.hasVertexAlpha && (ss.hasVertexAlpha = !0), qs && (yield)
```

#### 923. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6415` → after: `L6415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6415) · [Before (L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6415)

```diff
-           if (this.matricesIndices && (FF.setVerticesData(AF.o.MatricesIndicesKind, this.matricesIndices, cF), IF && (yield)), this.matricesWeights && (FF.setVerticesData(AF.o.MatricesWeightsKind, this.matricesWeights, cF), IF && (yield)), this.matricesIndicesExtra && (FF.setVert … [truncated]
+           if (this.matricesIndices && (ss.setVerticesData(Ys.g.MatricesIndicesKind, this.matricesIndices, Ms), qs && (yield)), this.matricesWeights && (ss.setVerticesData(Ys.g.MatricesWeightsKind, this.matricesWeights, Ms), qs && (yield)), this.matricesIndicesExtra && (ss.setVert … [truncated]
```

#### 924. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6417-L6418` → after: `L6417-L6418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6417-L6418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6417-L6418) · [Before (L6417-L6418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6417-L6418)

```diff
-             cF.dL = [];
-             for (const FF of this.materialInfos) new kF.e(FF.materialIndex, FF.verticesStart, FF.verticesCount, FF.indexStart, FF.indexCount, cF)
+             Ms.iH = [];
+             for (const ss of this.materialInfos) new ds.c(ss.materialIndex, ss.verticesStart, ss.verticesCount, ss.indexStart, ss.indexCount, Ms)
```

#### 925. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6423` → after: `L6423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6423) · [Before (L6423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6423)

```diff
-           return this.positions && FF.updateVerticesData(AF.o.PositionKind, this.positions, cF, IF), this.normals && FF.updateVerticesData(AF.o.NormalKind, this.normals, cF, IF), this.tangents && FF.updateVerticesData(AF.o.TangentKind, this.tangents, cF, IF), this.uvs && FF.updat … [truncated]
+           return this.positions && ss.updateVerticesData(Ys.g.PositionKind, this.positions, Ms, qs), this.normals && ss.updateVerticesData(Ys.g.NormalKind, this.normals, Ms, qs), this.tangents && ss.updateVerticesData(Ys.g.TangentKind, this.tangents, Ms, qs), this.uvs && ss.updat … [truncated]
```

#### 926. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6428-L6430` → after: `L6428-L6430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6428-L6430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6428-L6430) · [Before (L6428-L6430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6428-L6430)

```diff
-           const AF = sF.l.vY[0],
-             uF = sF.l.vY[1];
-           for (let iF = IF; iF < IF + KF; iF += 3) sF.o.FromArrayToRef(FF, iF, AF), sF.o.TransformCoordinatesToRef(AF, cF, uF), FF[iF] = uF.x, FF[iF + 1] = uF.y, FF[iF + 2] = uF.z
+           const Ys = as.i.uB[0],
+             bs = as.i.uB[1];
+           for (let gs = qs; gs < qs + Ps; gs += 3) as.l.FromArrayToRef(ss, gs, Ys), as.l.TransformCoordinatesToRef(Ys, Ms, bs), ss[gs] = bs.x, ss[gs + 1] = bs.y, ss[gs + 2] = bs.z
```

#### 927. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6435-L6437` → after: `L6435-L6437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6435-L6437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6435-L6437) · [Before (L6435-L6437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6435-L6437)

```diff
-           const AF = sF.l.vY[0],
-             uF = sF.l.vY[1];
-           for (let iF = IF; iF < IF + KF; iF += 3) sF.o.FromArrayToRef(FF, iF, AF), sF.o.TransformNormalToRef(AF, cF, uF), FF[iF] = uF.x, FF[iF + 1] = uF.y, FF[iF + 2] = uF.z
+           const Ys = as.i.uB[0],
+             bs = as.i.uB[1];
+           for (let gs = qs; gs < qs + Ps; gs += 3) as.l.FromArrayToRef(ss, gs, Ys), as.l.TransformNormalToRef(Ys, Ms, bs), ss[gs] = bs.x, ss[gs + 1] = bs.y, ss[gs + 2] = bs.z
```

#### 928. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6442-L6444` → after: `L6442-L6444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6442-L6444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6442-L6444) · [Before (L6442-L6444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6442-L6444)

```diff
-           const AF = sF.l.Vector4[0],
-             uF = sF.l.Vector4[1];
-           for (let iF = IF; iF < IF + KF; iF += 4) sF.r.FromArrayToRef(FF, iF, AF), sF.r.TransformNormalToRef(AF, cF, uF), FF[iF] = uF.x, FF[iF + 1] = uF.y, FF[iF + 2] = uF.z, FF[iF + 3] = uF.w
+           const Ys = as.i.Vector4[0],
+             bs = as.i.Vector4[1];
+           for (let gs = qs; gs < qs + Ps; gs += 4) as.o.FromArrayToRef(ss, gs, Ys), as.o.TransformNormalToRef(Ys, Ms, bs), ss[gs] = bs.x, ss[gs + 1] = bs.y, ss[gs + 2] = bs.z, ss[gs + 3] = bs.w
```

#### 929. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6467-L6468` → after: `L6467-L6468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6467-L6468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6467-L6468) · [Before (L6467-L6468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6467-L6468)

```diff
-             const sF = new QF;
-             sF.indexStart = 0, sF.indexCount = KF.indices ? KF.indices.length : 0, sF.materialIndex = IF.materialIndex, sF.verticesStart = 0, sF.verticesCount = (KF.positions ? KF.positions.length : 0) / 3, KF.materialInfos = [sF], cF.push(KF)
+             const as = new os;
+             as.indexStart = 0, as.indexCount = Ps.indices ? Ps.indices.length : 0, as.materialIndex = qs.materialIndex, as.verticesStart = 0, as.verticesCount = (Ps.positions ? Ps.positions.length : 0) / 3, Ps.materialInfos = [as], Ms.push(Ps)
```

#### 930. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6476` → after: `L6476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6476) · [Before (L6476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6476)

```diff
-             sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+             as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
```

#### 931. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6482` → after: `L6482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6482) · [Before (L6482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6482)

```diff
-           return (0, rF.l)(this._mergeCoroutine(void 0, AF, cF, !1, IF, KF, sF))
+           return (0, zs.h)(this._mergeCoroutine(void 0, Ys, Ms, !1, qs, Ps, as))
```

#### 932. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6485` → after: `L6485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6485) · [Before (L6485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6485)

```diff
-             sF = arguments.length > 3 ? arguments[3] : void 0,
+             as = arguments.length > 3 ? arguments[3] : void 0,
```

#### 933. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6500` → after: `L6500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6500) · [Before (L6500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6500)

```diff
-               sF = 0;
+               as = 0;
```

#### 934. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6524` → after: `L6524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6524) · [Before (L6524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6524)

```diff
-                 cF.materialIndex = FF, cF.indexStart = KF, cF.indexCount = IF.indices.length, cF.verticesStart = sF, cF.verticesCount = IF.positions.length / 3, AF.push(cF), uF = cF
+                 Ms.materialIndex = ss, Ms.indexStart = Ps, Ms.indexCount = qs.indices.length, Ms.verticesStart = as, Ms.verticesCount = qs.positions.length / 3, Ys.push(Ms), bs = Ms
```

#### 935. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6526` → after: `L6526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6526) · [Before (L6526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6526)

```diff
-               KF += IF.indices.length, sF += IF.positions.length / 3
+               Ps += qs.indices.length, as += qs.positions.length / 3
```

#### 936. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6551` → after: `L6551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6551) · [Before (L6551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6551)

```diff
-                 KF && KF.determinant() < 0 && FF._FlipFaces(kF, AF, cF.indices.length), uF += cF.positions.length / 3, AF += cF.indices.length, sF && (yield)
+                 Ps && Ps.determinant() < 0 && ss._FlipFaces(ds, Ys, Ms.indices.length), bs += Ms.positions.length / 3, Ys += Ms.indices.length, as && (yield)
```

#### 937. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6554` → after: `L6554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6554) · [Before (L6554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6554)

```diff
-           return this.indices = kF, this.positions = FF._MergeElement(AF.o.PositionKind, rF.positions, cF, IF.map((FF => [FF.vertexData.positions, FF.transform]))), sF && (yield), rF.normals && (this.normals = FF._MergeElement(AF.o.NormalKind, rF.normals, cF, IF.map((FF => [FF.ve … [truncated]
+           return this.indices = ds, this.positions = ss._MergeElement(Ys.g.PositionKind, zs.positions, Ms, qs.map((ss => [ss.vertexData.positions, ss.transform]))), as && (yield), zs.normals && (this.normals = ss._MergeElement(Ys.g.NormalKind, zs.normals, Ms, qs.map((ss => [ss.ve … [truncated]
```

#### 938. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6556-L6557` → after: `L6556-L6557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6556-L6557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6556-L6557) · [Before (L6556-L6557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6556-L6557)

```diff
-         static _MergeElement(cF, IF, KF, sF) {
-           const uF = sF.filter((FF => null !== FF[0] && void 0 !== FF[0]));
+         static _MergeElement(Ms, qs, Ps, as) {
+           const bs = as.filter((ss => null !== ss[0] && void 0 !== ss[0]));
```

#### 939. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6561` → after: `L6561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6561) · [Before (L6561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6561)

```diff
-             bF = cF === AF.o.PositionKind ? FF._TransformVector3Coordinates : cF === AF.o.NormalKind ? FF._TransformVector3Normals : cF === AF.o.TangentKind ? FF._TransformVector4Normals : () => {};
+             vs = Ms === Ys.g.PositionKind ? ss._TransformVector3Coordinates : Ms === Ys.g.NormalKind ? ss._TransformVector3Normals : Ms === Ys.g.TangentKind ? ss._TransformVector4Normals : () => {};
```

#### 940. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6581` → after: `L6581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6581) · [Before (L6581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6581)

```diff
-           if (!this.positions) throw new GF.m("Positions are required", GF.i.MeshInvalidPositionsError);
+           if (!this.positions) throw new Xs.h("Positions are required", Xs.f.MeshInvalidPositionsError);
```

#### 941. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6583` → after: `L6583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6583) · [Before (L6583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6583)

```diff
-               const IF = (0, AF.l)(FF);
+               const qs = (0, Ys.f)(ss);
```

#### 942. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6587` → after: `L6587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6587) · [Before (L6587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6587)

```diff
-             cF = FF(AF.o.PositionKind, this.positions),
+             Ms = ss(Ys.g.PositionKind, this.positions),
```

#### 943. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6589-L6590` → after: `L6589-L6590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6589-L6590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6589-L6590) · [Before (L6589-L6590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6589-L6590)

```diff
-               const sF = FF(IF, KF);
-               if (sF !== cF) throw new Error("The " + IF + "s element count (" + sF + ") does not match the positions count (" + cF + ")")
+               const as = ss(qs, Ps);
+               if (as !== Ms) throw new Error("The " + qs + "s element count (" + as + ") does not match the positions count (" + Ms + ")")
```

#### 944. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6592` → after: `L6592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6592) · [Before (L6592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6592)

```diff
-           this.normals && IF(AF.o.NormalKind, this.normals), this.tangents && IF(AF.o.TangentKind, this.tangents), this.uvs && IF(AF.o.UVKind, this.uvs), this.uvs2 && IF(AF.o.UV2Kind, this.uvs2), this.uvs3 && IF(AF.o.UV3Kind, this.uvs3), this.uvs4 && IF(AF.o.UV4Kind, this.uvs4),  … [truncated]
+           this.normals && qs(Ys.g.NormalKind, this.normals), this.tangents && qs(Ys.g.TangentKind, this.tangents), this.uvs && qs(Ys.g.UVKind, this.uvs), this.uvs2 && qs(Ys.g.UV2Kind, this.uvs2), this.uvs3 && qs(Ys.g.UV3Kind, this.uvs3), this.uvs4 && qs(Ys.g.UV4Kind, this.uvs4),  … [truncated]
```

#### 945. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6622-L6623` → after: `L6622-L6623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6622-L6623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6622-L6623) · [Before (L6622-L6623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6622-L6623)

```diff
-           const sF = new FF;
-           if (cF.isVerticesDataPresent(AF.o.PositionKind) && (sF.positions = cF.getVerticesData(AF.o.PositionKind, IF, KF)), cF.isVerticesDataPresent(AF.o.NormalKind) && (sF.normals = cF.getVerticesData(AF.o.NormalKind, IF, KF)), cF.isVerticesDataPresent(AF.o.TangentKind) && (sF. … [truncated]
+           const as = new ss;
+           if (Ms.isVerticesDataPresent(Ys.g.PositionKind) && (as.positions = Ms.getVerticesData(Ys.g.PositionKind, qs, Ps)), Ms.isVerticesDataPresent(Ys.g.NormalKind) && (as.normals = Ms.getVerticesData(Ys.g.NormalKind, qs, Ps)), Ms.isVerticesDataPresent(Ys.g.TangentKind) && (as. … [truncated]
```

#### 946. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6625-L6626` → after: `L6625-L6626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6625-L6626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6625-L6626) · [Before (L6625-L6626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6625-L6626)

```diff
-               uF = FF.getVertexBuffer(AF.o.ColorKind),
-               iF = FF.getVerticesData(AF.o.ColorKind, IF, KF);
+               bs = ss.getVertexBuffer(Ys.g.ColorKind),
+               gs = ss.getVerticesData(Ys.g.ColorKind, qs, Ps);
```

#### 947. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6630` → after: `L6630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6630) · [Before (L6630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6630)

```diff
-               sF.colors = FF
+               as.colors = ss
```

#### 948. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6632-L6633` → after: `L6632-L6633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6632-L6633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6632-L6633) · [Before (L6632-L6633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6632-L6633)

```diff
-               if (4 !== uF.getSize()) throw new Error(`Unexpected number of color components: ${uF.getSize()}`);
-               sF.colors = iF
+               if (4 !== bs.getSize()) throw new Error(`Unexpected number of color components: ${bs.getSize()}`);
+               as.colors = gs
```

#### 949. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6636` → after: `L6636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6636) · [Before (L6636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6636)

```diff
-           return cF.isVerticesDataPresent(AF.o.MatricesIndicesKind) && (sF.matricesIndices = cF.getVerticesData(AF.o.MatricesIndicesKind, IF, KF)), cF.isVerticesDataPresent(AF.o.MatricesWeightsKind) && (sF.matricesWeights = cF.getVerticesData(AF.o.MatricesWeightsKind, IF, KF)), c … [truncated]
+           return Ms.isVerticesDataPresent(Ys.g.MatricesIndicesKind) && (as.matricesIndices = Ms.getVerticesData(Ys.g.MatricesIndicesKind, qs, Ps)), Ms.isVerticesDataPresent(Ys.g.MatricesWeightsKind) && (as.matricesWeights = Ms.getVerticesData(Ys.g.MatricesWeightsKind, qs, Ps)), M … [truncated]
```

#### 950. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6639` → after: `L6639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6639) · [Before (L6639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6639)

```diff
-           throw (0, uF.j)("ribbonBuilder")
+           throw (0, bs.m)("ribbonBuilder")
```

#### 951. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6642` → after: `L6642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6642) · [Before (L6642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6642)

```diff
-           throw (0, uF.j)("boxBuilder")
+           throw (0, bs.m)("boxBuilder")
```

#### 952. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6645` → after: `L6645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6645) · [Before (L6645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6645)

```diff
-           throw (0, uF.j)("tiledBoxBuilder")
+           throw (0, bs.m)("tiledBoxBuilder")
```

#### 953. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6648` → after: `L6648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6648) · [Before (L6648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6648)

```diff
-           throw (0, uF.j)("tiledPlaneBuilder")
+           throw (0, bs.m)("tiledPlaneBuilder")
```

#### 954. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6651` → after: `L6651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6651) · [Before (L6651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6651)

```diff
-           throw (0, uF.j)("sphereBuilder")
+           throw (0, bs.m)("sphereBuilder")
```

#### 955. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6654` → after: `L6654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6654) · [Before (L6654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6654)

```diff
-           throw (0, uF.j)("cylinderBuilder")
+           throw (0, bs.m)("cylinderBuilder")
```

#### 956. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6657` → after: `L6657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6657) · [Before (L6657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6657)

```diff
-           throw (0, uF.j)("torusBuilder")
+           throw (0, bs.m)("torusBuilder")
```

#### 957. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6660` → after: `L6660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6660) · [Before (L6660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6660)

```diff
-           throw (0, uF.j)("linesBuilder")
+           throw (0, bs.m)("linesBuilder")
```

#### 958. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6663` → after: `L6663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6663) · [Before (L6663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6663)

```diff
-           throw (0, uF.j)("linesBuilder")
+           throw (0, bs.m)("linesBuilder")
```

#### 959. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6666` → after: `L6666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6666) · [Before (L6666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6666)

```diff
-           throw (0, uF.j)("groundBuilder")
+           throw (0, bs.m)("groundBuilder")
```

#### 960. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6669` → after: `L6669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6669) · [Before (L6669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6669)

```diff
-           throw (0, uF.j)("groundBuilder")
+           throw (0, bs.m)("groundBuilder")
```

#### 961. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6672` → after: `L6672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6672) · [Before (L6672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6672)

```diff
-           throw (0, uF.j)("groundBuilder")
+           throw (0, bs.m)("groundBuilder")
```

#### 962. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6675` → after: `L6675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6675) · [Before (L6675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6675)

```diff
-           throw (0, uF.j)("planeBuilder")
+           throw (0, bs.m)("planeBuilder")
```

#### 963. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6678` → after: `L6678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6678) · [Before (L6678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6678)

```diff
-           throw (0, uF.j)("discBuilder")
+           throw (0, bs.m)("discBuilder")
```

#### 964. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6680-L6681` → after: `L6680-L6681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6680-L6681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6680-L6681) · [Before (L6680-L6681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6680-L6681)

```diff
-         static CreatePolygon(FF, cF, IF, KF, sF, AF, iF) {
-           throw (0, uF.j)("polygonBuilder")
+         static CreatePolygon(ss, Ms, qs, Ps, as, Ys, gs) {
+           throw (0, bs.m)("polygonBuilder")
```

#### 965. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6684` → after: `L6684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6684) · [Before (L6684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6684)

```diff
-           throw (0, uF.j)("icoSphereBuilder")
+           throw (0, bs.m)("icoSphereBuilder")
```

#### 966. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6687` → after: `L6687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6687) · [Before (L6687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6687)

```diff
-           throw (0, uF.j)("polyhedronBuilder")
+           throw (0, bs.m)("polyhedronBuilder")
```

#### 967. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6690-L6691` → after: `L6690-L6691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6690-L6691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6690-L6691) · [Before (L6690-L6691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6690-L6691)

```diff
-           arguments.length > 0 && void 0 !== arguments[0] || sF.o.Up();
-           throw (0, uF.j)("capsuleBuilder")
+           arguments.length > 0 && void 0 !== arguments[0] || as.l.Up();
+           throw (0, bs.m)("capsuleBuilder")
```

#### 968. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6694` → after: `L6694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6694) · [Before (L6694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6694)

```diff
-           throw (0, uF.j)("torusKnotBuilder")
+           throw (0, bs.m)("torusKnotBuilder")
```

#### 969. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6704` → after: `L6704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6704) · [Before (L6704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6704)

```diff
-           KF && (eF = !!KF.facetNormals, DF = !!KF.facetPositions, LF = !!KF.facetPartitioning, xF = !0 === KF.useRightHandedSystem ? -1 : 1, aF = KF.ratio || 0, CF = !!KF.depthSort, qF = KF.distanceTo, CF && void 0 === qF && (qF = sF.o.Zero()));
+           Ps && (cs = !!Ps.facetNormals, Ss = !!Ps.facetPositions, ps = !!Ps.facetPartitioning, Ks = !0 === Ps.useRightHandedSystem ? -1 : 1, ns = Ps.ratio || 0, Hs = !!Ps.depthSort, Is = Ps.distanceTo, Hs && void 0 === Is && (Is = as.l.Zero()));
```

#### 970. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6715` → after: `L6715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6715) · [Before (L6715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6715)

```diff
-                 sF = Math.floor((KF.facetPositions[AF].z - KF.bInfo.minimum.z * aF) * dF),
+                 as = Math.floor((Ps.facetPositions[Ys].z - Ps.bInfo.minimum.z * ns) * Ls),
```

#### 971. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6728` → after: `L6728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6728) · [Before (L6728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6728)

```diff
-                 LF = cF + KF.subDiv.max * IF + XF * sF;
+                 ps = Ms + Ps.subDiv.max * qs + Ts * as;
```

#### 972. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6733` → after: `L6733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6733) · [Before (L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6733)

```diff
-               FF.ind = 3 * AF, FF.sqDistance = sF.o.DistanceSquared(KF.facetPositions[AF], qF)
+               ss.ind = 3 * Ys, ss.sqDistance = as.l.DistanceSquared(Ps.facetPositions[Ys], Is)
```

#### 973. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6762` → after: `L6762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6762) · [Before (L6762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6762)

```diff
-               for (iF = iF || new sF.r(0, 0, 1, 1), bF = bF || new sF.r(0, 0, 1, 1), YF = 0, GF = 0; GF < QF / 2; GF++) uF[YF] = iF.x + (iF.z - iF.x) * uF[YF], uF[YF + 1] = iF.y + (iF.w - iF.y) * uF[YF + 1], uF[YF + QF] = bF.x + (bF.z - bF.x) * uF[YF + QF], uF[YF + QF + 1] = bF.y … [truncated]
+               for (gs = gs || new as.o(0, 0, 1, 1), vs = vs || new as.o(0, 0, 1, 1), Bs = 0, Xs = 0; Xs < os / 2; Xs++) bs[Bs] = gs.x + (gs.z - gs.x) * bs[Bs], bs[Bs + 1] = gs.y + (gs.w - gs.y) * bs[Bs + 1], bs[Bs + os] = vs.x + (vs.z - vs.x) * bs[Bs + os], bs[Bs + os + 1] = vs.y … [truncated]
```

#### 974. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6770-L6772` → after: `L6770-L6772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6770-L6772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6770-L6772) · [Before (L6770-L6772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6770-L6772)

```diff
-           KF && IF.set(KF, AF.o.PositionKind);
-           const sF = cF.normals;
-           sF && IF.set(sF, AF.o.NormalKind);
+           Ps && qs.set(Ps, Ys.g.PositionKind);
+           const as = Ms.normals;
+           as && qs.set(as, Ys.g.NormalKind);
```

#### 975. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6774` → after: `L6774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6774) · [Before (L6774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6774)

```diff
-           uF && IF.set(uF, AF.o.TangentKind);
+           bs && qs.set(bs, Ys.g.TangentKind);
```

#### 976. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6776` → after: `L6776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6776) · [Before (L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6776)

```diff
-           bF && IF.set(bF, AF.o.UVKind);
+           vs && qs.set(vs, Ys.g.UVKind);
```

#### 977. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6778` → after: `L6778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6778) · [Before (L6778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6778)

```diff
-           oF && IF.set(oF, AF.o.UV2Kind);
+           Fs && qs.set(Fs, Ys.g.UV2Kind);
```

#### 978. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6780` → after: `L6780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6780) · [Before (L6780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6780)

```diff
-           rF && IF.set(rF, AF.o.UV3Kind);
+           zs && qs.set(zs, Ys.g.UV3Kind);
```

#### 979. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6782` → after: `L6782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6782) · [Before (L6782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6782)

```diff
-           GF && IF.set(GF, AF.o.UV4Kind);
+           Xs && qs.set(Xs, Ys.g.UV4Kind);
```

#### 980. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6784` → after: `L6784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6784) · [Before (L6784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6784)

```diff
-           kF && IF.set(kF, AF.o.UV5Kind);
+           ds && qs.set(ds, Ys.g.UV5Kind);
```

#### 981. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6786` → after: `L6786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6786) · [Before (L6786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6786)

```diff
-           YF && IF.set(YF, AF.o.UV6Kind);
+           Bs && qs.set(Bs, Ys.g.UV6Kind);
```

#### 982. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6788` → after: `L6788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6788) · [Before (L6788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6788)

```diff
-           zF && (IF.set(iF.e.CheckColors4(zF, KF.length / 3), AF.o.ColorKind), void 0 !== cF.hasVertexAlpha && (IF.hasVertexAlpha = cF.hasVertexAlpha));
+           Os && (qs.set(gs.f.CheckColors4(Os, Ps.length / 3), Ys.g.ColorKind), void 0 !== Ms.hasVertexAlpha && (qs.hasVertexAlpha = Ms.hasVertexAlpha));
```

#### 983. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6790` → after: `L6790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6790) · [Before (L6790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6790)

```diff
-           BF && IF.set(BF, AF.o.MatricesIndicesKind);
+           is && qs.set(is, Ys.g.MatricesIndicesKind);
```

#### 984. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6792` → after: `L6792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6792) · [Before (L6792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6792)

```diff
-           JF && IF.set(JF, AF.o.MatricesWeightsKind);
+           Ds && qs.set(Ds, Ys.g.MatricesWeightsKind);
```

#### 985. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6810-L6811` → after: `L6810-L6811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6810-L6811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6810-L6811) · [Before (L6810-L6811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6810-L6811)

```diff
-         const sF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         cF = [oF.f.filter((function() {
+         const as = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         Ms = [Fs.k.filter((function() {
```

#### 986. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6813` → after: `L6813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6813) · [Before (L6813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6813)

```diff
-         }))], IF = [oF.f.filter((function() {
+         }))], qs = [Fs.k.filter((function() {
```

#### 987. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6815` → after: `L6815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6815) · [Before (L6815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6815)

```diff
-         }))], YF = [oF.f.filter((function() {
+         }))], Bs = [Fs.k.filter((function() {
```

#### 988. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6817` → after: `L6817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6817) · [Before (L6817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6817)

```diff
-         }))], zF = [oF.f.filter((function() {
+         }))], Os = [Fs.k.filter((function() {
```

#### 989. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6819` → after: `L6819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6819) · [Before (L6819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6819)

```diff
-         }))], (0, KF.f)(FF, null, cF, {
+         }))], (0, Ps.i)(ss, null, Ms, {
```

#### 990. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6828-L6829` → after: `L6828-L6829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6828-L6829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6828-L6829) · [Before (L6828-L6829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6828-L6829)

```diff
-           metadata: sF
-         }, null, BF), (0, KF.f)(FF, null, IF, {
+           metadata: as
+         }, null, is), (0, Ps.i)(ss, null, qs, {
```

#### 991. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6838-L6839` → after: `L6838-L6839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6838-L6839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6838-L6839) · [Before (L6838-L6839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6838-L6839)

```diff
-           metadata: sF
-         }, null, BF), (0, KF.f)(FF, null, YF, {
+           metadata: as
+         }, null, is), (0, Ps.i)(ss, null, Bs, {
```

#### 992. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6848-L6849` → after: `L6848-L6849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6848-L6849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6848-L6849) · [Before (L6848-L6849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6848-L6849)

```diff
-           metadata: sF
-         }, null, BF), (0, KF.f)(FF, null, zF, {
+           metadata: as
+         }, null, is), (0, Ps.i)(ss, null, Os, {
```

#### 993. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6858-L6859` → after: `L6858-L6859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6858-L6859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6858-L6859) · [Before (L6858-L6859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6858-L6859)

```diff
-           metadata: sF
-         }, null, BF), sF && Object.defineProperty(FF, Symbol.metadata, {
+           metadata: as
+         }, null, is), as && Object.defineProperty(ss, Symbol.metadata, {
```

#### 994. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6863` → after: `L6863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6863) · [Before (L6863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6863)

```diff
-           value: sF
+           value: as
```

#### 995. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6865` → after: `L6865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6865) · [Before (L6865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6865)

```diff
-       })(), FF.FRONTSIDE = ((0, KF.h)(FF, BF), 0), FF.BACKSIDE = 1, FF.DOUBLESIDE = 2, FF.DEFAULTSIDE = 0, FF._UniqueIdGenerator = 0, FF
+       })(), ss.FRONTSIDE = ((0, Ps.m)(ss, is), 0), ss.BACKSIDE = 1, ss.DOUBLESIDE = 2, ss.DEFAULTSIDE = 0, ss._UniqueIdGenerator = 0, ss
```

#### 996. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6868-L6873` → after: `L6868-L6873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6868-L6873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6868-L6873) · [Before (L6868-L6873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6868-L6873)

```diff
-   43935: (FF, cF, IF) => {
-     var KF = IF(40071),
-       sF = IF(41720),
-       AF = IF(43773),
-       uF = IF(43865),
-       iF = IF(43592);
+   44018: (ss, Ms, qs) => {
+     var Ps = qs(40067),
+       as = qs(41789),
+       Ys = qs(43846),
+       bs = qs(43943),
+       gs = qs(43680);
```

#### 997. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6882-L6886` → after: `L6882-L6886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6882-L6886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6882-L6886) · [Before (L6882-L6886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6882-L6886)

```diff
-       IF.RIF(Number.POSITIVE_INFINITY), KF.RIF(Number.NEGATIVE_INFINITY);
-       for (let sF = 0; sF < 3 * cF; sF += 3) {
-         const cF = FF[sF],
-           AF = FF[sF + 1],
-           uF = FF[sF + 2];
+       qs.lqs(Number.POSITIVE_INFINITY), Ps.lqs(Number.NEGATIVE_INFINITY);
+       for (let as = 0; as < 3 * Ms; as += 3) {
+         const Ms = ss[as],
+           Ys = ss[as + 1],
+           bs = ss[as + 2];
```

#### 998. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6895-L6897` → after: `L6895-L6897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6895-L6897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6895-L6897) · [Before (L6895-L6897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6895-L6897)

```diff
-     function kF(FF, cF, IF, sF, AF) {
-       const uF = KF.l.vY[7],
-         iF = KF.l.vY[8];
+     function ds(ss, Ms, qs, as, Ys) {
+       const bs = Ps.i.uB[7],
+         gs = Ps.i.uB[8];
```

#### 999. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6900` → after: `L6900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6900) · [Before (L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6900)

```diff
-           for (let rF = 0; rF < 2; ++rF) uF.set(bF ? cF.x : FF.x, oF ? cF.y : FF.y, rF ? cF.z : FF.z), KF.o.TransformCoordinatesToRef(uF, IF, iF), sF.minimizeInPlace(iF), AF.maximizeInPlace(iF)
+           for (let zs = 0; zs < 2; ++zs) bs.set(vs ? Ms.x : ss.x, Fs ? Ms.y : ss.y, zs ? Ms.z : ss.z), Ps.l.TransformCoordinatesToRef(bs, qs, gs), as.minimizeInPlace(gs), Ys.maximizeInPlace(gs)
```

#### 1000. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6903-L6905` → after: `L6903-L6905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6903-L6905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6903-L6905) · [Before (L6903-L6905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6903-L6905)

```diff
-     function QF(FF, cF, IF, sF, AF) {
-       const uF = KF.l.vY[7];
-       for (let iF = 0; iF < 3 * cF; iF += 3) KF.o.TransformCoordinatesFromFloatsToRef(FF[iF], FF[iF + 1], FF[iF + 2], IF, uF), sF.minimizeInPlace(uF), AF.maximizeInPlace(uF)
+     function os(ss, Ms, qs, as, Ys) {
+       const bs = Ps.i.uB[7];
+       for (let gs = 0; gs < 3 * Ms; gs += 3) Ps.l.TransformCoordinatesFromFloatsToRef(ss[gs], ss[gs + 1], ss[gs + 2], qs, bs), as.minimizeInPlace(bs), Ys.maximizeInPlace(bs)
```

#### 1001. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6910` → after: `L6910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6910) · [Before (L6910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6910)

```diff
-       if (!this.vN().gY().getCaps().instancedArrays) return sF.e.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
+       if (!this.kN().hB().getCaps().instancedArrays) return as.e.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
```

#### 1002. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6919` → after: `L6919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6919) · [Before (L6919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6919)

```diff
-       return this.thinInstanceAdd(KF.e.IdentityReadOnly, FF)
+       return this.thinInstanceAdd(Ps.c.IdentityReadOnly, ss)
```

#### 1003. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6921` → after: `L6921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6921) · [Before (L6921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6921)

```diff
-       FF === iF.o.ColorKind && (FF = iF.o.ColorInstanceKind), this.removeVerticesData(FF), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[FF] = cF, this._userThinInstanceBuffersStorage.sizes[FF] = cF * Math.max(32, this._thinInstanceDataSt … [truncated]
+       ss === gs.g.ColorKind && (ss = gs.g.ColorInstanceKind), this.removeVerticesData(ss), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[ss] = Ms, this._userThinInstanceBuffersStorage.sizes[ss] = Ms * Math.max(32, this._thinInstanceDataSt … [truncated]
```

#### 1004. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6926` → after: `L6926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6926) · [Before (L6926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6926)

```diff
-       return cF.copyToArray(KF, 16 * FF), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[FF] = cF), IF && (this.lIF("matrix"), this.Iz || this.thinInstanceRefreshBoundingInfo(!1)), !0
+       return Ms.copyToArray(Ps, 16 * ss), this._thinInstanceDataStorage.worldMatrices && (this._thinInstanceDataStorage.worldMatrices[ss] = Ms), qs && (this.MPs("matrix"), this.wB || this.thinInstanceRefreshBoundingInfo(!1)), !0
```

#### 1005. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6929-L6930` → after: `L6929-L6930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6929-L6930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6929-L6930) · [Before (L6929-L6930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6929-L6930)

```diff
-       return FF === iF.o.ColorKind && (FF = iF.o.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[FF] || cF >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(FF, 0), this._userThinInsta … [truncated]
-     }, Object.defineProperty(uF.b.prototype, "LIF", {
+       return ss === gs.g.ColorKind && (ss = gs.g.ColorInstanceKind), !(!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.data[ss] || Ms >= this._thinInstanceDataStorage.instancesCount) && (this._thinInstanceUpdateBufferSize(ss, 0), this._userThinInsta … [truncated]
+     }, Object.defineProperty(bs.b.prototype, "eqs", {
```

#### 1006. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6942-L6943` → after: `L6942-L6943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6942-L6943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6942-L6943) · [Before (L6942-L6943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6942-L6943)

```diff
-       const KF = new iF.e(this.gY(), cF, !IF, 16, !1, !0);
-       for (let sF = 0; sF < 4; sF++) this.setVerticesBuffer(KF.createVertexBuffer(FF + sF, 4 * sF, 4));
+       const Ps = new gs.d(this.hB(), Ms, !qs, 16, !1, !0);
+       for (let as = 0; as < 4; as++) this.setVerticesBuffer(Ps.createVertexBuffer(ss + as, 4 * as, 4));
```

#### 1007. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6945` → after: `L6945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6945) · [Before (L6945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6945)

```diff
-     }, uF.b.prototype.mIF = function(FF, cF) {
+     }, bs.b.prototype.bPs = function(ss, Ms) {
```

#### 1008. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6948` → after: `L6948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6948) · [Before (L6948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6948)

```diff
-       if (IF = IF || 16, "matrix" === FF) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = cF ? cF.length : 32 * IF, this._thinInstanceDataStorage.matrixData = cF, this._thin … [truncated]
+       if (qs = qs || 16, "matrix" === ss) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = Ms ? Ms.length : 32 * qs, this._thinInstanceDataStorage.matrixData = Ms, this._thin … [truncated]
```

#### 1009. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6952` → after: `L6952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6952) · [Before (L6952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6952)

```diff
-         const KF = new iF.e(this.gY(), cF, !0, 16, !1, !0);
+         const Ps = new gs.d(this.hB(), Ms, !0, 16, !1, !0);
```

#### 1010. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6955-L6957` → after: `L6955-L6957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6955-L6957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6955-L6957) · [Before (L6955-L6957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6955-L6957)

```diff
-       } else FF === iF.o.ColorKind && (FF = iF.o.ColorInstanceKind), null === cF ? this._userThinInstanceBuffersStorage?.data[FF] && (this.removeVerticesData(FF), delete this._userThinInstanceBuffersStorage.data[FF], delete this._userThinInstanceBuffersStorage.strides[FF], delete … [truncated]
-     }, uF.b.prototype.lIF = function(FF) {
-       "matrix" === FF ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(FF), this._thinInstanceDataStorage.matrixBuffer?.updateDir … [truncated]
+       } else ss === gs.g.ColorKind && (ss = gs.g.ColorInstanceKind), null === Ms ? this._userThinInstanceBuffersStorage?.data[ss] && (this.removeVerticesData(ss), delete this._userThinInstanceBuffersStorage.data[ss], delete this._userThinInstanceBuffersStorage.strides[ss], delete … [truncated]
+     }, bs.b.prototype.MPs = function(ss) {
+       "matrix" === ss ? (this.thinInstanceAllowAutomaticStaticBufferRecreation && this._thinInstanceDataStorage.matrixBuffer && !this._thinInstanceDataStorage.matrixBuffer.isUpdatable() && this._thinInstanceRecreateBuffer(ss), this._thinInstanceDataStorage.matrixBuffer?.updateDir … [truncated]
```

#### 1011. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6960` → after: `L6960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6960) · [Before (L6960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6960)

```diff
-       else if (FF === iF.o.ColorKind && (FF = iF.o.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[FF]) {
+       else if (ss === gs.g.ColorKind && (ss = gs.g.ColorInstanceKind), this._userThinInstanceBuffersStorage?.vertexBuffers[ss]) {
```

#### 1012. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6972` → after: `L6972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6972) · [Before (L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6972)

```diff
-         for (let cF = 0; cF < this._thinInstanceDataStorage.instancesCount; ++cF) this._thinInstanceDataStorage.worldMatrices[cF] = KF.e.FromArray(FF, 16 * cF)
+         for (let Ms = 0; Ms < this._thinInstanceDataStorage.instancesCount; ++Ms) this._thinInstanceDataStorage.worldMatrices[Ms] = Ps.c.FromArray(ss, 16 * Ms)
```

#### 1013. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6979` → after: `L6979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6979) · [Before (L6979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6979)

```diff
-         sF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         as = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
```

#### 1014. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6983-L6986` → after: `L6983-L6986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6983-L6986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6983-L6986) · [Before (L6983-L6986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6983-L6986)

```diff
-         if (uF.length = 0, sF && function(FF, cF, IF) {
-             const sF = FF._userThinInstanceBuffersStorage,
-               uF = sF?.data[bF],
-               YF = sF?.strides[bF];
+         if (bs.length = 0, as && function(ss, Ms, qs) {
+             const as = ss._userThinInstanceBuffersStorage,
+               bs = as?.data[vs],
+               Bs = as?.strides[vs];
```

#### 1015. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6991-L6998` → after: `L6991-L6998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6991-L6998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L6991-L6998) · [Before (L6991-L6998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L6991-L6998)

```diff
-               JF = KF.l.Vector4[0],
-               SF = KF.l.vY[1],
-               VF = KF.l.vY[2],
-               tF = KF.l.vY[3],
-               RF = KF.l.vY[4],
-               pF = KF.l.vY[5],
-               fF = KF.l.vY[6],
-               MF = KF.l.Matrix[2],
+               Ds = Ps.i.Vector4[0],
+               ts = Ps.i.uB[1],
+               Gs = Ps.i.uB[2],
+               Zs = Ps.i.uB[3],
+               Us = Ps.i.uB[4],
+               Qs = Ps.i.uB[5],
+               Ws = Ps.i.uB[6],
+               Es = Ps.i.Matrix[2],
```

#### 1016. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7001` → after: `L7001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7001) · [Before (L7001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7001)

```diff
-             SF.RIF(Number.POSITIVE_INFINITY), VF.RIF(Number.NEGATIVE_INFINITY), tF.RIF(Number.POSITIVE_INFINITY), RF.RIF(Number.NEGATIVE_INFINITY);
+             ts.lqs(Number.POSITIVE_INFINITY), Gs.lqs(Number.NEGATIVE_INFINITY), Zs.lqs(Number.POSITIVE_INFINITY), Us.lqs(Number.NEGATIVE_INFINITY);
```

#### 1017. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7005` → after: `L7005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7005) · [Before (L7005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7005)

```diff
-               const sF = FF._getData({
+               const as = ss._getData({
```

#### 1018. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7011-L7013` → after: `L7011-L7013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7011-L7013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7011-L7013) · [Before (L7011-L7013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7011-L7013)

```diff
-               }, null, iF.o.PositionKind);
-               if (!sF) return !1;
-               rF(sF, DF, pF, fF), GF(pF, fF, eF), SF.minimizeInPlace(pF), VF.maximizeInPlace(fF), KF.e.FromArrayToRef(zF, 16 * AF, MF), eF ? kF(pF, fF, MF, tF, RF) : QF(sF, DF, MF, tF, RF)
+               }, null, gs.g.PositionKind);
+               if (!as) return !1;
+               zs(as, Ss, Qs, Ws), Xs(Qs, Ws, cs), ts.minimizeInPlace(Qs), Gs.maximizeInPlace(Ws), Ps.c.FromArrayToRef(Os, 16 * Ys, Es), cs ? ds(Qs, Ws, Es, Zs, Us) : os(as, Ss, Es, Zs, Us)
```

#### 1019. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7015` → after: `L7015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7015) · [Before (L7015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7015)

```diff
-             return !(!isFinite(SF.x) || !isFinite(tF.x)) && (FF.iW().reConstruct(tF, RF), FF.rawBoundingInfo = new AF.d(SF, VF), function(FF, cF) {
+             return !(!isFinite(ts.x) || !isFinite(Zs.x)) && (ss.mw().reConstruct(Zs, Us), ss.rawBoundingInfo = new Ys.d(ts, Gs), function(ss, Ms) {
```

#### 1020. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7020` → after: `L7020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7020) · [Before (L7020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7020)

```diff
-         sF && this.bakedVertexAnimationManager?.isEnabled && oF(this) ? this.refreshBoundingInfo({
+         as && this.bakedVertexAnimationManager?.isEnabled && Fs(this) ? this.refreshBoundingInfo({
```

#### 1021. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7026` → after: `L7026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7026) · [Before (L7026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7026)

```diff
-         const FF = this.iW();
+         const ss = this.mw();
```

#### 1022. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7029` → after: `L7029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7029) · [Before (L7029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7029)

```diff
-       const YF = this.iW(),
+       const Bs = this.mw(),
```

#### 1023. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7033` → after: `L7033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7033) · [Before (L7033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7033)

```diff
-       KF.l.vY[0].RIF(Number.POSITIVE_INFINITY), KF.l.vY[1].RIF(Number.NEGATIVE_INFINITY);
+       Ps.i.uB[0].lqs(Number.POSITIVE_INFINITY), Ps.i.uB[1].lqs(Number.NEGATIVE_INFINITY);
```

#### 1024. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7035-L7036` → after: `L7035-L7036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7035-L7036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7035-L7036) · [Before (L7035-L7036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7035-L7036)

```diff
-         KF.e.FromArrayToRef(zF, 16 * AF, KF.l.Matrix[0]);
-         for (let FF = 0; FF < uF.length; ++FF) KF.o.TransformCoordinatesToRef(uF[FF], KF.l.Matrix[0], KF.l.vY[2]), KF.l.vY[0].minimizeInPlace(KF.l.vY[2]), KF.l.vY[1].maximizeInPlace(KF.l.vY[2])
+         Ps.c.FromArrayToRef(Os, 16 * Ys, Ps.i.Matrix[0]);
+         for (let ss = 0; ss < bs.length; ++ss) Ps.l.TransformCoordinatesToRef(bs[ss], Ps.i.Matrix[0], Ps.i.uB[2]), Ps.i.uB[0].minimizeInPlace(Ps.i.uB[2]), Ps.i.uB[1].maximizeInPlace(Ps.i.uB[2])
```

#### 1025. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7038` → after: `L7038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7038) · [Before (L7038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7038)

```diff
-       YF.reConstruct(KF.l.vY[0], KF.l.vY[1]), this._updateBoundingInfo()
+       Bs.reConstruct(Ps.i.uB[0], Ps.i.uB[1]), this._updateBoundingInfo()
```

#### 1026. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7041` → after: `L7041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7041) · [Before (L7041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7041)

```diff
-       "matrix" === FF ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, cF)) : "previousMatrix" === FF ? this._scene.needsPreviousWorldMatr … [truncated]
+       "matrix" === ss ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, Ms)) : "previousMatrix" === ss ? this._scene.needsPreviousWorldMatr … [truncated]
```

#### 1027. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7044` → after: `L7044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7044) · [Before (L7044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7044)

```diff
-       FF === iF.o.ColorKind && (FF = iF.o.ColorInstanceKind);
+       ss === gs.g.ColorKind && (ss = gs.g.ColorInstanceKind);
```

#### 1028. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7048` → after: `L7048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7048) · [Before (L7048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7048)

```diff
-         sF = IF ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[FF];
+         as = qs ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[ss];
```

#### 1029. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7051` → after: `L7051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7051) · [Before (L7051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7051)

```diff
-       let bF = sF;
+       let vs = as;
```

#### 1030. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7053` → after: `L7053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7053) · [Before (L7053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7053)

```diff
-       if (!AF || sF != bF) {
+       if (!Ys || as != vs) {
```

#### 1031. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7058` → after: `L7058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7058) · [Before (L7058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7058)

```diff
-         IF ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", AF, !1), this._thinInstanceDataStorage.matrixData = AF, this._thinInstanceDataStorage.matrixBufferSize = bF, this._scene … [truncated]
+         qs ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", Ys, !1), this._thinInstanceDataStorage.matrixData = Ys, this._thinInstanceDataStorage.matrixBufferSize = vs, this._scene … [truncated]
```

#### 1032. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7071` → after: `L7071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7071) · [Before (L7071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7071)

```diff
-   43906: (FF, cF, IF) => {
+   43974: (ss, Ms, qs) => {
```

#### 1033. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7074` → after: `L7074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7074) · [Before (L7074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7074)

```diff
-       f: () => zF
+       c: () => Os
```

#### 1034. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7076-L7083` → after: `L7076-L7083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7076-L7083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7076-L7083) · [Before (L7076-L7083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7076-L7083)

```diff
-     var KF, sF, AF, uF, iF = IF(43459),
-       bF = IF(43467),
-       oF = IF(43481),
-       rF = IF(40097),
-       GF = IF(40071),
-       kF = IF(43675),
-       QF = IF(40111),
-       YF = IF(43351);
+     var Ps, as, Ys, bs, gs = qs(43529),
+       vs = qs(43533),
+       Fs = qs(43552),
+       zs = qs(40093),
+       Xs = qs(40067),
+       ds = qs(43753),
+       os = qs(40115),
+       Bs = qs(43408);
```

#### 1035. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7086` → after: `L7086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7086) · [Before (L7086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7086)

```diff
-       let cF, IF, KF, sF, AF, uF, QF, YF, zF, BF = kF.c,
+       let Ms, qs, Ps, as, Ys, bs, os, Bs, Os, is = ds.c,
```

#### 1036. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7120` → after: `L7120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7120) · [Before (L7120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7120)

```diff
-           super(cF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new GF.o(0, 0, 1), this._up = new GF.o(0, 1, 0), this._right = new GF.o(1, 0, 0), this._position = (0, iF.h)(this, JF, GF.o.Zero()), this._rotation = ((0, iF.h)(this, S … [truncated]
+           super(Ms, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, !1), this._forward = new Xs.l(0, 0, 1), this._up = new Xs.l(0, 1, 0), this._right = new Xs.l(1, 0, 0), this._position = (0, gs.m)(this, Ds, Xs.l.Zero()), this._rotation = ((0, gs.m)(this, t … [truncated]
```

#### 1037. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7153` → after: `L7153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7153) · [Before (L7153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7153)

```diff
-           this._rotationQuaternion = FF, FF && this._rotation.RIF(0), this._markAsDirtyInternal()
+           this._rotationQuaternion = ss, ss && this._rotation.lqs(0), this._markAsDirtyInternal()
```

#### 1038. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7159` → after: `L7159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7159) · [Before (L7159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7159)

```diff
-           return GF.o.TransformNormalFromFloatsToRef(0, 0, this.vN().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
+           return Xs.l.TransformNormalFromFloatsToRef(0, 0, this.kN().useRightHandedSystem ? -1 : 1, this.getWorldMatrix(), this._forward), this._forward.normalize()
```

#### 1039. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7162` → after: `L7162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7162) · [Before (L7162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7162)

```diff
-           return GF.o.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
+           return Xs.l.TransformNormalFromFloatsToRef(0, 1, 0, this.getWorldMatrix(), this._up), this._up.normalize()
```

#### 1040. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7165` → after: `L7165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7165) · [Before (L7165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7165)

```diff
-           return GF.o.TransformNormalFromFloatsToRef(this.vN().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
+           return Xs.l.TransformNormalFromFloatsToRef(this.kN().useRightHandedSystem ? -1 : 1, 0, 0, this.getWorldMatrix(), this._right), this._right.normalize()
```

#### 1041. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7168` → after: `L7168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7168) · [Before (L7168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7168)

```diff
-           return this._poseMatrix ? (this._poseMatrix.vy(FF), this) : (this._poseMatrix = FF.clone(), this)
+           return this._poseMatrix ? (this._poseMatrix.uL(ss), this) : (this._poseMatrix = ss.clone(), this)
```

#### 1042. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7171` → after: `L7171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7171) · [Before (L7171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7171)

```diff
-           return this._poseMatrix || (this._poseMatrix = GF.e.Identity()), this._poseMatrix
+           return this._poseMatrix || (this._poseMatrix = Xs.c.Identity()), this._poseMatrix
```

#### 1043. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7196` → after: `L7196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7196) · [Before (L7196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7196)

```diff
-           return this._pivotMatrix.vy(FF), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = cF, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrix … [truncated]
+           return this._pivotMatrix.uL(ss), this._usePivotMatrix = !this._pivotMatrix.isIdentity(), this._cache.pivotMatrixUpdated = !0, this._postMultiplyPivotMatrix = Ms, this._postMultiplyPivotMatrix && (this._pivotMatrixInverse ? this._pivotMatrix.invertToRef(this._pivotMatrix … [truncated]
```

#### 1044. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7207` → after: `L7207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7207) · [Before (L7207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7207)

```diff
-           for (const sF of this.getChildTransformNodes(!0)) sF.instantiateHierarchy(KF, cF, IF);
+           for (const as of this.getChildTransformNodes(!0)) as.instantiateHierarchy(Ps, Ms, qs);
```

#### 1045. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7212` → after: `L7212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7212) · [Before (L7212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7212)

```diff
-           return FF ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.RIF(0), this._rotationQuaternion = this._rotationQuaternion || GF.h.Identity(), FF.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(! … [truncated]
+           return ss ? arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (this._rotation.lqs(0), this._rotationQuaternion = this._rotationQuaternion || Xs.f.Identity(), ss.decompose(this._scaling, this._rotationQuaternion, this._position), this.computeWorldMatrix(! … [truncated]
```

#### 1046. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7217` → after: `L7217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7217) · [Before (L7217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7217)

```diff
-         get crF() {
+         get Tzs() {
```

#### 1047. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7231-L7232` → after: `L7231-L7232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7231-L7232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7231-L7232) · [Before (L7231-L7232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7231-L7232)

```diff
-             const FF = GF.l.Matrix[0];
-             this.parent.getWorldMatrix().invertToRef(FF), GF.o.TransformCoordinatesFromFloatsToRef(cF, IF, KF, FF, this.position)
+             const ss = Xs.i.Matrix[0];
+             this.parent.getWorldMatrix().invertToRef(ss), Xs.l.TransformCoordinatesFromFloatsToRef(Ms, qs, Ps, ss, this.position)
```

#### 1048. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7234` → after: `L7234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7234) · [Before (L7234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7234)

```diff
-           return this._absolutePosition.vy(FF), this
+           return this._absolutePosition.uL(ss), this
```

#### 1049. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7237` → after: `L7237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7237) · [Before (L7237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7237)

```diff
-           return this.computeWorldMatrix(), this.position = GF.o.TransformNormal(FF, this._localMatrix), this
+           return this.computeWorldMatrix(), this.position = Xs.l.TransformNormal(ss, this._localMatrix), this
```

#### 1050. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7241-L7242` → after: `L7241-L7242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7241-L7242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7241-L7242) · [Before (L7241-L7242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7241-L7242)

```diff
-           const FF = GF.l.Matrix[0];
-           return this._localMatrix.invertToRef(FF), GF.o.TransformNormal(this.position, FF)
+           const ss = Xs.i.Matrix[0];
+           return this._localMatrix.invertToRef(ss), Xs.l.TransformNormal(this.position, ss)
```

#### 1051. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7245` → after: `L7245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7245) · [Before (L7245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7245)

```diff
-           return this.computeWorldMatrix(!0), this.position = GF.o.TransformCoordinates(FF, this._localMatrix), this
+           return this.computeWorldMatrix(!0), this.position = Xs.l.TransformCoordinates(ss, this._localMatrix), this
```

#### 1052. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7250` → after: `L7250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7250) · [Before (L7250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7250)

```diff
-             sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+             as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
```

#### 1053. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7254` → after: `L7254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7254) · [Before (L7254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7254)

```diff
-           if (cF.subtractToRef(iF, uF), this.setDirection(uF, IF, KF, sF), 1 === AF && this.parent)
+           if (Ms.subtractToRef(gs, bs), this.setDirection(bs, qs, Ps, as), 1 === Ys && this.parent)
```

#### 1054. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7256` → after: `L7256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7256) · [Before (L7256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7256)

```diff
-               const FF = GF.l.Matrix[0];
+               const ss = Xs.i.Matrix[0];
```

#### 1055. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7258` → after: `L7258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7258) · [Before (L7258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7258)

```diff
-               const cF = GF.l.Matrix[1];
+               const Ms = Xs.i.Matrix[1];
```

#### 1056. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7261-L7263` → after: `L7261-L7263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7261-L7263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7261-L7263) · [Before (L7261-L7263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7261-L7263)

```diff
-               const FF = GF.l.Quaternion[0];
-               GF.h.FromEulerVectorToRef(this.rotation, FF);
-               const cF = GF.l.Matrix[0];
+               const ss = Xs.i.Quaternion[0];
+               Xs.f.FromEulerVectorToRef(this.rotation, ss);
+               const Ms = Xs.i.Matrix[0];
```

#### 1057. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7265` → after: `L7265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7265) · [Before (L7265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7265)

```diff
-               const IF = GF.l.Matrix[1];
+               const qs = Xs.i.Matrix[1];
```

#### 1058. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7269-L7270` → after: `L7269-L7270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7269-L7270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7269-L7270) · [Before (L7269-L7270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7269-L7270)

```diff
-         ccF(FF) {
-           const cF = GF.o.Zero();
+         oMs(ss) {
+           const Ms = Xs.l.Zero();
```

#### 1059. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7274` → after: `L7274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7274) · [Before (L7274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7274)

```diff
-           return GF.o.TransformNormalToRef(FF, this.getWorldMatrix(), cF), this
+           return Xs.l.TransformNormalToRef(ss, this.getWorldMatrix(), Ms), this
```

#### 1060. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7280` → after: `L7280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7280) · [Before (L7280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7280)

```diff
-           const sF = -Math.atan2(FF.z, FF.x) + Math.PI / 2,
+           const as = -Math.atan2(ss.z, ss.x) + Math.PI / 2,
```

#### 1061. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7283` → after: `L7283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7283) · [Before (L7283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7283)

```diff
-           return this.rotationQuaternion ? GF.h.RotationYawPitchRollToRef(sF + cF, uF + IF, KF, this.rotationQuaternion) : (this.rotation.x = uF + IF, this.rotation.y = sF + cF, this.rotation.z = KF), this
+           return this.rotationQuaternion ? Xs.f.RotationYawPitchRollToRef(as + Ms, bs + qs, Ps, this.rotationQuaternion) : (this.rotation.x = bs + qs, this.rotation.y = as + Ms, this.rotation.z = Ps), this
```

#### 1062. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7287` → after: `L7287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7287) · [Before (L7287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7287)

```diff
-           0 == this.vN().getRenderId() && this.computeWorldMatrix(!0);
+           0 == this.kN().getRenderId() && this.computeWorldMatrix(!0);
```

#### 1063. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7290-L7291` → after: `L7290-L7291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7290-L7291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7290-L7291) · [Before (L7290-L7291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7290-L7291)

```diff
-             const cF = GF.l.Matrix[0];
-             IF.invertToRef(cF), FF = GF.o.TransformCoordinates(FF, cF)
+             const Ms = Xs.i.Matrix[0];
+             qs.invertToRef(Ms), ss = Xs.l.TransformCoordinates(ss, Ms)
```

#### 1064. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7293` → after: `L7293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7293) · [Before (L7293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7293)

```diff
-           return this.setPivotMatrix(GF.e.Translation(-FF.x, -FF.y, -FF.z), !0)
+           return this.setPivotMatrix(Xs.c.Translation(-ss.x, -ss.y, -ss.z), !0)
```

#### 1065. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7296` → after: `L7296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7296) · [Before (L7296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7296)

```diff
-           const FF = GF.o.Zero();
+           const ss = Xs.l.Zero();
```

#### 1066. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7303` → after: `L7303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7303) · [Before (L7303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7303)

```diff
-           const FF = GF.o.Zero();
+           const ss = Xs.l.Zero();
```

#### 1067. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7307` → after: `L7307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7307) · [Before (L7307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7307)

```diff
-           return this.getPivotPointToRef(FF), GF.o.TransformCoordinatesToRef(FF, this.getWorldMatrix(), FF), this
+           return this.getPivotPointToRef(ss), Xs.l.TransformCoordinatesToRef(ss, this.getWorldMatrix(), ss), this
```

#### 1068. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7309` → after: `L7309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7309) · [Before (L7309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7309)

```diff
-         lsF(FF) {
+         dYs(ss) {
```

#### 1069. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7312-L7313` → after: `L7312-L7313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7312-L7313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7312-L7313) · [Before (L7312-L7313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7312-L7313)

```diff
-             for (const cF of this._children) cF.lsF(FF);
-           return super.lsF(FF)
+             for (const Ms of this._children) Ms.dYs(ss);
+           return super.dYs(ss)
```

#### 1070. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7319-L7324` → after: `L7319-L7324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7319-L7324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7319-L7324) · [Before (L7319-L7324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7319-L7324)

```diff
-           const sF = GF.l.Quaternion[0],
-             AF = GF.l.vY[0],
-             uF = GF.l.vY[1],
-             iF = GF.l.Matrix[1];
-           GF.e.IdentityToRef(iF);
-           const bF = GF.l.Matrix[0];
+           const as = Xs.i.Quaternion[0],
+             Ys = Xs.i.uB[0],
+             bs = Xs.i.uB[1],
+             gs = Xs.i.Matrix[1];
+           Xs.c.IdentityToRef(gs);
+           const vs = Xs.i.Matrix[0];
```

#### 1071. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7327` → after: `L7327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7327) · [Before (L7327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7327)

```diff
-           return oF || (oF = FF._TmpRotation, GF.h.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, oF)), GF.e.ComposeToRef(this.HG, oF, this.position, bF), this.parent && bF.multiplyToRef(this.parent.computeWorldMatrix(!0), bF), cF && (cF.computeWo … [truncated]
+           return Fs || (Fs = ss._TmpRotation, Xs.f.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, Fs)), Xs.c.ComposeToRef(this.oX, Fs, this.position, vs), this.parent && vs.multiplyToRef(this.parent.computeWorldMatrix(!0), vs), Ms && (Ms.computeWo … [truncated]
```

#### 1072. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7351-L7352` → after: `L7351-L7352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7351-L7352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7351-L7352) · [Before (L7351-L7352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7351-L7352)

```diff
-           let sF;
-           if (cF.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.RIF(0)), KF && 0 !== KF) {
+           let as;
+           if (Ms.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.lqs(0)), Ps && 0 !== Ps) {
```

#### 1073. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7355-L7356` → after: `L7355-L7356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7355-L7356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7355-L7356) · [Before (L7355-L7356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7355-L7356)

```diff
-                 KF = GF.l.Matrix[0];
-               FF.invertToRef(KF), cF = GF.o.TransformNormal(cF, KF), FF.determinant() < 0 && (IF *= -1)
+                 Ps = Xs.i.Matrix[0];
+               ss.invertToRef(Ps), Ms = Xs.l.TransformNormal(Ms, Ps), ss.determinant() < 0 && (qs *= -1)
```

#### 1074. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L7358-L7359` → after: `L7358-L7359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R7358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/93f7314e8d15834789e7e25377c81baef7f41e05...build/bloxd.io/03psyh.04fd175c#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L7358-L7359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/03psyh.04fd175c/bundles/bloxd.io/chunks/js/312.js#L7358-L7359) · [Before (L7358-L7359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/93f7314e8d15834789e7e25377c81baef7f41e05/bundles/bloxd.io/chunks/js/312.js#L7358-L7359)

```diff
-             sF = GF.h.RotationAxisToRef(cF, IF, FF._RotationAxisCache), sF.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
-           } else sF = GF.h.RotationAxisToRef(cF, IF, FF._RotationAxisCache), this.rotationQuaternion.multiplyToRef(sF, this.rotationQuaternion);
+             as = Xs.f.RotationAxisToRef(Ms, qs, ss._RotationAxisCache), as.multiplyToRef(this.rotationQuaternion, this.rotationQuaternion)
+           } else as = Xs.f.RotationAxisToRef(Ms, qs, ss._RotationAxisCache), this.rotationQuaternion.multiplyToRef(as, this.rotationQuaternion);
```
