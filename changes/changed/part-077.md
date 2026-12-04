# Changed — Bundle Modifications Report (Part 077 / 167)

- **Updated at**: `2026-12-05T00:18 JST`
- **Part**: `77 / 167` (**406** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 076](part-076.md) · [Part 078 →](part-078.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/313.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb · continued)

- **File**: `bundles/bloxd.io/chunks/js/313.js` (883 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333)

#### 309. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3076` → after: `L3076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3076) · [Before (L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3076)

```diff
-             return FU && (uU += ", skeleton: " + FU.name), UU && (uU += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], uU += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.fY ? "YES" : "NO")), uU
+             return xs && (ds += ", skeleton: " + xs.name), ss && (ds += ", billboard mode: " + ["NONE", "X", "Y", null, "Z", null, null, "ALL"][this.billboardMode], ds += ", freeze wrld mat: " + (this._isWorldMatrixFrozen || this._waitingData.r_ ? "YES" : "NO")), ds
```

#### 310. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3079` → after: `L3079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3079) · [Before (L3079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3079)

```diff
-             return this._masterMesh && this.billboardMode !== NU.e.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
+             return this._masterMesh && this.billboardMode !== rs.d.BILLBOARDMODE_NONE ? this._masterMesh : super._getEffectiveParent()
```

#### 311. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3091-L3092` → after: `L3091-L3092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3091-L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3091-L3092) · [Before (L3091-L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3091-L3092)

```diff
-             if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.LJ) {
-               for (const UU of this.LJ) UU._rebuild();
+             if (this.onRebuildObservable.notifyObservers(this), null !== this._occlusionQuery && (this._occlusionQuery = null), this.KU) {
+               for (const ss of this.KU) ss._rebuild();
```

#### 312. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3098` → after: `L3098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3098) · [Before (L3098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3098)

```diff
-             for (const UU of this.vY().lights) UU.isEnabled() && UU.canAffectMesh(this) && this._lightSources.push(UU);
+             for (const ss of this.x_().lights) ss.isEnabled() && ss.canAffectMesh(this) && this._lightSources.push(ss);
```

#### 313. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3115` → after: `L3115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3115) · [Before (L3115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3115)

```diff
-             for (const UU of this.LJ) UU.setEffect(null)
+             for (const ss of this.KU) ss.setEffect(null)
```

#### 314. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3121-L3122` → after: `L3121-L3122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3121-L3122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3121-L3122) · [Before (L3121-L3122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3121-L3122)

```diff
-             if (this.LJ)
-               for (const uU of this.LJ)
+             if (this.KU)
+               for (const ds of this.KU)
```

#### 315. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3138-L3139` → after: `L3138-L3139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3138-L3139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3138-L3139) · [Before (L3138-L3139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3138-L3139)

```diff
-           SaU(UU) {
-             return this._currentRenderId = Number.MAX_VALUE, super.SaU(UU), this._isDirty = !0, this
+           MJs(ss) {
+             return this._currentRenderId = Number.MAX_VALUE, super.MJs(ss), this._isDirty = !0, this
```

#### 316. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3143-L3144` → after: `L3143-L3144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3143-L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3143-L3144) · [Before (L3143-L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3143-L3144)

```diff
-             if (this.LJ)
-               for (const FU of this.LJ) FU.resetDrawCache(UU, uU)
+             if (this.KU)
+               for (const xs of this.KU) xs.resetDrawCache(ss, ds)
```

#### 317. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3158` → after: `L3158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3158) · [Before (L3158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3158)

```diff
-           WpU() {
+           HGs() {
```

#### 318. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3177` → after: `L3177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3177) · [Before (L3177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3177)

```diff
-             return this._masterMesh ? this._masterMesh.nD() : (this._boundingInfoIsDirty && (this._boundingInfoIsDirty = !1, this._updateBoundingInfo()), this._boundingInfo)
+             return this._masterMesh ? this._masterMesh.A_() : (this._boundingInfoIsDirty && (this._boundingInfoIsDirty = !1, this._updateBoundingInfo()), this._boundingInfo)
```

#### 319. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3180` → after: `L3180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3180) · [Before (L3180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3180)

```diff
-             return this.rawBoundingInfo ?? this.nD()
+             return this.rawBoundingInfo ?? this.A_()
```

#### 320. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3198` → after: `L3198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3198) · [Before (L3198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3198)

```diff
-             return this.skeleton && this.vY().skeletonsEnabled && this.isVerticesDataPresent(pU.n.MatricesIndicesKind) && this.isVerticesDataPresent(pU.n.MatricesWeightsKind)
+             return this.skeleton && this.x_().skeletonsEnabled && this.isVerticesDataPresent(Ys.l.MatricesIndicesKind) && this.isVerticesDataPresent(Ys.l.MatricesWeightsKind)
```

#### 321. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3209` → after: `L3209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3209) · [Before (L3209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3209)

```diff
-             return this._masterMesh && this.billboardMode === NU.e.BILLBOARDMODE_NONE ? this._masterMesh.getWorldMatrix() : super.getWorldMatrix()
+             return this._masterMesh && this.billboardMode === rs.d.BILLBOARDMODE_NONE ? this._masterMesh.getWorldMatrix() : super.getWorldMatrix()
```

#### 322. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3217` → after: `L3217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3217) · [Before (L3217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3217)

```diff
-           get QdU() {
+           get LEs() {
```

#### 323. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3227-L3229` → after: `L3227-L3229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3227-L3229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3227-L3229) · [Before (L3227-L3229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3227-L3229)

```diff
-             const tU = new gU.e;
-             (this.rotationQuaternion ? this.rotationQuaternion : gU.h.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(tU);
-             const aU = gU.p.Zero(),
+             const fs = new Gs.d;
+             (this.rotationQuaternion ? this.rotationQuaternion : Gs.f.RotationYawPitchRoll(this.rotation.y, this.rotation.x, this.rotation.z)).toRotationMatrix(fs);
+             const Bs = Gs.o.Zero(),
```

#### 324. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3231` → after: `L3231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3231) · [Before (L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3231)

```diff
-             return gU.p.TransformCoordinatesFromFloatsToRef(UU * pU, uU, FU * pU, tU, aU), aU
+             return Gs.o.TransformCoordinatesFromFloatsToRef(ss * Ys, ds, xs * Ys, fs, Bs), Bs
```

#### 325. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3238` → after: `L3238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3238) · [Before (L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3238)

```diff
-             return new gU.p(UU * tU, uU, FU * tU)
+             return new Gs.o(ss * fs, ds, xs * fs)
```

#### 326. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3245-L3246` → after: `L3245-L3246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3245-L3246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3245-L3246) · [Before (L3245-L3246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3245-L3246)

```diff
-             if (this.LJ)
-               for (let FU = 0; FU < this.LJ.length; FU++) this.LJ[FU].refreshBoundingInfo(UU);
+             if (this.KU)
+               for (let xs = 0; xs < this.KU.length; xs++) this.KU[xs].refreshBoundingInfo(ss);
```

#### 327. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3250-L3251` → after: `L3250-L3251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3250-L3251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3250-L3251) · [Before (L3250-L3251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3250-L3251)

```diff
-             if (this._boundingInfo ? this._boundingInfo.reConstruct(UU.minimum, UU.maximum) : this._boundingInfo = new AU.e(UU.minimum, UU.maximum), this.LJ)
-               for (let uU = 0; uU < this.LJ.length; uU++) this.LJ[uU].refreshBoundingInfo(null);
+             if (this._boundingInfo ? this._boundingInfo.reConstruct(ss.minimum, ss.maximum) : this._boundingInfo = new qs.e(ss.minimum, ss.maximum), this.KU)
+               for (let ds = 0; ds < this.KU.length; ds++) this.KU[ds].refreshBoundingInfo(null);
```

#### 328. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3256-L3259` → after: `L3256-L3259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3256-L3259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3256-L3259) · [Before (L3256-L3259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3256-L3259)

```diff
-               const dU = gU.m.tL[0],
-                 AU = gU.m.Matrix[0],
-                 oU = gU.m.Matrix[1],
-                 WU = uU === pU.n.NormalKind ? gU.p.TransformNormalFromFloatsToRef : gU.p.TransformCoordinatesFromFloatsToRef;
+               const Es = Gs.k.kK[0],
+                 qs = Gs.k.Matrix[0],
+                 Ns = Gs.k.Matrix[1],
+                 Ks = ds === Ys.l.NormalKind ? Gs.o.TransformNormalFromFloatsToRef : Gs.o.TransformCoordinatesFromFloatsToRef;
```

#### 329. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3262` → after: `L3262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3262) · [Before (L3262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3262)

```diff
-                 for (AU.reset(), uU = 0; uU < 4; uU++) xU = aU[KU + uU], xU > 0 && (gU.e.FromFloat32ArrayToRefScaled(FU, Math.floor(16 * tU[KU + uU]), xU, oU), AU.addToSelf(oU));
+                 for (qs.reset(), ds = 0; ds < 4; ds++) Ls = Bs[ws + ds], Ls > 0 && (Gs.d.FromFloat32ArrayToRefScaled(xs, Math.floor(16 * fs[ws + ds]), Ls, Ns), qs.addToSelf(Ns));
```

#### 330. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3264` → after: `L3264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3264) · [Before (L3264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3264)

```diff
-                   for (uU = 0; uU < 4; uU++) xU = NU[KU + uU], xU > 0 && (gU.e.FromFloat32ArrayToRefScaled(FU, Math.floor(16 * nU[KU + uU]), xU, oU), AU.addToSelf(oU));
+                   for (ds = 0; ds < 4; ds++) Ls = rs[ws + ds], Ls > 0 && (Gs.d.FromFloat32ArrayToRefScaled(xs, Math.floor(16 * Xs[ws + ds]), Ls, Ns), qs.addToSelf(Ns));
```

#### 331. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3270` → after: `L3270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3270) · [Before (L3270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3270)

```diff
-             let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pU.n.PositionKind;
+             let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ys.l.PositionKind;
```

#### 332. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3283` → after: `L3283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3283) · [Before (L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3283)

```diff
-                 case pU.n.PositionKind:
+                 case Ys.l.PositionKind:
```

#### 333. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3286` → after: `L3286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3286) · [Before (L3286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3286)

```diff
-                 case pU.n.NormalKind:
+                 case Ys.l.NormalKind:
```

#### 334. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3289` → after: `L3289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3289) · [Before (L3289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3289)

```diff
-                 case pU.n.TangentKind:
+                 case Ys.l.TangentKind:
```

#### 335. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3292` → after: `L3292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3292) · [Before (L3292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3292)

```diff
-                 case pU.n.UVKind:
+                 case Ys.l.UVKind:
```

#### 336. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3295` → after: `L3295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3295) · [Before (L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3295)

```diff
-                 case pU.n.UV2Kind:
+                 case Ys.l.UV2Kind:
```

#### 337. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3298` → after: `L3298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3298) · [Before (L3298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3298)

```diff
-                 case pU.n.ColorKind:
+                 case Ys.l.ColorKind:
```

#### 338. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3320-L3321` → after: `L3320-L3321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3320-L3321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3320-L3321) · [Before (L3320-L3321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3320-L3321)

```diff
-               const UU = nU(pU.n.MatricesIndicesKind),
-                 aU = nU(pU.n.MatricesWeightsKind);
+               const ss = Xs(Ys.l.MatricesIndicesKind),
+                 Bs = Xs(Ys.l.MatricesWeightsKind);
```

#### 339. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3324-L3325` → after: `L3324-L3325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3324-L3325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3324-L3325) · [Before (L3324-L3325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3324-L3325)

```diff
-                   AU = gU ? nU(pU.n.MatricesIndicesExtraKind) : null,
-                   oU = gU ? nU(pU.n.MatricesWeightsExtraKind) : null;
+                   qs = Gs ? Xs(Ys.l.MatricesIndicesExtraKind) : null,
+                   Ns = Gs ? Xs(Ys.l.MatricesWeightsExtraKind) : null;
```

#### 340. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3330-L3331` → after: `L3330-L3331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3330-L3331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3330-L3331) · [Before (L3330-L3331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3330-L3331)

```diff
-               const uU = nU(pU.n.MatricesIndicesKind),
-                 aU = nU(pU.n.MatricesWeightsKind);
+               const ds = Xs(Ys.l.MatricesIndicesKind),
+                 Bs = Xs(Ys.l.MatricesWeightsKind);
```

#### 341. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3334-L3335` → after: `L3334-L3335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3334-L3335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3334-L3335) · [Before (L3334-L3335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3334-L3335)

```diff
-                   NU = gU ? nU(pU.n.MatricesIndicesExtraKind) : null,
-                   dU = gU ? nU(pU.n.MatricesWeightsExtraKind) : null,
+                   rs = Gs ? Xs(Ys.l.MatricesIndicesExtraKind) : null,
+                   Es = Gs ? Xs(Ys.l.MatricesWeightsExtraKind) : null,
```

#### 342. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3340` → after: `L3340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3340) · [Before (L3340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3340)

```diff
-             if (!1 !== uU.updatePositionsArray && tU === pU.n.PositionKind) {
+             if (!1 !== ds.updatePositionsArray && fs === Ys.l.PositionKind) {
```

#### 343. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3344-L3345` → after: `L3344-L3345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3344-L3345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3344-L3345) · [Before (L3344-L3345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3344-L3345)

```diff
-                 for (let FU = uU; FU < UU.length; FU++) UU[FU] = new gU.p;
-               for (let tU = 0, aU = 0; tU < UU.length; tU++, aU += 3) UU[tU].lFU(FU[aU], FU[aU + 1], FU[aU + 2]);
+                 for (let xs = ds; xs < ss.length; xs++) ss[xs] = new Gs.o;
+               for (let fs = 0, Bs = 0; fs < ss.length; fs++, Bs += 3) ss[fs].Bfs(xs[Bs], xs[Bs + 1], xs[Bs + 2]);
```

#### 344. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3357` → after: `L3357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3357) · [Before (L3357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3357)

```diff
-             }, null, pU.n.NormalKind)
+             }, null, Ys.l.NormalKind)
```

#### 345. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3359` → after: `L3359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3359) · [Before (L3359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3359)

```diff
-           sUU() {
+           gjs() {
```

#### 346. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3367` → after: `L3367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3367) · [Before (L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3367)

```diff
-             }, FU, pU.n.PositionKind)
+             }, xs, Ys.l.PositionKind)
```

#### 347. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3370` → after: `L3370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3370) · [Before (L3370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3370)

```diff
-             return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new AU.e(gU.p.Zero(), gU.p.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
+             return this._boundingInfo ? this._boundingInfo.update(this.worldMatrixFromCache) : this._boundingInfo = new qs.e(Gs.o.Zero(), Gs.o.Zero(), this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
```

#### 348. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3373-L3374` → after: `L3373-L3374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3373-L3374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3373-L3374) · [Before (L3373-L3374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3373-L3374)

```diff
-             if (!this.LJ) return this;
-             const uU = this.LJ.length;
+             if (!this.KU) return this;
+             const ds = this.KU.length;
```

#### 349. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3376` → after: `L3376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3376) · [Before (L3376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3376)

```diff
-               const tU = this.LJ[FU];
+               const fs = this.KU[xs];
```

#### 350. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3382` → after: `L3382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3382) · [Before (L3382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3382)

```diff
-             this.gL || (this._boundingInfoIsDirty = !0)
+             this.nK || (this._boundingInfoIsDirty = !0)
```

#### 351. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3385` → after: `L3385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3385) · [Before (L3385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3385)

```diff
-             return this.nD().isInFrustum(UU, this.cullingStrategy)
+             return this.A_().isInFrustum(ss, this.cullingStrategy)
```

#### 352. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3388` → after: `L3388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3388) · [Before (L3388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3388)

```diff
-             return this.nD().isCompletelyInFrustum(UU)
+             return this.A_().isCompletelyInFrustum(ss)
```

#### 353. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3390` → after: `L3390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3390) · [Before (L3390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3390)

```diff
-           JdU(UU) {
+           qEs(ss) {
```

#### 354. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3393-L3394` → after: `L3393-L3394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3393-L3394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3393-L3394) · [Before (L3393-L3394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3393-L3394)

```diff
-             const tU = this.nD(),
-               aU = UU.nD();
+             const fs = this.A_(),
+               Bs = ss.A_();
```

#### 355. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3398` → after: `L3398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3398) · [Before (L3398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3398)

```diff
-                 if (gU.JdU(UU, uU, !0)) return !0;
+                 if (Gs.qEs(ss, ds, !0)) return !0;
```

#### 356. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3402` → after: `L3402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3402) · [Before (L3402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3402)

```diff
-             return this.nD().intersectsPoint(UU)
+             return this.A_().intersectsPoint(ss)
```

#### 357. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3416` → after: `L3416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3416) · [Before (L3416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3416)

```diff
-             const FU = this.vY().collisionCoordinator;
+             const xs = this.x_().collisionCoordinator;
```

#### 358. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3425` → after: `L3425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3425) · [Before (L3425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3425)

```diff
-               for (let aU = FU; aU < tU; aU++) UU._lastColliderWorldVertices.push(gU.p.TransformCoordinates(this._positions[aU], uU))
+               for (let Bs = xs; Bs < fs; Bs++) ss._lastColliderWorldVertices.push(Gs.o.TransformCoordinates(this._positions[Bs], ds))
```

#### 359. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3427` → after: `L3427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3427) · [Before (L3427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3427)

```diff
-             return FU._collide(UU._trianglePlanes, UU._lastColliderWorldVertices, this.WpU(), UU.indexStart, UU.indexStart + UU.indexCount, UU.verticesStart, !!UU.pL(), this, this._shouldConvertRHS(), 7 === UU.pL()?.fillMode), this
+             return xs._collide(ss._trianglePlanes, ss._lastColliderWorldVertices, this.HGs(), ss.indexStart, ss.indexStart + ss.indexCount, ss.verticesStart, !!ss.MK(), this, this._shouldConvertRHS(), 7 === ss.MK()?.fillMode), this
```

#### 360. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3442-L3445` → after: `L3442-L3445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3442-L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3442-L3445) · [Before (L3442-L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3442-L3445)

```diff
-             if (!this.nD()._checkCollision(UU)) return this;
-             const uU = gU.m.Matrix[0],
-               FU = gU.m.Matrix[1];
-             return gU.e.ScalingToRef(1 / UU._radius.x, 1 / UU._radius.y, 1 / UU._radius.z, uU), this.worldMatrixFromCache.multiplyToRef(uU, FU), this._processCollisionsForSubMeshes(UU, FU), this
+             if (!this.A_()._checkCollision(ss)) return this;
+             const ds = Gs.k.Matrix[0],
+               xs = Gs.k.Matrix[1];
+             return Gs.d.ScalingToRef(1 / ss._radius.x, 1 / ss._radius.y, 1 / ss._radius.z, ds), this.worldMatrixFromCache.multiplyToRef(ds, xs), this._processCollisionsForSubMeshes(ss, xs), this
```

#### 361. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3454` → after: `L3454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3454) · [Before (L3454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3454)

```diff
-             const nU = new dU.b,
+             const Xs = new Es.c,
```

#### 362. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3457-L3460` → after: `L3457-L3460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3457-L3460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3457-L3460) · [Before (L3457-L3460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3457-L3460)

```diff
-               oU = this.nD();
-             if (!this.LJ) return nU;
-             if (!pU && (!UU.intersectsSphere(oU.KdU, AU) || !UU.intersectsBox(oU.boundingBox, AU))) return nU;
-             if (tU) return nU.hit = !pU, nU.pickedMesh = pU ? null : this, nU.distance = pU ? 0 : gU.p.Distance(UU.origin, oU.KdU.center), nU.subMeshId = 0, nU;
+               Ns = this.A_();
+             if (!this.KU) return Xs;
+             if (!Ys && (!ss.intersectsSphere(Ns.Irs, qs) || !ss.intersectsBox(Ns.boundingBox, qs))) return Xs;
+             if (fs) return Xs.hit = !Ys, Xs.pickedMesh = Ys ? null : this, Xs.distance = Ys ? 0 : Gs.o.Distance(ss.origin, Ns.Irs.center), Xs.subMeshId = 0, Xs;
```

#### 363. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3467` → after: `L3467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3467) · [Before (L3467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3467)

```diff
-               const UU = KU.data[gU].pL();
+               const ss = ws.data[Gs].MK();
```

#### 364. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3473` → after: `L3473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3473) · [Before (L3473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3473)

```diff
-             if (!LU) return nU.hit = !0, nU.pickedMesh = this, nU.distance = gU.p.Distance(UU.origin, oU.KdU.center), nU.subMeshId = -1, nU;
+             if (!Vs) return Xs.hit = !0, Xs.pickedMesh = this, Xs.distance = Gs.o.Distance(ss.origin, Ns.Irs.center), Xs.subMeshId = -1, Xs;
```

#### 365. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3477` → after: `L3477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3477) · [Before (L3477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3477)

```diff
-               const aU = tU.intersects(UU, this._positions, this.WpU(), uU, FU);
+               const Bs = fs.intersects(ss, this._positions, this.HGs(), ds, xs);
```

#### 366. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3482-L3486` → after: `L3482-L3486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3482-L3486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3482-L3486) · [Before (L3482-L3486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3482-L3486)

```diff
-                 FU = gU.m.tL[0],
-                 tU = gU.m.tL[1];
-               gU.p.TransformCoordinatesToRef(UU.origin, uU, FU), UU.direction.scaleToRef(WU.distance, tU);
-               const pU = gU.p.TransformNormal(tU, uU).addInPlace(FU);
-               return nU.hit = !0, nU.distance = gU.p.Distance(FU, pU), nU.pickedPoint = pU, nU.pickedMesh = this, nU.bu = WU.bu || 0, nU.bv = WU.bv || 0, nU.subMeshFaceId = WU.faceId, nU.faceId = WU.faceId + KU.data[WU._internalSubMeshId].indexStart / (-1 !== this.getClassName(). … [truncated]
+                 xs = Gs.k.kK[0],
+                 fs = Gs.k.kK[1];
+               Gs.o.TransformCoordinatesToRef(ss.origin, ds, xs), ss.direction.scaleToRef(Ks.distance, fs);
+               const Ys = Gs.o.TransformNormal(fs, ds).addInPlace(xs);
+               return Xs.hit = !0, Xs.distance = Gs.o.Distance(xs, Ys), Xs.pickedPoint = Ys, Xs.pickedMesh = this, Xs.bu = Ks.bu || 0, Xs.bv = Ks.bv || 0, Xs.subMeshFaceId = Ks.faceId, Xs.faceId = Ks.faceId + ws.data[Ks._internalSubMeshId].indexStart / (-1 !== this.getClassName(). … [truncated]
```

#### 367. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3495-L3497` → after: `L3495-L3497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3495-L3497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3495-L3497) · [Before (L3495-L3497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3495-L3497)

```diff
-             if (this.LJ)
-               for (; this.LJ.length;) this.LJ[0].dispose(UU);
-             else this.LJ = [];
+             if (this.KU)
+               for (; this.KU.length;) this.KU[0].dispose(ss);
+             else this.KU = [];
```

#### 368. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3502` → after: `L3502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3502) · [Before (L3502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3502)

```diff
-             const tU = this.vY();
+             const fs = this.x_();
```

#### 369. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3522-L3523` → after: `L3522-L3523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3522-L3523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3522-L3523) · [Before (L3522-L3523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3522-L3523)

```diff
-             const gU = tU.uL();
-             if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, gU.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), gU.wipeCaches(), tU.VY(this), this._parentContainer) {
+             const Gs = fs.IK();
+             if (null !== this._occlusionQuery && (this.isOcclusionQueryInProgress = !1, Gs.deleteQuery(this._occlusionQuery), this._occlusionQuery = null), Gs.wipeCaches(), fs.N_(this), this._parentContainer) {
```

#### 370. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3528` → after: `L3528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3528) · [Before (L3528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3528)

```diff
-               for (uU = 0; uU < tU.bJ.length; uU++) tU.bJ[uU].emitter === this && (tU.bJ[uU].dispose(), uU--);
+               for (ds = 0; ds < fs.pU.length; ds++) fs.pU[ds].emitter === this && (fs.pU[ds].dispose(), ds--);
```

#### 371. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3533-L3534` → after: `L3533-L3534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3533-L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3533-L3534) · [Before (L3533-L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3533-L3534)

```diff
-             UU.facetNormals || (UU.facetNormals = []), UU.facetPositions || (UU.facetPositions = []), UU.facetPartitioning || (UU.facetPartitioning = new Array), UU.facetNb = this.WpU().length / 3 | 0, UU.partitioningSubdivisions = UU.partitioningSubdivisions ? UU.partitioningSub … [truncated]
-             for (let uU = 0; uU < UU.facetNb; uU++) UU.facetNormals[uU] = gU.p.Zero(), UU.facetPositions[uU] = gU.p.Zero();
+             ss.facetNormals || (ss.facetNormals = []), ss.facetPositions || (ss.facetPositions = []), ss.facetPartitioning || (ss.facetPartitioning = new Array), ss.facetNb = this.HGs().length / 3 | 0, ss.partitioningSubdivisions = ss.partitioningSubdivisions ? ss.partitioningSub … [truncated]
+             for (let ds = 0; ds < ss.facetNb; ds++) ss.facetNormals[ds] = Gs.o.Zero(), ss.facetPositions[ds] = Gs.o.Zero();
```

#### 372. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3540-L3543` → after: `L3540-L3543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3540-L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3540-L3543) · [Before (L3540-L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3540-L3543)

```diff
-             const uU = this.getVerticesData(pU.n.PositionKind),
-               FU = this.WpU(),
-               tU = this.getVerticesData(pU.n.NormalKind)?.slice(),
-               aU = this.nD();
+             const ds = this.getVerticesData(Ys.l.PositionKind),
+               xs = this.HGs(),
+               fs = this.getVerticesData(Ys.l.NormalKind)?.slice(),
+               Bs = this.A_();
```

#### 373. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3558-L3559` → after: `L3558-L3559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3558-L3559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3558-L3559) · [Before (L3558-L3559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3558-L3559)

```diff
-                 const uU = this.vY().activeCamera;
-                 UU.facetDepthSortFrom = uU ? uU.position : gU.p.Zero()
+                 const ds = this.x_().activeCamera;
+                 ss.facetDepthSortFrom = ds ? ds.position : Gs.o.Zero()
```

#### 374. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3569` → after: `L3569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3569) · [Before (L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3569)

```diff
-               UU.invertedMatrix = gU.e.Identity(), UU.facetDepthSortOrigin = gU.p.Zero()
+               ss.invertedMatrix = Gs.d.Identity(), ss.facetDepthSortOrigin = Gs.o.Zero()
```

#### 375. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3571` → after: `L3571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3571) · [Before (L3571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3571)

```diff
-             UU.bbSize.x = aU.maximum.x - aU.minimum.x > vU.d ? aU.maximum.x - aU.minimum.x : vU.d, UU.bbSize.y = aU.maximum.y - aU.minimum.y > vU.d ? aU.maximum.y - aU.minimum.y : vU.d, UU.bbSize.z = aU.maximum.z - aU.minimum.z > vU.d ? aU.maximum.z - aU.minimum.z : vU.d;
+             ss.bbSize.x = Bs.maximum.x - Bs.minimum.x > us.b ? Bs.maximum.x - Bs.minimum.x : us.b, ss.bbSize.y = Bs.maximum.y - Bs.minimum.y > us.b ? Bs.maximum.y - Bs.minimum.y : us.b, ss.bbSize.z = Bs.maximum.z - Bs.minimum.z > us.b ? Bs.maximum.z - Bs.minimum.z : us.b;
```

#### 376. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3573` → after: `L3573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3573) · [Before (L3573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3573)

```diff
-             if (NU = NU > UU.bbSize.z ? NU : UU.bbSize.z, UU.subDiv.max = UU.partitioningSubdivisions, UU.subDiv.X = Math.floor(UU.subDiv.max * UU.bbSize.x / NU), UU.subDiv.Y = Math.floor(UU.subDiv.max * UU.bbSize.y / NU), UU.subDiv.Z = Math.floor(UU.subDiv.max * UU.bbSize.z / NU … [truncated]
+             if (rs = rs > ss.bbSize.z ? rs : ss.bbSize.z, ss.subDiv.max = ss.partitioningSubdivisions, ss.subDiv.X = Math.floor(ss.subDiv.max * ss.bbSize.x / rs), ss.subDiv.Y = Math.floor(ss.subDiv.max * ss.bbSize.y / rs), ss.subDiv.Z = Math.floor(ss.subDiv.max * ss.bbSize.z / rs … [truncated]
```

#### 377. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3597` → after: `L3597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3597) · [Before (L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3597)

```diff
-             const uU = gU.p.Zero();
+             const ds = Gs.o.Zero();
```

#### 378. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3603` → after: `L3603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3603) · [Before (L3603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3603)

```diff
-             return gU.p.TransformCoordinatesToRef(FU, tU, uU), this
+             return Gs.o.TransformCoordinatesToRef(xs, fs, ds), this
```

#### 379. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3606` → after: `L3606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3606) · [Before (L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3606)

```diff
-             const uU = gU.p.Zero();
+             const ds = Gs.o.Zero();
```

#### 380. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3611` → after: `L3611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3611) · [Before (L3611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3611)

```diff
-             return gU.p.TransformNormalToRef(FU, this.getWorldMatrix(), uU), this
+             return Gs.o.TransformNormalToRef(xs, this.getWorldMatrix(), ds), this
```

#### 381. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3614` → after: `L3614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3614) · [Before (L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3614)

```diff
-             const tU = this.nD(),
+             const fs = this.A_(),
```

#### 382. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3625` → after: `L3625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3625) · [Before (L3625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3625)

```diff
-               NU = gU.m.Matrix[5];
+               rs = Gs.k.Matrix[5];
```

#### 383. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3627-L3628` → after: `L3627-L3628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3627-L3628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3627-L3628) · [Before (L3627-L3628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3627-L3628)

```diff
-             const dU = gU.m.tL[8];
-             gU.p.TransformCoordinatesFromFloatsToRef(UU, uU, FU, NU, dU);
+             const Es = Gs.k.kK[8];
+             Gs.o.TransformCoordinatesFromFloatsToRef(ss, ds, xs, rs, Es);
```

#### 384. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3630` → after: `L3630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3630) · [Before (L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3630)

```diff
-             return tU && gU.p.TransformCoordinatesFromFloatsToRef(tU.x, tU.y, tU.z, nU, tU), AU
+             return fs && Gs.o.TransformCoordinatesFromFloatsToRef(fs.x, fs.y, fs.z, Xs, fs), qs
```

#### 385. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3655-L3656` → after: `L3655-L3656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3655-L3656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3655-L3656) · [Before (L3655-L3656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3655-L3656)

```diff
-             const uU = this.getVerticesData(pU.n.PositionKind),
-               FU = this.WpU();
+             const ds = this.getVerticesData(Ys.l.PositionKind),
+               xs = this.HGs();
```

#### 386. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3658-L3660` → after: `L3658-L3660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3658-L3660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3658-L3660) · [Before (L3658-L3660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3658-L3660)

```diff
-             return tU = this.isVerticesDataPresent(pU.n.NormalKind) ? this.getVerticesData(pU.n.NormalKind) : [], nU.e.ComputeNormals(uU, FU, tU, {
-               useRightHandedSystem: this.vY().useRightHandedSystem
-             }), this.setVerticesData(pU.n.NormalKind, tU, UU), this
+             return fs = this.isVerticesDataPresent(Ys.l.NormalKind) ? this.getVerticesData(Ys.l.NormalKind) : [], Xs.d.ComputeNormals(ds, xs, fs, {
+               useRightHandedSystem: this.x_().useRightHandedSystem
+             }), this.setVerticesData(Ys.l.NormalKind, fs, ss), this
```

#### 387. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3663` → after: `L3663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3663) · [Before (L3663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3663)

```diff
-             const UU = this.WpU();
+             const ss = this.HGs();
```

#### 388. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3667` → after: `L3667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3667) · [Before (L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3667)

```diff
-             } = await FU.e(704).then((() => FU(57627)));
+             } = await xs.e(704).then((() => xs(57443)));
```

#### 389. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3671-L3674` → after: `L3671-L3674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3671-L3674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3671-L3674) · [Before (L3671-L3674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3671-L3674)

```diff
-             uU || (uU = iU.c.Y);
-             const FU = gU.m.tL[0],
-               tU = gU.m.tL[1];
-             return gU.p.CrossToRef(uU, UU, tU), gU.p.CrossToRef(UU, tU, FU), this.rotationQuaternion ? gU.h.RotationQuaternionFromAxisToRef(FU, UU, tU, this.rotationQuaternion) : gU.p.RotationFromAxisToRef(FU, UU, tU, this.rotation), this
+             ds || (ds = gs.d.Y);
+             const xs = Gs.k.kK[0],
+               fs = Gs.k.kK[1];
+             return Gs.o.CrossToRef(ds, ss, fs), Gs.o.CrossToRef(ss, fs, xs), this.rotationQuaternion ? Gs.f.RotationQuaternionFromAxisToRef(xs, ss, fs, this.rotationQuaternion) : Gs.o.RotationFromAxisToRef(xs, ss, fs, this.rotation), this
```

#### 390. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3680` → after: `L3680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3680) · [Before (L3680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3680)

```diff
-             throw (0, eU.i)("EdgesRenderer")
+             throw (0, Fs.h)("EdgesRenderer")
```

#### 391. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3683` → after: `L3683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3683) · [Before (L3683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3683)

```diff
-             throw (0, eU.i)("EdgesRenderer")
+             throw (0, Fs.h)("EdgesRenderer")
```

#### 392. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3686` → after: `L3686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3686) · [Before (L3686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3686)

```diff
-             return this._scene.bJ.filter((UU => UU.emitter === this))
+             return this._scene.pU.filter((ss => ss.emitter === this))
```

#### 393. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3690` → after: `L3690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3690) · [Before (L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3690)

```diff
-           uU = [GU.i.filter((function() {
+           ds = [Rs.h.filter((function() {
```

#### 394. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3692` → after: `L3692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3692) · [Before (L3692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3692)

```diff
-           }))], (0, tU.j)(UU, null, uU, {
+           }))], (0, fs.h)(ss, null, ds, {
```

#### 395. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3713-L3714` → after: `L3713-L3714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3713-L3714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3713-L3714) · [Before (L3713-L3714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3713-L3714)

```diff
-       ZU || (ZU = !0, (0, hU.f)("BABYLON.AbstractMesh", SU))
-     }(KU = SU.prototype).createOrUpdateSubmeshesOctree ?? (KU.createOrUpdateSubmeshesOctree = (0, eU.g)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (xU = SU.prototype).getPhysicsImpostor ?? (xU.getPhysicsImpostor = (0, eU.g)("AbstractMesh", "getPhysicsImpostor")), (LU = SU … [truncated]
+       ys || (ys = !0, (0, bs.e)("BABYLON.AbstractMesh", Ts))
+     }(ws = Ts.prototype).createOrUpdateSubmeshesOctree ?? (ws.createOrUpdateSubmeshesOctree = (0, Fs.g)("AbstractMesh", "createOrUpdateSubmeshesOctree")), (Ls = Ts.prototype).getPhysicsImpostor ?? (Ls.getPhysicsImpostor = (0, Fs.g)("AbstractMesh", "getPhysicsImpostor")), (Vs = Ts … [truncated]
```

#### 396. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3716` → after: `L3716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3716) · [Before (L3716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3716)

```diff
-   44194: (UU, uU, FU) => {
+   44161: (ss, ds, xs) => {
```

#### 397. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3718` → after: `L3718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3718) · [Before (L3718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3718)

```diff
-       b: () => bU
+       e: () => is
```

#### 398. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3720-L3733` → after: `L3720-L3733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3720-L3733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3720-L3733) · [Before (L3720-L3733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3720-L3733)

```diff
-     var tU = FU(40401),
-       aU = FU(40516),
-       gU = FU(44188),
-       pU = FU(43903),
-       nU = FU(44068),
-       NU = FU(44199),
-       dU = FU(44078),
-       AU = FU(43859),
-       oU = FU(42047),
-       WU = FU(43797),
-       KU = FU(44086),
-       xU = FU(40425),
-       LU = FU(44207),
-       eU = FU(43825);
+     var fs = xs(40273),
+       Bs = xs(40390),
+       Gs = xs(44152),
+       Ys = xs(43867),
+       Xs = xs(44023),
+       rs = xs(44167),
+       Es = xs(44038),
+       qs = xs(43823),
+       Ns = xs(42004),
+       Ks = xs(43748),
+       ws = xs(44049),
+       Ls = xs(40293),
+       Vs = xs(44170),
+       Fs = xs(43784);
```

#### 399. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3739` → after: `L3739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3739) · [Before (L3739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3739)

```diff
-         this._boundingBias ? this._boundingBias.XM(UU) : this._boundingBias = UU.clone(), this._updateBoundingInfo(!0, null)
+         this._boundingBias ? this._boundingBias.Xk(ss) : this._boundingBias = ss.clone(), this._updateBoundingInfo(!0, null)
```

#### 400. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3742` → after: `L3742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3742) · [Before (L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3742)

```diff
-         const uU = new bU(bU.RandomId(), UU.vY());
+         const ds = new is(is.RandomId(), ss.x_());
```

#### 401. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3753-L3755` → after: `L3753-L3755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3753-L3755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3753-L3755) · [Before (L3753-L3755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3753-L3755)

```diff
-           minimum: new tU.p(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
-           maximum: new tU.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
-         }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = uU || xU.e.LastCreatedScene, this._scene && (this.id = UU, this.uniqueId = this._scene.getUniqueId(), this._engine = this._s … [truncated]
+           minimum: new fs.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
+           maximum: new fs.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE)
+         }, this._indexBufferIsUpdatable = !1, this._positionsCache = [], this._parentContainer = null, this.useBoundingInfoFromGeometry = !1, this._scene = ds || Ls.c.LastCreatedScene, this._scene && (this.id = ss, this.uniqueId = this._scene.getUniqueId(), this._engine = this._s … [truncated]
```

#### 402. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3789` → after: `L3789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3789) · [Before (L3789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3789)

```diff
-         const aU = new pU.n(this._engine, uU, UU, {
+         const Bs = new Ys.l(this._engine, ds, ss, {
```

#### 403. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3807` → after: `L3807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3807) · [Before (L3807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3807)

```diff
-         if (aU === pU.n.PositionKind) {
+         if (Bs === Ys.l.PositionKind) {
```

#### 404. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3809-L3810` → after: `L3809-L3810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3809-L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3809-L3810) · [Before (L3809-L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3809-L3810)

```diff
-           const FU = this._extend && this._extend.minimum || new tU.p(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
-             aU = this._extend && this._extend.maximum || new tU.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
+           const xs = this._extend && this._extend.minimum || new fs.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE),
+             Bs = this._extend && this._extend.maximum || new fs.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE);
```

#### 405. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3826` → after: `L3826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3826) · [Before (L3826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3826)

```diff
-         tU && (tU.update(uU), UU === pU.n.PositionKind && this._updateBoundingInfo(FU, uU), this._notifyUpdate(UU))
+         fs && (fs.update(ds), ss === Ys.l.PositionKind && this._updateBoundingInfo(xs, ds), this._notifyUpdate(ss))
```

#### 406. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3832-L3833` → after: `L3832-L3833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3832-L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3832-L3833) · [Before (L3832-L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3832-L3833)

```diff
-             uU.hasBoundingInfo ? uU.nD().reConstruct(this._extend.minimum, this._extend.maximum) : uU.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
-             const UU = uU.LJ;
+             ds.hasBoundingInfo ? ds.A_().reConstruct(this._extend.minimum, this._extend.maximum) : ds.buildBoundingInfo(this._extend.minimum, this._extend.maximum);
+             const ss = ds.KU;
```

#### 407. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3860` → after: `L3860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3860) · [Before (L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3860)

```diff
-         tU && (0, eU.g)(tU, FU.getSize(), FU.type, FU.byteOffset, FU.byteStride, FU.normalized, this._totalVertices, uU[UU])
+         fs && (0, Fs.h)(fs, xs.getSize(), xs.type, xs.byteOffset, xs.byteStride, xs.normalized, this._totalVertices, ds[ss])
```

#### 408. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3910` → after: `L3910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3910) · [Before (L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3910)

```diff
-       WpU(UU, uU) {
+       HGs(ss, ds) {
```

#### 409. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3940` → after: `L3940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3940) · [Before (L3940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3940)

```diff
-           if (!UU && (UU = this.getVerticesData(pU.n.PositionKind), !UU)) return;
+           if (!ss && (ss = this.getVerticesData(Ys.l.PositionKind), !ss)) return;
```

#### 410. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3947` → after: `L3947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3947) · [Before (L3947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3947)

```diff
-           FU._buffer.getBuffer() || FU.create(), uU === pU.n.PositionKind && (this._extend || this._updateExtend(), UU.buildBoundingInfo(this._extend.minimum, this._extend.maximum), UU._createGlobalSubMesh(UU.isUnIndexed), UU._updateBoundingInfo())
+           xs._buffer.getBuffer() || xs.create(), ds === Ys.l.PositionKind && (this._extend || this._updateExtend(), ss.buildBoundingInfo(this._extend.minimum, this._extend.maximum), ss._createGlobalSubMesh(ss.isUnIndexed), ss._updateBoundingInfo())
```

#### 411. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3968` → after: `L3968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3968) · [Before (L3968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3968)

```diff
-             UU.removePendingData(this), UU.uZ || oU.c.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${FU}`)
+             ss.removePendingData(this), ss.vy || Ns.d.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${xs}`)
```

#### 412. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3973` → after: `L3973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3973) · [Before (L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3973)

```diff
-         const UU = this.WpU(!1);
+         const ss = this.HGs(!1);
```

#### 413. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3981` → after: `L3981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3981) · [Before (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3981)

```diff
-         const uU = this.getVerticesData(pU.n.PositionKind, !1);
+         const ds = this.getVerticesData(Ys.l.PositionKind, !1);
```

#### 414. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3984` → after: `L3984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3984) · [Before (L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3984)

```diff
-           this.setVerticesData(pU.n.PositionKind, uU, !1)
+           this.setVerticesData(Ys.l.PositionKind, ds, !1)
```

#### 415. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3986` → after: `L3986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3986) · [Before (L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3986)

```diff
-         const FU = this.getVerticesData(pU.n.NormalKind, !1);
+         const xs = this.getVerticesData(Ys.l.NormalKind, !1);
```

#### 416. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3989` → after: `L3989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3989) · [Before (L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3989)

```diff
-           this.setVerticesData(pU.n.NormalKind, FU, !1)
+           this.setVerticesData(Ys.l.NormalKind, xs, !1)
```

#### 417. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3997` → after: `L3997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3997) · [Before (L3997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3997)

```diff
-         const UU = this.getVerticesData(pU.n.PositionKind);
+         const ss = this.getVerticesData(Ys.l.PositionKind);
```

#### 418. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L3999` → after: `L3999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R3999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L3999) · [Before (L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L3999)

```diff
-         for (let uU = 3 * this._positionsCache.length, FU = this._positionsCache.length; uU < UU.length; uU += 3, ++FU) this._positionsCache[FU] = tU.p.FromArray(UU, uU);
+         for (let ds = 3 * this._positionsCache.length, xs = this._positionsCache.length; ds < ss.length; ds += 3, ++xs) this._positionsCache[xs] = fs.o.FromArray(ss, ds);
```

#### 419. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4030` → after: `L4030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4030) · [Before (L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4030)

```diff
-           FU = this.WpU(void 0, !0);
+           xs = this.HGs(void 0, !0);
```

#### 420. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4051-L4052` → after: `L4051-L4052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4051-L4052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4051-L4052) · [Before (L4051-L4052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4051-L4052)

```diff
-           const KU = (0, eU.x)(FU, nU, NU, dU, AU, WU, !0),
-             xU = new pU.n(this._engine, KU, tU, {
+           const ws = (0, Fs.u)(xs, Xs, rs, Es, qs, Ks, !0),
+             Ls = new Ys.l(this._engine, ws, fs, {
```

#### 421. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4070` → after: `L4070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4070) · [Before (L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4070)

```diff
-         return UU.id = this.id, UU.uniqueId = this.uniqueId, UU.updatable = this._updatable, WU.d && WU.d.HasTags(this) && (UU.tags = WU.d.GetTags(this)), UU
+         return ss.id = this.id, ss.uniqueId = this.uniqueId, ss.updatable = this._updatable, Ks.c && Ks.c.HasTags(this) && (ss.tags = Ks.c.GetTags(this)), ss
```

#### 422. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4073` → after: `L4073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4073) · [Before (L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4073)

```diff
-         return Array.isArray(UU) ? UU : Array.prototype.slice.call(UU)
+         return Array.isArray(ss) ? ss : Array.prototype.slice.call(ss)
```

#### 423. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4081` → after: `L4081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4081) · [Before (L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4081)

```diff
-         return this.isVerticesDataPresent(pU.n.PositionKind) && (UU.positions = this._toNumberArray(this.getVerticesData(pU.n.PositionKind)), this.isVertexBufferUpdatable(pU.n.PositionKind) && (UU.positionsUpdatable = !0)), this.isVerticesDataPresent(pU.n.NormalKind) && (UU.norma … [truncated]
+         return this.isVerticesDataPresent(Ys.l.PositionKind) && (ss.positions = this._toNumberArray(this.getVerticesData(Ys.l.PositionKind)), this.isVertexBufferUpdatable(Ys.l.PositionKind) && (ss.positionsUpdatable = !0)), this.isVerticesDataPresent(Ys.l.NormalKind) && (ss.norma … [truncated]
```

#### 424. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4088` → after: `L4088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4088) · [Before (L4088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4088)

```diff
-         return AU.i.RandomId()
+         return qs.f.RandomId()
```

#### 425. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4096` → after: `L4096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4096) · [Before (L4096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4096)

```diff
-         const FU = uU.vY(),
+         const xs = ds.x_(),
```

#### 426. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4106` → after: `L4106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4106) · [Before (L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4106)

```diff
-             uU.setVerticesData(pU.n.PositionKind, tU, !1)
+             ds.setVerticesData(Ys.l.PositionKind, fs, !1)
```

#### 427. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4110` → after: `L4110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4110) · [Before (L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4110)

```diff
-             uU.setVerticesData(pU.n.NormalKind, tU, !1)
+             ds.setVerticesData(Ys.l.NormalKind, fs, !1)
```

#### 428. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4114` → after: `L4114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4114) · [Before (L4114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4114)

```diff
-             uU.setVerticesData(pU.n.TangentKind, tU, !1)
+             ds.setVerticesData(Ys.l.TangentKind, fs, !1)
```

#### 429. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4118` → after: `L4118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4118) · [Before (L4118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4118)

```diff
-             if (LU.d)
+             if (Vs.b)
```

#### 430. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4120` → after: `L4120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4120) · [Before (L4120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4120)

```diff
-             uU.setVerticesData(pU.n.UVKind, tU, !1)
+             ds.setVerticesData(Ys.l.UVKind, fs, !1)
```

#### 431. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4124` → after: `L4124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4124) · [Before (L4124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4124)

```diff
-             if (LU.d)
+             if (Vs.b)
```

#### 432. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4126` → after: `L4126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4126) · [Before (L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4126)

```diff
-             uU.setVerticesData(pU.n.UV2Kind, tU, !1)
+             ds.setVerticesData(Ys.l.UV2Kind, fs, !1)
```

#### 433. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4130` → after: `L4130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4130) · [Before (L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4130)

```diff
-             if (LU.d)
+             if (Vs.b)
```

#### 434. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4132` → after: `L4132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4132) · [Before (L4132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4132)

```diff
-             uU.setVerticesData(pU.n.UV3Kind, tU, !1)
+             ds.setVerticesData(Ys.l.UV3Kind, fs, !1)
```

#### 435. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4136` → after: `L4136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4136) · [Before (L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4136)

```diff
-             if (LU.d)
+             if (Vs.b)
```

#### 436. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4138` → after: `L4138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4138) · [Before (L4138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4138)

```diff
-             uU.setVerticesData(pU.n.UV4Kind, tU, !1)
+             ds.setVerticesData(Ys.l.UV4Kind, fs, !1)
```

#### 437. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4142` → after: `L4142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4142) · [Before (L4142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4142)

```diff
-             if (LU.d)
+             if (Vs.b)
```

#### 438. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4144` → after: `L4144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4144) · [Before (L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4144)

```diff
-             uU.setVerticesData(pU.n.UV5Kind, tU, !1)
+             ds.setVerticesData(Ys.l.UV5Kind, fs, !1)
```

#### 439. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4148` → after: `L4148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4148) · [Before (L4148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4148)

```diff
-             if (LU.d)
+             if (Vs.b)
```

#### 440. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4150` → after: `L4150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4150) · [Before (L4150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4150)

```diff
-             uU.setVerticesData(pU.n.UV6Kind, tU, !1)
+             ds.setVerticesData(Ys.l.UV6Kind, fs, !1)
```

#### 441. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4154` → after: `L4154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4154) · [Before (L4154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4154)

```diff
-             uU.setVerticesData(pU.n.ColorKind, tU, !1, FU.colorsAttrDesc.stride)
+             ds.setVerticesData(Ys.l.ColorKind, fs, !1, xs.colorsAttrDesc.stride)
```

#### 442. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4163` → after: `L4163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4163) · [Before (L4163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4163)

```diff
-             uU.setVerticesData(pU.n.MatricesIndicesKind, aU, !1)
+             ds.setVerticesData(Ys.l.MatricesIndicesKind, Bs, !1)
```

#### 443. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4172` → after: `L4172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4172) · [Before (L4172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4172)

```diff
-             uU.setVerticesData(pU.n.MatricesIndicesExtraKind, aU, !1)
+             ds.setVerticesData(Ys.l.MatricesIndicesExtraKind, Bs, !1)
```

#### 444. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4176` → after: `L4176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4176) · [Before (L4176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4176)

```diff
-             uU.setVerticesData(pU.n.MatricesWeightsKind, tU, !1)
+             ds.setVerticesData(Ys.l.MatricesWeightsKind, fs, !1)
```

#### 445. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4184` → after: `L4184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4184) · [Before (L4184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4184)

```diff
-             uU.LJ = [];
+             ds.KU = [];
```

#### 446. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4191` → after: `L4191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4191) · [Before (L4191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4191)

```diff
-               nU.e.AddToMesh(FU, aU, gU, pU, NU, uU)
+               Xs.c.AddToMesh(xs, Bs, Gs, Ys, rs, ds)
```

#### 447. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4195-L4196` → after: `L4195-L4196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4195-L4196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4195-L4196) · [Before (L4195-L4196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4195-L4196)

```diff
-           if (uU.setVerticesData(pU.n.PositionKind, UU.positions, UU.positions._updatable || UU.positionsUpdatable), uU.setVerticesData(pU.n.NormalKind, UU.normals, UU.normals._updatable || UU.normalsUpdatable), UU.tangents && uU.setVerticesData(pU.n.TangentKind, UU.tangents, UU. … [truncated]
-             if (UU.matricesIndices._isExpanded || UU.matricesIndicesExpanded) delete UU.matricesIndices._isExpanded, delete UU.matricesIndicesExpanded, uU.setVerticesData(pU.n.MatricesIndicesKind, UU.matricesIndices, UU.matricesIndices._updatable || UU.matricesIndicesUpdatable);
+           if (ds.setVerticesData(Ys.l.PositionKind, ss.positions, ss.positions._updatable || ss.positionsUpdatable), ds.setVerticesData(Ys.l.NormalKind, ss.normals, ss.normals._updatable || ss.normalsUpdatable), ss.tangents && ds.setVerticesData(Ys.l.TangentKind, ss.tangents, ss. … [truncated]
+             if (ss.matricesIndices._isExpanded || ss.matricesIndicesExpanded) delete ss.matricesIndices._isExpanded, delete ss.matricesIndicesExpanded, ds.setVerticesData(Ys.l.MatricesIndicesKind, ss.matricesIndices, ss.matricesIndices._updatable || ss.matricesIndicesUpdatable);
```

#### 448. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4203` → after: `L4203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4203) · [Before (L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4203)

```diff
-               uU.setVerticesData(pU.n.MatricesIndicesKind, FU, UU.matricesIndices._updatable || UU.matricesIndicesUpdatable)
+               ds.setVerticesData(Ys.l.MatricesIndicesKind, xs, ss.matricesIndices._updatable || ss.matricesIndicesUpdatable)
```

#### 449. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4205` → after: `L4205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4205) · [Before (L4205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4205)

```diff
-             if (UU.matricesIndicesExtraExpanded || UU.matricesIndicesExtra._isExpanded) delete UU.matricesIndices._isExpanded, delete UU.matricesIndicesExtraExpanded, uU.setVerticesData(pU.n.MatricesIndicesExtraKind, UU.matricesIndicesExtra, UU.matricesIndicesExtra._updatable ||  … [truncated]
+             if (ss.matricesIndicesExtraExpanded || ss.matricesIndicesExtra._isExpanded) delete ss.matricesIndices._isExpanded, delete ss.matricesIndicesExtraExpanded, ds.setVerticesData(Ys.l.MatricesIndicesExtraKind, ss.matricesIndicesExtra, ss.matricesIndicesExtra._updatable ||  … [truncated]
```

#### 450. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4212-L4213` → after: `L4212-L4213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4212-L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4212-L4213) · [Before (L4212-L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4212-L4213)

```diff
-               uU.setVerticesData(pU.n.MatricesIndicesExtraKind, FU, UU.matricesIndicesExtra._updatable || UU.matricesIndicesExtraUpdatable)
-             } UU.matricesWeights && (bU._CleanMatricesWeights(UU, uU), uU.setVerticesData(pU.n.MatricesWeightsKind, UU.matricesWeights, UU.matricesWeights._updatable)), UU.matricesWeightsExtra && uU.setVerticesData(pU.n.MatricesWeightsExtraKind, UU.matricesWeightsExtra, UU.matric … [truncated]
+               ds.setVerticesData(Ys.l.MatricesIndicesExtraKind, xs, ss.matricesIndicesExtra._updatable || ss.matricesIndicesExtraUpdatable)
+             } ss.matricesWeights && (is._CleanMatricesWeights(ss, ds), ds.setVerticesData(Ys.l.MatricesWeightsKind, ss.matricesWeights, ss.matricesWeights._updatable)), ss.matricesWeightsExtra && ds.setVerticesData(Ys.l.MatricesWeightsExtraKind, ss.matricesWeightsExtra, ss.matric … [truncated]
```

#### 451. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4215-L4219` → after: `L4215-L4219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4215-L4219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4215-L4219) · [Before (L4215-L4219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4215-L4219)

```diff
-         if (UU.LJ) {
-           uU.LJ = [];
-           for (let FU = 0; FU < UU.LJ.length; FU++) {
-             const tU = UU.LJ[FU];
-             nU.e.AddToMesh(tU.materialIndex, tU.verticesStart, tU.verticesCount, tU.indexStart, tU.indexCount, uU)
+         if (ss.KU) {
+           ds.KU = [];
+           for (let xs = 0; xs < ss.KU.length; xs++) {
+             const fs = ss.KU[xs];
+             Xs.c.AddToMesh(fs.materialIndex, fs.verticesStart, fs.verticesCount, fs.indexStart, fs.indexCount, ds)
```

#### 452. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4226` → after: `L4226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4226) · [Before (L4226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4226)

```diff
-         if (!NU.c.CleanBoneMatrixWeights) return;
+         if (!rs.d.CleanBoneMatrixWeights) return;
```

#### 453. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4230` → after: `L4230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4230) · [Before (L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4230)

```diff
-           const FU = uU.vY().getLastSkeletonById(UU.skeletonId);
+           const xs = ds.x_().getLastSkeletonById(ss.skeletonId);
```

#### 454. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4234-L4235` → after: `L4234-L4235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4234-L4235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4234-L4235) · [Before (L4234-L4235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4234-L4235)

```diff
-         const aU = uU.getVerticesData(pU.n.MatricesIndicesKind),
-           gU = uU.getVerticesData(pU.n.MatricesIndicesExtraKind),
+         const Bs = ds.getVerticesData(Ys.l.MatricesIndicesKind),
+           Gs = ds.getVerticesData(Ys.l.MatricesIndicesExtraKind),
```

#### 455. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4259` → after: `L4259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4259) · [Before (L4259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4259)

```diff
-         uU.setVerticesData(pU.n.MatricesIndicesKind, aU), UU.matricesWeightsExtra && uU.setVerticesData(pU.n.MatricesIndicesExtraKind, gU)
+         ds.setVerticesData(Ys.l.MatricesIndicesKind, Bs), ss.matricesWeightsExtra && ds.setVerticesData(Ys.l.MatricesIndicesExtraKind, Gs)
```

#### 456. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4263` → after: `L4263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4263) · [Before (L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4263)

```diff
-         return aU._loadedUniqueId = UU.uniqueId, WU.d && WU.d.AddTagsTo(aU, UU.tags), UU.delayLoadingFile ? (aU.delayLoadState = 4, aU.delayLoadingFile = FU + UU.delayLoadingFile, aU._boundingInfo = new dU.e(tU.p.FromArray(UU.boundingBoxMinimum), tU.p.FromArray(UU.boundingBoxMaxi … [truncated]
+         return Bs._loadedUniqueId = ss.uniqueId, Ks.c && Ks.c.AddTagsTo(Bs, ss.tags), ss.delayLoadingFile ? (Bs.delayLoadState = 4, Bs.delayLoadingFile = xs + ss.delayLoadingFile, Bs._boundingInfo = new Es.e(fs.o.FromArray(ss.boundingBoxMinimum), fs.o.FromArray(ss.boundingBoxMaxi … [truncated]
```

#### 457. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4267` → after: `L4267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4267) · [Before (L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4267)

```diff
-   44247: (UU, uU, FU) => {
+   44213: (ss, ds, xs) => {
```

#### 458. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4269-L4270` → after: `L4269-L4270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4269-L4270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4269-L4270) · [Before (L4269-L4270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4269-L4270)

```diff
-       e: () => oU,
-       g: () => xU
+       b: () => Ns,
+       e: () => Ls
```

#### 459. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4272-L4274` → after: `L4272-L4276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4272-L4276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4272-L4276) · [Before (L4272-L4274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4272-L4274)

```diff
-     var tU = FU(40401),
-       aU = FU(42047),
-       gU = FU(44211),
+     var fs = xs(40273),
+       Bs = xs(42004),
+       Gs = xs(44178),
+       Ys = xs(44140),
+       Xs = xs(42002),
```

#### 460. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4276-L4280` → after: `L4278-L4280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4278-L4280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4278-L4280) · [Before (L4276-L4280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4276-L4280)

```diff
-       nU = FU(42042),
-       NU = FU(44219),
-       dU = FU(43903),
-       AU = FU(40440);
-     class oU extends gU.d {
+       Es = xs(43867),
+       qs = xs(40317);
+     class Ns extends Gs.c {
```

#### 461. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4282` → after: `L4282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4282) · [Before (L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4282)

```diff
-         super(UU, uU.vY()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, uU.hFU(this), this._sourceMesh = uU, this._unIndexed = uU._unIndexed, this.position.XM(uU.position), this.rotation.XM(uU.rotation), this.Qo.XM(uU.Qo), uU.rotationQuaternion && (this … [truncated]
+         super(ss, ds.x_()), this._indexInSourceMeshInstanceArray = -1, this._distanceToCamera = 0, ds.oxs(this), this._sourceMesh = ds, this._unIndexed = ds._unIndexed, this.position.Xk(ds.position), this.rotation.Xk(ds.rotation), this.yE.Xk(ds.yE), ds.rotationQuaternion && (this … [truncated]
```

#### 462. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4286` → after: `L4286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4286) · [Before (L4286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4286)

```diff
-           const UU = uU.nD();
+           const ss = ds.A_();
```

#### 463. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4304` → after: `L4304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4304) · [Before (L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4304)

```diff
-         this._sourceMesh?.receiveShadows !== UU && aU.c.Warn("Setting receiveShadows on an instanced mesh has no effect")
+         this._sourceMesh?.receiveShadows !== ss && Bs.d.Warn("Setting receiveShadows on an instanced mesh has no effect")
```

#### 464. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4310` → after: `L4310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4310) · [Before (L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4310)

```diff
-         this._sourceMesh?.material !== UU && aU.c.Warn("Setting material on an instanced mesh has no effect")
+         this._sourceMesh?.material !== ss && Bs.d.Warn("Setting material on an instanced mesh has no effect")
```

#### 465. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4316` → after: `L4316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4316) · [Before (L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4316)

```diff
-         this._sourceMesh?.visibility !== UU && aU.c.Warn("Setting visibility on an instanced mesh has no effect")
+         this._sourceMesh?.visibility !== ss && Bs.d.Warn("Setting visibility on an instanced mesh has no effect")
```

#### 466. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4322` → after: `L4322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4322) · [Before (L4322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4322)

```diff
-         this._sourceMesh?.skeleton !== UU && aU.c.Warn("Setting skeleton on an instanced mesh has no effect")
+         this._sourceMesh?.skeleton !== ss && Bs.d.Warn("Setting skeleton on an instanced mesh has no effect")
```

#### 467. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4328` → after: `L4328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4328) · [Before (L4328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4328)

```diff
-         this._sourceMesh && UU !== this._sourceMesh.renderingGroupId && aU.c.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
+         this._sourceMesh && ss !== this._sourceMesh.renderingGroupId && Bs.d.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")
```

#### 468. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4334` → after: `L4334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4334) · [Before (L4334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4334)

```diff
-         this._sourceMesh && UU !== this._sourceMesh.meshBlendingTag && aU.c.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
+         this._sourceMesh && ss !== this._sourceMesh.meshBlendingTag && Bs.d.Warn("Setting meshBlendingTag on an instanced mesh has no effect")
```

#### 469. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4342` → after: `L4342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4342) · [Before (L4342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4342)

```diff
-       get rdU() {
+       get VEs() {
```

#### 470. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4365` → after: `L4365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4365) · [Before (L4365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4365)

```diff
-         return this.rdU && this.rdU.setVerticesData(UU, uU, FU, tU), this.rdU
+         return this.VEs && this.VEs.setVerticesData(ss, ds, xs, fs), this.VEs
```

#### 471. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4368` → after: `L4368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4368) · [Before (L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4368)

```diff
-         return this.rdU && this.rdU.updateVerticesData(UU, uU, FU, tU), this.rdU
+         return this.VEs && this.VEs.updateVerticesData(ss, ds, xs, fs), this.VEs
```

#### 472. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4372` → after: `L4372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4372) · [Before (L4372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4372)

```diff
-         return this.rdU && this.rdU.setIndices(UU, uU), this.rdU
+         return this.VEs && this.VEs.setIndices(ss, ds), this.VEs
```

#### 473. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4377-L4378` → after: `L4377-L4378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4377-L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4377-L4378) · [Before (L4377-L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4377-L4378)

```diff
-       WpU() {
-         return this._sourceMesh.WpU()
+       HGs() {
+         return this._sourceMesh.HGs()
```

#### 474. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4386-L4387` → after: `L4386-L4387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4386-L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4386-L4387) · [Before (L4386-L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4386-L4387)

```diff
-         if (this.hasBoundingInfo && this.nD().isLocked) return this;
-         UU = "object" === typeof uU ? uU : {
+         if (this.hasBoundingInfo && this.A_().isLocked) return this;
+         ss = "object" === typeof ds ? ds : {
```

#### 475. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4392` → after: `L4392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4392) · [Before (L4392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4392)

```diff
-         return this._refreshBoundingInfo(this._sourceMesh._getData(UU, null, dU.n.PositionKind), tU), this
+         return this._refreshBoundingInfo(this._sourceMesh._getData(ss, null, Es.l.PositionKind), fs), this
```

#### 476. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4398` → after: `L4398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4398) · [Before (L4398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4398)

```diff
-         if (super._activate(UU, uU), this._sourceMesh.LJ || aU.c.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
+         if (super._activate(ss, ds), this._sourceMesh.KU || Bs.d.Warn("Instances should only be created for meshes with geometry."), this._currentLOD) {
```

#### 477. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4410-L4411` → after: `L4410-L4411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4410-L4411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4410-L4411) · [Before (L4410-L4411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4410-L4411)

```diff
-         if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== NU.e.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
-           this._billboardWorldMatrix || (this._billboardWorldMatrix = new tU.e);
+         if (this._currentLOD && this._currentLOD !== this._sourceMesh && this._currentLOD.billboardMode !== rs.d.BILLBOARDMODE_NONE && this._currentLOD._masterMesh !== this) {
+           this._billboardWorldMatrix || (this._billboardWorldMatrix = new fs.d);
```

#### 478. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4413` → after: `L4413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4413) · [Before (L4413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4413)

```diff
-           return this._currentLOD._masterMesh = this, tU.m.tL[7].XM(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.XM(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.XM(tU.m.tL[7]), this._currentLOD._masterMesh = … [truncated]
+           return this._currentLOD._masterMesh = this, fs.k.kK[7].Xk(this._currentLOD.position), this._currentLOD.position.set(0, 0, 0), this._billboardWorldMatrix.Xk(this._currentLOD.computeWorldMatrix(!0)), this._currentLOD.position.Xk(fs.k.kK[7]), this._currentLOD._masterMesh = … [truncated]
```

#### 479. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4422` → after: `L4422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4422) · [Before (L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4422)

```diff
-         const uU = this.rdU.getLODLevels();
+         const ds = this.VEs.getLODLevels();
```

#### 480. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4424-L4426` → after: `L4424-L4426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4424-L4426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4424-L4426) · [Before (L4424-L4426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4424-L4426)

```diff
-           const uU = this.nD();
-           this._currentLOD = this.rdU.getLOD(UU, uU.KdU)
-         } else this._currentLOD = this.rdU;
+           const ds = this.A_();
+           this._currentLOD = this.VEs.getLOD(ss, ds.Irs)
+         } else this._currentLOD = this.VEs;
```

#### 481. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4430` → after: `L4430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4430) · [Before (L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4430)

```diff
-         return this.rdU._preActivateForIntermediateRendering(UU)
+         return this.VEs._preActivateForIntermediateRendering(ss)
```

#### 482. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4433-L4434` → after: `L4433-L4434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4433-L4434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4433-L4434) · [Before (L4433-L4434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4433-L4434)

```diff
-         if (this.releaseSubMeshes(), this._sourceMesh.LJ)
-           for (let UU = 0; UU < this._sourceMesh.LJ.length; UU++) this._sourceMesh.LJ[UU].clone(this, this._sourceMesh);
+         if (this.releaseSubMeshes(), this._sourceMesh.KU)
+           for (let ss = 0; ss < this._sourceMesh.KU.length; ss++) this._sourceMesh.KU[ss].clone(this, this._sourceMesh);
```

#### 483. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4441` → after: `L4441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4441) · [Before (L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4441)

```diff
-         return this.hasBoundingInfo ? this.nD().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
+         return this.hasBoundingInfo ? this.A_().update(this.worldMatrixFromCache) : this.buildBoundingInfo(this.absolutePosition, this.absolutePosition, this.worldMatrixFromCache), this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache), this
```

#### 484. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4447-L4449` → after: `L4447-L4449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4447-L4449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4447-L4449) · [Before (L4447-L4449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4447-L4449)

```diff
-         if (nU.e.DeepCopy(this, tU, ["name", "LJ", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "rdU", "JY", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "QdU", "collider", "edgesRenderer", "forward", "up", "right", "a … [truncated]
-           for (let aU = 0; aU < this.vY().meshes.length; aU++) {
-             const UU = this.vY().meshes[aU];
+         if (Xs.b.DeepCopy(this, fs, ["name", "KU", "uniqueId", "parent", "lightSources", "receiveShadows", "material", "visibility", "skeleton", "VEs", "J_", "facetNb", "isFacetDataEnabled", "isBlocked", "useBones", "LEs", "collider", "edgesRenderer", "forward", "up", "right", "a … [truncated]
+           for (let Bs = 0; Bs < this.x_().meshes.length; Bs++) {
+             const ss = this.x_().meshes[Bs];
```

#### 485. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4456` → after: `L4456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4456) · [Before (L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4456)

```diff
-         this._sourceMesh.yFU(this), super.dispose(UU, uU)
+         this._sourceMesh.Ixs(this), super.dispose(ss, ds)
```

#### 486. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4482` → after: `L4482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4482) · [Before (L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4482)

```diff
-       WU || (WU = !0, pU.e._instancedMeshFactory = (UU, uU) => {
+       Ks || (Ks = !0, Ys.b._instancedMeshFactory = (ss, ds) => {
```

#### 487. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4484-L4486` → after: `L4484-L4486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4484-L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4484-L4486) · [Before (L4484-L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4484-L4486)

```diff
-         if (uU.pD) {
-           FU.pD = {};
-           for (const UU in uU.pD) FU.pD[UU] = uU.pD[UU]
+         if (ds.y_) {
+           xs.y_ = {};
+           for (const ss in ds.y_) xs.y_[ss] = ds.y_[ss]
```

#### 488. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4489-L4492` → after: `L4489-L4492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4489-L4492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4489-L4492) · [Before (L4489-L4492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4489-L4492)

```diff
-       }, pU.e.prototype.VV = function(UU, uU) {
-         if (!this.pD) {
-           this.pD = {};
-           for (const UU of this.instances) UU.pD = {}
+       }, Ys.b.prototype.T_ = function(ss, ds) {
+         if (!this.y_) {
+           this.y_ = {};
+           for (const ss of this.instances) ss.y_ = {}
```

#### 489. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4499-L4500` → after: `L4499-L4500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4499-L4500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4499-L4500) · [Before (L4499-L4500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4499-L4500)

```diff
-           vertexArrayObjects: this.uL().getCaps().vertexArrayObject ? {} : void 0
-         }), this.pD[UU] = null, this._userInstancedBuffersStorage.strides[UU] = uU;
+           vertexArrayObjects: this.IK().getCaps().vertexArrayObject ? {} : void 0
+         }), this.y_[ss] = null, this._userInstancedBuffersStorage.strides[ss] = ds;
```

#### 490. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4507` → after: `L4507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4507) · [Before (L4507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4507)

```diff
-         for (const tU of this.instances) tU.pD[UU] = null;
+         for (const fs of this.instances) fs.y_[ss] = null;
```

#### 491. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4509` → after: `L4509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4509) · [Before (L4509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4509)

```diff
-       }, pU.e.prototype._processInstancedBuffers = function(UU, uU) {
+       }, Ys.b.prototype._processInstancedBuffers = function(ss, ds) {
```

#### 492. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4524-L4525` → after: `L4524-L4525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4524-L4525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4524-L4525) · [Before (L4524-L4525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4524-L4525)

```diff
-         uU && (KU(this.pD, nU, NU, pU, AU), AU += tU);
-         for (let dU = 0; dU < aU; dU++) KU(UU[dU].pD, nU, NU, pU, AU), AU += tU;
+         ds && (ws(this.y_, Xs, rs, Ys, qs), qs += fs);
+         for (let Es = 0; Es < Bs; Es++) ws(ss[Es].y_, Xs, rs, Ys, qs), qs += fs;
```

#### 493. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4534` → after: `L4534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4534) · [Before (L4534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4534)

```diff
-         const eU = new dU.d(this.uL(), pU, !0, tU, !1, !0);
+         const Fs = new Es.c(this.IK(), Ys, !0, fs, !1, !0);
```

#### 494. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4544` → after: `L4544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4544) · [Before (L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4544)

```diff
-       }, pU.e.prototype._invalidateInstanceVertexArrayObject = function() {
+       }, Ys.b.prototype._invalidateInstanceVertexArrayObject = function() {
```

#### 495. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4546` → after: `L4546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4546) · [Before (L4546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4546)

```diff
-           for (const UU in this._userInstancedBuffersStorage.vertexArrayObjects) this.uL().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[UU]);
+           for (const ss in this._userInstancedBuffersStorage.vertexArrayObjects) this.IK().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[ss]);
```

#### 496. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4549` → after: `L4549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4549) · [Before (L4549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4549)

```diff
-       }, pU.e.prototype._disposeInstanceSpecificData = function() {
+       }, Ys.b.prototype._disposeInstanceSpecificData = function() {
```

#### 497. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4552` → after: `L4552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4552) · [Before (L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4552)

```diff
-         for (const uU in this.pD) this._userInstancedBuffersStorage.vertexBuffers[uU] && this._userInstancedBuffersStorage.vertexBuffers[uU].dispose();
+         for (const ds in this.y_) this._userInstancedBuffersStorage.vertexBuffers[ds] && this._userInstancedBuffersStorage.vertexBuffers[ds].dispose();
```

#### 498. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4558-L4559` → after: `L4558-L4559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4558-L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4558-L4559) · [Before (L4558-L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4558-L4559)

```diff
-         this._invalidateInstanceVertexArrayObject(), this.pD = {}
-       }, (0, AU.f)("BABYLON.InstancedMesh", oU))
+         this._invalidateInstanceVertexArrayObject(), this.y_ = {}
+       }, (0, qs.e)("BABYLON.InstancedMesh", Ns))
```

#### 499. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4562` → after: `L4562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4562) · [Before (L4562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4562)

```diff
-   44183: (UU, uU, FU) => {
+   44140: (ss, ds, xs) => {
```

#### 500. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4564-L4566` → after: `L4564-L4566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4564-L4566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4564-L4566) · [Before (L4564-L4566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4564-L4566)

```diff
-       e: () => YU,
-       h: () => DU,
-       i: () => fU
+       b: () => Ds,
+       d: () => jj,
+       g: () => Qs
```

#### 501. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4568-L4591` → after: `L4568-L4591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4568-L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4568-L4591) · [Before (L4568-L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4568-L4591)

```diff
-     var tU, aU, gU, pU, nU, NU, dU, AU, oU, WU, KU, xU, LU, eU, bU = FU(40427),
-       qU = FU(43859),
-       CU = FU(43811),
-       vU = FU(42042),
-       iU = FU(43797),
-       sU = FU(44185),
-       GU = FU(43972),
-       PU = FU(40401),
-       hU = FU(40516),
-       EU = FU(43979),
-       yU = FU(43903),
-       cU = FU(44188),
-       zU = FU(44194),
-       JU = FU(44211),
-       SU = FU(44068),
-       ZU = FU(44063),
- ... (8 more removed lines; see GitHub link above)
+     var fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns, Ks, ws, Ls, Vs, Fs, is = xs(40298),
+       Os = xs(43823),
+       ps = xs(43763),
+       us = xs(42002),
+       gs = xs(43748),
+       es = xs(44143),
+       Rs = xs(43928),
+       Ss = xs(40273),
+       bs = xs(40390),
+       Ws = xs(43930),
+       cs = xs(43867),
+       Hs = xs(44152),
+       vs = xs(44161),
+       Us = xs(44178),
+       Ts = xs(44023),
+       ys = xs(44014),
+ ... (8 more added lines; see GitHub link above)
```

#### 502. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4630` → after: `L4630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4630) · [Before (L4630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4630)

```diff
-     class YU extends JU.d {
+     class Ds extends Us.c {
```

#### 503. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4644` → after: `L4644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4644) · [Before (L4644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4644)

```diff
-         this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== UU && (UU && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(yU.n.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVer … [truncated]
+         this._internalAbstractMeshDataInfo._computeBonesUsingShaders !== ss && (ss && this._internalMeshDataInfo._sourcePositions && (this.setVerticesData(cs.l.PositionKind, this._internalMeshDataInfo._sourcePositions, !0), this._internalMeshDataInfo._sourceNormals && this.setVer … [truncated]
```

#### 504. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4664` → after: `L4664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4664) · [Before (L4664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4664)

```diff
-       get QdU() {
+       get LEs() {
```

#### 505. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4744-L4745` → after: `L4744-L4745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4744-L4745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4744-L4745) · [Before (L4744-L4745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4744-L4745)

```diff
-         const aU = this.vY();
-         if (UU._geometry && UU._geometry.applyToMesh(this), vU.e.DeepCopy(UU, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "QdU", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLe … [truncated]
+         const Bs = this.x_();
+         if (ss._geometry && ss._geometry.applyToMesh(this), us.b.DeepCopy(ss, this, ["name", "material", "skeleton", "instances", "parent", "uniqueId", "source", "metadata", "morphTargetManager", "LEs", "worldMatrixInstancedBuffer", "previousWorldMatrixInstancedBuffer", "hasLODLe … [truncated]
```

#### 506. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4749` → after: `L4749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4749) · [Before (L4749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4749)

```diff
-         if (UU.metadata && UU.metadata.clone ? this.metadata = UU.metadata.clone() : this.metadata = UU.metadata, this._internalMetadata = UU._internalMetadata, this.meshBlendingTag = UU.meshBlendingTag, iU.d && iU.d.HasTags(UU) && iU.d.AddTagsTo(this, iU.d.GetTags(UU, !0)), this … [truncated]
+         if (ss.metadata && ss.metadata.clone ? this.metadata = ss.metadata.clone() : this.metadata = ss.metadata, this._internalMetadata = ss._internalMetadata, this.meshBlendingTag = ss.meshBlendingTag, gs.c && gs.c.HasTags(ss) && gs.c.AddTagsTo(this, gs.c.GetTags(ss, !0)), this … [truncated]
```

#### 507. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4764-L4765` → after: `L4764-L4765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4764-L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4764-L4765) · [Before (L4764-L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4764-L4765)

```diff
-         for (let gU = 0; gU < aU.bJ.length; gU++) {
-           const uU = aU.bJ[gU];
+         for (let Gs = 0; Gs < Bs.pU.length; Gs++) {
+           const ds = Bs.pU[Gs];
```

#### 508. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4768` → after: `L4768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4768) · [Before (L4768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4768)

```diff
-         if (this.skeleton = UU.skeleton, tU && (UU._thinInstanceDataStorage.matrixData ? (this.IFU("matrix", new Float32Array(UU._thinInstanceDataStorage.matrixData), 16, !UU._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = UU … [truncated]
+         if (this.skeleton = ss.skeleton, fs && (ss._thinInstanceDataStorage.matrixData ? (this.sfs("matrix", new Float32Array(ss._thinInstanceDataStorage.matrixData), 16, !ss._thinInstanceDataStorage.matrixBuffer.isUpdatable()), this._thinInstanceDataStorage.matrixBufferSize = ss … [truncated]
```

#### 509. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4770` → after: `L4770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4770) · [Before (L4770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4770)

```diff
-           for (const UU in uU.data) this.IFU(UU, new Float32Array(uU.data[UU]), uU.strides[UU], !uU.vertexBuffers?.[UU]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[UU] = uU.sizes[UU]
+           for (const ss in ds.data) this.sfs(ss, new Float32Array(ds.data[ss]), ds.strides[ss], !ds.vertexBuffers?.[ss]?.isUpdatable()), this._userThinInstanceBuffersStorage.sizes[ss] = ds.sizes[ss]
```

#### 510. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4780` → after: `L4780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4780) · [Before (L4780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4780)

```diff
-         super(UU, FU), this._internalMeshDataInfo = new mU, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new HU, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation =  … [truncated]
+         super(ss, xs), this._internalMeshDataInfo = new ts, this.delayLoadState = 0, this.instances = [], this._creationDataStorage = null, this._geometry = null, this._thinInstanceDataStorage = new Ms, this._shouldGenerateFlatShading = !1, this._originalBuilderSideOrientation =  … [truncated]
```

#### 511. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4788` → after: `L4788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4788) · [Before (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4788)

```diff
-         aU && this._copySource(aU, gU, pU, nU), null !== uU && (this.parent = uU), this._instanceDataStorage.hardwareInstancedRendering = this.uL().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = UU => {
+         Bs && this._copySource(Bs, Gs, Ys, Xs), null !== ds && (this.parent = ds), this._instanceDataStorage.hardwareInstancedRendering = this.IK().getCaps().instancedArrays, this._internalMeshDataInfo._onMeshReadyObserverAdded = ss => {
```

#### 512. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4799-L4800` → after: `L4799-L4800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4799-L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4799-L4800) · [Before (L4799-L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4799-L4800)

```diff
-         tU.parent = UU || this.parent, tU.position = this.position.clone(), tU.Qo = this.Qo.clone(), this.rotationQuaternion ? tU.rotationQuaternion = this.rotationQuaternion.clone() : tU.rotation = this.rotation.clone(), FU && FU(this, tU);
-         for (const aU of this.getChildTransformNodes(!0)) "InstancedMesh" === aU.getClassName() && "Mesh" === tU.getClassName() && aU.rdU === this ? aU.instantiateHierarchy(tU, {
+         fs.parent = ss || this.parent, fs.position = this.position.clone(), fs.yE = this.yE.clone(), this.rotationQuaternion ? fs.rotationQuaternion = this.rotationQuaternion.clone() : fs.rotation = this.rotation.clone(), xs && xs(this, fs);
+         for (const Bs of this.getChildTransformNodes(!0)) "InstancedMesh" === Bs.getClassName() && "Mesh" === fs.getClassName() && Bs.VEs === this ? Bs.instantiateHierarchy(fs, {
```

#### 513. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4818-L4819` → after: `L4818-L4819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4818-L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4818-L4819) · [Before (L4818-L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4818-L4819)

```diff
-             const UU = this.WpU(),
-               FU = this.getVerticesData(yU.n.PositionKind);
+             const ss = this.HGs(),
+               xs = this.getVerticesData(cs.l.PositionKind);
```

#### 514. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4836` → after: `L4836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4836) · [Before (L4836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4836)

```diff
-         this._internalMeshDataInfo._LODLevels.sort(((uU, FU) => uU.distanceOrScreenCoverage < FU.distanceOrScreenCoverage ? UU : uU.distanceOrScreenCoverage > FU.distanceOrScreenCoverage ? -UU : 0))
+         this._internalMeshDataInfo._LODLevels.sort(((ds, xs) => ds.distanceOrScreenCoverage < xs.distanceOrScreenCoverage ? ss : ds.distanceOrScreenCoverage > xs.distanceOrScreenCoverage ? -ss : 0))
```

#### 515. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4839` → after: `L4839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4839) · [Before (L4839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4839)

```diff
-         if (uU && uU._masterMesh) return kU.c.Warn("You cannot use a mesh as LOD level twice"), this;
+         if (ds && ds._masterMesh) return as.d.Warn("You cannot use a mesh as LOD level twice"), this;
```

#### 516. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4859-L4860` → after: `L4859-L4860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4859-L4860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4859-L4860) · [Before (L4859-L4860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4859-L4860)

```diff
-         const tU = uU || this.nD().KdU,
-           aU = UU.mode === GU.d.ORTHOGRAPHIC_CAMERA ? UU.minZ : tU.centerWorld.subtract(UU.globalPosition).length();
+         const fs = ds || this.A_().Irs,
+           Bs = ss.mode === Rs.b.ORTHOGRAPHIC_CAMERA ? ss.minZ : fs.centerWorld.subtract(ss.globalPosition).length();
```

#### 517. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4925-L4926` → after: `L4925-L4926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4925-L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4925-L4926) · [Before (L4925-L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4925-L4926)

```diff
-       WpU(UU, uU) {
-         return this._geometry ? this._geometry.WpU(UU, uU) : []
+       HGs(ss, ds) {
+         return this._geometry ? this._geometry.HGs(ss, ds) : []
```

#### 518. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4936` → after: `L4936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4936) · [Before (L4936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4936)

```diff
-         if (!this.LJ || 0 === this.LJ.length) return !0;
+         if (!this.KU || 0 === this.KU.length) return !0;
```

#### 519. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4938-L4939` → after: `L4938-L4939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4938-L4939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4938-L4939) · [Before (L4938-L4939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4938-L4939)

```diff
-         const FU = this.uL(),
-           tU = this.vY(),
+         const xs = this.IK(),
+           fs = this.x_(),
```

#### 520. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4945-L4946` → after: `L4945-L4946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4945-L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4945-L4946) · [Before (L4945-L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4945-L4946)

```diff
-             for (const nU of this.LJ) {
-               const UU = nU.pL();
+             for (const Xs of this.KU) {
+               const ss = Xs.MK();
```

#### 521. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4963-L4964` → after: `L4963-L4964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4963-L4964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4963-L4964) · [Before (L4963-L4964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4963-L4964)

```diff
-                 for (const uU of this.LJ)
-                   if (!UU.isReady(uU, aU, uU.pL()?.needAlphaBlendingForMesh(this) ?? !1)) return FU.currentRenderPassId = pU, !1
+                 for (const ds of this.KU)
+                   if (!ss.isReady(ds, Bs, ds.MK()?.needAlphaBlendingForMesh(this) ?? !1)) return xs.currentRenderPassId = Ys, !1
```

#### 522. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4994` → after: `L4994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L4994) · [Before (L4994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L4994)

```diff
-           uU = this.vY().getRenderId();
+           ds = this.x_().getRenderId();
```

#### 523. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5010` → after: `L5010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5010) · [Before (L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5010)

```diff
-         super._afterComputeWorldMatrix(), this.hasThinInstances && (this.gL || this.thinInstanceRefreshBoundingInfo(!1))
+         super._afterComputeWorldMatrix(), this.hasThinInstances && (this.nK || this.thinInstanceRefreshBoundingInfo(!1))
```

#### 524. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5018-L5019` → after: `L5018-L5019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5018-L5019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5018-L5019) · [Before (L5018-L5019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5018-L5019)

```diff
-         if (this.hasBoundingInfo && this.nD().isLocked) return this;
-         UU = "object" === typeof uU ? uU : {
+         if (this.hasBoundingInfo && this.A_().isLocked) return this;
+         ss = "object" === typeof ds ? ds : {
```

#### 525. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5024` → after: `L5024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5024) · [Before (L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5024)

```diff
-         return this._refreshBoundingInfo(this._getData(UU, null, yU.n.PositionKind), tU), this
+         return this._refreshBoundingInfo(this._getData(ss, null, cs.l.PositionKind), fs), this
```

#### 526. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5028-L5030` → after: `L5028-L5030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5028-L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5028-L5030) · [Before (L5028-L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5028-L5030)

```diff
-         if (!uU || !this.WpU()) return null;
-         if (this.LJ && this.LJ.length > 0) {
-           const FU = this.WpU();
+         if (!ds || !this.HGs()) return null;
+         if (this.KU && this.KU.length > 0) {
+           const xs = this.HGs();
```

#### 527. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5036` → after: `L5036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5036) · [Before (L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5036)

```diff
-             for (const UU of this.LJ) {
+             for (const ss of this.KU) {
```

#### 528. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5046` → after: `L5046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5046) · [Before (L5046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5046)

```diff
-           if (!aU) return this.LJ[0]
+           if (!Bs) return this.KU[0]
```

#### 529. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5048` → after: `L5048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5048) · [Before (L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5048)

```diff
-         return this.releaseSubMeshes(), new SU.e(0, 0, uU, 0, this.getTotalIndices() || (this.isUnIndexed ? uU : 0), this)
+         return this.releaseSubMeshes(), new Ts.c(0, 0, ds, 0, this.getTotalIndices() || (this.isUnIndexed ? ds : 0), this)
```

#### 530. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5057` → after: `L5057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5057) · [Before (L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5057)

```diff
-         for (let aU = 0; aU < UU && !(tU >= uU); aU++) SU.e.CreateFromIndices(0, tU, tU + FU >= uU ? uU - tU : FU, this, void 0, !1), tU += FU;
+         for (let Bs = 0; Bs < ss && !(fs >= ds); Bs++) Ts.c.CreateFromIndices(0, fs, fs + xs >= ds ? ds - fs : xs, this, void 0, !1), fs += xs;
```

#### 531. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5065` → after: `L5065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5065) · [Before (L5065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5065)

```diff
-           const tU = new cU.e;
+           const fs = new Hs.d;
```

#### 532. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5067-L5068` → after: `L5067-L5068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5067-L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5067-L5068) · [Before (L5067-L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5067-L5068)

```diff
-           const aU = this.vY();
-           new zU.b(zU.b.RandomId(), aU, tU, FU, this)
+           const Bs = this.x_();
+           new vs.e(vs.e.RandomId(), Bs, fs, xs, this)
```

#### 533. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5083` → after: `L5083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5083) · [Before (L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5083)

```diff
-         return this._geometry || (this._geometry = zU.b.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(UU, FU, uU), this
+         return this._geometry || (this._geometry = vs.e.CreateGeometryForMesh(this)), this._geometry.setVerticesBuffer(ss, xs, ds), this
```

#### 534. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5090` → after: `L5090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5090) · [Before (L5090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5090)

```diff
-         const FU = this.getVerticesData(yU.n.PositionKind);
+         const xs = this.getVerticesData(cs.l.PositionKind);
```

#### 535. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5092-L5094` → after: `L5092-L5094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5092-L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5092-L5094) · [Before (L5092-L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5092-L5094)

```diff
-         if (UU(FU), this.updateVerticesData(yU.n.PositionKind, FU, !1, !1), uU) {
-           const UU = this.WpU(),
-             uU = this.getVerticesData(yU.n.NormalKind);
+         if (ss(xs), this.updateVerticesData(cs.l.PositionKind, xs, !1, !1), ds) {
+           const ss = this.HGs(),
+             ds = this.getVerticesData(cs.l.NormalKind);
```

#### 536. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5096` → after: `L5096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5096) · [Before (L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5096)

```diff
-           cU.e.ComputeNormals(FU, UU, uU), this.updateVerticesData(yU.n.NormalKind, uU, !1, !1)
+           Hs.d.ComputeNormals(xs, ss, ds), this.updateVerticesData(cs.l.NormalKind, ds, !1, !1)
```

#### 537. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5104` → after: `L5104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5104) · [Before (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5104)

```diff
-           uU = this._geometry.copy(zU.b.RandomId());
+           ds = this._geometry.copy(vs.e.RandomId());
```

#### 538. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5110` → after: `L5110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5110) · [Before (L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5110)

```diff
-         aU || (aU = new zU.b(zU.b.RandomId(), this.vY(), void 0, void 0, this)), aU.setIndexBuffer(UU, uU, FU, tU)
+         Bs || (Bs = new vs.e(vs.e.RandomId(), this.x_(), void 0, void 0, this)), Bs.setIndexBuffer(ss, ds, xs, fs)
```

#### 539. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5118` → after: `L5118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5118) · [Before (L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5118)

```diff
-           const tU = new cU.e;
+           const fs = new Hs.d;
```

#### 540. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5120-L5121` → after: `L5120-L5121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5120-L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5120-L5121) · [Before (L5120-L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5120-L5121)

```diff
-           const aU = this.vY();
-           new zU.b(zU.b.RandomId(), aU, tU, FU, this, uU)
+           const Bs = this.x_();
+           new vs.e(vs.e.RandomId(), Bs, fs, xs, this, ds)
```

#### 541. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5135` → after: `L5135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5135) · [Before (L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5135)

```diff
-         const aU = this.vY().uL();
+         const Bs = this.x_().IK();
```

#### 542. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5138` → after: `L5138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5138) · [Before (L5138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5138)

```diff
-           if (this._getRenderingFillMode(FU) === ZU.c.WireFrameFillMode) gU = UU._getLinesIndexBuffer(this.WpU(), aU);
+           if (this._getRenderingFillMode(xs) === ys.d.WireFrameFillMode) Gs = ss._getLinesIndexBuffer(this.HGs(), Bs);
```

#### 543. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5141` → after: `L5141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5141) · [Before (L5141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5141)

```diff
-           case ZU.c.PointFillMode:
+           case ys.d.PointFillMode:
```

#### 544. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5144-L5145` → after: `L5144-L5145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5144-L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5144-L5145) · [Before (L5144-L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5144-L5145)

```diff
-           case ZU.c.WireFrameFillMode:
-             gU = UU._getLinesIndexBuffer(this.WpU(), aU);
+           case ys.d.WireFrameFillMode:
+             Gs = ss._getLinesIndexBuffer(this.HGs(), Bs);
```

#### 545. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5148` → after: `L5148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5148) · [Before (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5148)

```diff
-           case ZU.c.TriangleFillMode:
+           case ys.d.TriangleFillMode:
```

#### 546. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5168` → after: `L5168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5168) · [Before (L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5168)

```diff
-         const tU = this.vY().uL(),
+         const fs = this.x_().IK(),
```

#### 547. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5171` → after: `L5171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5171) · [Before (L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5171)

```diff
-         return this._unIndexed && uU !== ZU.c.WireFrameFillMode || uU == ZU.c.PointFillMode ? tU.drawArraysType(uU, UU.verticesStart, UU.verticesCount, this.forcedInstanceCount || FU) : uU == ZU.c.WireFrameFillMode ? tU.drawElementsType(uU, 0, UU._linesIndexCount, this.forcedInst … [truncated]
+         return this._unIndexed && ds !== ys.d.WireFrameFillMode || ds == ys.d.PointFillMode ? fs.drawArraysType(ds, ss.verticesStart, ss.verticesCount, this.forcedInstanceCount || xs) : ds == ys.d.WireFrameFillMode ? fs.drawElementsType(ds, 0, ss._linesIndexCount, this.forcedInst … [truncated]
```

#### 548. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5192` → after: `L5192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5192) · [Before (L5192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5192)

```diff
-         const tU = this.vY(),
+         const fs = this.x_(),
```

#### 549. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5220-L5221` → after: `L5220-L5221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5220-L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5220-L5221) · [Before (L5220-L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5220-L5221)

```diff
-             this._scene.needsPreviousWorldMatrices && (dU.masterMeshPreviousWorldMatrix ? (dU.masterMeshPreviousWorldMatrix.copyToArray(NU.instancesPreviousData, WU), dU.masterMeshPreviousWorldMatrix.XM(uU)) : (dU.masterMeshPreviousWorldMatrix = uU.clone(), dU.masterMeshPreviousW … [truncated]
-             const UU = uU.opU();
+             this._scene.needsPreviousWorldMatrices && (Es.masterMeshPreviousWorldMatrix ? (Es.masterMeshPreviousWorldMatrix.copyToArray(rs.instancesPreviousData, Ks), Es.masterMeshPreviousWorldMatrix.Xk(ds)) : (Es.masterMeshPreviousWorldMatrix = ds.clone(), Es.masterMeshPreviousW … [truncated]
+             const ss = ds.cGs();
```

#### 550. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5225` → after: `L5225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5225) · [Before (L5225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5225)

```diff
-             if (YU.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && UU.pL()?.needAlphaBlendingForMesh(UU.getRenderingMesh())) {
+             if (Ds.INSTANCEDMESH_SORT_TRANSPARENT && this._scene.activeCamera && ss.MK()?.needAlphaBlendingForMesh(ss.getRenderingMesh())) {
```

#### 551. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5229` → after: `L5229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5229) · [Before (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5229)

```diff
-                 FU._distanceToCamera = PU.p.Distance(FU.nD().KdU.centerWorld, UU)
+                 xs._distanceToCamera = Ss.o.Distance(xs.A_().Irs.centerWorld, ss)
```

#### 552. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5236-L5237` → after: `L5236-L5237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5236-L5237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5236-L5237) · [Before (L5236-L5237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5236-L5237)

```diff
-               FU.copyToArray(NU.instancesData, WU), this._scene.needsPreviousWorldMatrices && (uU._previousWorldMatrix ? (uU._previousWorldMatrix.copyToArray(NU.instancesPreviousData, WU), uU._previousWorldMatrix.XM(FU)) : (uU._previousWorldMatrix = FU.clone(), uU._previousWorldM … [truncated]
-               const tU = FU.opU();
+               xs.copyToArray(rs.instancesData, Ks), this._scene.needsPreviousWorldMatrices && (ds._previousWorldMatrix ? (ds._previousWorldMatrix.copyToArray(rs.instancesPreviousData, Ks), ds._previousWorldMatrix.Xk(xs)) : (ds._previousWorldMatrix = xs.clone(), ds._previousWorldM … [truncated]
+               const fs = xs.cGs();
```

#### 553. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5244` → after: `L5244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5244) · [Before (L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5244)

```diff
-           if (AU && AU.dispose(), oU && oU.dispose(), AU = new yU.d(tU, NU.instancesData, !0, 16, !1, !0), NU.instancesBuffer = AU, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
+           if (qs && qs.dispose(), Ns && Ns.dispose(), qs = new cs.c(fs, rs.instancesData, !0, 16, !1, !0), rs.instancesBuffer = qs, this._userInstancedBuffersStorage || (this._userInstancedBuffersStorage = {
```

#### 554. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5249` → after: `L5249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5249) · [Before (L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5249)

```diff
-               vertexArrayObjects: this.uL().getCaps().vertexArrayObject ? {} : void 0
+               vertexArrayObjects: this.IK().getCaps().vertexArrayObject ? {} : void 0
```

#### 555. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5256` → after: `L5256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5256) · [Before (L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5256)

```diff
-           UU.world0 = AU.createVertexBuffer("world0", 0, 4), UU.world1 = AU.createVertexBuffer("world1", 4, 4), UU.world2 = AU.createVertexBuffer("world2", 8, 4), UU.world3 = AU.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (oU = new yU.d(tU, NU.i … [truncated]
+           ss.world0 = qs.createVertexBuffer("world0", 0, 4), ss.world1 = qs.createVertexBuffer("world1", 4, 4), ss.world2 = qs.createVertexBuffer("world2", 8, 4), ss.world3 = qs.createVertexBuffer("world3", 12, 4), this._scene.needsPreviousWorldMatrices && (Ns = new cs.c(fs, rs.i … [truncated]
```

#### 556. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5258` → after: `L5258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5258) · [Before (L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5258)

```diff
-         this._processInstancedBuffers(pU, xU), gU && void 0 !== aU && (this.vY()._activeIndices.addCount(UU.indexCount * KU, !1), tU._currentDrawContext && (tU._currentDrawContext.useInstancing = !0), this._bind(UU, gU, aU), this._draw(UU, aU, KU)), !this._scene.needsPreviousWorl … [truncated]
+         this._processInstancedBuffers(Ys, Ls), Gs && void 0 !== Bs && (this.x_()._activeIndices.addCount(ss.indexCount * ws, !1), fs._currentDrawContext && (fs._currentDrawContext.useInstancing = !0), this._bind(ss, Gs, Bs), this._draw(ss, Bs, ws)), !this._scene.needsPreviousWorl … [truncated]
```

#### 557. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5271` → after: `L5271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5271) · [Before (L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5271)

```diff
-         this.vY()._activeIndices.addCount(UU.indexCount * aU, !1), tU._currentDrawContext && (tU._currentDrawContext.useInstancing = !0), this._bind(UU, FU, uU), this._draw(UU, uU, aU), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && … [truncated]
+         this.x_()._activeIndices.addCount(ss.indexCount * Bs, !1), fs._currentDrawContext && (fs._currentDrawContext.useInstancing = !0), this._bind(ss, xs, ds), this._draw(ss, ds, Bs), this._scene.needsPreviousWorldMatrices && !this._thinInstanceDataStorage.previousMatrixData && … [truncated]
```

#### 558. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5275-L5276` → after: `L5275-L5276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5275-L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5275-L5276) · [Before (L5275-L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5275-L5276)

```diff
-         const NU = this.vY(),
-           dU = NU.uL();
+         const rs = this.x_(),
+           Es = rs.IK();
```

#### 559. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5327-L5328` → after: `L5327-L5328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5327-L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5327-L5328) · [Before (L5327-L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5327-L5328)

```diff
-         if (this.LJ) {
-           for (let UU = 0; UU < this.LJ.length; UU++) this._getInstancesRenderList(UU);
+         if (this.KU) {
+           for (let ss = 0; ss < this.KU.length; ss++) this._getInstancesRenderList(ss);
```

#### 560. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5341` → after: `L5341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5341) · [Before (L5341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5341)

```diff
-         const gU = this._scene.uL(),
+         const Gs = this._scene.IK(),
```

#### 561. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5345-L5346` → after: `L5345-L5346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5345-L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5345-L5346) · [Before (L5345-L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5345-L5346)

```diff
-           for (let nU = 0; nU < this.LJ.length; nU++) {
-             const UU = this.LJ[nU];
+           for (let Xs = 0; Xs < this.KU.length; Xs++) {
+             const ss = this.KU[Xs];
```

#### 562. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5352-L5353` → after: `L5352-L5353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5352-L5353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5352-L5353) · [Before (L5352-L5353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5352-L5353)

```diff
-         if (!this.LJ) return this;
-         for (const UU of this.LJ) this.render(UU, !1);
+         if (!this.KU) return this;
+         for (const ss of this.KU) this.render(ss, !1);
```

#### 563. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5357-L5358` → after: `L5357-L5358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5357-L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5357-L5358) · [Before (L5357-L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5357-L5358)

```diff
-         const tU = this.vY(),
-           aU = tU.uL();
+         const fs = this.x_(),
+           Bs = fs.IK();
```

#### 564. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5373` → after: `L5373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5373) · [Before (L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5373)

```diff
-           xU = UU.pL();
+           Ls = ss.MK();
```

#### 565. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5389` → after: `L5389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5389) · [Before (L5389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5389)

```diff
-               aU.setAlphaMode(void 0 !== FU ? FU : 2, !1, uU)
+               Bs.setAlphaMode(void 0 !== xs ? xs : 2, !1, ds)
```

#### 566. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5403` → after: `L5403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5403) · [Before (L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5403)

```diff
-           qU = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), UU < 0 && (qU = qU === ZU.c.ClockWiseSideOrientation ? ZU.c.CounterClockWiseSideOrientation : ZU.c.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = qU
+           Os = this._internalMeshDataInfo._effectiveMaterial._getEffectiveOrientation(this), ss < 0 && (Os = Os === ys.d.ClockWiseSideOrientation ? ys.d.CounterClockWiseSideOrientation : ys.d.ClockWiseSideOrientation), this._internalMeshDataInfo._effectiveSideOrientation = Os
```

#### 567. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5413` → after: `L5413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5413) · [Before (L5413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5413)

```diff
-           jU.d._BindAttachmentsForEffect(aU, eU) && (!vU.backFaceCulling && vU.separateCullingPass && (aU.setState(!0, vU.zOffset, !1, !CU, vU.cullBackFaces, vU.stencil, vU.zOffsetUnits), this._processRendering(this, UU, eU, iU, NU, WU, this._onBeforeDraw, this._internalMeshDataI … [truncated]
+           Zs.b._BindAttachmentsForEffect(Bs, Fs) && (!us.backFaceCulling && us.separateCullingPass && (Bs.setState(!0, us.zOffset, !1, !ps, us.cullBackFaces, us.stencil, us.zOffsetUnits), this._processRendering(this, ss, Fs, gs, rs, Ks, this._onBeforeDraw, this._internalMeshDataI … [truncated]
```

#### 568. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5415` → after: `L5415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5415) · [Before (L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5415)

```diff
-           jU.d._RestoreAttachments(aU)
+           Zs.b._RestoreAttachments(Bs)
```

#### 569. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5427` → after: `L5427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5427) · [Before (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5427)

```diff
-         const aU = UU.pL();
+         const Bs = ss.MK();
```

#### 570. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5438` → after: `L5438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5438) · [Before (L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5438)

```diff
-         if (void 0 !== dU && dU !== JU.d.OCCLUSION_TYPE_NONE || !aU._canBindRunFollower(FU, tU, this, UU, pU)) return !1;
+         if (void 0 !== Es && Es !== Us.c.OCCLUSION_TYPE_NONE || !Bs._canBindRunFollower(xs, fs, this, ss, Ys)) return !1;
```

#### 571. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5453` → after: `L5453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5453) · [Before (L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5453)

```diff
-               tU.setAlphaMode(void 0 !== UU ? UU : 2, !1, LU)
+               fs.setAlphaMode(void 0 !== ss ? ss : 2, !1, Vs)
```

#### 572. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5458` → after: `L5458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5458) · [Before (L5458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5458)

```diff
-           UU < 0 && (uU = uU === ZU.c.ClockWiseSideOrientation ? ZU.c.CounterClockWiseSideOrientation : ZU.c.ClockWiseSideOrientation), NU._effectiveSideOrientation = uU
+           ss < 0 && (ds = ds === ys.d.ClockWiseSideOrientation ? ys.d.CounterClockWiseSideOrientation : ys.d.ClockWiseSideOrientation), rs._effectiveSideOrientation = ds
```

#### 573. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5465` → after: `L5465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5465) · [Before (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5465)

```diff
-         this.isVerticesDataPresent(yU.n.MatricesWeightsKind) && (this.isVerticesDataPresent(yU.n.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
+         this.isVerticesDataPresent(cs.l.MatricesWeightsKind) && (this.isVerticesDataPresent(cs.l.MatricesWeightsExtraKind) ? this._normalizeSkinWeightsAndExtra() : this._normalizeSkinFourWeights())
```

#### 574. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5468` → after: `L5468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5468) · [Before (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5468)

```diff
-         const UU = this.getVerticesData(yU.n.MatricesWeightsKind),
+         const ss = this.getVerticesData(cs.l.MatricesWeightsKind),
```

#### 575. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5478` → after: `L5478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5478) · [Before (L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5478)

```diff
-         this.setVerticesData(yU.n.MatricesWeightsKind, UU)
+         this.setVerticesData(cs.l.MatricesWeightsKind, ss)
```

#### 576. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5481-L5482` → after: `L5481-L5482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5481-L5482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5481-L5482) · [Before (L5481-L5482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5481-L5482)

```diff
-         const UU = this.getVerticesData(yU.n.MatricesWeightsExtraKind),
-           uU = this.getVerticesData(yU.n.MatricesWeightsKind),
+         const ss = this.getVerticesData(cs.l.MatricesWeightsExtraKind),
+           ds = this.getVerticesData(cs.l.MatricesWeightsKind),
```

#### 577. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5492` → after: `L5492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5492) · [Before (L5492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5492)

```diff
-         this.setVerticesData(yU.n.MatricesWeightsKind, uU), this.setVerticesData(yU.n.MatricesWeightsKind, UU)
+         this.setVerticesData(cs.l.MatricesWeightsKind, ds), this.setVerticesData(cs.l.MatricesWeightsKind, ss)
```

#### 578. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5495-L5496` → after: `L5495-L5496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5495-L5496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5495-L5496) · [Before (L5495-L5496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5495-L5496)

```diff
-         const UU = this.getVerticesData(yU.n.MatricesWeightsExtraKind),
-           uU = this.getVerticesData(yU.n.MatricesWeightsKind);
+         const ss = this.getVerticesData(cs.l.MatricesWeightsExtraKind),
+           ds = this.getVerticesData(cs.l.MatricesWeightsKind);
```

#### 579. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5500` → after: `L5500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5500) · [Before (L5500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5500)

```diff
-           bo: "not skinned"
+           iE: "not skinned"
```

#### 580. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5527-L5528` → after: `L5527-L5528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5527-L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5527-L5528) · [Before (L5527-L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5527-L5528)

```diff
-           AU = this.getVerticesData(yU.n.MatricesIndicesKind),
-           oU = this.getVerticesData(yU.n.MatricesIndicesExtraKind);
+           qs = this.getVerticesData(cs.l.MatricesIndicesKind),
+           Ns = this.getVerticesData(cs.l.MatricesIndicesExtraKind);
```

#### 581. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5538` → after: `L5538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5538) · [Before (L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5538)

```diff
-           bo: "Number of Weights = " + FU / 4 + "\nMaximum influences = " + gU + "\nMissing Weights = " + aU + "\nNot Sorted = " + tU + "\nNot Normalized = " + pU + "\nWeightCounts = [" + NU + "]\nNumber of bones = " + dU + "\nBad Bone Indices = " + WU
+           iE: "Number of Weights = " + xs / 4 + "\nMaximum influences = " + Gs + "\nMissing Weights = " + Bs + "\nNot Sorted = " + fs + "\nNot Normalized = " + Ys + "\nWeightCounts = [" + rs + "]\nNumber of bones = " + Es + "\nBad Bone Indices = " + Ks
```

#### 582. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5542` → after: `L5542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5542) · [Before (L5542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5542)

```diff
-         const UU = this.vY();
+         const ss = this.x_();
```

#### 583. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5555` → after: `L5555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5555) · [Before (L5555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5555)

```diff
-             UU.removePendingData(this), UU.uZ || kU.c.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${FU}`)
+             ss.removePendingData(this), ss.vy || as.d.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${xs}`)
```

#### 584. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5563` → after: `L5563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5563) · [Before (L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5563)

```diff
-         const uU = this.vY().materials;
+         const ds = this.x_().materials;
```

#### 585. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5567` → after: `L5567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5567) · [Before (L5567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5567)

```diff
-         const tU = this.vY().multiMaterials;
+         const fs = this.x_().multiMaterials;
```

#### 586. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5577-L5578` → after: `L5577-L5578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5577-L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5577-L5578) · [Before (L5577-L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5577-L5578)

```diff
-         if (!this.isVerticesDataPresent(yU.n.PositionKind)) return this;
-         const uU = this.LJ.splice(0);
+         if (!this.isVerticesDataPresent(cs.l.PositionKind)) return this;
+         const ds = this.KU.splice(0);
```

#### 587. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5580-L5581` → after: `L5580-L5581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5580-L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5580-L5581) · [Before (L5580-L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5580-L5581)

```diff
-         let FU = this.getVerticesData(yU.n.PositionKind);
-         const tU = PU.p.Zero();
+         let xs = this.getVerticesData(cs.l.PositionKind);
+         const fs = Ss.o.Zero();
```

#### 588. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5583-L5586` → after: `L5583-L5586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5583-L5586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5583-L5586) · [Before (L5583-L5586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5583-L5586)

```diff
-         for (aU = 0; aU < FU.length; aU += 3) PU.p.TransformCoordinatesFromFloatsToRef(FU[aU], FU[aU + 1], FU[aU + 2], UU, tU).toArray(FU, aU);
-         if (this.setVerticesData(yU.n.PositionKind, FU, this.getVertexBuffer(yU.n.PositionKind).isUpdatable()), this.isVerticesDataPresent(yU.n.NormalKind)) {
-           for (FU = this.getVerticesData(yU.n.NormalKind), aU = 0; aU < FU.length; aU += 3) PU.p.TransformNormalFromFloatsToRef(FU[aU], FU[aU + 1], FU[aU + 2], UU, tU).normalize().toArray(FU, aU);
-           this.setVerticesData(yU.n.NormalKind, FU, this.getVertexBuffer(yU.n.NormalKind).isUpdatable())
+         for (Bs = 0; Bs < xs.length; Bs += 3) Ss.o.TransformCoordinatesFromFloatsToRef(xs[Bs], xs[Bs + 1], xs[Bs + 2], ss, fs).toArray(xs, Bs);
+         if (this.setVerticesData(cs.l.PositionKind, xs, this.getVertexBuffer(cs.l.PositionKind).isUpdatable()), this.isVerticesDataPresent(cs.l.NormalKind)) {
+           for (xs = this.getVerticesData(cs.l.NormalKind), Bs = 0; Bs < xs.length; Bs += 3) Ss.o.TransformNormalFromFloatsToRef(xs[Bs], xs[Bs + 1], xs[Bs + 2], ss, fs).normalize().toArray(xs, Bs);
+           this.setVerticesData(cs.l.NormalKind, xs, this.getVertexBuffer(cs.l.NormalKind).isUpdatable())
```

#### 589. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5588-L5590` → after: `L5588-L5590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5588-L5590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5588-L5590) · [Before (L5588-L5590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5588-L5590)

```diff
-         if (this.isVerticesDataPresent(yU.n.TangentKind)) {
-           for (FU = this.getVerticesData(yU.n.TangentKind), aU = 0; aU < FU.length; aU += 4) PU.p.TransformNormalFromFloatsToRef(FU[aU], FU[aU + 1], FU[aU + 2], UU, tU).normalize().toArray(FU, aU);
-           this.setVerticesData(yU.n.TangentKind, FU, this.getVertexBuffer(yU.n.TangentKind).isUpdatable())
+         if (this.isVerticesDataPresent(cs.l.TangentKind)) {
+           for (xs = this.getVerticesData(cs.l.TangentKind), Bs = 0; Bs < xs.length; Bs += 4) Ss.o.TransformNormalFromFloatsToRef(xs[Bs], xs[Bs + 1], xs[Bs + 2], ss, fs).normalize().toArray(xs, Bs);
+           this.setVerticesData(cs.l.TangentKind, xs, this.getVertexBuffer(cs.l.TangentKind).isUpdatable())
```

#### 590. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5592` → after: `L5592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5592) · [Before (L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5592)

```diff
-         return UU.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.LJ = uU, this
+         return ss.determinant() < 0 && this.flipFaces(), this.releaseSubMeshes(), this.KU = ds, this
```

#### 591. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5614` → after: `L5614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5614) · [Before (L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5614)

```diff
-           return wU.source = this, wU.doNotCloneChildren = FU.doNotCloneChildren, wU.clonePhysicsImpostor = FU.clonePhysicsImpostor, wU.cloneThinInstances = FU.cloneThinInstances, new YU(UU, this.vY(), wU)
+           return hs.source = this, hs.doNotCloneChildren = xs.doNotCloneChildren, hs.clonePhysicsImpostor = xs.clonePhysicsImpostor, hs.cloneThinInstances = xs.cloneThinInstances, new Ds(ss, this.x_(), hs)
```

#### 592. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5616` → after: `L5616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5616) · [Before (L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5616)

```diff
-         return new YU(UU, this.vY(), uU, this, FU, tU)
+         return new Ds(ss, this.x_(), ds, this, xs, fs)
```

#### 593. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5630` → after: `L5630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5630) · [Before (L5630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5630)

```diff
-           const UU = this.vY().meshes;
+           const ss = this.x_().meshes;
```

#### 594. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5644-L5645` → after: `L5644-L5645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5644-L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5644-L5645) · [Before (L5644-L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5644-L5645)

```diff
-         const NU = this.vY();
-         return (0, CU.o)(UU, (UU => {
+         const rs = this.x_();
+         return (0, ps.n)(ss, (ss => {
```

#### 595. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5648` → after: `L5648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5648) · [Before (L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5648)

```diff
-             dU = this.uL().createCanvas(nU, NU).getContext("2d");
+             Es = this.IK().createCanvas(Xs, rs).getContext("2d");
```

#### 596. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5656-L5663` → after: `L5656-L5663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5656-L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5656-L5663) · [Before (L5656-L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5656-L5663)

```diff
-         if (!this.isVerticesDataPresent(yU.n.PositionKind) || !this.isVerticesDataPresent(yU.n.NormalKind) || !this.isVerticesDataPresent(yU.n.UVKind)) return kU.c.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
-         const NU = this.getVerticesData(yU.n.PositionKind, !0, !0),
-           dU = this.getVerticesData(yU.n.NormalKind),
-           AU = this.getVerticesData(yU.n.UVKind);
-         let oU = PU.p.Zero();
-         const WU = PU.p.Zero(),
-           KU = PU.n.Zero();
-         gU = gU || PU.n.Zero(), pU = pU || new PU.n(1, 1);
+         if (!this.isVerticesDataPresent(cs.l.PositionKind) || !this.isVerticesDataPresent(cs.l.NormalKind) || !this.isVerticesDataPresent(cs.l.UVKind)) return as.d.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"), this;
+         const rs = this.getVerticesData(cs.l.PositionKind, !0, !0),
+           Es = this.getVerticesData(cs.l.NormalKind),
+           qs = this.getVerticesData(cs.l.UVKind);
+         let Ns = Ss.o.Zero();
+         const Ks = Ss.o.Zero(),
+           ws = Ss.m.Zero();
+         Gs = Gs || Ss.m.Zero(), Ys = Ys || new Ss.m(1, 1);
```

#### 597. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5665` → after: `L5665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5665) · [Before (L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5665)

```diff
-           PU.p.FromArrayToRef(NU, xU, oU), PU.p.FromArrayToRef(dU, xU, WU), PU.n.FromArrayToRef(AU, xU / 3 * 2, KU);
+           Ss.o.FromArrayToRef(rs, Ls, Ns), Ss.o.FromArrayToRef(Es, Ls, Ks), Ss.m.FromArrayToRef(qs, Ls / 3 * 2, ws);
```

#### 598. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5670` → after: `L5670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5670) · [Before (L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5670)

```diff
-         return cU.e.ComputeNormals(NU, this.WpU(), dU), nU ? (this.setVerticesData(yU.n.PositionKind, NU), this.setVerticesData(yU.n.NormalKind, dU), this.setVerticesData(yU.n.UVKind, AU)) : (this.updateVerticesData(yU.n.PositionKind, NU), this.updateVerticesData(yU.n.NormalKind, … [truncated]
+         return Hs.d.ComputeNormals(rs, this.HGs(), Es), Xs ? (this.setVerticesData(cs.l.PositionKind, rs), this.setVerticesData(cs.l.NormalKind, Es), this.setVerticesData(cs.l.UVKind, qs)) : (this.updateVerticesData(cs.l.PositionKind, rs), this.updateVerticesData(cs.l.NormalKind, … [truncated]
```

#### 599. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5677-L5679` → after: `L5677-L5679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5677-L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5677-L5679) · [Before (L5677-L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5677-L5679)

```diff
-           const pU = PU.p.FromArray(uU, 3 * UU[gU]),
-             nU = PU.p.FromArray(uU, 3 * UU[gU + 1]),
-             NU = PU.p.FromArray(uU, 3 * UU[gU + 2]),
+           const Ys = Ss.o.FromArray(ds, 3 * ss[Gs]),
+             Xs = Ss.o.FromArray(ds, 3 * ss[Gs + 1]),
+             rs = Ss.o.FromArray(ds, 3 * ss[Gs + 2]),
```

#### 600. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5682` → after: `L5682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5682) · [Before (L5682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5682)

```diff
-             oU = PU.p.Normalize(PU.p.Cross(dU, AU));
+             Ns = Ss.o.Normalize(Ss.o.Cross(Es, qs));
```

#### 601. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5691` → after: `L5691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5691) · [Before (L5691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5691)

```diff
-           FU = this.WpU(!1, !0),
+           xs = this.HGs(!1, !0),
```

#### 602. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5700-L5701` → after: `L5700-L5701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5700-L5701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5700-L5701) · [Before (L5700-L5701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5700-L5701)

```diff
-           gU = this.nD(),
-           pU = this.geometry ? this.LJ.slice(0) : [];
+           Gs = this.A_(),
+           Ys = this.geometry ? this.KU.slice(0) : [];
```

#### 603. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5706-L5708` → after: `L5706-L5708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5706-L5708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5706-L5708) · [Before (L5706-L5708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5706-L5708)

```diff
-           if (UU && nU === yU.n.NormalKind) {
-             const UU = this._getFlattenedNormals(FU, tU[yU.n.PositionKind]);
-             this.setVerticesData(yU.n.NormalKind, UU, uU.isUpdatable(), gU)
+           if (ss && Xs === cs.l.NormalKind) {
+             const ss = this._getFlattenedNormals(xs, fs[cs.l.PositionKind]);
+             this.setVerticesData(cs.l.NormalKind, ss, ds.isUpdatable(), Gs)
```

#### 604. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5715` → after: `L5715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5715) · [Before (L5715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5715)

```diff
-             tU.MdU(aU(gU, 3));
+             fs.pEs(Bs(Gs, 3));
```

#### 605. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5730-L5731` → after: `L5730-L5731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5730-L5731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5730-L5731) · [Before (L5730-L5731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5730-L5731)

```diff
-           const UU = nU.nD();
-           SU.e.AddToMesh(nU.materialIndex, nU.indexStart, nU.indexCount, nU.indexStart, nU.indexCount, this).setBoundingInfo(UU)
+           const ss = Xs.A_();
+           Ts.c.AddToMesh(Xs.materialIndex, Xs.indexStart, Xs.indexCount, Xs.indexStart, Xs.indexCount, this).setBoundingInfo(ss)
```

#### 606. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5743` → after: `L5743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5743) · [Before (L5743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5743)

```diff
-         const uU = cU.e.ExtractFromMesh(this);
+         const ds = Hs.d.ExtractFromMesh(this);
```

#### 607. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5745` → after: `L5745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5745) · [Before (L5745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5745)

```diff
-         if (UU && this.isVerticesDataPresent(yU.n.NormalKind) && uU.normals) {
+         if (ss && this.isVerticesDataPresent(cs.l.NormalKind) && ds.normals) {
```

#### 608. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5747` → after: `L5747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5747) · [Before (L5747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5747)

```diff
-           this.setVerticesData(yU.n.NormalKind, uU.normals, this.isVertexBufferUpdatable(yU.n.NormalKind))
+           this.setVerticesData(cs.l.NormalKind, ds.normals, this.isVertexBufferUpdatable(cs.l.NormalKind))
```

#### 609. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5752` → after: `L5752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5752) · [Before (L5752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5752)

```diff
-           this.setIndices(uU.indices, null, this.isVertexBufferUpdatable(yU.n.PositionKind), !0)
+           this.setIndices(ds.indices, null, this.isVertexBufferUpdatable(cs.l.PositionKind), !0)
```

#### 610. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5758` → after: `L5758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5758) · [Before (L5758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5758)

```diff
-         const uU = cU.e.ExtractFromMesh(this),
+         const ds = Hs.d.ExtractFromMesh(this),
```

#### 611. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5769-L5771` → after: `L5769-L5771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5769-L5771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5769-L5771) · [Before (L5769-L5771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5769-L5771)

```diff
-           const AU = new PU.p(0, 0, 0),
-             oU = new PU.p(0, 0, 0),
-             WU = new PU.n(0, 0),
+           const qs = new Ss.o(0, 0, 0),
+             Ns = new Ss.o(0, 0, 0),
+             Ks = new Ss.m(0, 0),
```

#### 612. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5797-L5798` → after: `L5797-L5798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5797-L5798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5797-L5798) · [Before (L5797-L5798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5797-L5798)

```diff
-           uU.indices = KU, uU.applyToMesh(this, this.isVertexBufferUpdatable(yU.n.PositionKind))
-         } else kU.c.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
+           ds.indices = ws, ds.applyToMesh(this, this.isVertexBufferUpdatable(cs.l.PositionKind))
+         } else as.d.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions")
```

#### 613. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5801` → after: `L5801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5801) · [Before (L5801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5801)

```diff
-         const UU = cU.e.ExtractFromMesh(this),
+         const ss = Hs.d.ExtractFromMesh(this),
```

#### 614. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5810` → after: `L5810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5810) · [Before (L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5810)

```diff
-         if (void 0 === FU || void 0 === tU || null === FU || null === tU) kU.c.Warn("VertexData contains empty entries");
+         if (void 0 === xs || void 0 === fs || null === xs || null === fs) as.d.Warn("VertexData contains empty entries");
```

#### 615. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5851` → after: `L5851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5851) · [Before (L5851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5851)

```diff
-           cU.e.ComputeNormals(dU, AU, sU), UU.positions = dU, UU.indices = AU, UU.normals = sU, null !== uU && void 0 !== uU && (UU.uvs = oU), null !== aU && void 0 !== aU && (UU.colors = WU), null !== gU && void 0 !== gU && (UU.matricesIndices = KU), null !== pU && void 0 !== pU … [truncated]
+           Hs.d.ComputeNormals(Es, qs, es), ss.positions = Es, ss.indices = qs, ss.normals = es, null !== ds && void 0 !== ds && (ss.uvs = Ns), null !== Bs && void 0 !== Bs && (ss.colors = Ks), null !== Gs && void 0 !== Gs && (ss.matricesIndices = ws), null !== Ys && void 0 !== Ys … [truncated]
```

#### 616. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5855` → after: `L5855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5855) · [Before (L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5855)

```diff
-         throw (0, MU.i)("InstancedMesh")
+         throw (0, os.h)("InstancedMesh")
```

#### 617. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5858` → after: `L5858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5858) · [Before (L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5858)

```diff
-         throw (0, MU.i)("PhysicsImpostor")
+         throw (0, os.h)("PhysicsImpostor")
```

#### 618. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5871-L5872` → after: `L5871-L5872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5871-L5872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5871-L5872) · [Before (L5871-L5872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5871-L5872)

```diff
-         const uU = this.WpU(),
-           FU = this.getVerticesData(yU.n.PositionKind);
+         const ds = this.HGs(),
+           xs = this.getVerticesData(cs.l.PositionKind);
```

#### 619. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5875` → after: `L5875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5875) · [Before (L5875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5875)

```diff
-         for (let gU = 0; gU < FU.length; gU += 3) tU.push(PU.p.FromArray(FU, gU));
+         for (let Gs = 0; Gs < xs.length; Gs += 3) fs.push(Ss.o.FromArray(xs, Gs));
```

#### 620. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5877` → after: `L5877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5877) · [Before (L5877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5877)

```diff
-         return qU.d.SyncAsyncForLoop(tU.length, 40, (UU => {
+         return Os.b.SyncAsyncForLoop(fs.length, 40, (ss => {
```

#### 621. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5889-L5890` → after: `L5889-L5890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5889-L5890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5889-L5890) · [Before (L5889-L5890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5889-L5890)

```diff
-           const FU = this.LJ.slice(0);
-           this.setIndices(uU), this.LJ = FU, UU && UU(this)
+           const xs = this.KU.slice(0);
+           this.setIndices(ds), this.KU = xs, ss && ss(this)
```

#### 622. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5895` → after: `L5895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5895) · [Before (L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5895)

```diff
-         UU.name = this.name, UU.id = this.id, UU.uniqueId = this.uniqueId, UU.type = this.getClassName(), iU.d && iU.d.HasTags(this) && (UU.tags = iU.d.GetTags(this)), UU.position = this.position.opU(), this.rotationQuaternion ? UU.rotationQuaternion = this.rotationQuaternion.opU … [truncated]
+         ss.name = this.name, ss.id = this.id, ss.uniqueId = this.uniqueId, ss.type = this.getClassName(), gs.c && gs.c.HasTags(this) && (ss.tags = gs.c.GetTags(this)), ss.position = this.position.cGs(), this.rotationQuaternion ? ss.rotationQuaternion = this.rotationQuaternion.cGs … [truncated]
```

#### 623. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5897-L5901` → after: `L5897-L5901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5897-L5901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5897-L5901) · [Before (L5897-L5901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5897-L5901)

```diff
-         if (uU && this.LJ) {
-           UU.geometryUniqueId = uU.uniqueId, UU.geometryId = uU.id, UU.LJ = [];
-           for (let uU = 0; uU < this.LJ.length; uU++) {
-             const FU = this.LJ[uU];
-             UU.LJ.push({
+         if (ds && this.KU) {
+           ss.geometryUniqueId = ds.uniqueId, ss.geometryId = ds.id, ss.KU = [];
+           for (let ds = 0; ds < this.KU.length; ds++) {
+             const xs = this.KU[ds];
+             ss.KU.push({
```

#### 624. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5910` → after: `L5910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5910) · [Before (L5910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5910)

```diff
-         if (this.material ? this.material.doNotSerialize || (UU.materialUniqueId = this.material.uniqueId, UU.materialId = this.material.id) : (this.material = null, UU.materialUniqueId = this._scene.defaultMaterial.uniqueId, UU.materialId = this._scene.defaultMaterial.id), this. … [truncated]
+         if (this.material ? this.material.doNotSerialize || (ss.materialUniqueId = this.material.uniqueId, ss.materialId = this.material.id) : (this.material = null, ss.materialUniqueId = this._scene.defaultMaterial.uniqueId, ss.materialId = this._scene.defaultMaterial.id), this. … [truncated]
```

#### 625. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5912` → after: `L5912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5912) · [Before (L5912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5912)

```diff
-           uU && (UU.physicsMass = uU.getParam("YA"), UU.physicsFriction = uU.getParam("friction"), UU.physicsRestitution = uU.getParam("YA"), UU.physicsImpostor = uU.type)
+           ds && (ss.physicsMass = ds.getParam("BX"), ss.physicsFriction = ds.getParam("friction"), ss.physicsRestitution = ds.getParam("BX"), ss.physicsImpostor = ds.type)
```

#### 626. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5923` → after: `L5923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5923) · [Before (L5923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5923)

```diff
-             oe: uU.oe,
+             jL: ds.jL,
```

#### 627. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5925-L5926` → after: `L5925-L5926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5925-L5926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5925-L5926) · [Before (L5925-L5926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5925-L5926)

```diff
-             position: uU.position.opU(),
-             Qo: uU.Qo.opU()
+             position: ds.position.cGs(),
+             yE: ds.yE.cGs()
```

#### 628. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5928` → after: `L5928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5928) · [Before (L5928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5928)

```diff
-           if (uU.parent && uU.parent._serializeAsParent(tU), uU.rotationQuaternion ? tU.rotationQuaternion = uU.rotationQuaternion.opU() : uU.rotation && (tU.rotation = uU.rotation.opU()), this.vY()._getComponent(XU.e.NAME_PHYSICSENGINE)) {
+           if (ds.parent && ds.parent._serializeAsParent(fs), ds.rotationQuaternion ? fs.rotationQuaternion = ds.rotationQuaternion.cGs() : ds.rotation && (fs.rotation = ds.rotation.cGs()), this.x_()._getComponent(ms.e.NAME_PHYSICSENGINE)) {
```

#### 629. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5930` → after: `L5930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5930) · [Before (L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5930)

```diff
-             UU && (tU.physicsMass = UU.getParam("YA"), tU.physicsFriction = UU.getParam("friction"), tU.physicsRestitution = UU.getParam("YA"), tU.physicsImpostor = UU.type)
+             ss && (fs.physicsMass = ss.getParam("BX"), fs.physicsFriction = ss.getParam("friction"), fs.physicsRestitution = ss.getParam("BX"), fs.physicsImpostor = ss.type)
```

#### 630. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5932` → after: `L5932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5932) · [Before (L5932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5932)

```diff
-           uU.metadata && (tU.metadata = uU.metadata), uU.actionManager && (tU.actions = uU.actionManager.serialize(uU.name)), UU.instances.push(tU), IU.b.AppendSerializedAnimations(uU, tU), tU.Ie = uU.serializeAnimationRanges()
+           ds.metadata && (fs.metadata = ds.metadata), ds.actionManager && (fs.actions = ds.actionManager.serialize(ds.name)), ss.instances.push(fs), zs.b.AppendSerializedAnimations(ds, fs), fs.pL = ds.serializeAnimationRanges()
```

#### 631. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5938` → after: `L5938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5938) · [Before (L5938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5938)

```diff
-             enablePicking: this.saU
+             enablePicking: this.zJs
```

#### 632. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5948` → after: `L5948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5948) · [Before (L5948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5948)

```diff
-         return IU.b.AppendSerializedAnimations(this, UU), UU.Ie = this.serializeAnimationRanges(), UU.layerMask = this.layerMask, UU.alphaIndex = this.alphaIndex, UU.hasVertexAlpha = this.hasVertexAlpha, UU.overlayAlpha = this.overlayAlpha, UU.overlayColor = this.overlayColor.opU … [truncated]
+         return zs.b.AppendSerializedAnimations(this, ss), ss.pL = this.serializeAnimationRanges(), ss.layerMask = this.layerMask, ss.alphaIndex = this.alphaIndex, ss.hasVertexAlpha = this.hasVertexAlpha, ss.overlayAlpha = this.overlayAlpha, ss.overlayColor = this.overlayColor.cGs … [truncated]
```

#### 633. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5955` → after: `L5955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5955) · [Before (L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5955)

```diff
-           if (UU.vertexCount !== this.getTotalVertices()) return kU.c.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
+           if (ss.vertexCount !== this.getTotalVertices()) return as.d.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."), void(this.morphTargetManager = null);
```

#### 634. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5960-L5961` → after: `L5960-L5961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5960-L5961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5960-L5961) · [Before (L5960-L5961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5960-L5961)

```diff
-             if (!tU) return void kU.c.Error("Invalid morph target. Target must have positions.");
-             this.geometry.setVerticesData(yU.n.PositionKind + uU, tU, !1, 3);
+             if (!fs) return void as.d.Error("Invalid morph target. Target must have positions.");
+             this.geometry.setVerticesData(cs.l.PositionKind + ds, fs, !1, 3);
```

#### 635. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5963` → after: `L5963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5963) · [Before (L5963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5963)

```diff
-             aU && this.geometry.setVerticesData(yU.n.NormalKind + uU, aU, !1, 3);
+             Bs && this.geometry.setVerticesData(cs.l.NormalKind + ds, Bs, !1, 3);
```

#### 636. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5965` → after: `L5965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5965) · [Before (L5965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5965)

```diff
-             gU && this.geometry.setVerticesData(yU.n.TangentKind + uU, gU, !1, 3);
+             Gs && this.geometry.setVerticesData(cs.l.TangentKind + ds, Gs, !1, 3);
```

#### 637. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5967` → after: `L5967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5967) · [Before (L5967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5967)

```diff
-             pU && this.geometry.setVerticesData(yU.n.UVKind + "_" + uU, pU, !1, 2);
+             Ys && this.geometry.setVerticesData(cs.l.UVKind + "_" + ds, Ys, !1, 2);
```

#### 638. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5969` → after: `L5969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5969) · [Before (L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5969)

```diff
-             nU && this.geometry.setVerticesData(yU.n.UV2Kind + "_" + uU, nU, !1, 2);
+             Xs && this.geometry.setVerticesData(cs.l.UV2Kind + "_" + ds, Xs, !1, 2);
```

#### 639. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5971` → after: `L5971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5971) · [Before (L5971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5971)

```diff
-             NU && this.geometry.setVerticesData(yU.n.ColorKind + uU, NU, !1, 4)
+             rs && this.geometry.setVerticesData(cs.l.ColorKind + ds, rs, !1, 4)
```

#### 640. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5975` → after: `L5975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5975) · [Before (L5975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5975)

```diff
-           for (; this.geometry.isVerticesDataPresent(yU.n.PositionKind + UU);) this.geometry.removeVerticesData(yU.n.PositionKind + UU), this.geometry.isVerticesDataPresent(yU.n.NormalKind + UU) && this.geometry.removeVerticesData(yU.n.NormalKind + UU), this.geometry.isVerticesDa … [truncated]
+           for (; this.geometry.isVerticesDataPresent(cs.l.PositionKind + ss);) this.geometry.removeVerticesData(cs.l.PositionKind + ss), this.geometry.isVerticesDataPresent(cs.l.NormalKind + ss) && this.geometry.removeVerticesData(cs.l.NormalKind + ss), this.geometry.isVerticesDa … [truncated]
```

#### 641. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5980` → after: `L5980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5980) · [Before (L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5980)

```diff
-         if (UU.type && "LinesMesh" === UU.type ? tU = YU._LinesMeshParser(UU, uU) : UU.type && "GroundMesh" === UU.type ? tU = YU._GroundMeshParser(UU, uU) : UU.type && "GoldbergMesh" === UU.type ? tU = YU._GoldbergMeshParser(UU, uU) : UU.type && "GreasedLineMesh" === UU.type ? t … [truncated]
+         if (ss.type && "LinesMesh" === ss.type ? fs = Ds._LinesMeshParser(ss, ds) : ss.type && "GroundMesh" === ss.type ? fs = Ds._GroundMeshParser(ss, ds) : ss.type && "GoldbergMesh" === ss.type ? fs = Ds._GoldbergMeshParser(ss, ds) : ss.type && "GreasedLineMesh" === ss.type ? f … [truncated]
```

#### 642. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5986` → after: `L5986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5986) · [Before (L5986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5986)

```diff
-           EU.b.ParseAnimationRanges(tU, UU, uU)
+           Ws.e.ParseAnimationRanges(fs, ss, ds)
```

#### 643. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L5996` → after: `L5996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R5996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L5996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L5996) · [Before (L5996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L5996)

```diff
-             if (FU.id && (aU.id = FU.id), iU.d && (FU.tags ? iU.d.AddTagsTo(aU, FU.tags) : iU.d.AddTagsTo(aU, UU.tags)), aU.position = PU.p.FromArray(FU.position), void 0 !== FU.metadata && (aU.metadata = FU.metadata), void 0 !== FU.parentId && (aU._waitingParentId = FU.parentId) … [truncated]
+             if (xs.id && (Bs.id = xs.id), gs.c && (xs.tags ? gs.c.AddTagsTo(Bs, xs.tags) : gs.c.AddTagsTo(Bs, ss.tags)), Bs.position = Ss.o.FromArray(xs.position), void 0 !== xs.metadata && (Bs.metadata = xs.metadata), void 0 !== xs.parentId && (Bs._waitingParentId = xs.parentId) … [truncated]
```

#### 644. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6002` → after: `L6002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6002) · [Before (L6002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6002)

```diff
-               EU.b.ParseAnimationRanges(aU, FU, uU), FU.autoAnimate && uU.beginAnimation(aU, FU.autoAnimateFrom, FU.autoAnimateTo, FU.autoAnimateLoop, FU.autoAnimateSpeed || 1)
+               Ws.e.ParseAnimationRanges(Bs, xs, ds), xs.autoAnimate && ds.beginAnimation(Bs, xs.autoAnimateFrom, xs.autoAnimateTo, xs.autoAnimateLoop, xs.autoAnimateSpeed || 1)
```

#### 645. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6007` → after: `L6007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6007) · [Before (L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6007)

```diff
-           if (tU.saU = !!uU.enablePicking, uU.matrixData ? (tU.IFU("matrix", new Float32Array(uU.matrixData), 16, !1), tU._thinInstanceDataStorage.matrixBufferSize = uU.matrixBufferSize, tU._thinInstanceDataStorage.instancesCount = uU.instancesCount) : tU._thinInstanceDataStorage … [truncated]
+           if (fs.zJs = !!ds.enablePicking, ds.matrixData ? (fs.sfs("matrix", new Float32Array(ds.matrixData), 16, !1), fs._thinInstanceDataStorage.matrixBufferSize = ds.matrixBufferSize, fs._thinInstanceDataStorage.instancesCount = ds.instancesCount) : fs._thinInstanceDataStorage … [truncated]
```

#### 646. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6009` → after: `L6009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6009) · [Before (L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6009)

```diff
-             for (const UU in uU.data) tU.IFU(UU, new Float32Array(uU.data[UU]), uU.strides[UU], !1), tU._userThinInstanceBuffersStorage.sizes[UU] = uU.sizes[UU]
+             for (const ss in ds.data) fs.sfs(ss, new Float32Array(ds.data[ss]), ds.strides[ss], !1), fs._userThinInstanceBuffersStorage.sizes[ss] = ds.sizes[ss]
```

#### 647. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6017` → after: `L6017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6017) · [Before (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6017)

```diff
-           const uU = this.getVerticesData(yU.n.PositionKind);
+           const ds = this.getVerticesData(cs.l.PositionKind);
```

#### 648. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6019` → after: `L6019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6019) · [Before (L6019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6019)

```diff
-           UU._sourcePositions = new Float32Array(uU), this.isVertexBufferUpdatable(yU.n.PositionKind) || this.setVerticesData(yU.n.PositionKind, uU, !0)
+           ss._sourcePositions = new Float32Array(ds), this.isVertexBufferUpdatable(cs.l.PositionKind) || this.setVerticesData(cs.l.PositionKind, ds, !0)
```

#### 649. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6026` → after: `L6026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6026) · [Before (L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6026)

```diff
-           const uU = this.getVerticesData(yU.n.NormalKind);
+           const ds = this.getVerticesData(cs.l.NormalKind);
```

#### 650. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6028` → after: `L6028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6028) · [Before (L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6028)

```diff
-           UU._sourceNormals = new Float32Array(uU), this.isVertexBufferUpdatable(yU.n.NormalKind) || this.setVerticesData(yU.n.NormalKind, uU, !0)
+           ss._sourceNormals = new Float32Array(ds), this.isVertexBufferUpdatable(cs.l.NormalKind) || this.setVerticesData(cs.l.NormalKind, ds, !0)
```

#### 651. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6034-L6038` → after: `L6034-L6038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6034-L6038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6034-L6038) · [Before (L6034-L6038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6034-L6038)

```diff
-         if (this.geometry._softwareSkinningFrameId == this.vY().getFrameId()) return this;
-         if (this.geometry._softwareSkinningFrameId = this.vY().getFrameId(), !this.isVerticesDataPresent(yU.n.PositionKind)) return this;
-         if (!this.isVerticesDataPresent(yU.n.MatricesIndicesKind)) return this;
-         if (!this.isVerticesDataPresent(yU.n.MatricesWeightsKind)) return this;
-         const uU = this.isVerticesDataPresent(yU.n.NormalKind),
+         if (this.geometry._softwareSkinningFrameId == this.x_().getFrameId()) return this;
+         if (this.geometry._softwareSkinningFrameId = this.x_().getFrameId(), !this.isVerticesDataPresent(cs.l.PositionKind)) return this;
+         if (!this.isVerticesDataPresent(cs.l.MatricesIndicesKind)) return this;
+         if (!this.isVerticesDataPresent(cs.l.MatricesWeightsKind)) return this;
+         const ds = this.isVerticesDataPresent(cs.l.NormalKind),
```

#### 652. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6041-L6042` → after: `L6041-L6042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6041-L6042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6041-L6042) · [Before (L6041-L6042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6041-L6042)

```diff
-           const UU = this.LJ.slice();
-           this.setPositionsForCPUSkinning(), this.LJ = UU
+           const ss = this.KU.slice();
+           this.setPositionsForCPUSkinning(), this.KU = ss
```

#### 653. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6045` → after: `L6045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6045) · [Before (L6045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6045)

```diff
-         let tU = this.getVerticesData(yU.n.PositionKind);
+         let fs = this.getVerticesData(cs.l.PositionKind);
```

#### 654. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6048` → after: `L6048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6048) · [Before (L6048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6048)

```diff
-         let aU = this.getVerticesData(yU.n.NormalKind);
+         let Bs = this.getVerticesData(cs.l.NormalKind);
```

#### 655. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6053-L6054` → after: `L6053-L6054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6053-L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6053-L6054) · [Before (L6053-L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6053-L6054)

```diff
-         const gU = this.getVerticesData(yU.n.MatricesIndicesKind),
-           pU = this.getVerticesData(yU.n.MatricesWeightsKind);
+         const Gs = this.getVerticesData(cs.l.MatricesIndicesKind),
+           Ys = this.getVerticesData(cs.l.MatricesWeightsKind);
```

#### 656. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6057-L6058` → after: `L6057-L6058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6057-L6058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6057-L6058) · [Before (L6057-L6058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6057-L6058)

```diff
-           NU = nU ? this.getVerticesData(yU.n.MatricesIndicesExtraKind) : null,
-           dU = nU ? this.getVerticesData(yU.n.MatricesWeightsExtraKind) : null,
+           rs = Xs ? this.getVerticesData(cs.l.MatricesIndicesExtraKind) : null,
+           Es = Xs ? this.getVerticesData(cs.l.MatricesWeightsExtraKind) : null,
```

#### 657. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6060-L6062` → after: `L6060-L6062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6060-L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6060-L6062) · [Before (L6060-L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6060-L6062)

```diff
-           oU = PU.p.Zero(),
-           WU = new PU.e,
-           KU = new PU.e;
+           Ns = Ss.o.Zero(),
+           Ks = new Ss.d,
+           ws = new Ss.d;
```

#### 658. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6066` → after: `L6066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6066) · [Before (L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6066)

```diff
-           for (xU = 0; xU < 4; xU++) UU = pU[LU + xU], UU > 0 && (PU.e.FromFloat32ArrayToRefScaled(AU, Math.floor(16 * gU[LU + xU]), UU, KU), WU.addToSelf(KU));
+           for (Ls = 0; Ls < 4; Ls++) ss = Ys[Vs + Ls], ss > 0 && (Ss.d.FromFloat32ArrayToRefScaled(qs, Math.floor(16 * Gs[Vs + Ls]), ss, ws), Ks.addToSelf(ws));
```

#### 659. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6068-L6069` → after: `L6068-L6069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6068-L6069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6068-L6069) · [Before (L6068-L6069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6068-L6069)

```diff
-             for (xU = 0; xU < 4; xU++) UU = dU[LU + xU], UU > 0 && (PU.e.FromFloat32ArrayToRefScaled(AU, Math.floor(16 * NU[LU + xU]), UU, KU), WU.addToSelf(KU));
-           PU.p.TransformCoordinatesFromFloatsToRef(FU._sourcePositions[eU], FU._sourcePositions[eU + 1], FU._sourcePositions[eU + 2], WU, oU), oU.toArray(tU, eU), uU && (PU.p.TransformNormalFromFloatsToRef(FU._sourceNormals[eU], FU._sourceNormals[eU + 1], FU._sourceNormals[eU + 2 … [truncated]
+             for (Ls = 0; Ls < 4; Ls++) ss = Es[Vs + Ls], ss > 0 && (Ss.d.FromFloat32ArrayToRefScaled(qs, Math.floor(16 * rs[Vs + Ls]), ss, ws), Ks.addToSelf(ws));
+           Ss.o.TransformCoordinatesFromFloatsToRef(xs._sourcePositions[Fs], xs._sourcePositions[Fs + 1], xs._sourcePositions[Fs + 2], Ks, Ns), Ns.toArray(fs, Fs), ds && (Ss.o.TransformNormalFromFloatsToRef(xs._sourceNormals[Fs], xs._sourceNormals[Fs + 1], xs._sourceNormals[Fs + 2 … [truncated]
```

#### 660. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6071` → after: `L6071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6071) · [Before (L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6071)

```diff
-         return this.updateVerticesData(yU.n.PositionKind, tU), uU && this.updateVerticesData(yU.n.NormalKind, aU), this
+         return this.updateVerticesData(cs.l.PositionKind, fs), ds && this.updateVerticesData(cs.l.NormalKind, Bs), this
```

#### 661. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6077` → after: `L6077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6077) · [Before (L6077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6077)

```diff
-           const UU = tU.nD().boundingBox;
+           const ss = fs.A_().boundingBox;
```

#### 662. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6084-L6085` → after: `L6084-L6085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6084-L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6084-L6085) · [Before (L6084-L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6084-L6085)

```diff
-           min: PU.p.Zero(),
-           max: PU.p.Zero()
+           min: Ss.o.Zero(),
+           max: Ss.o.Zero()
```

#### 663. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6090` → after: `L6090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6090) · [Before (L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6090)

```diff
-         return PU.p.Center(uU.min, uU.max)
+         return Ss.o.Center(ds.min, ds.max)
```

#### 664. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6106` → after: `L6106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6106) · [Before (L6106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6106)

```diff
-         return await (0, sU.i)(YU._MergeMeshesCoroutine(UU, uU, FU, tU, aU, gU, !0), (0, sU.c)())
+         return await (0, es.h)(Ds._MergeMeshesCoroutine(ss, ds, xs, fs, Bs, Gs, !0), (0, es.b)())
```

#### 665. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6119` → after: `L6119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6119) · [Before (L6119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6119)

```diff
-             if (FU += UU[uU].getTotalVertices(), FU >= 65536) return kU.c.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
+             if (xs += ss[ds].getTotalVertices(), xs >= 65536) return as.d.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"), null
```

#### 666. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6129-L6130` → after: `L6129-L6130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6129-L6130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6129-L6130) · [Before (L6129-L6130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6129-L6130)

```diff
-           if (FU.JY) return kU.c.Warn("Cannot merge instance meshes."), null;
-           if (WU !== FU.sideOrientation) return kU.c.Warn("Cannot merge meshes with different sideOrientation values."), null;
+           if (xs.J_) return as.d.Warn("Cannot merge instance meshes."), null;
+           if (Ks !== xs.sideOrientation) return as.d.Warn("Cannot merge meshes with different sideOrientation values."), null;
```

#### 667. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6136-L6140` → after: `L6136-L6140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6136-L6140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6136-L6140) · [Before (L6136-L6140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6136-L6140)

```diff
-                 if (uU instanceof QU.d) {
-                   for (let UU = 0; UU < uU.BFU.length; UU++) dU.indexOf(uU.BFU[UU]) < 0 && dU.push(uU.BFU[UU]);
-                   for (let tU = 0; tU < FU.LJ.length; tU++) AU.push(dU.indexOf(uU.BFU[FU.LJ[tU].materialIndex])), oU.push({
-                     start: UU + FU.LJ[tU].indexStart,
-                     count: FU.LJ[tU].indexCount
+                 if (ds instanceof Cs.e) {
+                   for (let ss = 0; ss < ds.dfs.length; ss++) Es.indexOf(ds.dfs[ss]) < 0 && Es.push(ds.dfs[ss]);
+                   for (let fs = 0; fs < xs.KU.length; fs++) qs.push(Es.indexOf(ds.dfs[xs.KU[fs].materialIndex])), Ns.push({
+                     start: ss + xs.KU[fs].indexStart,
+                     count: xs.KU[fs].indexCount
```

#### 668. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6144-L6146` → after: `L6144-L6146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6144-L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6144-L6146) · [Before (L6144-L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6144-L6146)

```diff
-                   for (let tU = 0; tU < FU.LJ.length; tU++) AU.push(dU.indexOf(uU)), oU.push({
-                     start: UU + FU.LJ[tU].indexStart,
-                     count: FU.LJ[tU].indexCount
+                   for (let fs = 0; fs < xs.KU.length; fs++) qs.push(Es.indexOf(ds)), Ns.push({
+                     start: ss + xs.KU[fs].indexStart,
+                     count: xs.KU[fs].indexCount
```

#### 669. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6150-L6152` → after: `L6150-L6152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6150-L6152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6150-L6152) · [Before (L6150-L6152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6150-L6152)

```diff
-                 for (let uU = 0; uU < FU.LJ.length; uU++) AU.push(0), oU.push({
-                   start: UU + FU.LJ[uU].indexStart,
-                   count: FU.LJ[uU].indexCount
+                 for (let ds = 0; ds < xs.KU.length; ds++) qs.push(0), Ns.push({
+                   start: ss + xs.KU[ds].indexStart,
+                   count: xs.KU[ds].indexCount
```

#### 670. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6172` → after: `L6172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6172) · [Before (L6172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6172)

```diff
-               vertexData: cU.e.ExtractFromMesh(UU, !1, !1),
+               vertexData: Hs.d.ExtractFromMesh(ss, !1, !1),
```

#### 671. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6187` → after: `L6187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6187) · [Before (L6187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6187)

```diff
-         aU || (aU = new YU(NU.name + "_merged", NU.vY()));
+         Bs || (Bs = new Ds(rs.name + "_merged", rs.x_()));
```

#### 672. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6194-L6195` → after: `L6194-L6195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6194-L6195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6194-L6195) · [Before (L6194-L6195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6194-L6195)

```diff
-           for (aU.releaseSubMeshes(), uU = 0; uU < oU.length;) SU.e.CreateFromIndices(0, oU[uU].start, oU[uU].count, aU, void 0, !1), uU++;
-           for (const UU of aU.LJ) UU.refreshBoundingInfo();
+           for (Bs.releaseSubMeshes(), ds = 0; ds < Ns.length;) Ts.c.CreateFromIndices(0, Ns[ds].start, Ns[ds].count, Bs, void 0, !1), ds++;
+           for (const ss of Bs.KU) ss.refreshBoundingInfo();
```

#### 673. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6199-L6201` → after: `L6199-L6201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6199-L6201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6199-L6201) · [Before (L6199-L6201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6199-L6201)

```diff
-           const UU = new QU.d(NU.name + "_merged", NU.vY());
-           UU.BFU = dU;
-           for (let uU = 0; uU < aU.LJ.length; uU++) aU.LJ[uU].materialIndex = AU[uU];
+           const ss = new Cs.e(rs.name + "_merged", rs.x_());
+           ss.dfs = Es;
+           for (let ds = 0; ds < Bs.KU.length; ds++) Bs.KU[ds].materialIndex = qs[ds];
```

#### 674. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6206` → after: `L6206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6206) · [Before (L6206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6206)

```diff
-       hFU(UU) {
+       oxs(ss) {
```

#### 675. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6209` → after: `L6209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6209) · [Before (L6209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6209)

```diff
-       yFU(UU) {
+       Ixs(ss) {
```

#### 676. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6220` → after: `L6220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6220) · [Before (L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6220)

```diff
-         return this._scene.useRightHandedSystem && this.sideOrientation === ZU.c.CounterClockWiseSideOrientation
+         return this._scene.useRightHandedSystem && this.sideOrientation === ys.d.CounterClockWiseSideOrientation
```

#### 677. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6223-L6224` → after: `L6223-L6224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6223-L6224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6223-L6224) · [Before (L6223-L6224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6223-L6224)

```diff
-         const uU = this.vY();
-         return uU.forcePointsCloud ? ZU.c.PointFillMode : uU.forceWireframe ? ZU.c.WireFrameFillMode : this.overrideRenderingFillMode ?? UU
+         const ds = this.x_();
+         return ds.forcePointsCloud ? ys.d.PointFillMode : ds.forceWireframe ? ys.d.WireFrameFillMode : this.overrideRenderingFillMode ?? ss
```

#### 678. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6305-L6306` → after: `L6305-L6306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6305-L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6305-L6306) · [Before (L6305-L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6305-L6306)

```diff
-     YU.FRONTSIDE = cU.e.FRONTSIDE, YU.BACKSIDE = cU.e.BACKSIDE, YU.DOUBLESIDE = cU.e.DOUBLESIDE, YU.DEFAULTSIDE = cU.e.DEFAULTSIDE, YU.NO_CAP = 0, YU.CAP_START = 1, YU.CAP_END = 2, YU.CAP_ALL = 3, YU.NO_FLIP = 0, YU.FLIP_TILE = 1, YU.ROTATE_TILE = 2, YU.FLIP_ROW = 3, YU.ROTATE_RO … [truncated]
-       throw (0, MU.i)("GroundMesh")
+     Ds.FRONTSIDE = Hs.d.FRONTSIDE, Ds.BACKSIDE = Hs.d.BACKSIDE, Ds.DOUBLESIDE = Hs.d.DOUBLESIDE, Ds.DEFAULTSIDE = Hs.d.DEFAULTSIDE, Ds.NO_CAP = 0, Ds.CAP_START = 1, Ds.CAP_END = 2, Ds.CAP_ALL = 3, Ds.NO_FLIP = 0, Ds.FLIP_TILE = 1, Ds.ROTATE_TILE = 2, Ds.FLIP_ROW = 3, Ds.ROTATE_RO … [truncated]
+       throw (0, os.h)("GroundMesh")
```

#### 679. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6308` → after: `L6308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6308) · [Before (L6308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6308)

```diff
-       throw (0, MU.i)("GoldbergMesh")
+       throw (0, os.h)("GoldbergMesh")
```

#### 680. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6310` → after: `L6310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6310) · [Before (L6310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6310)

```diff
-       throw (0, MU.i)("LinesMesh")
+       throw (0, os.h)("LinesMesh")
```

#### 681. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6312` → after: `L6312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6312) · [Before (L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6312)

```diff
-       throw (0, MU.i)("GreasedLineMesh")
+       throw (0, os.h)("GreasedLineMesh")
```

#### 682. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6314` → after: `L6314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6314) · [Before (L6314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6314)

```diff
-       throw (0, MU.i)("GreasedLineRibbonMesh")
+       throw (0, os.h)("GreasedLineRibbonMesh")
```

#### 683. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6316` → after: `L6316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6316) · [Before (L6316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6316)

```diff
-       throw (0, MU.i)("TrailMesh")
+       throw (0, os.h)("TrailMesh")
```

#### 684. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6318` → after: `L6318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6318) · [Before (L6318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6318)

```diff
-       throw (0, MU.i)("GaussianSplattingMesh")
+       throw (0, os.h)("GaussianSplattingMesh")
```

#### 685. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6320` → after: `L6320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6320) · [Before (L6320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6320)

```diff
-       throw (0, MU.i)("GaussianSplattingPartProxyMesh")
+       throw (0, os.h)("GaussianSplattingPartProxyMesh")
```

#### 686. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6322` → after: `L6322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6322) · [Before (L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6322)

```diff
-       throw (0, MU.i)("GaussianSplattingCompoundMesh")
+       throw (0, os.h)("GaussianSplattingCompoundMesh")
```

#### 687. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6327-L6328` → after: `L6327-L6328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6327-L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6327-L6328) · [Before (L6327-L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6327-L6328)

```diff
-       VU || (VU = !0, (0, BU.f)("BABYLON.Mesh", YU))
-     }(tU = YU.prototype).VV ?? (tU.VV = (0, MU.g)("Mesh", "VV")), (aU = YU.prototype).simplify ?? (aU.simplify = (0, MU.g)("Mesh", "simplify")), (gU = YU.prototype).thinInstanceAdd ?? (gU.thinInstanceAdd = (0, MU.g)("Mesh", "thinInstanceAdd")), (pU = YU.prototype).thinInstanceAdd … [truncated]
+       sj || (sj = !0, (0, ls.e)("BABYLON.Mesh", Ds))
+     }(fs = Ds.prototype).T_ ?? (fs.T_ = (0, os.g)("Mesh", "T_")), (Bs = Ds.prototype).simplify ?? (Bs.simplify = (0, os.g)("Mesh", "simplify")), (Gs = Ds.prototype).thinInstanceAdd ?? (Gs.thinInstanceAdd = (0, os.g)("Mesh", "thinInstanceAdd")), (Ys = Ds.prototype).thinInstanceAdd … [truncated]
```

#### 688. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6330` → after: `L6330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6330) · [Before (L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6330)

```diff
-   44188: (UU, uU, FU) => {
+   44152: (ss, ds, xs) => {
```

#### 689. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6332` → after: `L6332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6332) · [Before (L6332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6332)

```diff
-       e: () => xU
+       d: () => Ls
```

#### 690. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6334-L6339` → after: `L6334-L6341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6334-L6341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6334-L6341) · [Before (L6334-L6339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6334-L6339)

```diff
-     var tU = FU(43768),
-       aU = FU(40401),
-       gU = FU(43903),
-       pU = FU(43658),
-       nU = FU(40516),
-       NU = FU(42047),
+     var fs = xs(43720),
+       Bs = xs(40273),
+       Gs = xs(43867),
+       Ys = xs(43610),
+       Xs = xs(40390),
+       rs = xs(42004),
+       Es = xs(43723),
+       qs = xs(44143),
```

#### 691. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6341-L6343` → after: `L6343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6343) · [Before (L6341-L6343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6341-L6343)

```diff
-       AU = FU(44185),
-       oU = FU(43815),
-       WU = FU(44068);
+       Ks = xs(44023);
```

#### 692. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6350` → after: `L6350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6350) · [Before (L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6350)

```diff
-           this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, AU.g)(this._applyToCoroutine.bind(this)), this.uniqueId = UU._UniqueIdGenerator, UU._UniqueIdGenerator++
+           this.uniqueId = 0, this.metadata = {}, this._applyTo = (0, qs.f)(this._applyToCoroutine.bind(this)), this.uniqueId = ss._UniqueIdGenerator, ss._UniqueIdGenerator++
```

#### 693. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6353-L6354` → after: `L6353-L6354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6353-L6354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6353-L6354) · [Before (L6353-L6354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6353-L6354)

```diff
-           switch (UU.length || NU.c.Warn(`Setting vertex data kind '${uU}' with an empty array`), uU) {
-             case gU.n.PositionKind:
+           switch (ss.length || rs.d.Warn(`Setting vertex data kind '${ds}' with an empty array`), ds) {
+             case Gs.l.PositionKind:
```

#### 694. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6357` → after: `L6357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6357) · [Before (L6357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6357)

```diff
-             case gU.n.NormalKind:
+             case Gs.l.NormalKind:
```

#### 695. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6360` → after: `L6360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6360) · [Before (L6360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6360)

```diff
-             case gU.n.TangentKind:
+             case Gs.l.TangentKind:
```

#### 696. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6363` → after: `L6363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6363) · [Before (L6363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6363)

```diff
-             case gU.n.UVKind:
+             case Gs.l.UVKind:
```

#### 697. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6366` → after: `L6366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6366) · [Before (L6366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6366)

```diff
-             case gU.n.UV2Kind:
+             case Gs.l.UV2Kind:
```

#### 698. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6369` → after: `L6369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6369) · [Before (L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6369)

```diff
-             case gU.n.UV3Kind:
+             case Gs.l.UV3Kind:
```

#### 699. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6372` → after: `L6372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6372) · [Before (L6372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6372)

```diff
-             case gU.n.UV4Kind:
+             case Gs.l.UV4Kind:
```

#### 700. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6375` → after: `L6375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6375) · [Before (L6375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6375)

```diff
-             case gU.n.UV5Kind:
+             case Gs.l.UV5Kind:
```

#### 701. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6378` → after: `L6378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6378) · [Before (L6378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6378)

```diff
-             case gU.n.UV6Kind:
+             case Gs.l.UV6Kind:
```

#### 702. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6381` → after: `L6381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6381) · [Before (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6381)

```diff
-             case gU.n.ColorKind:
+             case Gs.l.ColorKind:
```

#### 703. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6384` → after: `L6384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6384) · [Before (L6384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6384)

```diff
-             case gU.n.MatricesIndicesKind:
+             case Gs.l.MatricesIndicesKind:
```

#### 704. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6387` → after: `L6387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6387) · [Before (L6387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6387)

```diff
-             case gU.n.MatricesWeightsKind:
+             case Gs.l.MatricesWeightsKind:
```

#### 705. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6390` → after: `L6390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6390) · [Before (L6390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6390)

```diff
-             case gU.n.MatricesIndicesExtraKind:
+             case Gs.l.MatricesIndicesExtraKind:
```

#### 706. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6393` → after: `L6393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6393) · [Before (L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6393)

```diff
-             case gU.n.MatricesWeightsExtraKind:
+             case Gs.l.MatricesWeightsExtraKind:
```

#### 707. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6411` → after: `L6411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6411) · [Before (L6411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6411)

```diff
-           if (this.positions && (UU.setVerticesData(gU.n.PositionKind, this.positions, uU), FU && (yield)), this.normals && (UU.setVerticesData(gU.n.NormalKind, this.normals, uU), FU && (yield)), this.tangents && (UU.setVerticesData(gU.n.TangentKind, this.tangents, uU), FU && (yi … [truncated]
+           if (this.positions && (ss.setVerticesData(Gs.l.PositionKind, this.positions, ds), xs && (yield)), this.normals && (ss.setVerticesData(Gs.l.NormalKind, this.normals, ds), xs && (yield)), this.tangents && (ss.setVerticesData(Gs.l.TangentKind, this.tangents, ds), xs && (yi … [truncated]
```

#### 708. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6413` → after: `L6413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6413) · [Before (L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6413)

```diff
-             UU.setVerticesData(gU.n.ColorKind, this.colors, uU, tU), this.hasVertexAlpha && void 0 !== UU.hasVertexAlpha && (UU.hasVertexAlpha = !0), FU && (yield)
+             ss.setVerticesData(Gs.l.ColorKind, this.colors, ds, fs), this.hasVertexAlpha && void 0 !== ss.hasVertexAlpha && (ss.hasVertexAlpha = !0), xs && (yield)
```

#### 709. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6415` → after: `L6415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6415) · [Before (L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6415)

```diff
-           if (this.matricesIndices && (UU.setVerticesData(gU.n.MatricesIndicesKind, this.matricesIndices, uU), FU && (yield)), this.matricesWeights && (UU.setVerticesData(gU.n.MatricesWeightsKind, this.matricesWeights, uU), FU && (yield)), this.matricesIndicesExtra && (UU.setVert … [truncated]
+           if (this.matricesIndices && (ss.setVerticesData(Gs.l.MatricesIndicesKind, this.matricesIndices, ds), xs && (yield)), this.matricesWeights && (ss.setVerticesData(Gs.l.MatricesWeightsKind, this.matricesWeights, ds), xs && (yield)), this.matricesIndicesExtra && (ss.setVert … [truncated]
```

#### 710. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6417-L6418` → after: `L6417-L6418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6417-L6418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6417-L6418) · [Before (L6417-L6418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6417-L6418)

```diff
-             uU.LJ = [];
-             for (const UU of this.materialInfos) new WU.e(UU.materialIndex, UU.verticesStart, UU.verticesCount, UU.indexStart, UU.indexCount, uU)
+             ds.KU = [];
+             for (const ss of this.materialInfos) new Ks.c(ss.materialIndex, ss.verticesStart, ss.verticesCount, ss.indexStart, ss.indexCount, ds)
```

#### 711. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6423` → after: `L6423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6423) · [Before (L6423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6423)

```diff
-           return this.positions && UU.updateVerticesData(gU.n.PositionKind, this.positions, uU, FU), this.normals && UU.updateVerticesData(gU.n.NormalKind, this.normals, uU, FU), this.tangents && UU.updateVerticesData(gU.n.TangentKind, this.tangents, uU, FU), this.uvs && UU.updat … [truncated]
+           return this.positions && ss.updateVerticesData(Gs.l.PositionKind, this.positions, ds, xs), this.normals && ss.updateVerticesData(Gs.l.NormalKind, this.normals, ds, xs), this.tangents && ss.updateVerticesData(Gs.l.TangentKind, this.tangents, ds, xs), this.uvs && ss.updat … [truncated]
```

#### 712. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6428-L6430` → after: `L6428-L6430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6428-L6430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6428-L6430) · [Before (L6428-L6430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6428-L6430)

```diff
-           const gU = aU.m.tL[0],
-             pU = aU.m.tL[1];
-           for (let nU = FU; nU < FU + tU; nU += 3) aU.p.FromArrayToRef(UU, nU, gU), aU.p.TransformCoordinatesToRef(gU, uU, pU), UU[nU] = pU.x, UU[nU + 1] = pU.y, UU[nU + 2] = pU.z
+           const Gs = Bs.k.kK[0],
+             Ys = Bs.k.kK[1];
+           for (let Xs = xs; Xs < xs + fs; Xs += 3) Bs.o.FromArrayToRef(ss, Xs, Gs), Bs.o.TransformCoordinatesToRef(Gs, ds, Ys), ss[Xs] = Ys.x, ss[Xs + 1] = Ys.y, ss[Xs + 2] = Ys.z
```

#### 713. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6435-L6437` → after: `L6435-L6437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6435-L6437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6435-L6437) · [Before (L6435-L6437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6435-L6437)

```diff
-           const gU = aU.m.tL[0],
-             pU = aU.m.tL[1];
-           for (let nU = FU; nU < FU + tU; nU += 3) aU.p.FromArrayToRef(UU, nU, gU), aU.p.TransformNormalToRef(gU, uU, pU), UU[nU] = pU.x, UU[nU + 1] = pU.y, UU[nU + 2] = pU.z
+           const Gs = Bs.k.kK[0],
+             Ys = Bs.k.kK[1];
+           for (let Xs = xs; Xs < xs + fs; Xs += 3) Bs.o.FromArrayToRef(ss, Xs, Gs), Bs.o.TransformNormalToRef(Gs, ds, Ys), ss[Xs] = Ys.x, ss[Xs + 1] = Ys.y, ss[Xs + 2] = Ys.z
```

#### 714. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6442-L6444` → after: `L6442-L6444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6442-L6444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/313.js#L6442-L6444) · [Before (L6442-L6444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/313.js#L6442-L6444)

```diff
-           const gU = aU.m.Vector4[0],
-             pU = aU.m.Vector4[1];
-           for (let nU = FU; nU < FU + tU; nU += 4) aU.s.FromArrayToRef(UU, nU, gU), aU.s.TransformNormalToRef(gU, uU, pU), UU[nU] = pU.x, UU[nU + 1] = pU.y, UU[nU + 2] = pU.z, UU[nU + 3] = pU.w
+           const Gs = Bs.k.Vector4[0],
+             Ys = Bs.k.Vector4[1];
+           for (let Xs = xs; Xs < xs + fs; Xs += 4) Bs.p.FromArrayToRef(ss, Xs, Gs), Bs.p.TransformNormalToRef(Gs, ds, Ys), ss[Xs] = Ys.x, ss[Xs + 1] = Ys.y, ss[Xs + 2] = Ys.z, ss[Xs + 3] = Ys.w
```
