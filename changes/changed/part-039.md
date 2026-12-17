# Changed — Bundle Modifications Report (Part 039 / 106)

- **Updated at**: `2026-12-18T01:11 JST`
- **Part**: `39 / 106` (**295** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 038](part-038.md) · [Part 040 →](part-040.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/340.js` (kqlyxh.90a31328 → kq0h7.48001e13 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/340.js` (304 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a)

#### 131. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1844-L1849` → after: `L2284-L2288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2284-L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2284-L2288) · [Before (L1844-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L1844-L1849)

```diff
-       isInFrustum(II) {
-         const JI = this.centerWorld,
-           iI = this.radiusWorld;
-         for (let pI = 0; pI < 6; pI++)
-           if (II[pI].dotCoordinate(JI) <= -iI) return !1;
-         return !0
+       init() {}
+       attach(OO) {
+         this._attachedCamera = OO, this._onAfterCheckInputsObserver = OO.onAfterCheckInputsObservable.add((() => {
+           this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTra … [truncated]
+         }))
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1851-L1855` → after: `L2290-L2291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2290-L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2290-L2291) · [Before (L1851-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L1851-L1855)

```diff
-       isCenterInFrustum(II) {
-         const JI = this.centerWorld;
-         for (let iI = 0; iI < 6; iI++)
-           if (II[iI].dotCoordinate(JI) < 0) return !1;
-         return !0
+       detach() {
+         this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChange … [truncated]
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1857-L1859` → after: `L2293-L2294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2293-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2293-L2294) · [Before (L1857-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L1857-L1859)

```diff
-       intersectsPoint(II) {
-         const JI = rI.v.DistanceSquared(this.centerWorld, II);
-         return !(this.radiusWorld * this.radiusWorld < JI)
+       _isRadiusAtLimit(OO) {
+         return !!this._attachedCamera && (this._attachedCamera.radius === OO && !this._radiusIsAnimating)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1861-L1864` → after: `L2296-L2300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2296-L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2296-L2300) · [Before (L1861-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L1861-L1864)

```diff
-       static Intersects(II, JI) {
-         const iI = rI.v.DistanceSquared(II.centerWorld, JI.centerWorld),
-           pI = II.radiusWorld + JI.radiusWorld;
-         return !(pI * pI < iI)
+       _applyBoundRadiusAnimation(OO) {
+         if (!this._attachedCamera) return;
+         this._radiusBounceTransition || (XO.EasingFunction.setEasingMode(XO.EasingMode), this._radiusBounceTransition = xO.b.CreateAnimation("radius", xO.b.ANIMATIONTYPE_FLOAT, 60, XO.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attach … [truncated]
+         const DO = xO.b.TransitionTo("radius", this._attachedCamera.radius + OO, this._attachedCamera, this._attachedCamera.iG(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
+         DO && this._animatables.push(DO)
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1866-L1869` → after: `L2302-L2306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2302-L2306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2302-L2306) · [Before (L1866-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L1866-L1869)

```diff
-       static CreateFromCenterAndRadius(II, JI, iI) {
-         this._TmpVector3[0].WU(II), this._TmpVector3[1].WiI(0, 0, JI), this._TmpVector3[2].WU(II), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].LpI(this._TmpVector3[1]);
-         const pI = new EI(this._TmpVector3[0], this._TmpVector3[2]);
-         return pI._worldMatrix = iI || rI.e.Identity(), pI
+       _clearAnimationLocks() {
+         this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
+       }
+       stopAllAnimations() {
+         for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0].onAnimationEnd = null, this._animatables[0].stop(), this._animatables.shift()
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1872-L1886` → after: `L2309-L2318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2309-L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2309-L2318) · [Before (L1872-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L1872-L1886)

```diff
-     EI._TmpVector3 = (0, pI.e)(3, rI.v.Zero);
-     const gI = {
-         min: 0,
-         max: 0
-       },
-       wI = {
-         min: 0,
-         max: 0
-       },
-       MI = (II, JI, iI) => {
-         const pI = rI.v.Dot(JI.centerWorld, II),
-           mI = Math.abs(rI.v.Dot(JI.directions[0], II)) * JI.extendSize.x + Math.abs(rI.v.Dot(JI.directions[1], II)) * JI.extendSize.y + Math.abs(rI.v.Dot(JI.directions[2], II)) * JI.extendSize.z;
-         iI.min = pI - mI, iI.max = pI + mI
-       },
-       uI = (II, JI, iI) => (MI(II, JI, gI), MI(II, iI, wI), !(gI.min > wI.max || wI.min > gI.max));
+     XO.EasingFunction = new class extends PO {
+       constructor() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+         super(), this.amplitude = OO
+       }
+       easeInCore(OO) {
+         const DO = Math.max(0, this.amplitude);
+         return Math.pow(OO, 3) - OO * DO * Math.sin(3.141592653589793 * OO)
+       }
+     }(.3), XO.EasingMode = PO.EASINGMODE_EASEOUT;
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1888-L1889` → after: `L2320-L2321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2320-L2321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2320-L2321) · [Before (L1888-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L1888-L1889)

```diff
-       constructor(II, JI, iI) {
-         this._isLocked = !1, this.boundingBox = new mI.d(II, JI, iI), this.ypI = new EI(II, JI, iI)
+       constructor() {
+         this.onTargetFramingAnimationEndObservable = new IO.b, this._mode = pO.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1,  … [truncated]
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1891-L1892` → after: `L2323-L2324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2323-L2324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2323-L2324) · [Before (L1891-L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L1891-L1892)

```diff
-       reConstruct(II, JI, iI) {
-         this.boundingBox.reConstruct(II, JI, iI), this.ypI.reConstruct(II, JI, iI)
+       get name() {
+         return "Framing"
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1894-L1895` → after: `L2326-L2327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2326-L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2326-L2327) · [Before (L1894-L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L1894-L1895)

```diff
-       get minimum() {
-         return this.boundingBox.minimum
+       set mode(OO) {
+         this._mode = OO
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1897-L1898` → after: `L2329-L2330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2329-L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2329-L2330) · [Before (L1897-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L1897-L1898)

```diff
-       get maximum() {
-         return this.boundingBox.maximum
+       get mode() {
+         return this._mode
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1900-L1901` → after: `L2332-L2333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2332-L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2332-L2333) · [Before (L1900-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L1900-L1901)

```diff
-       get isLocked() {
-         return this._isLocked
+       set radiusScale(OO) {
+         this._radiusScale = OO
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1903-L1904` → after: `L2335-L2336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2335-L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2335-L2336) · [Before (L1903-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L1903-L1904)

```diff
-       set isLocked(II) {
-         this._isLocked = II
+       get radiusScale() {
+         return this._radiusScale
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1906-L1907` → after: `L2338-L2339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2338-L2339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2338-L2339) · [Before (L1906-L1907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L1906-L1907)

```diff
-       update(II) {
-         this._isLocked || (this.boundingBox._update(II), this.ypI._update(II))
+       set positionScale(OO) {
+         this._positionScale = OO
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1909-L1912` → after: `L2341-L2342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2341-L2342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2341-L2342) · [Before (L1909-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L1909-L1912)

```diff
-       centerOn(II, JI) {
-         const iI = xI._TmpVector3[0].WU(II).LpI(JI),
-           pI = xI._TmpVector3[1].WU(II).addInPlace(JI);
-         return this.boundingBox.reConstruct(iI, pI, this.boundingBox.getWorldMatrix()), this.ypI.reConstruct(iI, pI, this.boundingBox.getWorldMatrix()), this
+       get positionScale() {
+         return this._positionScale
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1914-L1917` → after: `L2344-L2345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2344-L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2344-L2345) · [Before (L1914-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L1914-L1917)

```diff
-       encapsulate(II) {
-         const JI = rI.v.Minimize(this.minimum, II),
-           iI = rI.v.Maximize(this.maximum, II);
-         return this.reConstruct(JI, iI, this.boundingBox.getWorldMatrix()), this
+       set defaultElevation(OO) {
+         this._defaultElevation = OO
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1919-L1923` → after: `L2347-L2348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2347-L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2347-L2348) · [Before (L1919-L1923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L1919-L1923)

```diff
-       encapsulateBoundingInfo(II) {
-         const JI = rI.p.Matrix[0];
-         this.boundingBox.getWorldMatrix().invertToRef(JI);
-         const iI = rI.p.pC[0];
-         return rI.v.TransformCoordinatesToRef(II.boundingBox.minimumWorld, JI, iI), this.encapsulate(iI), rI.v.TransformCoordinatesToRef(II.boundingBox.maximumWorld, JI, iI), this.encapsulate(iI), this
+       get defaultElevation() {
+         return this._defaultElevation
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1925-L1926` → after: `L2350-L2351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2350-L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2350-L2351) · [Before (L1925-L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L1925-L1926)

```diff
-       scale(II) {
-         return this.boundingBox.scale(II), this.ypI.scale(II), this
+       set elevationReturnTime(OO) {
+         this._elevationReturnTime = OO
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1928-L1932` → after: `L2353-L2354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2353-L2354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2353-L2354) · [Before (L1928-L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L1928-L1932)

```diff
-       isInFrustum(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         if ((2 === JI || 3 === JI) && this.ypI.isCenterInFrustum(II)) return !0;
-         if (!this.ypI.isInFrustum(II)) return !1;
-         return !(1 !== JI && 3 !== JI) || this.boundingBox.isInFrustum(II)
+       get elevationReturnTime() {
+         return this._elevationReturnTime
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1934-L1936` → after: `L2356-L2357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2356-L2357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2356-L2357) · [Before (L1934-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L1934-L1936)

```diff
-       get diagonalLength() {
-         const II = this.boundingBox;
-         return II.maximumWorld.subtractToRef(II.minimumWorld, xI._TmpVector3[0]).length()
+       set elevationReturnWaitTime(OO) {
+         this._elevationReturnWaitTime = OO
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1938-L1939` → after: `L2359-L2360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2359-L2360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2359-L2360) · [Before (L1938-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L1938-L1939)

```diff
-       isCompletelyInFrustum(II) {
-         return this.boundingBox.isCompletelyInFrustum(II)
+       get elevationReturnWaitTime() {
+         return this._elevationReturnWaitTime
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1941-L1942` → after: `L2362-L2363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2362-L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2362-L2363) · [Before (L1941-L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L1941-L1942)

```diff
-       _checkCollision(II) {
-         return II._canDoCollision(this.ypI.centerWorld, this.ypI.radiusWorld, this.boundingBox.minimumWorld, this.boundingBox.maximumWorld)
+       set zoomStopsAnimation(OO) {
+         this._zoomStopsAnimation = OO
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1944-L1945` → after: `L2365-L2366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2365-L2366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2365-L2366) · [Before (L1944-L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L1944-L1945)

```diff
-       intersectsPoint(II) {
-         return !!this.ypI.centerWorld && (!!this.ypI.intersectsPoint(II) && !!this.boundingBox.intersectsPoint(II))
+       get zoomStopsAnimation() {
+         return this._zoomStopsAnimation
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1947-L1953` → after: `L2368-L2369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2368-L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2368-L2369) · [Before (L1947-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L1947-L1953)

```diff
-       intersects(II, JI) {
-         if (!EI.Intersects(this.ypI, II.ypI)) return !1;
-         if (!mI.d.Intersects(this.boundingBox, II.boundingBox)) return !1;
-         if (!JI) return !0;
-         const iI = this.boundingBox,
-           pI = II.boundingBox;
-         return !!uI(iI.directions[0], iI, pI) && (!!uI(iI.directions[1], iI, pI) && (!!uI(iI.directions[2], iI, pI) && (!!uI(pI.directions[0], iI, pI) && (!!uI(pI.directions[1], iI, pI) && (!!uI(pI.directions[2], iI, pI) && (!!uI(rI.v.Cross(iI.directions[0], pI.directions[0]), iI … [truncated]
+       set framingTime(OO) {
+         this._framingTime = OO
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1955-L2262` → after: `L2371-L2372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2371-L2372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2371-L2372) · [Before (L1955-L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L1955-L2262)

```diff
-     }
-     xI._TmpVector3 = (0, pI.e)(2, rI.v.Zero)
-   },
-   43572: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => mI
-     });
-     var pI = iI(43520);
-     let rI = !1;
- 
-     function mI() {
-       rI || (rI = !0, pI.d.prototype.getRenderPassNames = function() {
-         return this._renderPassNames
-       }, pI.d.prototype.getCurrentRenderPassName = function() {
-         return this._renderPassNames[this.currentRenderPassId]
-       }, pI.d.prototype.createRenderPassId = function(II) {
- ... (292 more removed lines; see GitHub link above)
+       get framingTime() {
+         return this._framingTime
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2264-L2265` → after: `L2374-L2375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2374-L2375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2374-L2375) · [Before (L2264-L2265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L2264-L2265)

```diff
-       _swapRenderTargetWrapper(II) {
-         super._swapRenderTargetWrapper(II), II._framebuffer = this._framebuffer, II._depthStencilBuffer = this._depthStencilBuffer, II._MSAAFramebuffer = this._MSAAFramebuffer, II._colorTextureArray = this._colorTextureArray, II._depthStencilTextureArray = this._depthStencilTextu … [truncated]
+       get attachedNode() {
+         return this._attachedCamera
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2267-L2280` → after: `L2377-L2389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2377-L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2377-L2389) · [Before (L2267-L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L2267-L2280)

```diff
-       createDepthStencilTexture() {
-         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
-           mI = arguments.length > 5 ? arguments[5] : void 0;
-         if (this._depthStencilBuffer) {
-           const II = this._engine,
-             JI = II._currentFramebuffer,
-             iI = this._context;
-           II._bindUnboundFramebuffer(this._framebuffer), iI.framebufferRenderbuffer(iI.FRAMEBUFFER, iI.DEPTH_STENCIL_ATTACHMENT, iI.RENDERBUFFER, null), iI.framebufferRenderbuffer(iI.FRAMEBUFFER, iI.DEPTH_ATTACHMENT, iI.RENDERBUFFER, null), iI.framebufferRenderbuffer(iI.FRAMEBUFF … [truncated]
-         }
-         return super.createDepthStencilTexture(II, JI, iI, pI, rI, mI)
+       init() {}
+       attach(OO) {
+         this._attachedCamera = OO;
+         const DO = this._attachedCamera.iG();
+         pO.EasingFunction.setEasingMode(pO.EasingMode), this._onPrePointerObservableObserver = DO.onPrePointerObservable.add((OO => {
+           OO.type !== LO.e.POINTERDOWN ? OO.type === LO.e.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
+         })), this._onMeshTargetChangedObserver = OO.onMeshTargetChangedObservable.add((OO => {
+           OO && OO.YG && this.zoomOnMesh(OO, void 0, (() => {
+             this.onTargetFramingAnimationEndObservable.notifyObservers()
+           }))
+         })), this._onAfterCheckInputsObserver = OO.onAfterCheckInputsObservable.add((() => {
+           this._applyUserInteraction(), this._maintainCameraAboveGround()
+         }))
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2282-L2290` → after: `L2391-L2394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2391-L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2391-L2394) · [Before (L2282-L2290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L2282-L2290)

```diff
-       shareDepth(II) {
-         super.shareDepth(II);
-         const JI = this._context,
-           iI = this._depthStencilBuffer,
-           pI = II._MSAAFramebuffer || II._framebuffer,
-           rI = this._engine;
-         II._depthStencilBuffer && II._depthStencilBuffer !== iI && JI.deleteRenderbuffer(II._depthStencilBuffer), II._depthStencilBuffer = iI;
-         const mI = II._generateStencilBuffer ? JI.DEPTH_STENCIL_ATTACHMENT : JI.DEPTH_ATTACHMENT;
-         rI._bindUnboundFramebuffer(pI), JI.framebufferRenderbuffer(JI.FRAMEBUFFER, mI, JI.RENDERBUFFER, iI), rI._bindUnboundFramebuffer(null)
+       detach() {
+         if (!this._attachedCamera) return;
+         const OO = this._attachedCamera.iG();
+         this._onPrePointerObservableObserver && OO.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserve … [truncated]
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2292-L2315` → after: `L2396-L2401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2396-L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2396-L2401) · [Before (L2292-L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L2292-L2315)

```diff
-       _bindTextureRenderTarget(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           iI = arguments.length > 2 ? arguments[2] : void 0,
-           pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         const rI = II._hardwareTexture;
-         if (!rI) return;
-         const mI = this._framebuffer,
-           EI = this._engine,
-           gI = EI._currentFramebuffer;
-         let wI;
-         if (EI._bindUnboundFramebuffer(mI), EI.hC > 1) {
-           const mI = this._context;
-           wI = mI["COLOR_ATTACHMENT" + JI], II.is2DArray || II.is3D ? (iI = iI ?? this.layerIndices?.[JI] ?? 0, mI.framebufferTextureLayer(mI.FRAMEBUFFER, wI, rI.underlyingResource, pI, iI)) : II.isCube ? (iI = iI ?? this.faceIndices?.[JI] ?? 0, mI.framebufferTexture2D(mI.FRAMEBU … [truncated]
-         } else {
-           const II = this._context;
-           wI = II["COLOR_ATTACHMENT" + JI + "_WEBGL"];
- ... (8 more removed lines; see GitHub link above)
+       zoomOnMesh(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         OO.computeWorldMatrix(!0);
+         const TO = OO.YG().boundingBox;
+         this.zoomOnBoundingInfo(TO.minimumWorld, TO.maximumWorld, DO, MO)
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2317-L2320` → after: `L2403-L2408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2403-L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2403-L2408) · [Before (L2317-L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L2317-L2320)

```diff
-       setTexture(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           iI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         super.setTexture(II, JI, iI), this._bindTextureRenderTarget(II, JI)
+       zoomOnMeshHierarchy(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         OO.computeWorldMatrix(!0);
+         const TO = OO.getHierarchyBoundingVectors(!0);
+         this.zoomOnBoundingInfo(TO.min, TO.max, DO, MO)
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2322-L2327` → after: `L2410-L2417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2410-L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2410-L2417) · [Before (L2322-L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L2322-L2327)

```diff
-       setLayerAndFaceIndices(II, JI) {
-         if (super.setLayerAndFaceIndices(II, JI), !this.textures || !this.layerIndices || !this.faceIndices) return;
-         const iI = this._attachments?.length ?? this.textures.length;
-         for (let pI = 0; pI < iI; pI++) {
-           const II = this.textures[pI];
-           II && (II.is2DArray || II.is3D ? this._bindTextureRenderTarget(II, pI, this.layerIndices[pI]) : II.isCube ? this._bindTextureRenderTarget(II, pI, this.faceIndices[pI]) : this._bindTextureRenderTarget(II, pI))
+       zoomOnMeshesHierarchy(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         const TO = new uO.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+           SO = new uO.p(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+         for (let HO = 0; HO < OO.length; HO++) {
+           const DO = OO[HO].getHierarchyBoundingVectors(!0);
+           uO.p.CheckExtends(DO.min, TO, SO), uO.p.CheckExtends(DO.max, TO, SO)
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2330-L2369` → after: `L2421-L2432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2421-L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2421-L2432) · [Before (L2330-L2369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L2330-L2369)

```diff
-       setLayerAndFaceIndex() {
-         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           JI = arguments.length > 1 ? arguments[1] : void 0,
-           iI = arguments.length > 2 ? arguments[2] : void 0;
-         if (super.setLayerAndFaceIndex(II, JI, iI), !this.textures || !this.layerIndices || !this.faceIndices) return;
-         const pI = this.textures[II];
-         pI.is2DArray || pI.is3D ? this._bindTextureRenderTarget(this.textures[II], II, this.layerIndices[II]) : pI.isCube && this._bindTextureRenderTarget(this.textures[II], II, this.faceIndices[II])
-       }
-       resolveMSAATextures() {
-         const II = this._engine,
-           JI = II._currentFramebuffer;
-         II._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), II._bindUnboundFramebuffer(JI)
-       }
-       dispose() {
-         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
-         const JI = this._context;
- ... (24 more removed lines; see GitHub link above)
+       zoomOnBoundingInfo(OO, DO) {
+         let MO, TO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         if (!this._attachedCamera) return !1;
+         const HO = OO.y,
+           IO = HO + (DO.y - HO) * this._positionScale,
+           kO = DO.subtract(OO).scale(.5);
+         if (!isFinite(IO)) return !1;
+         if (TO) MO = new uO.p(0, IO, 0);
+         else {
+           const DO = OO.add(kO);
+           MO = new uO.p(DO.x, IO, DO.z)
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2371-L2434` → after: `L2434-L2482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2434-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2434-L2482) · [Before (L2371-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L2371-L2434)

```diff
-       } else this.updateRenderTargetTextureSampleCount(iI, wI);
-       return iI
-     }, mI.ThinEngine.prototype._createDepthStencilTexture = function(II, JI, iI) {
-       const mI = this._gl,
-         gI = II.layers || 0,
-         wI = II.depth || 0;
-       let MI = mI.TEXTURE_2D;
-       0 !== gI ? MI = mI.TEXTURE_2D_ARRAY : 0 !== wI && (MI = mI.TEXTURE_3D);
-       const uI = new pI.d(this, 12);
-       if (uI.label = JI.label, !this._caps.depthTextureExtension) return rI.e.Error("Depth texture is not supported by your browser or hardware."), uI;
-       const xI = {
-         bilinearFiltering: !1,
-         comparisonFunction: 0,
-         generateStencil: !1,
-         ...JI
-       };
- ... (48 more removed lines; see GitHub link above)
+         this._vectorTransition || (this._vectorTransition = xO.b.CreateAnimation("target", xO.b.ANIMATIONTYPE_VECTOR3, 60, pO.EasingFunction)), this._betaIsAnimating = !0;
+         let aO = xO.b.TransitionTo("target", MO, this._attachedCamera, this._attachedCamera.iG(), 60, this._vectorTransition, this._framingTime);
+         aO && this._animatables.push(aO);
+         let QO = 0;
+         if (this._mode === pO.FitFrustumSidesMode) {
+           const MO = this._calculateLowerRadiusFromModelBoundingSphere(OO, DO);
+           this.autoCorrectCameraLimitsAndSensibility && (this._attachedCamera.lowerRadiusLimit = kO.length() + this._attachedCamera.minZ), QO = MO
+         } else this._mode === pO.IgnoreBoundsSizeMode && (QO = this._calculateLowerRadiusFromModelBoundingSphere(OO, DO), this.autoCorrectCameraLimitsAndSensibility && null === this._attachedCamera.lowerRadiusLimit && (this._attachedCamera.lowerRadiusLimit = this._attachedCamera. … [truncated]
+         if (this.autoCorrectCameraLimitsAndSensibility) {
+           const MO = DO.subtract(OO).length();
+           this._attachedCamera.panningSensibility = 5e3 / MO, this._attachedCamera.wheelPrecision = 100 / QO
+         }
+         return this._radiusTransition || (this._radiusTransition = xO.b.CreateAnimation("radius", xO.b.ANIMATIONTYPE_FLOAT, 60, pO.EasingFunction)), aO = xO.b.TransitionTo("radius", QO, this._attachedCamera, this._attachedCamera.iG(), 60, this._radiusTransition, this._framingTime … [truncated]
+           this.stopAllAnimations(), SO && SO(), this._attachedCamera && this._attachedCamera.useInputToRestoreState && this._attachedCamera.storeState()
+         })), aO && this._animatables.push(aO), !0
+       }
+ ... (33 more added lines; see GitHub link above)
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2436` → after: `L2484-L2485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2484-L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2484-L2485) · [Before (L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L2436)

```diff
-         this.children = []
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
+         super(), this.exponent = OO
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2438-L2439` → after: `L2487-L2488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2487-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2487-L2488) · [Before (L2438-L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L2438-L2439)

```diff
-       isValid(II) {
-         return !0
+       easeInCore(OO) {
+         return this.exponent <= 0 ? OO : (Math.exp(this.exponent * OO) - 1) / (Math.exp(this.exponent) - 1)
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2441-L2456` → after: `L2490-L2592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2490-L2592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2490-L2592) · [Before (L2441-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L2441-L2456)

```diff
-       process(II, JI, iI) {
-         let pI = "";
-         if (this.line) {
-           let iI = this.line;
-           const rI = JI.processor;
-           if (rI) {
-             rI.lineProcessor && (iI = rI.lineProcessor(iI, JI.isFragment, JI.processingContext));
-             const pI = JI.processor?.attributeKeywordName ?? "attribute",
-               mI = JI.isFragment && JI.processor?.varyingFragmentKeywordName ? JI.processor?.varyingFragmentKeywordName : !JI.isFragment && JI.processor?.varyingVertexKeywordName ? JI.processor?.varyingVertexKeywordName : "varying";
-             if (!JI.isFragment && rI.attributeProcessor && this.line.startsWith(pI)) iI = rI.attributeProcessor(this.line, II, JI.processingContext);
-             else if (rI.varyingProcessor && (rI.varyingCheck?.(this.line, JI.isFragment) || !rI.varyingCheck && this.line.startsWith(mI))) iI = rI.varyingProcessor(this.line, JI.isFragment, II, JI.processingContext);
-             else if (rI.uniformProcessor && rI.uniformRegexp && rI.uniformRegexp.test(this.line)) JI.lookForClosingBracketForUniformBuffer || (iI = rI.uniformProcessor(this.line, JI.isFragment, II, JI.processingContext));
-             else if (rI.uniformBufferProcessor && rI.uniformBufferRegexp && rI.uniformBufferRegexp.test(this.line)) JI.lookForClosingBracketForUniformBuffer || (iI = rI.uniformBufferProcessor(this.line, JI.isFragment, JI.processingContext), JI.lookForClosingBracketForUniformBuffe … [truncated]
-             else if (rI.textureProcessor && rI.textureRegexp && rI.textureRegexp.test(this.line)) iI = rI.textureProcessor(this.line, JI.isFragment, II, JI.processingContext);
-             else if ((rI.uniformProcessor || rI.uniformBufferProcessor) && this.line.startsWith("uniform") && !JI.lookForClosingBracketForUniformBuffer) {
-               /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? rI.uniformProcessor && (iI = rI.uniformProcessor(this.line, JI.isFragment, II, JI.processingContext)) : rI.uniformBufferProcessor && (iI = rI.uniformBufferProcessor(this.line, JI.isFragment,  … [truncated]
+     }, pO.EasingMode = PO.EASINGMODE_EASEINOUT, pO.IgnoreBoundsSizeMode = 0, pO.FitFrustumSidesMode = 1;
+     var wO = MO(43461),
+       CO = MO(43452),
+       ZO = MO(43493),
+       KO = MO(43320);
+     let UO = (() => {
+         var OO;
+         let DO, MO = [],
+           TO = [];
+         return OO = class {
+           constructor() {
+             this._currentMousePointerIdDown = -1, this.buttons = (0, SO.m)(this, MO, [0, 1, 2]), this._pointerInput = (0, SO.m)(this, TO)
+           }
+           attachControl(OO) {
+             OO = KO.f.BackCompatCameraNoPreventDefault(arguments);
+             const DO = this.camera.Dp(),
+ ... (87 more added lines; see GitHub link above)
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2458` → after: `L2594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2594) · [Before (L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L2458)

```diff
-             JI.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (JI.lookForClosingBracketForUniformBuffer = !1, rI.endOfUniformBufferProcessor && (iI = rI.endOfUniformBufferProcessor(this.line, JI.isFragment, JI.processingContext)))
+             this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._currentMousePointerIdDown = -1
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2460-L2482` → after: `L2596-L2597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2596-L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2596-L2597) · [Before (L2460-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L2460-L2482)

```diff
-           pI += iI + "\n"
-         }
-         for (const rI of this.children) pI += rI.process(II, JI, iI);
-         return this.additionalDefineKey && (II[this.additionalDefineKey] = this.additionalDefineValue || "true", iI[this.additionalDefineKey] = II[this.additionalDefineKey]), pI
-       }
-     }
-     class rI {
-       constructor() {
-         this._lines = []
-       }
-       get currentLine() {
-         return this._lines[this.lineIndex]
-       }
-       get canRead() {
-         return this.lineIndex < this._lines.length - 1
-       }
- ... (7 more removed lines; see GitHub link above)
+           getClassName() {
+             return "BaseCameraPointersInput"
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2484-L2488` → after: `L2599-L2600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2599-L2600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2599-L2600) · [Before (L2484-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L2484-L2488)

```diff
-           const II = JI.trim();
-           if (!II) continue;
-           if (II.startsWith("//")) {
-             this._lines.push(JI);
-             continue
+           getSimpleName() {
+             return "pointers"
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2490-L2498` → after: `L2602-L2606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2602-L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2602-L2606) · [Before (L2490-L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L2490-L2498)

```diff
-           const iI = II.indexOf(";");
-           if (-1 === iI) this._lines.push(II);
-           else if (iI === II.length - 1) II.length > 1 && this._lines.push(II);
-           else {
-             const II = JI.split(";");
-             for (let JI = 0; JI < II.length; JI++) {
-               let iI = II[JI];
-               iI && (iI = iI.trim(), iI && this._lines.push(iI + (JI !== II.length - 1 ? ";" : "")))
-             }
+           onDoubleTap(OO, DO) {}
+           onTouch(OO, DO, MO) {}
+           onMultiTouch(OO, DO, MO, TO, SO, HO) {}
+           onContextMenu(OO) {
+             OO.preventDefault()
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2500-L2761` → after: `L2608-L2622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2608-L2622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2608-L2622) · [Before (L2500-L2761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L2500-L2761)

```diff
-         }
-       }
-     }
-     class mI extends pI {
-       process(II, JI, iI) {
-         for (let pI = 0; pI < this.children.length; pI++) {
-           const rI = this.children[pI];
-           if (rI.isValid(II)) return rI.process(II, JI, iI)
-         }
-         return ""
-       }
-     }
-     class EI extends pI {
-       isValid(II) {
-         return this.testExpression.isTrue(II)
-       }
- ... (246 more removed lines; see GitHub link above)
+           onButtonDown(OO) {}
+           onButtonUp(OO) {}
+           onLostFocus() {}
+         }, (() => {
+           const IO = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+           DO = [(0, HO.J)()], (0, SO.j)(null, null, DO, {
+             kind: "field",
+             name: "buttons",
+             static: !1,
+             private: !1,
+             access: {
+               has: OO => "buttons" in OO,
+               get: OO => OO.buttons,
+               set: (OO, DO) => {
+                 OO.buttons = DO
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2763-L2764` → after: `L2624-L2645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2624-L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2624-L2645) · [Before (L2763-L2764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L2763-L2764)

```diff
-             }
-             continue
+             },
+             metadata: IO
+           }, MO, TO), IO && Object.defineProperty(OO, Symbol.metadata, {
+             enumerable: !0,
+             configurable: !0,
+             writable: !0,
+             value: IO
+           })
+         })(), OO
+       })(),
+       sO = (() => {
+         var OO;
+         let DO, MO, TO, IO = UO,
+           uO = [],
+           kO = [],
+           aO = [],
+ ... (6 more added lines; see GitHub link above)
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2766-L2812` → after: `L2647-L2650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2647-L2650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2647-L2650) · [Before (L2766-L2812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L2766-L2812)

```diff
-         }
-         const EI = new pI;
-         if (EI.line = rI, JI.children.push(EI), "#" === rI[0] && "d" === rI[1]) {
-           const II = rI.replace(";", "").split(" ");
-           EI.additionalDefineKey = II[1], 3 === II.length && (EI.additionalDefineValue = II[2])
-         }
-       }
-       return !1
-     }
- 
-     function AI(II, JI, iI, mI) {
-       const EI = new pI,
-         gI = new rI;
-       return gI.lineIndex = -1, gI.lines = II.split("\n"), NI(gI, EI, mI), EI.process(JI, iI, mI)
-     }
- 
- ... (31 more removed lines; see GitHub link above)
+           _computePinchZoom(OO, DO) {}
+           _computeMultiTouchPanning(OO, DO) {}
+           onMultiTouch(OO, DO, MO, TO, SO, HO) {
+             0 === MO && null === SO || 0 === TO && null === HO || (this.multiTouchPanAndZoom ? (this._computePinchZoom(MO, TO), this._computeMultiTouchPanning(SO, HO)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldSt … [truncated]
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2814-L2823` → after: `L2652-L2653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2652-L2653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2652-L2653) · [Before (L2814-L2823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L2814-L2823)

```diff
-           if (gI[4]) {
-             const II = gI[5];
-             if (-1 !== II.indexOf("..")) {
-               const pI = II.split(".."),
-                 rI = parseInt(pI[0]);
-               let mI = parseInt(pI[1]),
-                 EI = iI.slice(0);
-               iI = "", isNaN(mI) && (mI = JI.indexParameters[pI[1]]);
-               for (let II = rI; II < mI; II++) JI.supportsUniformBuffers || (EI = EI.replace(HI, ((II, JI) => JI + "{X}"))), iI += EI.replace(qI, II.toString()) + "\n"
-             } else JI.supportsUniformBuffers || (iI = iI.replace(HI, ((II, JI) => JI + "{X}"))), iI = iI.replace(qI, II)
+           onButtonUp(OO) {
+             this._twoFingerActivityCount = 0, this._isPinching = !1
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2825-L2829` → after: `L2655-L2656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2655-L2656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2655-L2656) · [Before (L2825-L2829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L2825-L2829)

```diff
-           const pI = [];
-           for (const II of rI) {
-             const JI = II.split(gI[0]);
-             for (let II = 0; II < JI.length - 1; II++) pI.push(JI[II]), pI.push(iI);
-             pI.push(JI[JI.length - 1])
+           onLostFocus() {
+             this._twoFingerActivityCount = 0, this._isPinching = !1
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2831-L26390` → after: `L2658-L2669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2658-L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2658-L2669) · [Before (L2831-L26390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L2831-L26390)

```diff
-           rI = pI, mI = mI || iI.indexOf("#include<") >= 0 || iI.indexOf("#include <") >= 0
-         }
-       }
-       hI.length = 0;
-       const EI = rI.join("");
-       mI ? bI(EI.toString(), JI, iI) : iI(EI)
-     }
-     const WI = {
-       loadFile: (II, JI, iI, pI, rI, mI) => {
-         throw (0, kI.j)("FileTools")
-       }
-     }
-   },
-   43561: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => pI
- ... (23544 more removed lines; see GitHub link above)
+         }, (() => {
+           const zO = "function" === typeof Symbol && Symbol.metadata ? Object.create(IO[Symbol.metadata] ?? null) : void 0;
+           DO = [(0, HO.J)()], MO = [(0, HO.J)()], TO = [(0, HO.J)()], (0, SO.j)(null, null, DO, {
+             kind: "field",
+             name: "pinchZoom",
+             static: !1,
+             private: !1,
+             access: {
+               has: OO => "pinchZoom" in OO,
+               get: OO => OO.pinchZoom,
+               set: (OO, DO) => {
+                 OO.pinchZoom = DO
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L26392-L26766` → after: `L2671-L2682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2671-L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2671-L2682) · [Before (L26392-L26766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L26392-L26766)

```diff
-             }
-             pI.executeNext()
-           }), mI)
-         }), pI)
-       }
-     }
-   },
-   43627: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => mI,
-       g: () => rI
-     });
-     const pI = {};
- 
-     function rI(II, JI) {
-       pI[II] = JI
- ... (359 more removed lines; see GitHub link above)
+             },
+             metadata: zO
+           }, uO, kO), (0, SO.j)(null, null, MO, {
+             kind: "field",
+             name: "multiTouchPanning",
+             static: !1,
+             private: !1,
+             access: {
+               has: OO => "multiTouchPanning" in OO,
+               get: OO => OO.multiTouchPanning,
+               set: (OO, DO) => {
+                 OO.multiTouchPanning = DO
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L26768-L27018` → after: `L2684-L2735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2684-L2735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2684-L2735) · [Before (L26768-L27018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L26768-L27018)

```diff
-               const mI = rI;
-               rI = pI, pI = mI
-             }
-             if (pI !== II)
-               for (let iI = 0; iI < JI; iI++) II[iI] = pI[iI]
-           } finally {
-             mI.fill(void 0, 0, JI)
-           }
-         }
-       }
-       static defaultTransparentSortCompare(II, JI) {
-         return II._alphaIndex > JI._alphaIndex ? 1 : II._alphaIndex < JI._alphaIndex ? -1 : MI.backToFrontSortCompare(II, JI)
-       }
-       static backToFrontSortCompare(II, JI) {
-         return II._distanceToCamera < JI._distanceToCamera ? 1 : II._distanceToCamera > JI._distanceToCamera ? -1 : 0
-       }
- ... (235 more removed lines; see GitHub link above)
+             },
+             metadata: zO
+           }, aO, QO), (0, SO.j)(null, null, TO, {
+             kind: "field",
+             name: "multiTouchPanAndZoom",
+             static: !1,
+             private: !1,
+             access: {
+               has: OO => "multiTouchPanAndZoom" in OO,
+               get: OO => OO.multiTouchPanAndZoom,
+               set: (OO, DO) => {
+                 OO.multiTouchPanAndZoom = DO
+               }
+             },
+             metadata: zO
+           }, LO, gO), zO && Object.defineProperty(OO, Symbol.metadata, {
+ ... (36 more added lines; see GitHub link above)
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27020-L27026` → after: `L2737-L2758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2737-L2758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2737-L2758) · [Before (L27020-L27026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27020-L27026)

```diff
-           return this._isBlendFunctionParametersDirty && (II.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEq … [truncated]
-         }
-         const pI = II;
-         if (this._isAlphaBlendDirty) {
-           for (let rI = 0; rI < JI; rI++) {
-             const JI = rI < this._numTargetEnabled ? rI : 0;
-             this._alphaBlend[JI] && 0 === (iI & 1 << rI) ? pI.enableIndexed(II.BLEND, rI) : pI.disableIndexed(II.BLEND, rI)
+           getClassName() {
+             return "ArcRotateCameraPointersInput"
+           }
+           _computeMultiTouchPanning(OO, DO) {
+             if (OO && DO) {
+               const MO = DO.x - OO.x,
+                 TO = DO.y - OO.y,
+                 SO = this.camera.movement.input.getEntry("pointer", "pan"),
+                 HO = SO?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
+               0 !== HO && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -MO * HO, this.camera.movement.panAccumulatedPixels.y += TO * HO)
+             }
+           }
+           _computePinchZoom(DO, MO) {
+             const TO = this.camera.radius || OO.MinimumRadiusForPinch;
+             if (this.useNaturalPinchZoom) this.camera.radius = TO * Math.sqrt(DO) / Math.sqrt(MO);
+             else if (this.pinchDeltaPercentage) {
+ ... (6 more added lines; see GitHub link above)
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27028-L27033` → after: `L2760-L2770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2760-L2770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2760-L2770) · [Before (L27028-L27033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27028-L27033)

```diff
-           this._isAlphaBlendDirty = !1
-         }
-         if (this._isBlendFunctionParametersDirty) {
-           for (let II = 0; II < JI; II++) {
-             const JI = II < this._numTargetEnabled ? 4 * II : 0;
-             pI.blendFuncSeparateIndexed(II, this._blendFunctionParameters[JI + 0], this._blendFunctionParameters[JI + 1], this._blendFunctionParameters[JI + 2], this._blendFunctionParameters[JI + 3])
+           onTouch(OO, DO, MO) {
+             const TO = this._activeEntry ?? (this.camera.Dp().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
+             if (TO)
+               if ("pan" === TO.interaction) {
+                 const OO = TO.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
+                 0 !== OO && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -DO * OO, this.camera.movement.panAccumulatedPixels.y += MO * OO)
+               } else if ("rotate" === TO.interaction) {
+               const OO = TO.mq ?? TO.sensitivity ?? 1 / this.angularSensibilityX,
+                 SO = TO.Fq ?? TO.sensitivity ?? 1 / this.angularSensibilityY;
+               this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -DO * OO, this.camera.movement.rotationAccumulatedPixels.y += -MO * SO
+             }
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27035-L27040` → after: `L2772-L2773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2772-L2773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2772-L2773) · [Before (L27035-L27040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27035-L27040)

```diff
-           this._isBlendFunctionParametersDirty = !1
-         }
-         if (this._isBlendEquationParametersDirty) {
-           for (let II = 0; II < JI; II++) {
-             const JI = II < this._numTargetEnabled ? 2 * II : 0;
-             pI.blendEquationSeparateIndexed(II, this._blendEquationParameters[JI + 0], this._blendEquationParameters[JI + 1])
+           onDoubleTap() {
+             this.camera.useInputToRestoreState && this.camera.restoreState()
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27042-L27137` → after: `L2775-L2889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2775-L2889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2775-L2889) · [Before (L27042-L27137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27042-L27137)

```diff
-           this._isBlendEquationParametersDirty = !1
-         }
-       }
-       setAlphaMode(II, JI) {
-         let iI = 32774;
-         switch (II) {
-           case 0:
-             break;
-           case 7:
-             this.setAlphaBlendFunctionParameters(1, 771, 1, 1, JI);
-             break;
-           case 8:
-           case 14:
-             this.setAlphaBlendFunctionParameters(1, 771, 1, 771, JI);
-             break;
-           case 2:
- ... (80 more removed lines; see GitHub link above)
+           onMultiTouch(OO, DO, MO, TO, SO, HO) {
+             this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(TO) - Math.sqrt(MO)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(OO, DO, MO, TO, SO, HO)
+           }
+           onButtonDown(OO) {
+             this._pointerConditions.button = OO.button, this._pointerModifiers.ctrl = OO.ctrlKey, this._pointerModifiers.alt = OO.altKey, this._pointerModifiers.shift = OO.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditio … [truncated]
+           }
+           onButtonUp(OO) {
+             this._activeEntry = null, super.onButtonUp(OO)
+           }
+           onLostFocus() {
+             this._activeEntry = null, super.onLostFocus()
+           }
+         }, (() => {
+           const sO = "function" === typeof Symbol && Symbol.metadata ? Object.create(QO[Symbol.metadata] ?? null) : void 0;
+           DO = [(0, HO.J)()], MO = [(0, HO.J)()], TO = [(0, HO.J)()], IO = [(0, HO.J)()], uO = [(0, HO.J)()], kO = [(0, HO.J)()], aO = [(0, HO.J)()], (0, SO.j)(null, null, DO, {
+             kind: "field",
+ ... (99 more added lines; see GitHub link above)
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27140` → after: `L2892-L2903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2892-L2903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2892-L2903) · [Before (L27140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27140)

```diff
-       let JI, iI, xI, kI, eI, PI = [],
+       let DO, MO, TO, IO, kO, aO, QO, LO, gO, zO, EO, PO = [],
+         xO = [],
+         XO = [],
+         pO = [],
+         wO = [],
+         CO = [],
+         ZO = [],
+         UO = [],
+         sO = [],
+         AO = [],
+         jO = [],
+         eO = [],
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27151-L27197` → after: `L2914-L2942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2914-L2942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2914-L2942) · [Before (L27151-L27197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27151-L27197)

```diff
-         static AddNodeConstructor(II, JI) {
-           this._NodeConstructors[II] = JI
-         }
-         static Construct(II, JI, iI, pI) {
-           const rI = this._NodeConstructors[II];
-           return rI ? rI(JI, iI, pI) : null
-         }
-         set accessibilityTag(II) {
-           this._accessibilityTag = II, this.onAccessibilityTagChangedObservable.notifyObservers(II)
-         }
-         get accessibilityTag() {
-           return this._accessibilityTag
-         }
-         get doNotSerialize() {
-           return !!this._nodeDataStorage._doNotSerialize || !!this._parentNode && this._parentNode.doNotSerialize
-         }
- ... (31 more removed lines; see GitHub link above)
+         constructor() {
+           this.camera = (0, SO.m)(this, PO), this.keysUp = (0, SO.m)(this, xO, [38]), this.keysDown = ((0, SO.m)(this, XO), (0, SO.m)(this, pO, [40])), this.keysLeft = ((0, SO.m)(this, wO), (0, SO.m)(this, CO, [37])), this.keysRight = ((0, SO.m)(this, ZO), (0, SO.m)(this, UO, [39 … [truncated]
+             ctrl: !1,
+             alt: !1
+           }, this._keyboardConditions = {
+             modifiers: this._keyboardModifiers
+           }, this._rotateDirection = new uO.m, this._panDirection = new uO.m
+         }
+         get useAltToZoom() {
+           return this._useAltToZoom
+         }
+         set useAltToZoom(OO) {
+           this._useAltToZoom = OO, this._applyUseAltToZoomToInputMap()
+         }
+         _applyUseAltToZoomToInputMap() {
+           if (!this.camera?.movement) return;
+ ... (13 more added lines; see GitHub link above)
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27199-L27200` → after: `L2944-L2958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2944-L2958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2944-L2958) · [Before (L27199-L27200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27199-L27200)

```diff
-         _addToSceneRootNodes() {
-           -1 === this._nodeDataStorage._sceneRootNodesIndex && (this._nodeDataStorage._sceneRootNodesIndex = this._scene.rootNodes.length, this._scene.rootNodes.push(this))
+         attachControl(OO) {
+           OO = KO.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.iG(), this._engine = this._scene.Dp(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
+             this._keys.length = 0
+           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((DO => {
+             const MO = DO.event;
+             if (!MO.metaKey)
+               if (DO.type === RO.d.KEYDOWN) {
+                 if (this._ctrlPressed = MO.ctrlKey, this._altPressed = MO.altKey, -1 !== this.keysUp.indexOf(MO.keyCode) || -1 !== this.keysDown.indexOf(MO.keyCode) || -1 !== this.keysLeft.indexOf(MO.keyCode) || -1 !== this.keysRight.indexOf(MO.keyCode) || -1 !== this.keysReset.i … [truncated]
+                   -1 === this._keys.indexOf(MO.keyCode) && this._keys.push(MO.keyCode), MO.preventDefault && (OO || MO.preventDefault())
+                 }
+               } else if (-1 !== this.keysUp.indexOf(MO.keyCode) || -1 !== this.keysDown.indexOf(MO.keyCode) || -1 !== this.keysLeft.indexOf(MO.keyCode) || -1 !== this.keysRight.indexOf(MO.keyCode) || -1 !== this.keysReset.indexOf(MO.keyCode) || -1 !== this.keysZoomIn.indexOf(MO.k … [truncated]
+               const DO = this._keys.indexOf(MO.keyCode);
+               DO >= 0 && this._keys.splice(DO, 1), MO.preventDefault && (OO || MO.preventDefault())
+             }
+           })))
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27202-L27206` → after: `L2960-L2983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2960-L2983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2960-L2983) · [Before (L27202-L27206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27202-L27206)

```diff
-         _removeFromSceneRootNodes() {
-           if (-1 !== this._nodeDataStorage._sceneRootNodesIndex) {
-             const II = this._scene.rootNodes,
-               JI = II.length - 1;
-             II[this._nodeDataStorage._sceneRootNodesIndex] = II[JI], II[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
+         detachControl() {
+           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         }
+         checkInputs() {
+           if (this._onKeyboardObserver) {
+             const OO = this.camera,
+               DO = OO.movement.input;
+             this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
+             const MO = this._rotateDirection.set(0, 0),
+               TO = this._panDirection.set(0, 0);
+             let SO = 0,
+               HO = 0;
+             for (let IO = 0; IO < this._keys.length; IO++) {
+               const uO = this._keys[IO];
+               if (this._keyboardConditions.key = uO, -1 === this.keysReset.indexOf(uO)) {
+                 const OO = DO.resolveInteraction("keyboard", this._keyboardConditions);
+ ... (8 more added lines; see GitHub link above)
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27216-L27219` → after: `L2987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2987) · [Before (L27216-L27219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27216-L27219)

```diff
-           return "Node"
-         }
-         set onDispose(II) {
-           this._onDisposeObserver && this.y_.remove(this._onDisposeObserver), this._onDisposeObserver = this.y_.add(II)
+           return "ArcRotateCameraKeyboardMoveInput"
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27221-L27222` → after: `L2989-L2990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2989-L2990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2989-L2990) · [Before (L27221-L27222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27221-L27222)

```diff
-         get onEnabledStateChangedObservable() {
-           return this._nodeDataStorage._onEnabledStateChangedObservable
+         getSimpleName() {
+           return "keyboard"
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27224-L27332` → after: `L2992-L3013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2992-L3013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L2992-L3013) · [Before (L27224-L27332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27224-L27332)

```diff
-         get onEffectiveEnabledStateChangedObservable() {
-           var II;
-           return (II = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (II._onEffectiveEnabledStateChangedObservable = new EI.c)
-         }
-         get onClonedObservable() {
-           return this._nodeDataStorage._onClonedObservable
-         }
-         constructor(II) {
-           let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-             iI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-           this._isDirty = !1, this._nodeDataStorage = new uI, this.name = (0, pI.i)(this, PI, void 0), this.id = ((0, pI.i)(this, DI), (0, pI.i)(this, LI, void 0)), this.uniqueId = ((0, pI.i)(this, XI), (0, pI.i)(this, HI, void 0)), this.state = ((0, pI.i)(this, qI), (0, pI.i)(th … [truncated]
-         }
-         k_() {
-           return this._scene
-         }
-         DH() {
- ... (93 more removed lines; see GitHub link above)
+       }, (() => {
+         const uO = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         DO = [(0, HO.J)()], MO = [(0, HO.J)()], TO = [(0, HO.J)()], IO = [(0, HO.J)()], kO = [(0, HO.J)()], aO = [(0, HO.J)()], QO = [(0, HO.J)()], LO = [(0, HO.J)()], gO = [(0, HO.J)()], zO = [(0, HO.J)()], EO = [(0, HO.J)()], (0, SO.j)(OO, null, EO, {
+           kind: "getter",
+           name: "useAltToZoom",
+           static: !1,
+           private: !1,
+           access: {
+             has: OO => "useAltToZoom" in OO,
+             get: OO => OO.useAltToZoom
+           },
+           metadata: uO
+         }, null, PO), (0, SO.j)(null, null, DO, {
+           kind: "field",
+           name: "keysUp",
+           static: !1,
+ ... (6 more added lines; see GitHub link above)
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27334-L27377` → after: `L3015-L3026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3015-L3026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3015-L3026) · [Before (L27334-L27377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27334-L27377)

```diff
-         }
-         getDescendants(II, JI) {
-           const iI = [];
-           return this._getDescendants(iI, II, JI), iI
-         }
-         getChildMeshes(II, JI) {
-           const iI = [];
-           return this._getDescendants(iI, II, (II => (!JI || JI(II)) && void 0 !== II.cullingStrategy)), iI
-         }
-         getChildren(II) {
-           let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-           return this.getDescendants(JI, II)
-         }
-         _setReady(II) {
-           II !== this._nodeDataStorage._isReady && (II ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
-         }
- ... (28 more removed lines; see GitHub link above)
+           },
+           metadata: uO
+         }, xO, XO), (0, SO.j)(null, null, MO, {
+           kind: "field",
+           name: "keysDown",
+           static: !1,
+           private: !1,
+           access: {
+             has: OO => "keysDown" in OO,
+             get: OO => OO.keysDown,
+             set: (OO, DO) => {
+               OO.keysDown = DO
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27379-L27419` → after: `L3028-L3039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3028-L3039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3028-L3039) · [Before (L27379-L27419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27379-L27419)

```diff
-           }
-           return rI
-         }
-         getAnimationRanges() {
-           const II = [];
-           let JI;
-           for (JI in this._ranges) II.push(this._ranges[JI]);
-           return II
-         }
-         beginAnimation(II, JI, iI, pI) {
-           const rI = this.getAnimationRange(II);
-           return rI ? this._scene.beginAnimation(this, rI.from, rI.to, JI, iI, pI) : null
-         }
-         serializeAnimationRanges() {
-           const II = [];
-           for (const JI in this._ranges) {
- ... (25 more removed lines; see GitHub link above)
+           },
+           metadata: uO
+         }, pO, wO), (0, SO.j)(null, null, TO, {
+           kind: "field",
+           name: "keysLeft",
+           static: !1,
+           private: !1,
+           access: {
+             has: OO => "keysLeft" in OO,
+             get: OO => OO.keysLeft,
+             set: (OO, DO) => {
+               OO.keysLeft = DO
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27421-L27440` → after: `L3041-L3065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3041-L3065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3041-L3065) · [Before (L27421-L27440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27421-L27440)

```diff
-         }
-         getHierarchyBoundingVectors() {
-           let II, JI, iI = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-             pI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           this.k_().incrementRenderId(), this.computeWorldMatrix(!0);
-           const mI = this;
-           if (mI.e_ && mI.gC) {
-             const iI = mI.e_();
-             II = iI.boundingBox.minimumWorld.clone(), JI = iI.boundingBox.maximumWorld.clone()
-           } else II = new rI.v(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), JI = new rI.v(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
-           if (iI) {
-             const iI = this.getDescendants(!1);
-             for (const mI of iI) {
-               const iI = mI;
-               if (iI.computeWorldMatrix(!0), pI && !pI(iI)) continue;
-               if (!iI.e_ || 0 === iI.getTotalVertices()) continue;
- ... (4 more removed lines; see GitHub link above)
+           },
+           metadata: uO
+         }, CO, ZO), (0, SO.j)(null, null, IO, {
+           kind: "field",
+           name: "keysRight",
+           static: !1,
+           private: !1,
+           access: {
+             has: OO => "keysRight" in OO,
+             get: OO => OO.keysRight,
+             set: (OO, DO) => {
+               OO.keysRight = DO
+             }
+           },
+           metadata: uO
+         }, UO, sO), (0, SO.j)(null, null, kO, {
+ ... (9 more added lines; see GitHub link above)
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27442-L27450` → after: `L3067-L3069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3067-L3069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3067-L3069) · [Before (L27442-L27450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27442-L27450)

```diff
-           }
-           return {
-             min: II,
-             max: JI
-           }
-         }
-       }, (() => {
-         const rI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         JI = [(0, mI.L)()], iI = [(0, mI.L)()], xI = [(0, mI.L)()], kI = [(0, mI.L)()], eI = [(0, mI.L)()], (0, pI.g)(null, null, JI, {
+           },
+           metadata: uO
+         }, AO, jO), (0, SO.j)(null, null, aO, {
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27452` → after: `L3071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3071) · [Before (L27452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27452)

```diff
-           name: "name",
+           name: "keysZoomIn",
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27456-L27457` → after: `L3075-L3076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3075-L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3075-L3076) · [Before (L27456-L27457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27456-L27457)

```diff
-             has: II => "name" in II,
-             get: II => II.name,
+             has: OO => "keysZoomIn" in OO,
+             get: OO => OO.keysZoomIn,
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27459` → after: `L3078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3078) · [Before (L27459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27459)

```diff
-               II.name = JI
+               OO.keysZoomIn = DO
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27463` → after: `L3082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3082) · [Before (L27463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27463)

```diff
-         }, PI, DI), (0, pI.g)(null, null, iI, {
+         }, eO, yO), (0, SO.j)(null, null, QO, {
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27465` → after: `L3084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3084) · [Before (L27465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27465)

```diff
-           name: "id",
+           name: "keysZoomOut",
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27469-L27470` → after: `L3088-L3089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3088-L3089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3088-L3089) · [Before (L27469-L27470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27469-L27470)

```diff
-             has: II => "id" in II,
-             get: II => II.id,
+             has: OO => "keysZoomOut" in OO,
+             get: OO => OO.keysZoomOut,
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27472` → after: `L3091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3091) · [Before (L27472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27472)

```diff
-               II.id = JI
+               OO.keysZoomOut = DO
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27476` → after: `L3095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3095) · [Before (L27476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27476)

```diff
-         }, LI, XI), (0, pI.g)(null, null, xI, {
+         }, iO, YO), (0, SO.j)(null, null, LO, {
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27478` → after: `L3097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3097) · [Before (L27478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27478)

```diff
-           name: "uniqueId",
+           name: "panningSensibility",
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27482-L27483` → after: `L3101-L3102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3101-L3102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3101-L3102) · [Before (L27482-L27483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27482-L27483)

```diff
-             has: II => "uniqueId" in II,
-             get: II => II.uniqueId,
+             has: OO => "panningSensibility" in OO,
+             get: OO => OO.panningSensibility,
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27485` → after: `L3104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3104) · [Before (L27485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27485)

```diff
-               II.uniqueId = JI
+               OO.panningSensibility = DO
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27489` → after: `L3108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3108) · [Before (L27489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27489)

```diff
-         }, HI, qI), (0, pI.g)(null, null, kI, {
+         }, WO, fO), (0, SO.j)(null, null, gO, {
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27491` → after: `L3110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3110) · [Before (L27491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27491)

```diff
-           name: "state",
+           name: "zoomingSensibility",
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27495-L27496` → after: `L3114-L3115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3114-L3115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3114-L3115) · [Before (L27495-L27496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27495-L27496)

```diff
-             has: II => "state" in II,
-             get: II => II.state,
+             has: OO => "zoomingSensibility" in OO,
+             get: OO => OO.zoomingSensibility,
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27498` → after: `L3117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3117) · [Before (L27498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27498)

```diff
-               II.state = JI
+               OO.zoomingSensibility = DO
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27502` → after: `L3121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3121) · [Before (L27502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27502)

```diff
-         }, hI, ZI), (0, pI.g)(null, null, eI, {
+         }, NO, lO), (0, SO.j)(null, null, zO, {
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27504` → after: `L3123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3123) · [Before (L27504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27504)

```diff
-           name: "metadata",
+           name: "angularSpeed",
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27508-L27509` → after: `L3127-L3128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3127-L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3127-L3128) · [Before (L27508-L27509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27508-L27509)

```diff
-             has: II => "metadata" in II,
-             get: II => II.metadata,
+             has: OO => "angularSpeed" in OO,
+             get: OO => OO.angularSpeed,
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27511` → after: `L3130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3130) · [Before (L27511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27511)

```diff
-               II.metadata = JI
+               OO.angularSpeed = DO
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27521-L27586` → after: `L3140-L3155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3140-L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3140-L3155) · [Before (L27521-L27586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27521-L27586)

```diff
-       })(), II._AnimationRangeFactory = (II, JI, iI) => {
-         throw (0, wI.j)("AnimationRange")
-       }, II._NodeConstructors = {}, II
-     })()
-   },
-   43726: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => pI.h
-     });
-     var pI = iI(43732);
-     (0, pI.d)()
-   },
-   43732: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => wi,
-       h: () => Ei
- ... (50 more removed lines; see GitHub link above)
+       })(), OO
+     })();
+     ZO.b.ArcRotateCameraKeyboardMoveInput = jO;
+     var eO = MO(43434),
+       yO = MO(43414);
+     let iO = (() => {
+       var OO;
+       let DO, MO, TO, IO = [],
+         aO = [],
+         QO = [],
+         gO = [],
+         EO = [],
+         PO = [];
+       return OO = class {
+         constructor() {
+           this.wheelPrecision = (0, SO.m)(this, IO, 3), this.zoomToMouseLocation = ((0, SO.m)(this, aO), (0, SO.m)(this, QO, !1)), this.wheelDeltaPercentage = ((0, SO.m)(this, gO), (0, SO.m)(this, EO, 0)), this.customComputeDeltaFromMouseWheel = ((0, SO.m)(this, PO), null), this. … [truncated]
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27588-L27592` → after: `L3157-L3160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3157-L3160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3157-L3160) · [Before (L27588-L27592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27588-L27592)

```diff
-       }
-       first(II) {
-         for (const JI in this._data) {
-           const iI = II(JI, this._data[JI]);
-           if (iI) return iI
+         _computeDeltaFromMouseWheelLegacyEvent(OO, DO) {
+           let MO;
+           const TO = .01 * OO * this.wheelDeltaPercentage * DO;
+           return MO = OO > 0 ? TO / (1 + this.wheelDeltaPercentage) : TO * (1 + this.wheelDeltaPercentage), MO
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27594-L27685` → after: `L3162-L3183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3162-L3183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3162-L3183) · [Before (L27594-L27685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27594-L27685)

```diff
-         return null
-       }
-     }
-     var MI = iI(43670),
-       uI = iI(43596),
-       xI = iI(43752),
-       kI = iI(43766),
-       eI = iI(43773);
-     class PI {
-       constructor(II, JI, iI, pI, rI, mI) {
-         this.source = II, this.pointerX = JI, this.pointerY = iI, this.meshUnderPointer = pI, this.sourceEvent = rI, this.additionalData = mI
-       }
-       static CreateNew(II, JI, iI) {
-         const pI = II.k_();
-         return new PI(II, pI.pointerX, pI.pointerY, pI.meshUnderPointer || II, JI, iI)
-       }
- ... (76 more removed lines; see GitHub link above)
+         attachControl(OO) {
+           OO = KO.f.BackCompatCameraNoPreventDefault(arguments), this._wheel = DO => {
+             if (DO.type !== LO.e.POINTERWHEEL) return;
+             const MO = DO.event;
+             let TO;
+             const SO = MO.deltaMode === yO.b.DOM_DELTA_LINE ? 40 : 1,
+               HO = -MO.deltaY * SO;
+             if (this.customComputeDeltaFromMouseWheel) TO = this.customComputeDeltaFromMouseWheel(HO, this, MO);
+             else if (this.wheelDeltaPercentage) {
+               if (TO = this._computeDeltaFromMouseWheelLegacyEvent(HO, this.camera.radius), TO > 0) {
+                 const OO = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
+                 let DO = this.camera.radius,
+                   MO = OO + TO;
+                 for (let TO = 0; TO < 20 && !(DO <= MO) && !(Math.abs(MO * this.camera.inertia) < .001); TO++) DO -= MO, MO *= this.camera.inertia;
+                 DO = (0, kO.e)(DO, 0, Number.MAX_VALUE), TO = this._computeDeltaFromMouseWheelLegacyEvent(HO, DO)
+               }
+ ... (6 more added lines; see GitHub link above)
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27687-L27704` → after: `L3185-L3186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3185-L3186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3185-L3186) · [Before (L27687-L27704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27687-L27704)

```diff
-       }
-       static _CreatePointerEvent(II, JI, iI, pI, rI, mI, EI) {
-         const gI = this._CreateMouseEvent(II, JI, iI, pI, rI, mI);
-         II === cI.Mouse ? (gI.deviceType = cI.Mouse, gI.pointerId = 1, gI.pointerType = "mouse") : (gI.deviceType = cI.Touch, gI.pointerId = EI ?? JI, gI.pointerType = "touch");
-         let wI = 0;
-         return wI += rI.pollInput(II, JI, nI.LeftClick), wI += 2 * rI.pollInput(II, JI, nI.RightClick), wI += 4 * rI.pollInput(II, JI, nI.MiddleClick), gI.buttons = wI, iI === nI.Move ? gI.type = "pointermove" : iI >= nI.LeftClick && iI <= nI.RightClick && (gI.type = 1 === pI ? " … [truncated]
-       }
-       static _CreateWheelEvent(II, JI, iI, pI, rI, mI) {
-         const EI = this._CreateMouseEvent(II, JI, iI, pI, rI, mI);
-         switch (EI.pointerId = 1, EI.type = "wheel", EI.deltaMode = WI.e.DOM_DELTA_PIXEL, EI.deltaX = 0, EI.deltaY = 0, EI.deltaZ = 0, iI) {
-           case nI.MouseWheelX:
-             EI.deltaX = pI;
-             break;
-           case nI.MouseWheelY:
-             EI.deltaY = pI;
-             break;
- ... (2 more removed lines; see GitHub link above)
+         detachControl() {
+           this._observer && (this.camera.iG()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27706-L27753` → after: `L3188-L3195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3188-L3195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3188-L3195) · [Before (L27706-L27753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27706-L27753)

```diff
-         return EI
-       }
-       static _CreateMouseEvent(II, JI, iI, pI, rI, mI) {
-         const EI = this._CreateEvent(mI),
-           gI = rI.pollInput(II, JI, nI.Horizontal),
-           wI = rI.pollInput(II, JI, nI.Vertical);
-         return mI ? (EI.movementX = 0, EI.movementY = 0, EI.offsetX = EI.movementX - mI.getBoundingClientRect().x, EI.offsetY = EI.movementY - mI.getBoundingClientRect().y) : (EI.movementX = rI.pollInput(II, JI, 10), EI.movementY = rI.pollInput(II, JI, 11), EI.offsetX = 0, EI.off … [truncated]
-       }
-       static _CreateKeyboardEvent(II, JI, iI, pI) {
-         const rI = this._CreateEvent(pI);
-         return this._CheckNonCharacterKeys(rI, iI), rI.deviceType = cI.Keyboard, rI.deviceSlot = 0, rI.inputIndex = II, rI.type = 1 === JI ? "keydown" : "keyup", rI.key = String.fromCharCode(II), rI.keyCode = II, rI
-       }
-       static _CheckNonCharacterKeys(II, JI) {
-         const iI = JI.isDeviceAvailable(cI.Keyboard),
-           pI = iI && 1 === JI.pollInput(cI.Keyboard, 0, 18),
-           rI = iI && 1 === JI.pollInput(cI.Keyboard, 0, 17),
- ... (32 more removed lines; see GitHub link above)
+         checkInputs() {
+           if (!this.zoomToMouseLocation) return;
+           const OO = this.camera;
+           if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(OO.inertialAlphaOffset) + Math.abs(OO.inertialBetaOffset) + Math.abs(OO.inertialRadiusOffset)) {
+             this._updateHitPlane(), OO.target.addInPlace(this._inertialPanning), OO.radius -= this._zoomToMouseRadiusOffset;
+             const DO = OO.movement.getFrameIndependentDecay(OO.inertia);
+             this._inertialPanning.scaleInPlace(DO), this._zoomToMouseRadiusOffset *= DO, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < zO.b && (this._zoomToMouseRadiusOffset = 0)
+           }
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27755-L27789` → after: `L3197-L3198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3197-L3198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3197-L3198) · [Before (L27755-L27789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27755-L27789)

```diff
-       }
-     }
-     const oI = Object.keys(nI).length / 2;
-     class fI {
-       constructor(II, JI, iI, rI) {
-         this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = pI.c.IsSafari(), this._usingMacOs = (0, qI.k)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = II => {}, this._keyboardUpEvent = II => {}, this._k … [truncated]
-           this._enableEvents()
-         })
-       }
-       pollInput(II, JI, iI) {
-         const rI = this._inputs[II][JI];
-         if (!rI) throw `Unable to find device ${cI[II]}`;
-         II >= cI.DualShock && II <= cI.DualSense && this._updateDevice(II, JI, iI);
-         const mI = rI[iI];
-         if (void 0 === mI) throw `Unable to find input ${iI} for device ${cI[II]} in slot ${JI}`;
-         return iI === nI.Move && pI.c.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), mI
- ... (19 more removed lines; see GitHub link above)
+         getClassName() {
+           return "ArcRotateCameraMouseWheelInput"
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27791-L27798` → after: `L3200-L3214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3200-L3214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3200-L3214) · [Before (L27791-L27798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27791-L27798)

```diff
-       }
-       _disableEvents() {
-         this._elementToAttachTo && (this._elementToAttachTo.removeEventListener("blur", this._keyboardBlurEvent), this._elementToAttachTo.removeEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.removeEventListener("keydown", this._keyboardDownEvent), this._el … [truncated]
-       }
-       _checkForConnectedDevices() {
-         if (navigator.getGamepads) {
-           const II = navigator.getGamepads();
-           for (const JI of II) JI && this._addGamePad(JI)
+         getSimpleName() {
+           return "mousewheel"
+         }
+         _updateHitPlane() {
+           const OO = this.camera,
+             DO = OO.target.subtract(OO.position);
+           this._hitPlane = eO.b.FromPositionAndNormal(OO.target, DO)
+         }
+         _getPosition() {
+           const OO = this.camera,
+             DO = OO.iG(),
+             MO = DO.createPickingRay(DO.pointerX, DO.pointerY, uO.d.Identity(), OO, !1);
+           0 === OO.targetScreenOffset.x && 0 === OO.targetScreenOffset.y || (this._viewOffset.set(OO.targetScreenOffset.x, OO.targetScreenOffset.y, 0), OO.getViewMatrix().invertToRef(OO._cameraTransformMatrix), this._globalOffset = uO.p.TransformNormal(this._viewOffset, OO._camer … [truncated]
+           let TO = 0;
+           return this._hitPlane && (TO = MO.intersectsPlane(this._hitPlane) ?? 0), MO.origin.addInPlace(MO.direction.scaleInPlace(TO))
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27800` → after: `L3216-L3289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3216-L3289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3216-L3289) · [Before (L27800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27800)

```diff
-         "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(cI.Mouse, 0, 0, 0)
+         _zoomToMouse(OO) {
+           const DO = this.camera,
+             MO = 1 - DO.inertia,
+             TO = DO.movement.getFrameIndependentInputScale(DO.inertia);
+           if (DO.lowerRadiusLimit) {
+             const SO = DO.lowerRadiusLimit ?? 0;
+             DO.radius - (this._zoomToMouseRadiusOffset + OO * TO) / MO < SO && (OO = ((DO.radius - SO) * MO - this._zoomToMouseRadiusOffset) / TO)
+           }
+           if (DO.upperRadiusLimit) {
+             const SO = DO.upperRadiusLimit ?? 0;
+             DO.radius - (this._zoomToMouseRadiusOffset + OO * TO) / MO > SO && (OO = ((DO.radius - SO) * MO - this._zoomToMouseRadiusOffset) / TO)
+           }
+           const SO = OO / MO / DO.radius,
+             HO = this._getPosition(),
+             IO = uO.i.rK[6];
+           HO.subtractToRef(DO.target, IO), IO.scaleInPlace(SO), IO.scaleInPlace(MO), IO.scaleInPlace(TO), this._inertialPanning.addInPlace(IO), this._zoomToMouseRadiusOffset += OO * TO
+ ... (58 more added lines; see GitHub link above)
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27802-L27805` → after: `L3291-L3292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3291-L3292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3291-L3292) · [Before (L27802-L27805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27802-L27805)

```diff
-       _addGamePad(II) {
-         const JI = this._getGamepadDeviceType(II.id),
-           iI = II.index;
-         this._gamepads = this._gamepads || new Array(II.index + 1), this._registerDevice(JI, iI, II.buttons.length + II.axes.length), this._gamepads[iI] = JI
+       addMouseWheel() {
+         return this.add(new iO), this
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27807-L27810` → after: `L3294-L3295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3294-L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3294-L3295) · [Before (L27807-L27810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27807-L27810)

```diff
-       _addPointerDevice(II, JI, iI, pI) {
-         this._pointerActive || (this._pointerActive = !0), this._registerDevice(II, JI, oI);
-         const rI = this._inputs[II][JI];
-         rI[0] = iI, rI[1] = pI
+       addPointers() {
+         return this.add(new AO), this
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27812-L27817` → after: `L3297-L3316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3297-L3316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3297-L3316) · [Before (L27812-L27817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27812-L27817)

```diff
-       _registerDevice(II, JI, iI) {
-         if (void 0 === JI) throw `Unable to register device ${cI[II]} to undefined slot.`;
-         if (this._inputs[II] || (this._inputs[II] = {}), !this._inputs[II][JI]) {
-           const pI = new Array(iI);
-           pI.fill(0), this._inputs[II][JI] = pI, this._onDeviceConnected(II, JI)
-         }
+       addKeyboard() {
+         return this.add(new jO), this
+       }
+     }(YO = NO.prototype).addVRDeviceOrientation ?? (YO.addVRDeviceOrientation = (0, fO.h)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (WO = NO.prototype).addGamepad ?? (WO.addGamepad = (0, fO.h)("ArcRotateCameraInputsManager", "addGamepad"));
+     var lO = MO(43214),
+       dO = MO(43486),
+       qO = MO(43491);
+     class hO extends dO.c {
+       constructor(OO, DO, MO) {
+         super(OO, DO, MO), this.input = new qO.b({
+           pan: (OO, DO) => {
+             this.panAccumulatedPixels.x += OO, this.panAccumulatedPixels.y += DO
+           },
+           rotate: (OO, DO) => {
+             this.rotationAccumulatedPixels.x += OO, this.rotationAccumulatedPixels.y += DO
+           },
+ ... (4 more added lines; see GitHub link above)
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27819-L27820` → after: `L3318-L3356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3318-L3356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3318-L3356) · [Before (L27819-L27820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27819-L27820)

```diff
-       _unregisterDevice(II, JI) {
-         this._inputs[II][JI] && (delete this._inputs[II][JI], this._onDeviceDisconnected(II, JI))
+       _createDefaultInputMap() {
+         return [{
+           source: "pointer",
+           button: 0,
+           modifiers: {
+             ctrl: !0
+           },
+           interaction: "pan"
+         }, {
+           source: "pointer",
+           button: 0,
+           interaction: "rotate"
+         }, {
+           source: "pointer",
+           button: 2,
+           interaction: "pan"
+ ... (23 more added lines; see GitHub link above)
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27822-L27829` → after: `L3358-L3415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3358-L3415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3358-L3415) · [Before (L27822-L27829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27822-L27829)

```diff
-       _handleKeyActions() {
-         this._keyboardDownEvent = II => {
-           this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(cI.Keyboard, 0, 255));
-           const JI = this._inputs[cI.Keyboard][0];
-           if (JI) {
-             JI[II.keyCode] = 1;
-             const iI = II;
-             iI.inputIndex = II.keyCode, this._usingMacOs && II.metaKey && "Meta" !== II.key && (this._metaKeys.includes(II.keyCode) || this._metaKeys.push(II.keyCode)), this._onInputChanged(cI.Keyboard, 0, iI)
+     }
+ 
+     function rO(OO, DO) {
+       return isNaN(OO) ? DO : OO
+     }
+     let cO = (() => {
+         var OO;
+         let DO, MO, TO, aO, LO, gO, PO, xO, ZO, UO, sO, AO, RO, jO, eO, yO, iO, YO, WO, fO, lO, dO, qO, cO, JO, BO, mO, FO, tO = CO.d,
+           oO = [],
+           vO = [],
+           VO = [],
+           bO = [],
+           GO = [],
+           nO = [],
+           OD = [],
+           DD = [],
+ ... (42 more added lines; see GitHub link above)
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27831-L27844` → after: `L3417-L3418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3417-L3418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3417-L3418) · [Before (L27831-L27844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27831-L27844)

```diff
-         }, this._keyboardUpEvent = II => {
-           this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(cI.Keyboard, 0, 255));
-           const JI = this._inputs[cI.Keyboard][0];
-           if (JI) {
-             JI[II.keyCode] = 0;
-             const iI = II;
-             if (iI.inputIndex = II.keyCode, this._usingMacOs && "Meta" === II.key && this._metaKeys.length > 0) {
-               for (const II of this._metaKeys) {
-                 const iI = GI.CreateDeviceEvent(cI.Keyboard, 0, II, 0, this, this._elementToAttachTo);
-                 JI[II] = 0, this._onInputChanged(cI.Keyboard, 0, iI)
-               }
-               this._metaKeys.splice(0, this._metaKeys.length)
-             }
-             this._onInputChanged(cI.Keyboard, 0, iI)
+           set target(OO) {
+             this.setTarget(OO)
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27846-L27854` → after: `L3420-L3421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3420-L3421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3420-L3421) · [Before (L27846-L27854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27846-L27854)

```diff
-         }, this._keyboardBlurEvent = () => {
-           if (this._keyboardActive) {
-             const II = this._inputs[cI.Keyboard][0];
-             for (let JI = 0; JI < II.length; JI++)
-               if (0 !== II[JI]) {
-                 II[JI] = 0;
-                 const iI = GI.CreateDeviceEvent(cI.Keyboard, 0, JI, 0, this, this._elementToAttachTo);
-                 this._onInputChanged(cI.Keyboard, 0, iI)
-               } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
+           get targetHost() {
+             return this._targetHost
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27856-L27868` → after: `L3423-L3424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3423-L3424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3423-L3424) · [Before (L27856-L27868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27856-L27868)

```diff
-         }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
-       }
-       _handlePointerActions() {
-         this._maxTouchPoints = (0, qI.k)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
-         for (let pI = 0; pI < this._maxTouchPoints; pI++) this._activeTouchIds[pI] = -1;
-         this._pointerMoveEvent = II => {
-           const JI = this._getPointerType(II);
-           let iI = JI === cI.Mouse ? 0 : this._activeTouchIds.indexOf(II.pointerId);
-           if (JI === cI.Touch && -1 === iI) {
-             if (0 === II.buttons) return;
-             const rI = this._activeTouchIds.indexOf(-1);
-             if (!(rI >= 0)) return void pI.c.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
-             iI = rI, this._activeTouchIds[rI] = II.pointerId, this._onDeviceConnected(JI, iI)
+           set targetHost(OO) {
+             OO && this.setTarget(OO)
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27870-L27874` → after: `L3426-L3427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3426-L3427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3426-L3427) · [Before (L27870-L27874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27870-L27874)

```diff
-           this._inputs[JI] || (this._inputs[JI] = {}), this._inputs[JI][iI] || this._addPointerDevice(JI, iI, II.clientX, II.clientY);
-           const rI = this._inputs[JI][iI];
-           if (rI) {
-             const pI = II;
-             pI.inputIndex = nI.Move, rI[nI.Horizontal] = II.clientX, rI[nI.Vertical] = II.clientY, JI === cI.Touch && 0 === rI[nI.LeftClick] && (rI[nI.LeftClick] = 1), void 0 === II.pointerId && (II.pointerId = this._mouseId), this._onInputChanged(JI, iI, pI), this._usingSafari | … [truncated]
+           getTarget() {
+             return this.target
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27876-L27882` → after: `L3429-L3430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3429-L3430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3429-L3430) · [Before (L27876-L27882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27876-L27882)

```diff
-         }, this._pointerDownEvent = II => {
-           const JI = this._getPointerType(II);
-           let iI = JI === cI.Mouse ? 0 : II.pointerId;
-           if (JI === cI.Touch) {
-             let JI = this._activeTouchIds.indexOf(II.pointerId);
-             if (-1 === JI && (JI = this._activeTouchIds.indexOf(-1)), !(JI >= 0)) return void pI.c.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
-             iI = JI, this._activeTouchIds[JI] = II.pointerId
+           get position() {
+             return this._position
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27884-L27898` → after: `L3432-L3433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3432-L3433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3432-L3433) · [Before (L27884-L27898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27884-L27898)

```diff
-           this._inputs[JI] || (this._inputs[JI] = {}), this._inputs[JI][iI] ? JI === cI.Touch && this._onDeviceConnected(JI, iI) : this._addPointerDevice(JI, iI, II.clientX, II.clientY);
-           const rI = this._inputs[JI][iI];
-           if (rI) {
-             const pI = rI[nI.Horizontal],
-               EI = rI[nI.Vertical];
-             if (JI === cI.Mouse) {
-               if (void 0 === II.pointerId && (II.pointerId = this._mouseId), !document.pointerLockElement) try {
-                 this._elementToAttachTo.setPointerCapture(this._mouseId)
-               } catch (mI) {}
-             } else if (II.pointerId && !document.pointerLockElement) try {
-               this._elementToAttachTo.setPointerCapture(II.pointerId)
-             } catch (mI) {}
-             rI[nI.Horizontal] = II.clientX, rI[nI.Vertical] = II.clientY, rI[II.button + 2] = 1;
-             const gI = II;
-             gI.inputIndex = II.button + 2, this._onInputChanged(JI, iI, gI), pI === II.clientX && EI === II.clientY || (gI.inputIndex = nI.Move, this._onInputChanged(JI, iI, gI))
+           set position(OO) {
+             this.setPosition(OO)
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27900-L27905` → after: `L3435-L3436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3435-L3436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3435-L3436) · [Before (L27900-L27905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27900-L27905)

```diff
-         }, this._pointerUpEvent = II => {
-           const JI = this._getPointerType(II),
-             iI = JI === cI.Mouse ? 0 : this._activeTouchIds.indexOf(II.pointerId);
-           if (JI === cI.Touch) {
-             if (-1 === iI) return;
-             this._activeTouchIds[iI] = -1
+           set upVector(OO) {
+             this._upToYMatrix || (this._yToUpMatrix = new uO.d, this._upToYMatrix = new uO.d, this._upVector = uO.p.Zero()), OO.normalize(), this._upVector.lF(OO), this.setMatUp()
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27907-L27915` → after: `L3438-L3439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3438-L3439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3438-L3439) · [Before (L27907-L27915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27907-L27915)

```diff
-           const pI = this._inputs[JI]?.[iI];
-           let rI = II.button,
-             mI = pI && 0 !== pI[rI + 2];
-           if (!mI && this._isUsingFirefox && this._usingMacOs && pI && (rI = 2 === rI ? 0 : 2, mI = 0 !== pI[rI + 2]), mI) {
-             const mI = pI[nI.Horizontal],
-               EI = pI[nI.Vertical];
-             pI[nI.Horizontal] = II.clientX, pI[nI.Vertical] = II.clientY, pI[rI + 2] = 0;
-             const gI = II;
-             void 0 === II.pointerId && (II.pointerId = this._mouseId), mI === II.clientX && EI === II.clientY || (gI.inputIndex = nI.Move, this._onInputChanged(JI, iI, gI)), gI.inputIndex = rI + 2, JI === cI.Mouse && this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture … [truncated]
+           get upVector() {
+             return this._upVector
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27917-L27956` → after: `L3441-L3466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3441-L3466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3441-L3466) · [Before (L27917-L27956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27917-L27956)

```diff
-         }, this._pointerCancelTouch = II => {
-           const JI = this._activeTouchIds.indexOf(II);
-           if (-1 === JI) return;
-           this._elementToAttachTo.hasPointerCapture?.(II) && this._elementToAttachTo.releasePointerCapture(II), this._inputs[cI.Touch][JI][nI.LeftClick] = 0;
-           const iI = GI.CreateDeviceEvent(cI.Touch, JI, nI.LeftClick, 0, this, this._elementToAttachTo, II);
-           this._onInputChanged(cI.Touch, JI, iI), this._activeTouchIds[JI] = -1, this._onDeviceDisconnected(cI.Touch, JI)
-         }, this._pointerCancelEvent = II => {
-           if ("mouse" === II.pointerType) {
-             const II = this._inputs[cI.Mouse][0];
-             this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
-             for (let JI = nI.LeftClick; JI <= nI.BrowserForward; JI++)
-               if (1 === II[JI]) {
-                 II[JI] = 0;
-                 const iI = GI.CreateDeviceEvent(cI.Mouse, 0, JI, 0, this, this._elementToAttachTo);
-                 this._onInputChanged(cI.Mouse, 0, iI)
-               }
- ... (24 more removed lines; see GitHub link above)
+           setMatUp() {
+             uO.d.RotationAlignToRef(uO.p.UpReadOnly, this._upVector, this._yToUpMatrix), uO.d.RotationAlignToRef(this._upVector, uO.p.UpReadOnly, this._upToYMatrix)
+           }
+           get inertialAlphaOffset() {
+             if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
+             if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
+             const OO = this.movement.rotationDeltaCurrentFrame.x;
+             return Math.abs(OO) < this._rotationEpsilon ? 0 : OO
+           }
+           set inertialAlphaOffset(OO) {
+             this._inertialAlphaOffset = OO, 0 === OO && this.movement.resetRotationVelocity()
+           }
+           get inertialBetaOffset() {
+             if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
+             if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
+             const OO = this.movement.rotationDeltaCurrentFrame.y;
+ ... (10 more added lines; see GitHub link above)
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27958-L27967` → after: `L3468-L3469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3468-L3469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3468-L3469) · [Before (L27958-L27967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27958-L27967)

```diff
-           if (this.isDeviceAvailable(cI.Touch)) {
-             const II = this._inputs[cI.Touch];
-             for (let JI = 0; JI < this._activeTouchIds.length; JI++) {
-               const iI = this._activeTouchIds[JI];
-               if (this._elementToAttachTo.hasPointerCapture?.(iI) && this._elementToAttachTo.releasePointerCapture(iI), -1 !== iI && 1 === II[JI]?.[nI.LeftClick]) {
-                 II[JI][nI.LeftClick] = 0;
-                 const pI = GI.CreateDeviceEvent(cI.Touch, JI, nI.LeftClick, 0, this, this._elementToAttachTo, iI);
-                 this._onInputChanged(cI.Touch, JI, pI), this._activeTouchIds[JI] = -1, this._onDeviceDisconnected(cI.Touch, JI)
-               }
-             }
+           set inertialRadiusOffset(OO) {
+             this._inertialRadiusOffset = OO, 0 === OO && this.movement.resetZoomVelocity()
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27969-L27976` → after: `L3471-L3472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3471-L3472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3471-L3472) · [Before (L27969-L27976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27969-L27976)

```diff
-         }, this._pointerWheelEvent = II => {
-           const JI = cI.Mouse;
-           this._inputs[JI] || (this._inputs[JI] = []), this._inputs[JI][0] || (this._pointerActive = !0, this._registerDevice(JI, 0, oI));
-           const iI = this._inputs[JI][0];
-           if (iI) {
-             iI[nI.MouseWheelX] = II.deltaX || 0, iI[nI.MouseWheelY] = II.deltaY || II.wheelDelta || 0, iI[nI.MouseWheelZ] = II.deltaZ || 0;
-             const pI = II;
-             void 0 === II.pointerId && (II.pointerId = this._mouseId), 0 !== iI[nI.MouseWheelX] && (pI.inputIndex = nI.MouseWheelX, this._onInputChanged(JI, 0, pI)), 0 !== iI[nI.MouseWheelY] && (pI.inputIndex = nI.MouseWheelY, this._onInputChanged(JI, 0, pI)), 0 !== iI[nI.MouseWh … [truncated]
+           get panningInertia() {
+             return this._panningInertia
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27978-L27985` → after: `L3474-L3475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3474-L3475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3474-L3475) · [Before (L27978-L27985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27978-L27985)

```diff
-         }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = II => {
-           II.buttons > 1 && this._pointerCancelEvent(II)
-         }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._p … [truncated]
-           passive: !1
-         }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
-           if (this.isDeviceAvailable(cI.Mouse)) {
-             const II = this._inputs[cI.Mouse][0];
-             II[nI.MouseWheelX] = 0, II[nI.MouseWheelY] = 0, II[nI.MouseWheelZ] = 0
+           set panningInertia(OO) {
+             this._panningInertia = OO, this.movement && (this.movement.panInertia = OO)
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27987-L27996` → after: `L3477-L3478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3477-L3478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3477-L3478) · [Before (L27987-L27996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27987-L27996)

```diff
-         }))
-       }
-       _handleGamepadActions() {
-         this._gamepadConnectedEvent = II => {
-           this._addGamePad(II.gamepad)
-         }, this._gamepadDisconnectedEvent = II => {
-           if (this._gamepads) {
-             const JI = this._getGamepadDeviceType(II.gamepad.id),
-               iI = II.gamepad.index;
-             this._unregisterDevice(JI, iI), delete this._gamepads[iI]
+           get inertia() {
+             return this._inertia
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L27998-L28032` → after: `L3480-L3481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3480-L3481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3480-L3481) · [Before (L27998-L28032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L27998-L28032)

```diff
-         }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
-       }
-       _updateDevice(II, JI, iI) {
-         const pI = navigator.getGamepads()[JI];
-         if (pI && II === this._gamepads[JI]) {
-           const rI = this._inputs[II][JI];
-           iI >= pI.buttons.length ? rI[iI] = pI.axes[iI - pI.buttons.length].valueOf() : rI[iI] = pI.buttons[iI].value
-         }
-       }
-       _getGamepadDeviceType(II) {
-         return -1 !== II.indexOf("054c") ? -1 !== II.indexOf("0ce6") ? cI.DualSense : cI.DualShock : -1 !== II.indexOf("Xbox One") || -1 !== II.search("Xbox 360") || -1 !== II.search("xinput") || -1 !== II.indexOf("045e") && -1 === II.indexOf("Surface Dock") ? cI.Xbox : -1 !== II … [truncated]
-       }
-       _getPointerType(II) {
-         let JI = cI.Mouse;
-         return ("touch" === II.pointerType || "pen" === II.pointerType || II.touches) && (JI = cI.Touch), JI
-       }
- ... (19 more removed lines; see GitHub link above)
+           set inertia(OO) {
+             this._inertia = OO, this.movement && (this.movement.rotationInertia = OO, this.movement.zoomInertia = OO)
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L28034-L28115` → after: `L3483-L3485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3483-L3485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3483-L3485) · [Before (L28034-L28115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L28034-L28115)

```diff
-           this._registeredManagers.push(II)
-         }, this.unregisterManager = II => {
-           const JI = this._registeredManagers.indexOf(II);
-           JI > -1 && this._registeredManagers.splice(JI, 1)
-         };
-         const JI = Object.keys(cI).length / 2;
-         this._devices = new Array(JI);
-         const iI = (II, JI) => {
-             this._devices[II] || (this._devices[II] = new Array), this._devices[II][JI] || (this._devices[II][JI] = JI);
-             for (const iI of this._registeredManagers) {
-               const pI = new sI(this._deviceInputSystem, II, JI);
-               iI._addDevice(pI)
-             }
-           },
-           pI = (II, JI) => {
-             this._devices[II]?.[JI] && delete this._devices[II][JI];
- ... (66 more removed lines; see GitHub link above)
+           get angularSensibilityX() {
+             const OO = this.inputs.attached.pointers;
+             return OO ? OO.angularSensibilityX : 0
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L28117-L28236` → after: `L3487-L3489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3487-L3489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3487-L3489) · [Before (L28117-L28236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L28117-L28236)

```diff
-         }
-       }
-     }
-     var TI = iI(43830);
-     class dI {
-       constructor() {
-         this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
-       }
-       get singleClick() {
-         return this._singleClick
-       }
-       get lu() {
-         return this._doubleClick
-       }
-       get hasSwiped() {
-         return this._hasSwiped
- ... (104 more removed lines; see GitHub link above)
+           set angularSensibilityX(OO) {
+             const DO = this.inputs.attached.pointers;
+             DO && (DO.angularSensibilityX = OO)
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L28238-L28267` → after: `L3491-L3493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3491-L3493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3491-L3493) · [Before (L28238-L28267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L28238-L28267)

```diff
-         } else this.setPointerOverMesh(null, JI.pointerId, II, JI)
-       }
-       simulatePointerMove(II, JI) {
-         const iI = new PointerEvent("pointermove", JI);
-         iI.inputIndex = nI.Move, this._checkPrePointerObservable(II, iI, KI.b.POINTERMOVE) || this._processPointerMove(II, iI)
-       }
-       simulatePointerDown(II, JI) {
-         const iI = new PointerEvent("pointerdown", JI);
-         iI.inputIndex = iI.button + 2, this._checkPrePointerObservable(II, iI, KI.b.POINTERDOWN) || this._processPointerDown(II, iI)
-       }
-       _processPointerDown(II, JI) {
-         const iI = this._scene;
-         if (II?.pickedMesh) {
-           this._pickedDownMesh = II.pickedMesh;
-           const pI = II.pickedMesh._getActionManagerForTrigger();
-           if (pI) {
- ... (14 more removed lines; see GitHub link above)
+           get angularSensibilityY() {
+             const OO = this.inputs.attached.pointers;
+             return OO ? OO.angularSensibilityY : 0
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L28269-L28290` → after: `L3495-L3497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3495-L3497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3495-L3497) · [Before (L28269-L28290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L28269-L28290)

```diff
-         } else
-           for (const mI of iI._pointerDownStage) II = mI.action(this._unTranslatedPointerX, this._unTranslatedPointerY, II, JI, !1);
-         let pI;
-         const rI = KI.b.POINTERDOWN;
-         II ? (iI.onPointerDown && iI.onPointerDown(JI, II, rI), pI = new KI.h(rI, JI, II), this._setRayOnPointerInfo(II, JI)) : pI = new KI.h(rI, JI, null, this), iI.onPointerObservable.hasObservers() && iI.onPointerObservable.notifyObservers(pI, rI)
-       }
-       _isPointerSwiping() {
-         return this._isSwiping
-       }
-       simulatePointerUp(II, JI, iI) {
-         const pI = new PointerEvent("pointerup", JI);
-         pI.inputIndex = nI.Move;
-         const rI = new dI;
-         iI ? rI.lu = !0 : rI.singleClick = !0, this._checkPrePointerObservable(II, pI, KI.b.POINTERUP) || this._processPointerUp(II, pI, rI)
-       }
-       _processPointerUp(II, JI, iI) {
- ... (6 more removed lines; see GitHub link above)
+           set angularSensibilityY(OO) {
+             const DO = this.inputs.attached.pointers;
+             DO && (DO.angularSensibilityY = OO)
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L28292-L28296` → after: `L3499-L3501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3499-L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3499-L3501) · [Before (L28292-L28296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L28292-L28296)

```diff
-           const rI = II.pickedMesh._getActionManagerForTrigger();
-           if (rI && !iI.ignore) {
-             rI.processTrigger(7, PI.CreateNew(II.pickedMesh, JI, II)), !iI.hasSwiped && iI.singleClick && rI.processTrigger(1, PI.CreateNew(II.pickedMesh, JI, II));
-             const pI = II.pickedMesh._getActionManagerForTrigger(6);
-             iI.lu && pI && pI.processTrigger(6, PI.CreateNew(II.pickedMesh, JI, II))
+           get pinchPrecision() {
+             const OO = this.inputs.attached.pointers;
+             return OO ? OO.pinchPrecision : 0
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L28298-L28311` → after: `L3503-L3505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3503-L3505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3503-L3505) · [Before (L28298-L28311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L28298-L28311)

```diff
-         } else if (!iI.ignore)
-           for (const rI of pI._pointerUpStage) II = rI.action(this._unTranslatedPointerX, this._unTranslatedPointerY, II, JI, iI.lu);
-         if (this._pickedDownMesh && this._pickedDownMesh !== this._pickedUpMesh) {
-           const II = this._pickedDownMesh._getActionManagerForTrigger(16);
-           II && II.processTrigger(16, PI.CreateNew(this._pickedDownMesh, JI))
-         }
-         if (!iI.ignore) {
-           const rI = new KI.h(KI.b.POINTERUP, JI, II);
-           if (this._setRayOnPointerInfo(II, JI), pI.onPointerObservable.notifyObservers(rI, KI.b.POINTERUP), pI.onPointerUp && pI.onPointerUp(JI, II, KI.b.POINTERUP), !iI.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
-             let rI = 0;
-             if (iI.singleClick ? rI = KI.b.POINTERTAP : iI.lu && (rI = KI.b.POINTERDOUBLETAP), rI) {
-               const iI = new KI.h(rI, JI, II);
-               pI.onPointerObservable.hasObservers() && pI.onPointerObservable.hasSpecificMask(rI) && pI.onPointerObservable.notifyObservers(iI, rI)
-             }
+           set pinchPrecision(OO) {
+             const DO = this.inputs.attached.pointers;
+             DO && (DO.pinchPrecision = OO)
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L28313-L28329` → after: `L3507-L3509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3507-L3509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3507-L3509) · [Before (L28313-L28329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L28313-L28329)

```diff
-         }
-       }
-       isPointerCaptured() {
-         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return this._pointerCaptures[II]
-       }
-       attachControl() {
-         let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           iI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
-           pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-         const rI = this._scene,
-           mI = rI.DH();
-         pI || (pI = mI.getInputElement()), this._alreadyAttached && this.detachControl(), pI && (this._alreadyAttachedTo = pI), this._deviceSourceManager = new SI(mI), this._initActionManager = II => {
-           if (!this._meshPickProceed) {
-             const JI = rI.skipPointerUpPicking || 0 === rI._registeredActions && !this._checkForPicking() && !rI.onPointerUp ? null : rI.Le(this._unTranslatedPointerX, this._unTranslatedPointerY, rI.pointerUpPredicate, rI.pointerUpFastCheck, rI.cameraToUseForPointers, rI.pointerU … [truncated]
- ... (1 more removed lines; see GitHub link above)
+           get pinchDeltaPercentage() {
+             const OO = this.inputs.attached.pointers;
+             return OO ? OO.pinchDeltaPercentage : 0
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L28331-L28337` → after: `L3511-L3513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3511-L3513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3511-L3513) · [Before (L28331-L28337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L28331-L28337)

```diff
-           return II
-         }, this._delayedSimpleClick = (II, JI, iI) => {
-           if ((Date.now() - this._previousStartingPointerTime > aI.DoubleClickDelay && !this._doubleClickOccured || II !== this._previousButtonPressed) && (this._doubleClickOccured = !1, JI.singleClick = !0, JI.ignore = !1, this._delayedClicks[II])) {
-             const JI = this._delayedClicks[II].evt,
-               iI = KI.b.POINTERTAP,
-               pI = new KI.h(iI, JI, this._currentPickResult);
-             rI.onPointerObservable.hasObservers() && rI.onPointerObservable.hasSpecificMask(iI) && rI.onPointerObservable.notifyObservers(pI, iI), this._delayedClicks[II] = null
+           set pinchDeltaPercentage(OO) {
+             const DO = this.inputs.attached.pointers;
+             DO && (DO.pinchDeltaPercentage = OO)
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L28339-L28361` → after: `L3515-L3517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3515-L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3515-L3517) · [Before (L28339-L28361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L28339-L28361)

```diff
-         }, this._initClickEvent = (II, JI, iI, pI) => {
-           const rI = new dI;
-           this._currentPickResult = null;
-           let mI = null,
-             EI = II.hasSpecificMask(KI.b.POINTERPICK) || JI.hasSpecificMask(KI.b.POINTERPICK) || II.hasSpecificMask(KI.b.POINTERTAP) || JI.hasSpecificMask(KI.b.POINTERTAP) || II.hasSpecificMask(KI.b.POINTERDOUBLETAP) || JI.hasSpecificMask(KI.b.POINTERDOUBLETAP);
-           !EI && yI && (mI = this._initActionManager(mI, rI), mI && (EI = mI.hasPickTriggers));
-           let gI = !1;
-           if (EI = EI && !this._isMultiTouchGesture, EI) {
-             const EI = iI.button;
-             if (rI.hasSwiped = this._isPointerSwiping(), !rI.hasSwiped) {
-               let wI = !aI.ExclusiveDoubleClickMode;
-               if (wI || (wI = !II.hasSpecificMask(KI.b.POINTERDOUBLETAP) && !JI.hasSpecificMask(KI.b.POINTERDOUBLETAP), wI && !yI.HasSpecificTrigger(6) && (mI = this._initActionManager(mI, rI), mI && (wI = !mI.hasSpecificTrigger(6)))), wI)(Date.now() - this._previousStartingPoint … [truncated]
-               else {
-                 const II = {
-                   evt: iI,
-                   clickInfo: rI,
- ... (7 more removed lines; see GitHub link above)
+           get useNaturalPinchZoom() {
+             const OO = this.inputs.attached.pointers;
+             return !!OO && OO.useNaturalPinchZoom
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L28363-L28406` → after: `L3519-L3521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3519-L3521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3519-L3521) · [Before (L28363-L28406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L28363-L28406)

```diff
-           gI || pI(rI, this._currentPickResult)
-         }, this._onPointerMove = II => {
-           if (this._updatePointerPosition(II), this._latestPointerMoveEvents.set(II.pointerId, {
-               event: II,
-               pointerX: this._pointerX,
-               pointerY: this._pointerY,
-               unTranslatedPointerX: this._unTranslatedPointerX,
-               unTranslatedPointerY: this._unTranslatedPointerY
-             }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > aI.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > aI.DragMovementThreshold), mI.isPointerLo … [truncated]
-           if (!rI.cameraToUseForPointers && !rI.activeCamera) return;
-           if (rI.skipPointerMovePicking) return void this._processPointerMove(new eI.e, II);
-           this._ensurePointerMovePredicate();
-           const JI = rI._registeredActions > 0 || rI.constantlyUpdateMeshUnderPointer ? this._pickMove(II) : null;
-           this._processPointerMove(JI, II)
-         }, this._onPointerDown = II => {
-           const JI = this._activePointerIds.indexOf(-1);
- ... (28 more removed lines; see GitHub link above)
+           set useNaturalPinchZoom(OO) {
+             const DO = this.inputs.attached.pointers;
+             DO && (DO.useNaturalPinchZoom = OO)
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L28408-L28410` → after: `L3523-L3525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3523-L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3523-L3525) · [Before (L28408-L28410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L28408-L28410)

```diff
-           if (rI.onKeyboardObservable.hasObservers()) {
-             const iI = new bI.h(JI, II);
-             rI.onKeyboardObservable.notifyObservers(iI, JI)
+           get panningSensibility() {
+             const OO = this.inputs.attached.pointers;
+             return OO ? OO.panningSensibility : 0
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L28412-L28417` → after: `L3527-L3529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3527-L3529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3527-L3529) · [Before (L28412-L28417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L28412-L28417)

```diff
-           rI.actionManager && rI.actionManager.processTrigger(14, PI.CreateNewFromScene(rI, II))
-         }, this._onKeyUp = II => {
-           const JI = bI.b.KEYUP;
-           if (rI.onPreKeyboardObservable.hasObservers()) {
-             const iI = new bI.d(JI, II);
-             if (rI.onPreKeyboardObservable.notifyObservers(iI, JI), iI.skipOnKeyboardObservable) return
+           set panningSensibility(OO) {
+             const DO = this.inputs.attached.pointers;
+             DO && (DO.panningSensibility = OO)
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L28419-L28421` → after: `L3531-L3533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3531-L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3531-L3533) · [Before (L28419-L28421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L28419-L28421)

```diff
-           if (rI.onKeyboardObservable.hasObservers()) {
-             const iI = new bI.h(JI, II);
-             rI.onKeyboardObservable.notifyObservers(iI, JI)
+           get keysUp() {
+             const OO = this.inputs.attached.keyboard;
+             return OO ? OO.keysUp : []
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L28423-L28518` → after: `L3535-L3537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3535-L3537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3535-L3537) · [Before (L28423-L28518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L28423-L28518)

```diff
-           rI.actionManager && rI.actionManager.processTrigger(15, PI.CreateNewFromScene(rI, II))
-         }, this._deviceSourceManager.onDeviceConnectedObservable.add((pI => {
-           pI.deviceType === cI.Mouse ? pI.onInputChangedObservable.add((rI => {
-             this._originMouseEvent = rI, rI.inputIndex === nI.LeftClick || rI.inputIndex === nI.MiddleClick || rI.inputIndex === nI.RightClick || rI.inputIndex === nI.BrowserBack || rI.inputIndex === nI.BrowserForward ? JI && 1 === pI.getInput(rI.inputIndex) ? this._onPointerDown … [truncated]
-           })) : pI.deviceType === cI.Touch ? pI.onInputChangedObservable.add((rI => {
-             rI.inputIndex === nI.LeftClick && (JI && 1 === pI.getInput(rI.inputIndex) ? (this._onPointerDown(rI), this._activePointerIdsCount > 1 && (this._isMultiTouchGesture = !0)) : II && 0 === pI.getInput(rI.inputIndex) && (this._onPointerUp(rI), 0 === this._activePointerIdsC … [truncated]
-           })) : pI.deviceType === cI.Keyboard && pI.onInputChangedObservable.add((II => {
-             "keydown" === II.type ? this._onKeyDown(II) : "keyup" === II.type && this._onKeyUp(II)
-           }))
-         })), this._alreadyAttached = !0
-       }
-       detachControl() {
-         this._alreadyAttached && (this._deviceSourceManager.dispose(), this._deviceSourceManager = null, this._alreadyAttachedTo && !this._scene.doNotHandleCursors && (this._alreadyAttachedTo.style.cursor = this._scene.defaultCursor), this._alreadyAttached = !1, this._alreadyAtta … [truncated]
-       }
-       setPointerOverMesh(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
- ... (80 more removed lines; see GitHub link above)
+           set keysUp(OO) {
+             const DO = this.inputs.attached.keyboard;
+             DO && (DO.keysUp = OO)
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L28520-L28924` → after: `L3539-L3541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3539-L3541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3539-L3541) · [Before (L28520-L28924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L28520-L28924)

```diff
-           this.onScenePerformancePriorityChangedObservable.notifyObservers(II)
-         }
-       }
-       set forceWireframe(II) {
-         this._forceWireframe !== II && (this._forceWireframe = II, this.markAllMaterialsAsDirty(16))
-       }
-       get forceWireframe() {
-         return this._forceWireframe
-       }
-       set skipFrustumClipping(II) {
-         this._skipFrustumClipping !== II && (this._skipFrustumClipping = II)
-       }
-       get skipFrustumClipping() {
-         return this._skipFrustumClipping
-       }
-       set forcePointsCloud(II) {
- ... (389 more removed lines; see GitHub link above)
+           get keysDown() {
+             const OO = this.inputs.attached.keyboard;
+             return OO ? OO.keysDown : []
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L28926-L28928` → after: `L3543-L3545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3543-L3545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3543-L3545) · [Before (L28926-L28928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L28926-L28928)

```diff
-           const mI = pI.hasThinInstances || "InstancedMesh" === pI.getClassName() || "InstancedLinesMesh" === pI.getClassName() || iI.getCaps().instancedArrays && pI.instances.length > 0;
-           for (let II = 0, JI = this._isReadyForMeshStage; II < JI.length; II++) {
-             JI[II].action(pI, mI) || (rI = !1)
+           set keysDown(OO) {
+             const DO = this.inputs.attached.keyboard;
+             DO && (DO.keysDown = OO)
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L28930-L28941` → after: `L3547-L3549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3547-L3549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3547-L3549) · [Before (L28930-L28941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L28930-L28941)

```diff
-           if (!JI) continue;
-           const EI = pI.material || this.defaultMaterial;
-           if (EI)
-             if (EI._storeEffectOnSubMeshes)
-               for (const II of pI.gC) {
-                 const JI = II.ziI();
-                 JI && JI.hasRenderTargetTextures && null != JI.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(JI) && (this._processedMaterials.push(JI), this._materialsRenderTargets.concatWithNoDuplicate(JI.getRenderTargetTextures()))
-               } else EI.hasRenderTargetTextures && null != EI.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(EI) && (this._processedMaterials.push(EI), this._materialsRenderTargets.concatWithNoDuplicate(EI.getRenderTargetTextures()))
-         }
-         if (JI) {
-           for (II = 0; II < this._materialsRenderTargets.length; ++II) {
-             this._materialsRenderTargets.data[II].isReadyForRendering() || (rI = !1)
+           get keysLeft() {
+             const OO = this.inputs.attached.keyboard;
+             return OO ? OO.keysLeft : []
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L28943-L28944` → after: `L3551-L3553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3551-L3553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3551-L3553) · [Before (L28943-L28944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L28943-L28944)

```diff
-           for (II = 0; II < this.customRenderTargets.length; ++II) {
-             this.customRenderTargets[II].isReadyForRendering() || (rI = !1)
+           set keysLeft(OO) {
+             const DO = this.inputs.attached.keyboard;
+             DO && (DO.keysLeft = OO)
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L28946-L29101` → after: `L3555-L3557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3555-L3557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3555-L3557) · [Before (L28946-L29101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L28946-L29101)

```diff
-         }
-         for (II = 0; II < this.geometries.length; II++) {
-           2 === this.geometries[II].delayLoadState && (rI = !1)
-         }
-         if (this.activeCameras && this.activeCameras.length > 0)
-           for (const mI of this.activeCameras) mI.isReady(!0) || (rI = !1);
-         else this.activeCamera && (this.activeCamera.isReady(!0) || (rI = !1));
-         for (const mI of this.uC) mI.isReady() || (rI = !1);
-         if (this.proceduralTexturesEnabled)
-           for (const mI of this.proceduralTextures) mI.isReady() || (rI = !1);
-         if (this.layers)
-           for (const mI of this.layers) mI.isReady() || (rI = !1);
-         if (this.effectLayers)
-           for (const mI of this.effectLayers) mI.isLayerReady() || (rI = !1);
-         for (const mI of this._isReadyChecks) mI.isReady() || (rI = !1);
-         return iI.areAllEffectsReady() || (rI = !1), iI.currentRenderPassId = pI, rI
- ... (140 more removed lines; see GitHub link above)
+           get keysRight() {
+             const OO = this.inputs.attached.keyboard;
+             return OO ? OO.keysRight : []
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L29103-L29152` → after: `L3559-L3561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3559-L3561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3559-L3561) · [Before (L29103-L29152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L29103-L29152)

```diff
-           II._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), II.parent || II._removeFromSceneRootNodes()
-         }
-         return this.onTransformNodeRemovedObservable.notifyObservers(II), JI
-       }
-       removeSkeleton(II) {
-         const JI = this.skeletons.indexOf(II);
-         return -1 !== JI && (this.skeletons.splice(JI, 1), this.onSkeletonRemovedObservable.notifyObservers(II), this._executeActiveContainerCleanup(this._activeSkeletons)), JI
-       }
-       removeMorphTargetManager(II) {
-         const JI = this.morphTargetManagers.indexOf(II);
-         return -1 !== JI && this.morphTargetManagers.splice(JI, 1), JI
-       }
-       removeLight(II) {
-         const JI = this.lights.indexOf(II);
-         if (-1 !== JI) {
-           for (const JI of this.meshes) JI._removeLightSource(II, !1);
- ... (34 more removed lines; see GitHub link above)
+           set keysRight(OO) {
+             const DO = this.inputs.attached.keyboard;
+             DO && (DO.keysRight = OO)
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L29154-L29284` → after: `L3563-L3565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3563-L3565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3563-L3565) · [Before (L29154-L29284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L29154-L29284)

```diff
-           II._indexInSceneMaterialArray = -1, this.materials.pop()
-         }
-         return this.onMaterialRemovedObservable.notifyObservers(II), JI
-       }
-       removeActionManager(II) {
-         const JI = this.actionManagers.indexOf(II);
-         return -1 !== JI && this.actionManagers.splice(JI, 1), JI
-       }
-       removeTexture(II) {
-         const JI = this.textures.indexOf(II);
-         return -1 !== JI && this.textures.splice(JI, 1), this.onTextureRemovedObservable.notifyObservers(II), JI
-       }
-       removeFrameGraph(II) {
-         const JI = this.frameGraphs.indexOf(II);
-         return -1 !== JI && this.frameGraphs.splice(JI, 1), this.onFrameGraphRemovedObservable.notifyObservers(II), JI
-       }
- ... (115 more removed lines; see GitHub link above)
+           get wheelPrecision() {
+             const OO = this.inputs.attached.mousewheel;
+             return OO ? OO.wheelPrecision : 0
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L29286-L29533` → after: `L3567-L3569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3567-L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3567-L3569) · [Before (L29286-L29533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L29286-L29533)

```diff
-         return null
-       }
-       getMaterialByUniqueID(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return this.getMaterialByUniqueId(II, JI)
-       }
-       getMaterialByUniqueId(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return this._getMaterial(JI, (JI => JI.uniqueId === II))
-       }
-       getMaterialById(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return this._getMaterial(JI, (JI => JI.id === II))
-       }
-       getMaterialByName(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
- ... (232 more removed lines; see GitHub link above)
+           set wheelPrecision(OO) {
+             const DO = this.inputs.attached.mousewheel;
+             DO && (DO.wheelPrecision = OO)
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L29535-L29543` → after: `L3571-L3573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3571-L3573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3571-L3573) · [Before (L29535-L29543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L29535-L29543)

```diff
-         }
-         return null
-       }
-       getMorphTargetByName(II) {
-         for (let JI = 0; JI < this.morphTargetManagers.length; ++JI) {
-           const iI = this.morphTargetManagers[JI];
-           for (let JI = 0; JI < iI.numTargets; ++JI) {
-             const pI = iI.getTarget(JI);
-             if (pI.name === II) return pI
+           get zoomToMouseLocation() {
+             const OO = this.inputs.attached.mousewheel;
+             return !!OO && OO.zoomToMouseLocation
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L29545-L29576` → after: `L3575-L3577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3575-L3577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3575-L3577) · [Before (L29545-L29576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L29545-L29576)

```diff
-         }
-         return null
-       }
-       getPostProcessByName(II) {
-         for (let JI = 0; JI < this.postProcesses.length; ++JI) {
-           const iI = this.postProcesses[JI];
-           if (iI.name === II) return iI
-         }
-         return null
-       }
-       isActiveMesh(II) {
-         return -1 !== this._activeMeshes.indexOf(II)
-       }
-       get uid() {
-         return this._uid || (this._uid = pI.c.RandomId()), this._uid
-       }
- ... (16 more removed lines; see GitHub link above)
+           set zoomToMouseLocation(OO) {
+             const DO = this.inputs.attached.mousewheel;
+             DO && (DO.zoomToMouseLocation = OO)
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L29578-L29595` → after: `L3579-L3581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3579-L3581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3579-L3581) · [Before (L29578-L29595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L29578-L29595)

```diff
-           const iI = II.ziI();
-           null !== iI && void 0 !== iI && (iI.hasRenderTargetTextures && null != iI.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(iI) && (this._processedMaterials.push(iI), this._materialsRenderTargets.concatWithNoDuplicate(iI.getRenderTargetTextures())), thi … [truncated]
-         }
-       }
-       freeProcessedMaterials() {
-         this._processedMaterials.dispose()
-       }
-       get blockfreeActiveMeshesAndRenderingGroups() {
-         return this._preventFreeActiveMeshesAndRenderingGroups
-       }
-       set blockfreeActiveMeshesAndRenderingGroups(II) {
-         this._preventFreeActiveMeshesAndRenderingGroups !== II && (II && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = II)
-       }
-       freeActiveMeshes() {
-         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
-           for (let II = 0; II < this.activeCameras.length; II++) {
- ... (2 more removed lines; see GitHub link above)
+           get wheelDeltaPercentage() {
+             const OO = this.inputs.attached.mousewheel;
+             return OO ? OO.wheelDeltaPercentage : 0
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L29597-L29602` → after: `L3583-L3585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3583-L3585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3583-L3585) · [Before (L29597-L29602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L29597-L29602)

```diff
-       }
-       freeRenderingGroups() {
-         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._renderingManager && this._renderingManager.freeRenderingGroups(), this.textures))
-           for (let II = 0; II < this.textures.length; II++) {
-             const JI = this.textures[II];
-             JI && JI.renderList && JI.freeRenderingGroups()
+           set wheelDeltaPercentage(OO) {
+             const DO = this.inputs.attached.mousewheel;
+             DO && (DO.wheelDeltaPercentage = OO)
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L29604-L29633` → after: `L3587-L3828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3587-L3828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3587-L3828) · [Before (L29604-L29633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L29604-L29633)

```diff
-       }
-       _isInIntermediateRendering() {
-         return this._intermediateRendering
-       }
-       _isInRenderingMeshEvaluation() {
-         return this._renderingMeshEvaluationDepth > 0
-       }
-       freezeActiveMeshes() {
-         let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           JI = arguments.length > 1 ? arguments[1] : void 0,
-           iI = arguments.length > 2 ? arguments[2] : void 0,
-           pI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-           mI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         if (this.frameGraph) {
-           this._renderWithFrameGraph(!0, !1, !0);
-           const EI = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
- ... (14 more removed lines; see GitHub link above)
+           get _useCtrlForPanning() {
+             return this._useCtrlForPanningInternal
+           }
+           set _useCtrlForPanning(OO) {
+             this._useCtrlForPanningInternal = OO;
+             const DO = this.movement.input,
+               MO = DO.getEntry("keyboard", "pan", {
+                 modifiers: {
+                   ctrl: !0
+                 }
+               });
+             !OO && MO ? DO.inputMap.splice(DO.inputMap.indexOf(MO), 1) : OO && !MO && DO.addEntry({
+               source: "keyboard",
+               modifiers: {
+                 ctrl: !0
+               },
+ ... (226 more added lines; see GitHub link above)
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L29635-L29636` → after: `L3830-L3832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3830-L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3830-L3832) · [Before (L29635-L29636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L29635-L29636)

```diff
-               const JI = "Scene: An unexpected error occurred while trying to freeze active meshes.";
-               iI ? iI(JI) : (Ii.e.Error(JI), II && (Ii.e.Error(II), II.stack && Ii.e.Error(II.stack)))
+               this._position.lF(this._newPosition);
+               let OO = this.upVector;
+               this.allowUpsideDown && TO < 0 && (OO = OO.Tz()), this._computeViewMatrix(this._position, SO, OO), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L29638-L29669` → after: `L3834-L3890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3834-L3890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3834-L3890) · [Before (L29638-L29669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L29638-L29669)

```diff
-           })), this
-         }
-         return this.executeWhenReady((() => {
-           if (this.activeCamera) {
-             if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = mI, this._skipEvaluateActiveMeshesCompletely = II, pI)
-               for (let II = 0; II < this._activeMeshes.length; II++) this._activeMeshes.data[II]._freeze();
-             JI && JI()
-           } else iI && iI("No active camera found")
-         })), this
-       }
-       unfreezeActiveMeshes() {
-         for (let II = 0; II < this.meshes.length; II++) {
-           const JI = this.meshes[II];
-           JI._internalAbstractMeshDataInfo && (JI._internalAbstractMeshDataInfo._isActive = !1)
-         }
-         if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
- ... (16 more removed lines; see GitHub link above)
+             return this._currentTarget.lF(SO), this._viewMatrix
+           }
+           zoomOn(OO) {
+             let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+             OO = OO || this.iG().meshes;
+             const MO = QO.d.MinMax(OO);
+             let TO = this._calculateLowerRadiusFromModelBoundingSphere(MO.min, MO.max);
+             if (TO = Math.max(Math.min(TO, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = TO * this.zoomOnFactor, this.mode === wO.b.ORTHOGRAPHIC_CAMERA) {
+               const OO = this.iG().Dp().getAspectRatio(this),
+                 DO = TO * this.zoomOnFactor / 2;
+               this.orthoLeft = -DO * OO, this.orthoRight = DO * OO, this.orthoBottom = -DO, this.orthoTop = DO
+             }
+             this.focusOn({
+               min: MO.min,
+               max: MO.max,
+               distance: TO
+ ... (41 more added lines; see GitHub link above)
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L29672-L29674` → after: `L3894-L3903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3894-L3903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3894-L3903) · [Before (L29672-L29674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L29672-L29674)

```diff
-           if (this._activeParticleSystems) {
-             const II = this._activeParticleSystems.length;
-             for (let JI = 0; JI < II; JI++) this._activeParticleSystems.data[JI].animate()
+           _calculateLowerRadiusFromModelBoundingSphere(OO, DO) {
+             let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+             const TO = uO.p.Distance(OO, DO),
+               SO = this.iG().Dp().getAspectRatio(this),
+               HO = Math.tan(this.fov / 2),
+               IO = HO * SO,
+               kO = .5 * TO * MO,
+               aO = kO * Math.sqrt(1 + 1 / (IO * IO)),
+               QO = kO * Math.sqrt(1 + 1 / (HO * HO));
+             return Math.max(aO, QO)
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L29676-L29697` → after: `L3905-L3998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3905-L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L3905-L3998) · [Before (L29676-L29697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L29676-L29697)

```diff
-           return void this._renderingManager.resetSprites()
-         }
-         if (!this.activeCamera) return;
-         this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(),  … [truncated]
-         for (let rI = 0, mI = this._beforeEvaluateActiveMeshStage; rI < mI.length; rI++) {
-           mI[rI].action()
-         }
-         const II = this.getActiveMeshCandidates(),
-           JI = II.length,
-           iI = OI.d.Enabled,
-           pI = this.customLODSelector;
-         for (let rI = 0; rI < JI; rI++) {
-           const JI = II.data[rI],
-             mI = !pI && !JI.jiI && !JI._internalMeshDataInfo?._LODLevels.length;
-           let EI, gI;
-           if ((mI || (EI = JI._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), EI ? EI[1] = -1 : (EI = [JI, -1], JI._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, EI))), !JI.isBlocked) && (iI && this._totalVertices.addCount(JI.getTotalVertices() … [truncated]
- ... (6 more removed lines; see GitHub link above)
+           dispose() {
+             this.inputs.clear(), super.dispose()
+           }
+           getClassName() {
+             return "ArcRotateCamera"
+           }
+         }, (() => {
+           const IO = "function" === typeof Symbol && Symbol.metadata ? Object.create(tO[Symbol.metadata] ?? null) : void 0;
+           DO = [(0, HO.J)()], MO = [(0, HO.J)()], TO = [(0, HO.J)()], aO = [(0, HO.J)()], LO = [(0, HO.I)("target")], gO = [(0, HO.v)("targetHost")], PO = [(0, HO.J)()], xO = [(0, HO.J)()], ZO = [(0, HO.J)()], UO = [(0, HO.J)()], sO = [(0, HO.J)()], AO = [(0, HO.J)()], RO = [(0,  … [truncated]
+             kind: "getter",
+             name: "inertialAlphaOffset",
+             static: !1,
+             private: !1,
+             access: {
+               has: OO => "inertialAlphaOffset" in OO,
+               get: OO => OO.inertialAlphaOffset
+ ... (78 more added lines; see GitHub link above)
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L29699-L29779` → after: `L4000-L4011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4000-L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4000-L4011) · [Before (L29699-L29779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L29699-L29779)

```diff
-               JI._activate(this._renderId, !1) && (JI.jiI ? JI._internalAbstractMeshDataInfo._actAsRegularMesh && (gI = JI) : gI._internalAbstractMeshDataInfo._onlyForInstances = !1, gI._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(JI, gI)), JI._postActivate()
-             }
-           }
-         }
-         if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
-           this.onBeforeParticlesRenderingObservable.notifyObservers(this);
-           for (let II = 0; II < this.uC.length; II++) {
-             const JI = this.uC[II];
-             if (!JI.isStarted() || !JI.emitter) continue;
-             const iI = JI.emitter;
-             iI.position && !iI.isEnabled() || (this._activeParticleSystems.push(JI), JI.animate(), this._renderingManager.dispatchParticles(JI))
-           }
-           this.onAfterParticlesRenderingObservable.notifyObservers(this)
-         }
-       }
-       _prepareSkeleton(II) {
- ... (65 more removed lines; see GitHub link above)
+             },
+             metadata: IO
+           }, nO, OD), (0, SO.j)(null, null, aO, {
+             kind: "field",
+             name: "overrideCloneAlphaBetaRadius",
+             static: !1,
+             private: !1,
+             access: {
+               has: OO => "overrideCloneAlphaBetaRadius" in OO,
+               get: OO => OO.overrideCloneAlphaBetaRadius,
+               set: (OO, DO) => {
+                 OO.overrideCloneAlphaBetaRadius = DO
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L29781-L29837` → after: `L4013-L4024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4013-L4024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4013-L4024) · [Before (L29781-L29837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L29781-L29837)

```diff
-             }
-             JI && II && (JI.renderList.data = II, JI.renderList.length = II.length), pI.c.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
-           }
-           if (this._cameraDrawRenderTargetStage.length > 0) {
-             const JI = this.getBoundingBoxRenderer?.();
-             JI && !II && (II = JI.renderList.length > 0 ? JI.renderList.data.slice() : [], II.length = JI.renderList.length);
-             for (let II = 0, iI = this._cameraDrawRenderTargetStage; II < iI.length; II++) {
-               mI = iI[II].action(this.activeCamera) || mI
-             }
-             JI && II && (JI.renderList.data = II, JI.renderList.length = II.length)
-           }
-           this._intermediateRendering = !1
-         }
-         mI && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || II._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
-         for (let pI = 0, gI = this._beforeCameraDrawStage; pI < gI.length; pI++) {
-           gI[pI].action(this.activeCamera)
- ... (41 more removed lines; see GitHub link above)
+             },
+             metadata: IO
+           }, DD, MD), (0, SO.j)(null, null, LO, {
+             kind: "field",
+             name: "NL",
+             static: !1,
+             private: !1,
+             access: {
+               has: OO => "NL" in OO,
+               get: OO => OO.NL,
+               set: (OO, DO) => {
+                 OO.NL = DO
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L29839-L29911` → after: `L4026-L4037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4026-L4037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4026-L4037) · [Before (L29839-L29911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L29839-L29911)

```diff
-             }
-         }
-       }
-       _advancePhysicsEngineStep(II) {}
-       _animate(II) {}
-       animate() {
-         if (this._engine.isDeterministicLockStep()) {
-           let II = Math.max(Ei.MinDeltaTime, Math.min(this._engine.getDeltaTime(), Ei.MaxDeltaTime)) + this._timeAccumulator;
-           const JI = this._engine.getTimeStep(),
-             iI = 1e3 / JI / 1e3;
-           let pI = 0;
-           const rI = this._engine.getLockstepMaxSteps();
-           let mI = Math.floor(II / JI);
-           for (mI = Math.min(mI, rI); II > 0 && pI < mI;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = JI * iI, this._animate(JI), this.onAfterAnimationsObservable.notifyObservers(this), this.DrI && this._advancePhysicsEngineStep(JI), this.onAfterStep … [truncated]
-           this._timeAccumulator = II < 0 ? 0 : II
-         } else {
- ... (57 more removed lines; see GitHub link above)
+             },
+             metadata: IO
+           }, TD, SD), (0, SO.j)(null, null, gO, {
+             kind: "field",
+             name: "_targetHost",
+             static: !1,
+             private: !1,
+             access: {
+               has: OO => "_targetHost" in OO,
+               get: OO => OO._targetHost,
+               set: (OO, DO) => {
+                 OO._targetHost = DO
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L29913-L29928` → after: `L4039-L4258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4039-L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4039-L4258) · [Before (L29913-L29928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L29913-L29928)

```diff
-             if (this.particlesEnabled) {
-               const II = this._activeParticleSystems.length;
-               for (let JI = 0; JI < II; JI++) this._activeParticleSystems.data[JI].animate()
-             }
-           } else {
-             this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
-             for (let pI = 0; pI < iI; pI++) {
-               const iI = JI.data[pI];
-               iI._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, iI.isBlocked || (this._totalVertices.addCount(iI.getTotalVertices(), !1), iI.isReady() && iI.isEnabled() && !iI.Gx.hasAZeroComponent && (iI.computeWorldMatrix(II), iI.actionManager && iI.actionManager.hasSpe … [truncated]
-             }
-             if (this.particlesEnabled)
-               for (let II = 0; II < this.uC.length; II++) {
-                 const JI = this.uC[II];
-                 if (!JI.isStarted() || !JI.emitter) continue;
-                 const iI = JI.emitter;
-                 iI.position && !iI.isEnabled() || (this._activeParticleSystems.push(JI), JI.animate())
+             },
+             metadata: IO
+           }, HD, ID), (0, SO.j)(null, null, UO, {
+             kind: "field",
+             name: "lowerAlphaLimit",
+             static: !1,
+             private: !1,
+             access: {
+               has: OO => "lowerAlphaLimit" in OO,
+               get: OO => OO.lowerAlphaLimit,
+               set: (OO, DO) => {
+                 OO.lowerAlphaLimit = DO
+               }
+             },
+             metadata: IO
+           }, uD, kD), (0, SO.j)(null, null, sO, {
+ ... (204 more added lines; see GitHub link above)
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L29931-L29980` → after: `L4324-L4325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4324-L4325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4324-L4325) · [Before (L29931-L29980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L29931-L29980)

```diff
-         }
-         this.frameGraph?.execute()
-       }
-       _renderRenderTarget(II, JI) {
-         let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           pI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         if (this._intermediateRendering = !0, II._shouldRender()) {
-           if (this._renderId++, this.activeCamera = JI, !this.activeCamera) throw new Error("Active camera not set");
-           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), II.render(iI, pI)
-         }
-         this._intermediateRendering = !1
-       }
-       render() {
-         let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this.pB) return;
- ... (34 more removed lines; see GitHub link above)
+           get rotationY() {
+             return this._rotationY
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L29982-L29984` → after: `L4327-L4328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4327-L4328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4327-L4328) · [Before (L29982-L29984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L29982-L29984)

```diff
-           this._engine.currentRenderPassId = II?.renderPassId ?? 0, this.activeCamera = II, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(t … [truncated]
-           for (let JI = 0, iI = this._beforeClearStage; JI < iI.length; JI++) {
-             iI[JI].action()
+           get noMipmap() {
+             return this._noMipmap
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L29986-L29988` → after: `L4330-L4331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4330-L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4330-L4331) · [Before (L29986-L29988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L29986-L29988)

```diff
-           this._clearFrameBuffer(this.activeCamera);
-           for (let JI = 0, iI = this._gatherRenderTargetsStage; JI < iI.length; JI++) {
-             iI[JI].action(this._renderTargets)
+           get forcedExtension() {
+             return this._forcedExtension
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L29990-L29994` → after: `L4333-L4420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4333-L4420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4333-L4420) · [Before (L29990-L29994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L29990-L29994)

```diff
-           if (this.activeCameras && this.activeCameras.length > 0)
-             for (let JI = 0; JI < this.activeCameras.length; JI++) this._processSubCameras(this.activeCameras[JI], JI > 0);
-           else {
-             if (!this.activeCamera) throw new Error("No camera defined");
-             this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
+           constructor(OO, DO) {
+             let MO, SO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+               HO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+               uO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+               aO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+               LO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
+               wO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
+               CO = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+               ZO = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
+               KO = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+               UO = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
+               sO = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
+               AO = arguments.length > 13 ? arguments[13] : void 0,
+               JO = arguments.length > 14 ? arguments[14] : void 0;
+             super(DO), this._delayedOnLoad = (0, TO.m)(this, RO), this.onLoadObservable = new QO.b, this.url = (0, TO.m)(this, jO, void 0), this.boundingBoxPosition = ((0, TO.m)(this, eO), (0, TO.m)(this, yO, IO.p.Zero())), this._boundingBoxSize = (0, TO.m)(this, iO), this._rotat … [truncated]
+               let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+ ... (72 more added lines; see GitHub link above)
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L29996-L30004` → after: `L4422-L4479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4422-L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4422-L4479) · [Before (L29996-L30004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L29996-L30004)

```diff
-         }
-         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
-         for (let iI = 0, pI = this._afterRenderStage; iI < pI.length; iI++) {
-           pI[iI].action()
-         }
-         if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
-           for (let II = 0; II < this._toBeDisposed.length; II++) {
-             const JI = this._toBeDisposed[II];
-             JI && JI.dispose()
+           getClassName() {
+             return "CubeTexture"
+           }
+           updateURL(OO) {
+             let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+               MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+               TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+               SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+               HO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+               IO = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+               uO = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+               kO = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null;
+             this.name && !this.name.startsWith("data:") || (this.name = OO), this.url = OO, DO && (this._forcedExtension = DO);
+             const aO = OO.lastIndexOf("."),
+               QO = DO || (aO > -1 ? OO.substring(aO).toLowerCase() : ""),
+               LO = 0 === QO.indexOf(".dds"),
+ ... (42 more added lines; see GitHub link above)
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30006-L30048` → after: `L4481-L4488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4481-L4488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4481-L4488) · [Before (L30006-L30048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L30006-L30048)

```diff
-           this._toBeDisposed.length = 0
-         }
-         this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
-       }
-       freezeMaterials() {
-         for (let II = 0; II < this.materials.length; II++) this.materials[II].freeze()
-       }
-       unfreezeMaterials() {
-         for (let II = 0; II < this.materials.length; II++) this.materials[II].unfreeze()
-       }
-       dispose() {
-         if (this.pB) return;
-         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
-           for (const II of this._activeAnimatables) II.onAnimationEndObservable.clear(), II.onAnimationEnd = null;
-           this.stopAllAnimations()
-         }
- ... (27 more removed lines; see GitHub link above)
+           clone() {
+             let DO = 0;
+             const MO = this.irradianceTexture,
+               TO = LO.d.Clone((() => {
+                 const MO = new OO(this.url, this.iG() || this._getEngine(), this._extensions, this._noMipmap, this._files);
+                 return DO = MO.uniqueId, MO
+               }), this);
+             return TO.uniqueId = DO, MO && !this.irradianceTexture && (this.irradianceTexture = MO), TO
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30051-L30090` → after: `L4641-L4685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4641-L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4641-L4685) · [Before (L30051-L30090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L30051-L30090)

```diff
-         pI = this._engine._virtualScenes.indexOf(this), pI > -1 && this._engine._virtualScenes.splice(pI, 1), this._engine.wipeCaches(!0), this.y_.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clea … [truncated]
-       }
-       _disposeList(II, JI) {
-         const iI = II.slice(0);
-         JI = JI ?? (II => II.dispose());
-         for (const pI of iI) JI(pI);
-         II.length = 0
-       }
-       get pB() {
-         return this._isDisposed
-       }
-       clearCachedVertexData() {
-         for (let II = 0; II < this.meshes.length; II++) {
-           const JI = this.meshes[II].geometry;
-           JI && JI.clearCachedData()
-         }
- ... (24 more removed lines; see GitHub link above)
+       return TO
+     }
+     CO || (CO = !0, wO.CreateFromImages = ZO, wO.CreateFromPrefilteredData = KO, wO.Parse = UO, kO.g._CubeTextureParser = UO, (0, aO.d)("BABYLON.CubeTexture", wO))
+   },
+   45717: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => aO
+     });
+     var TO = MO(43048),
+       SO = MO(45678),
+       HO = MO(43122),
+       IO = MO(43037),
+       uO = MO(43022);
+     let kO = !1;
+     class aO extends SO.g {
+       constructor(OO, DO, MO) {
+ ... (29 more added lines; see GitHub link above)
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30093-L30111` → after: `L4690-L4691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4690-L4691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4690-L4691) · [Before (L30093-L30111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L30093-L30111)

```diff
-       createPickingRay(II, JI, iI, pI) {
-         throw (0, ZI.j)("Ray")
-       }
-       createPickingRayToRef(II, JI, iI, pI, rI) {
-         throw (0, ZI.j)("Ray")
-       }
-       createPickingRayInCameraSpace(II, JI, iI) {
-         throw (0, ZI.j)("Ray")
-       }
-       createPickingRayInCameraSpaceToRef(II, JI, iI, pI) {
-         throw (0, ZI.j)("Ray")
-       }
-       Le(II, JI, iI, pI, rI, mI) {
-         const EI = (0, ZI.j)("Ray", !0);
-         return EI && Ii.e.Warn(EI), new eI.e
-       }
- ... (3 more removed lines; see GitHub link above)
+       getClassName() {
+         return "DynamicTexture"
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30113-L30114` → after: `L4693-L4694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4693-L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4693-L4694) · [Before (L30113-L30114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L30113-L30114)

```diff
-       pickWithRay(II, JI, iI, pI) {
-         throw (0, ZI.j)("Ray")
+       get canRescale() {
+         return !0
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30116-L30117` → after: `L4696-L4697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4696-L4697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4696-L4697) · [Before (L30116-L30117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L30116-L30117)

```diff
-       multiPick(II, JI, iI, pI, rI) {
-         throw (0, ZI.j)("Ray")
+       _recreate(OO) {
+         this._canvas.width = OO.width, this._canvas.height = OO.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(OO.width, OO.height, this._generateMipMaps, this.samplingMode)
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30119-L30120` → after: `L4699-L4701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4699-L4701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4699-L4701) · [Before (L30119-L30120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L30119-L30120)

```diff
-       multiPickWithRay(II, JI, iI) {
-         throw (0, ZI.j)("Ray")
+       scale(OO) {
+         const DO = this.getSize();
+         DO.width *= OO, DO.height *= OO, this._recreate(DO)
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30122-L30123` → after: `L4703-L4705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4703-L4705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4703-L4705) · [Before (L30122-L30123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L30122-L30123)

```diff
-       setPointerOverMesh(II, JI, iI) {
-         this._inputManager.setPointerOverMesh(II, JI, iI)
+       scaleTo(OO, DO) {
+         const MO = this.getSize();
+         MO.width = OO, MO.height = DO, this._recreate(MO)
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30125-L30126` → after: `L4707-L4708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4707-L4708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4707-L4708) · [Before (L30125-L30126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L30125-L30126)

```diff
-       getPointerOverMesh() {
-         return this._inputManager.getPointerOverMesh()
+       getContext() {
+         return this._context
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30128-L30135` → after: `L4710-L4712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4710-L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4710-L4712) · [Before (L30128-L30135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L30128-L30135)

```diff
-       _rebuildGeometries() {
-         for (const II of this.geometries) II._rebuild();
-         for (const II of this.meshes) II._rebuild();
-         this.postProcessManager && this.postProcessManager._rebuild();
-         for (const II of this._components) II.rebuild();
-         for (const II of this.uC) II.rebuild();
-         if (this.spriteManagers)
-           for (const II of this.spriteManagers) II.rebuild()
+       clear(OO) {
+         const DO = this.getSize();
+         OO && (this._context.fillStyle = OO), this._context.clearRect(0, 0, DO.width, DO.height)
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30137-L30139` → after: `L4714-L4717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4714-L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4714-L4717) · [Before (L30137-L30139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L30137-L30139)

```diff
-       _rebuildTextures() {
-         for (const II of this.textures) II._rebuild(!0);
-         this.markAllMaterialsAsDirty(1)
+       update(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === OO || OO, DO, this._format || void 0, void 0, MO)
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30141-L30146` → after: `L4719-L4724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4719-L4724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4719-L4724) · [Before (L30141-L30146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L30141-L30146)

```diff
-       _getByTags(II, JI, iI) {
-         if (void 0 === JI) return II;
-         const pI = [];
-         for (const rI in II) {
-           const mI = II[rI];
-           MI.e && MI.e.MatchesQuery(mI, JI) && (!iI || iI(mI)) && pI.push(mI)
+       drawText(OO, DO, MO, TO, SO, HO, IO) {
+         let uO = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
+         const kO = this.getSize();
+         if (HO && (this._context.fillStyle = HO, this._context.fillRect(0, 0, kO.width, kO.height)), this._context.font = TO, null === DO || void 0 === DO) {
+           const MO = this._context.measureText(OO);
+           DO = (kO.width - MO.width) / 2
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30148-L30219` → after: `L4726-L4728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4726-L4728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4726-L4728) · [Before (L30148-L30219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L30148-L30219)

```diff
-         return pI
-       }
-       getMeshesByTags(II, JI) {
-         return this._getByTags(this.meshes, II, JI)
-       }
-       getCamerasByTags(II, JI) {
-         return this._getByTags(this.cameras, II, JI)
-       }
-       getLightsByTags(II, JI) {
-         return this._getByTags(this.lights, II, JI)
-       }
-       getMaterialByTags(II, JI) {
-         return this._getByTags(this.materials, II, JI).concat(this._getByTags(this.multiMaterials, II, JI))
-       }
-       getTransformNodesByTags(II, JI) {
-         return this._getByTags(this.transformNodes, II, JI)
- ... (56 more removed lines; see GitHub link above)
+         if (null === MO || void 0 === MO) {
+           const OO = parseInt(TO.replace(/\D/g, ""));
+           MO = kO.height / 2 + OO / 3.65
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30221-L30293` → after: `L4730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4730) · [Before (L30221-L30293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L30221-L30293)

```diff
-         return await rI
-       }
-       _requestFile(II, JI, iI, pI, rI, mI, EI) {
-         const gI = (0, UI.u)(II, JI, iI, pI ? this.offlineProvider : void 0, rI, mI, EI);
-         return this._activeRequests.push(gI), gI.onCompleteObservable.add((II => {
-           this._activeRequests.splice(this._activeRequests.indexOf(II), 1)
-         })), gI
-       }
-       async _requestFileAsync(II, JI, iI, pI, rI) {
-         return await new Promise(((mI, EI) => {
-           this._requestFile(II, (II => {
-             mI(II)
-           }), JI, iI, pI, (II => {
-             EI(II)
-           }), rI)
-         }))
- ... (57 more removed lines; see GitHub link above)
+         this._context.fillStyle = SO || "", this._context.fillText(OO, DO, MO), uO && this.update(IO)
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30295-L30305` → after: `L4732-L4733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4732-L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4732-L4733) · [Before (L30295-L30305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L30295-L30305)

```diff
-       getLastMeshByID(II) {
-         return this.getLastMeshById(II)
-       }
-       getMeshesByID(II) {
-         return this.getMeshesById(II)
-       }
-       getTransformNodeByID(II) {
-         return this.getTransformNodeById(II)
-       }
-       getTransformNodeByUniqueID(II) {
-         return this.getTransformNodeByUniqueId(II)
+       dispose() {
+         super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30307-L30308` → after: `L4735-L4740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4735-L4740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4735-L4740) · [Before (L30307-L30308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L30307-L30308)

```diff
-       getTransformNodesByID(II) {
-         return this.getTransformNodesById(II)
+       clone() {
+         const OO = this.iG();
+         if (!OO) return this;
+         const DO = this.getSize(),
+           MO = new aO(this.name, DO, OO, this._generateMipMaps);
+         return MO.hasAlpha = this.hasAlpha, MO.level = this.level, MO.wrapU = this.wrapU, MO.wrapV = this.wrapV, MO
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30310-L30311` → after: `L4742-L4746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4742-L4746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4742-L4746) · [Before (L30310-L30311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L30310-L30311)

```diff
-       getNodeByID(II) {
-         return this.getNodeById(II)
+       serialize() {
+         const OO = this.iG();
+         OO && !OO.isReady() && TO.e.Warn("The scene must be ready before serializing the dynamic texture");
+         const DO = super.serialize();
+         return aO._IsCanvasElement(this._canvas) && (DO.base64String = this._canvas.toDataURL()), DO.invertY = this._invertY, DO.samplingMode = this.samplingMode, DO
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30313-L30314` → after: `L4748-L4749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4748-L4749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4748-L4749) · [Before (L30313-L30314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L30313-L30314)

```diff
-       getLastEntryByID(II) {
-         return this.getLastEntryById(II)
+       static _IsCanvasElement(OO) {
+         return void 0 !== OO.toDataURL
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30316-L30317` → after: `L4751-L4752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4751-L4752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4751-L4752) · [Before (L30316-L30317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L30316-L30317)

```diff
-       getLastSkeletonByID(II) {
-         return this.getLastSkeletonById(II)
+       _rebuild() {
+         this.update()
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30327` → after: `L4756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4756) · [Before (L30327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L30327)

```diff
-   43805: (II, JI, iI) => {
+   45694: (OO, DO, MO) => {
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30332-L30336` → after: `L4760-L4763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4760-L4763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4760-L4763) · [Before (L30332-L30336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L30332-L30336)

```diff
-     class pI {}
-     pI.NAME_EFFECTLAYER = "EffectLayer", pI.NAME_LAYER = "Layer", pI.NAME_LENSFLARESYSTEM = "LensFlareSystem", pI.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", pI.NAME_PARTICLESYSTEM = "ParticleSystem", pI.NAME_GAMEPAD = "Gamepad", pI.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
-     class rI extends Array {
-       constructor(II) {
-         super(...II)
+     var TO = MO(45678);
+     class SO extends TO.g {
+       get depth() {
+         return this._depth
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30338-L30339` → after: `L4765-L4772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4765-L4772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4765-L4772) · [Before (L30338-L30339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L30338-L30339)

```diff
-       static Create() {
-         return Object.create(rI.prototype)
+       constructor(OO, DO, MO, SO, HO, IO) {
+         let uO = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+           kO = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+           aO = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : TO.g.TRILINEAR_SAMPLINGMODE,
+           QO = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
+           LO = arguments.length > 10 ? arguments[10] : void 0,
+           gO = arguments.length > 11 ? arguments[11] : void 0;
+         super(null, IO, !uO, kO), this.format = HO, this._texture = IO.Dp().createRawTexture2DArray(OO, DO, MO, SO, HO, uO, kO, aO, null, QO, LO ?? 0, gO), this._depth = SO, this.is2DArray = !0
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30341-L30350` → after: `L4774-L4775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4774-L4775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4774-L4775) · [Before (L30341-L30350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L30341-L30350)

```diff
-       registerStep(II, JI, iI) {
-         let pI, rI = 0;
-         for (; rI < this.length; rI++) {
-           if (pI = this[rI].index, II < pI) break
-         }
-         this.splice(rI, 0, {
-           index: II,
-           component: JI,
-           action: iI.bind(JI)
-         })
+       update(OO) {
+         this.updateMipLevel(OO, 0)
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30352-L30353` → after: `L4777-L4781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4777-L4781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4777-L4781) · [Before (L30352-L30353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L30352-L30353)

```diff
-       clear() {
-         this.length = 0
+       updateMipLevel(OO, DO) {
+         this._texture && this._getEngine().updateRawTexture2DArray(this._texture, OO, this._texture.format, this._texture.invertY, null, this._texture.type, DO)
+       }
+       static CreateRGBATexture(OO, DO, MO, TO, HO) {
+         return new SO(OO, DO, MO, TO, 5, HO, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== … [truncated]
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30357` → after: `L4785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4785) · [Before (L30357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L30357)

```diff
-   43640: (II, JI, iI) => {
+   45680: (OO, DO, MO) => {
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30359-L30362` → after: `L4787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4787) · [Before (L30359-L30362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L30359-L30362)

```diff
-       b: () => mI,
-       f: () => EI,
-       g: () => pI,
-       i: () => rI
+       e: () => TO.g
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L30364-L30410` → after: `L4789-L4814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4789-L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/340.js#L4789-L4814) · [Before (L30364-L30410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/340.js#L30364-L30410)

```diff
- 
-     function pI(II, JI, iI, pI, rI, mI) {
-       function EI(II) {
-         if (void 0 !== II && "function" !== typeof II) throw new TypeError("Function expected");
-         return II
-       }
-       for (var gI, wI = pI.kind, MI = "getter" === wI ? "get" : "setter" === wI ? "set" : "value", uI = !JI && II ? pI.static ? II : II.prototype : null, xI = JI || (uI ? Object.getOwnPropertyDescriptor(uI, pI.name) : {}), kI = !1, eI = iI.length - 1; eI >= 0; eI--) {
-         var PI = {};
-         for (var DI in pI) PI[DI] = "access" === DI ? {} : pI[DI];
-         for (var DI in pI.access) PI.access[DI] = pI.access[DI];
-         PI.addInitializer = function(II) {
-           if (kI) throw new TypeError("Cannot add initializers after decoration has completed");
-           mI.push(EI(II || null))
-         };
-         var LI = (0, iI[eI])("accessor" === wI ? {
-           get: xI.get,
- ... (31 more removed lines; see GitHub link above)
+     var TO = MO(45678);
+     (0, TO.c)()
+   },
+   45689: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => TO.c
+     });
+     var TO = MO(43605);
+     (0, TO.g)()
+   },
+   45655: (OO, DO, MO) => {
+     (0, MO(43688).e)()
+   },
+   45706: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => TO.d
+ ... (10 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/341.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/341.js` (216 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L4` → after: `L4-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L4-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L4-L453) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L4)

```diff
-   43857: (II, JI, iI) => {
+   43360: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => uO,
+       g: () => PO,
+       i: () => aO,
+       l: () => kO
+     });
+     var TO = MO(43115),
+       SO = MO(43048),
+       HO = MO(43288),
+       IO = MO(43158);
+     class uO {
+       get mF() {
+         return this._isDisposed
+       }
+       constructor(OO, DO, MO) {
+ ... (434 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L8-L14` → after: `L457-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L457-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L457-L482) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L8-L14)

```diff
-     var pI = iI(43640),
-       rI = iI(43642),
-       mI = iI(43596),
-       EI = iI(43861),
-       gI = iI(43907),
-       wI = iI(43816),
-       MI = iI(43740);
+     class TO {
+       get underlyingResource() {
+         return null
+       }
+       constructor() {
+         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = TO._Counter++
+       }
+     }
+     TO._Counter = 0
+   },
+   43461: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => PO
+     });
+     var TO = MO(43223),
+       SO = MO(43227),
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L17` → after: `L485-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L485-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L485-L489) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L17)

```diff
-       let JI, iI, EI, gI, uI, xI, kI, eI, PI, DI, LI, XI = [],
+       let DO, MO, PO, xO, XO, pO, wO, CO, ZO, KO, UO, sO, AO, RO, jO, eO, yO, iO, YO = kO.d,
+         WO = [],
+         fO = [],
+         NO = [],
+         lO = [],
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L39-L55` → after: `L511-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L511-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L511-L758) · [Before (L39-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L39-L55)

```diff
-       return II = class {
-         constructor() {
-           this.keysUp = (0, pI.i)(this, XI, [38]), this.keysUpward = ((0, pI.i)(this, HI), (0, pI.i)(this, qI, [33])), this.keysDown = ((0, pI.i)(this, hI), (0, pI.i)(this, ZI, [40])), this.keysDownward = ((0, pI.i)(this, KI), (0, pI.i)(this, yI, [34])), this.keysLeft = ((0, pI.i … [truncated]
-         }
-         attachControl(II) {
-           II = MI.c.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.k_(), this._engine = this._scene.DH(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
-             this._keys.length = 0
-           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((JI => {
-             const iI = JI.event;
-             if (!iI.metaKey)
-               if (JI.type === wI.b.KEYDOWN) {
-                 if (-1 !== this.keysUp.indexOf(iI.keyCode) || -1 !== this.keysDown.indexOf(iI.keyCode) || -1 !== this.keysLeft.indexOf(iI.keyCode) || -1 !== this.keysRight.indexOf(iI.keyCode) || -1 !== this.keysUpward.indexOf(iI.keyCode) || -1 !== this.keysDownward.indexOf(iI.key … [truncated]
-                   -1 === this._keys.indexOf(iI.keyCode) && this._keys.push(iI.keyCode), II || iI.preventDefault()
-                 }
-               } else if (-1 !== this.keysUp.indexOf(iI.keyCode) || -1 !== this.keysDown.indexOf(iI.keyCode) || -1 !== this.keysLeft.indexOf(iI.keyCode) || -1 !== this.keysRight.indexOf(iI.keyCode) || -1 !== this.keysUpward.indexOf(iI.keyCode) || -1 !== this.keysDownward.indexOf(i … [truncated]
-               const JI = this._keys.indexOf(iI.keyCode);
- ... (1 more removed lines; see GitHub link above)
+       return OO = class extends YO {
+         get position() {
+           return this._position
+         }
+         set position(OO) {
+           this._position = OO
+         }
+         set upVector(OO) {
+           this._upVector = OO
+         }
+         get upVector() {
+           return this._upVector
+         }
+         get screenArea() {
+           let DO, MO;
+           if (this.mode === OO.PERSPECTIVE_CAMERA) this.fovMode === OO.FOVMODE_VERTICAL_FIXED ? (MO = 2 * this.minZ * Math.tan(this.fov / 2), DO = this.Dp().getAspectRatio(this) * MO) : (DO = 2 * this.minZ * Math.tan(this.fov / 2), MO = DO / this.Dp().getAspectRatio(this));
+ ... (232 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L57` → after: `L760-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L760-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L760-L766) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L57)

```diff
-           })))
+           }
+           let TO = this.customRenderTargets.length;
+           for (; --TO >= 0;) this.customRenderTargets[TO].dispose();
+           this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.iG().Dp().releaseRenderPassId(this.renderPassId), super.dispose(DO, MO)
+         }
+         get isLeftCamera() {
+           return this._isLeftCamera
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L59-L60` → after: `L768-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L768-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L768-L769) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L59-L60)

```diff
-         detachControl() {
-           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         get isRightCamera() {
+           return this._isRightCamera
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L62-L71` → after: `L771-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L771-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L771-L787) · [Before (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L62-L71)

```diff
-         checkInputs() {
-           if (this._onKeyboardObserver) {
-             const II = this.camera,
-               JI = II.movement.input,
-               iI = JI.getEntry("keyboard", "translate"),
-               pI = JI.getEntry("keyboard", "rotate"),
-               rI = pI?.sensitivity ?? 1,
-               EI = II._localDirection.WiI(0, 0, 0);
-             for (let mI = 0; mI < this._keys.length; mI++) {
-               const JI = this._keys[mI]; - 1 !== this.keysLeft.indexOf(JI) ? EI.x -= 1 : -1 !== this.keysUp.indexOf(JI) ? EI.z += 1 : -1 !== this.keysRight.indexOf(JI) ? EI.x += 1 : -1 !== this.keysDown.indexOf(JI) ? EI.z -= 1 : -1 !== this.keysUpward.indexOf(JI) ? EI.y += 1 : -1 … [truncated]
+         get leftCamera() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0]
+         }
+         get rightCamera() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1]
+         }
+         getLeftTarget() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0].getTarget()
+         }
+         getRightTarget() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1].getTarget()
+         }
+         setCameraRigMode(DO, MO) {
+           if (this.cameraRigMode !== DO) {
+             for (; this._rigCameras.length > 0;) {
+               const OO = this._rigCameras.pop();
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L73-L75` → after: `L789-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L789-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L789-L793) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L73-L75)

```diff
-             if (iI && (0 !== EI.x || 0 !== EI.y || 0 !== EI.z)) {
-               const JI = II._computeLocalCameraSpeed() * (iI.sensitivity ?? 1);
-               EI.normalize().scaleInPlace(JI), II.k_().useRightHandedSystem && (EI.z *= -1), II.getViewMatrix().invertToRef(II._cameraTransformMatrix), mI.v.TransformNormalToRef(EI, II._cameraTransformMatrix, II._transformedDirection), II.cameraDirection.addInPlace(II._transforme … [truncated]
+             if (this.cameraRigMode = DO, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = MO.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== OO.RI … [truncated]
+               const OO = this.createRigCamera(this.name + "_L", 0);
+               OO && (OO._isLeftCamera = !0);
+               const DO = this.createRigCamera(this.name + "_R", 1);
+               DO && (DO._isRightCamera = !0), OO && DO && (this._rigCameras.push(OO), this._rigCameras.push(DO))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L79-L80` → after: `L798-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L798-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L798-L810) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L79-L80)

```diff
-         getClassName() {
-           return "FreeCameraKeyboardMoveInput"
+         _setRigMode(OO) {}
+         _getVRProjectionMatrix() {
+           return uO.d.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.Dp().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
+         }
+         setCameraRigParameter(OO, DO) {
+           this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[OO] = DO, "interaxialDistance" === OO && (this._cameraRigParams.stereoHalfAngle = DO / .0637 * (Math.PI / 180))
+         }
+         createRigCamera(OO, DO) {
+           return null
+         }
+         _updateRigCameras() {
+           for (let OO = 0; OO < this._rigCameras.length; OO++) this._rigCameras[OO].minZ = this.minZ, this._rigCameras[OO].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[OO].fov = this.fov, this._rigCameras[OO].upVector.lF(this.upVector);
+           this.cameraRigMode === OO.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L82-L83` → after: `L812-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L812-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L812-L815) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L82-L83)

```diff
-         _onLostFocus() {
-           this._keys.length = 0
+         _setupInputs() {}
+         serialize() {
+           const OO = EO.d.Serialize(this);
+           return OO.uniqueId = this.uniqueId, OO.type = this.getClassName(), this.parent && this.parent._serializeAsParent(OO), this.inputs && this.inputs.serialize(OO), EO.d.AppendSerializedAnimations(this, OO), OO.nL = this.serializeAnimationRanges(), OO.isEnabled = this.isEnab … [truncated]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L85-L86` → after: `L817-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L817-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L817-L820) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L85-L86)

```diff
-         getSimpleName() {
-           return "keyboard"
+         clone(DO) {
+           let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           const TO = EO.d.Clone(OO.GetConstructorFromName(this.getClassName(), DO, this.iG(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
+           return TO.name = DO, TO.parent = MO, this.onClonedObservable.notifyObservers(TO), TO
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L88-L90` → after: `L822-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L822-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L822-L846) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L88-L90)

```diff
-         _getLocalRotation() {
-           const II = this.camera._calculateHandednessMultiplier();
-           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * II
+         fTO(OO) {
+           const DO = uO.p.Zero();
+           return this.getDirectionToRef(OO, DO), DO
+         }
+         get absoluteRotation() {
+           return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
+         }
+         getDirectionToRef(OO, DO) {
+           uO.p.TransformNormalToRef(OO, this.getWorldMatrix(), DO)
+         }
+         static GetConstructorFromName(DO, MO, TO) {
+           let SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+             HO = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
+           const IO = kO.d.Construct(DO, MO, TO, {
+             interaxial_distance: SO,
+             isStereoscopicSideBySide: HO
+ ... (9 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L93-L96` → after: `L849-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L849-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L849-L852) · [Before (L93-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L93-L96)

```diff
-         const mI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         JI = [(0, rI.L)()], iI = [(0, rI.L)()], EI = [(0, rI.L)()], gI = [(0, rI.L)()], uI = [(0, rI.L)()], xI = [(0, rI.L)()], kI = [(0, rI.L)()], eI = [(0, rI.L)()], PI = [(0, rI.L)()], DI = [(0, rI.L)()], LI = [(0, rI.L)()], (0, pI.g)(null, null, JI, {
-           kind: "field",
-           name: "keysUp",
+         const HO = "function" === typeof Symbol && Symbol.metadata ? Object.create(YO[Symbol.metadata] ?? null) : void 0;
+         DO = [(0, SO.I)("position")], MO = [(0, SO.I)("upVector")], PO = [(0, SO.J)()], xO = [(0, SO.J)()], XO = [(0, SO.J)()], pO = [(0, SO.J)()], wO = [(0, SO.J)()], CO = [(0, SO.J)()], ZO = [(0, SO.J)()], KO = [(0, SO.J)()], UO = [(0, SO.J)()], sO = [(0, SO.J)()], AO = [(0, SO … [truncated]
+           kind: "getter",
+           name: "orthoLeft",
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L100-L104` → after: `L856-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L856-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L856-L907) · [Before (L100-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L100-L104)

```diff
-             has: II => "keysUp" in II,
-             get: II => II.keysUp,
-             set: (II, JI) => {
-               II.keysUp = JI
-             }
+             has: OO => "orthoLeft" in OO,
+             get: OO => OO.orthoLeft
+           },
+           metadata: HO
+         }, null, WO), (0, TO.j)(OO, null, xO, {
+           kind: "getter",
+           name: "orthoRight",
+           static: !1,
+           private: !1,
+           access: {
+             has: OO => "orthoRight" in OO,
+             get: OO => OO.orthoRight
+           },
+           metadata: HO
+         }, null, WO), (0, TO.j)(OO, null, XO, {
+           kind: "getter",
+ ... (36 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L107` → after: `L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L910) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L107)

```diff
-         }, XI, HI), (0, pI.g)(null, null, iI, {
+         }, null, WO), (0, TO.j)(null, null, DO, {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L109` → after: `L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L912) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L109)

```diff
-           name: "keysUpward",
+           name: "_position",
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L113-L114` → after: `L916-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L916-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L916-L917) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L113-L114)

```diff
-             has: II => "keysUpward" in II,
-             get: II => II.keysUpward,
+             has: OO => "_position" in OO,
+             get: OO => OO._position,
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L116` → after: `L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L919) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L116)

```diff
-               II.keysUpward = JI
+               OO._position = DO
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L120` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L923) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L120)

```diff
-         }, qI, hI), (0, pI.g)(null, null, EI, {
+         }, fO, NO), (0, TO.j)(null, null, MO, {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L122` → after: `L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L925) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L122)

```diff
-           name: "keysDown",
+           name: "_upVector",
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L126-L127` → after: `L929-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L929-L930) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L126-L127)

```diff
-             has: II => "keysDown" in II,
-             get: II => II.keysDown,
+             has: OO => "_upVector" in OO,
+             get: OO => OO._upVector,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L129` → after: `L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L932) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L129)

```diff
-               II.keysDown = JI
+               OO._upVector = DO
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L133` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L936) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L133)

```diff
-         }, ZI, KI), (0, pI.g)(null, null, gI, {
+         }, lO, dO), (0, TO.j)(null, null, wO, {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L135` → after: `L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L938) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L135)

```diff
-           name: "keysDownward",
+           name: "fov",
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L139-L140` → after: `L942-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L942-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L942-L943) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L139-L140)

```diff
-             has: II => "keysDownward" in II,
-             get: II => II.keysDownward,
+             has: OO => "fov" in OO,
+             get: OO => OO.fov,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L142` → after: `L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L945) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L142)

```diff
-               II.keysDownward = JI
+               OO.fov = DO
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L146` → after: `L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L949) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L146)

```diff
-         }, yI, cI), (0, pI.g)(null, null, uI, {
+         }, qO, hO), (0, TO.j)(null, null, CO, {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L148` → after: `L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L951) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L148)

```diff
-           name: "keysLeft",
+           name: "projectionPlaneTilt",
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L152-L153` → after: `L955-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L955-L956) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L152-L153)

```diff
-             has: II => "keysLeft" in II,
-             get: II => II.keysLeft,
+             has: OO => "projectionPlaneTilt" in OO,
+             get: OO => OO.projectionPlaneTilt,
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L155` → after: `L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L958) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L155)

```diff
-               II.keysLeft = JI
+               OO.projectionPlaneTilt = DO
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L159` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L962) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L159)

```diff
-         }, nI, CI), (0, pI.g)(null, null, xI, {
+         }, rO, cO), (0, TO.j)(null, null, ZO, {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L161` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L964) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L161)

```diff
-           name: "keysRight",
+           name: "minZ",
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L165-L166` → after: `L968-L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L968-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L968-L969) · [Before (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L165-L166)

```diff
-             has: II => "keysRight" in II,
-             get: II => II.keysRight,
+             has: OO => "minZ" in OO,
+             get: OO => OO.minZ,
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L168` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L971) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L168)

```diff
-               II.keysRight = JI
+               OO.minZ = DO
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L172` → after: `L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L975) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L172)

```diff
-         }, FI, NI), (0, pI.g)(null, null, kI, {
+         }, JO, BO), (0, TO.j)(null, null, KO, {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L174` → after: `L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L977) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L174)

```diff
-           name: "rotationSpeed",
+           name: "maxZ",
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L178-L179` → after: `L981-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L981-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L981-L982) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L178-L179)

```diff
-             has: II => "rotationSpeed" in II,
-             get: II => II.rotationSpeed,
+             has: OO => "maxZ" in OO,
+             get: OO => OO.maxZ,
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L181` → after: `L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L984) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L181)

```diff
-               II.rotationSpeed = JI
+               OO.maxZ = DO
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L185` → after: `L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L988) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L185)

```diff
-         }, AI, VI), (0, pI.g)(null, null, eI, {
+         }, mO, FO), (0, TO.j)(null, null, AO, {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L187` → after: `L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L990) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L187)

```diff
-           name: "keysRotateLeft",
+           name: "layerMask",
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L191-L192` → after: `L994-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L994-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L994-L995) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L191-L192)

```diff
-             has: II => "keysRotateLeft" in II,
-             get: II => II.keysRotateLeft,
+             has: OO => "layerMask" in OO,
+             get: OO => OO.layerMask,
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L194` → after: `L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L997) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L194)

```diff
-               II.keysRotateLeft = JI
+               OO.layerMask = DO
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L198` → after: `L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1001) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L198)

```diff
-         }, bI, WI), (0, pI.g)(null, null, PI, {
+         }, tO, oO), (0, TO.j)(null, null, RO, {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L200` → after: `L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1003) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L200)

```diff
-           name: "keysRotateRight",
+           name: "fovMode",
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L204-L205` → after: `L1007-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1007-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1007-L1008) · [Before (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L204-L205)

```diff
-             has: II => "keysRotateRight" in II,
-             get: II => II.keysRotateRight,
+             has: OO => "fovMode" in OO,
+             get: OO => OO.fovMode,
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L207` → after: `L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1010) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L207)

```diff
-               II.keysRotateRight = JI
+               OO.fovMode = DO
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L211` → after: `L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1014) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L211)

```diff
-         }, GI, jI), (0, pI.g)(null, null, DI, {
+         }, vO, VO), (0, TO.j)(null, null, jO, {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L213` → after: `L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1016) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L213)

```diff
-           name: "keysRotateUp",
+           name: "cameraRigMode",
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L217-L218` → after: `L1020-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1020-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1020-L1021) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L217-L218)

```diff
-             has: II => "keysRotateUp" in II,
-             get: II => II.keysRotateUp,
+             has: OO => "cameraRigMode" in OO,
+             get: OO => OO.cameraRigMode,
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L220` → after: `L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1023) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L220)

```diff
-               II.keysRotateUp = JI
+               OO.cameraRigMode = DO
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L224` → after: `L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1027) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L224)

```diff
-         }, oI, fI), (0, pI.g)(null, null, LI, {
+         }, bO, GO), (0, TO.j)(null, null, eO, {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L226` → after: `L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1029) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L226)

```diff
-           name: "keysRotateDown",
+           name: "interaxialDistance",
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L230-L231` → after: `L1033-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1033-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1033-L1034) · [Before (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L230-L231)

```diff
-             has: II => "keysRotateDown" in II,
-             get: II => II.keysRotateDown,
+             has: OO => "interaxialDistance" in OO,
+             get: OO => OO.interaxialDistance,
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L233` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1036) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L233)

```diff
-               II.keysRotateDown = JI
+               OO.interaxialDistance = DO
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L237-L333` → after: `L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1040) · [Before (L237-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L237-L333)

```diff
-         }, sI, tI), mI && Object.defineProperty(II, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: mI
-         })
-       })(), II
-     })();
-     gI.b.FreeCameraKeyboardMoveInput = uI;
-     var xI = iI(43440),
-       kI = iI(43813);
-     let eI = (() => {
-       var II;
-       let JI, iI, mI = [],
-         EI = [],
-         gI = [],
- ... (81 more removed lines; see GitHub link above)
+         }, nO, OD), (0, TO.j)(null, null, yO, {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L335` → after: `L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1042) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L335)

```diff
-           name: "buttons",
+           name: "isStereoscopicSideBySide",
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L339-L340` → after: `L1046-L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1046-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1046-L1047) · [Before (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L339-L340)

```diff
-             has: II => "buttons" in II,
-             get: II => II.buttons,
+             has: OO => "isStereoscopicSideBySide" in OO,
+             get: OO => OO.isStereoscopicSideBySide,
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L342` → after: `L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1049) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L342)

```diff
-               II.buttons = JI
+               OO.isStereoscopicSideBySide = DO
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L346` → after: `L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1053) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L346)

```diff
-         }, mI, EI), (0, pI.g)(null, null, iI, {
+         }, DD, MD), (0, TO.j)(null, null, iO, {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L348` → after: `L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1055) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L348)

```diff
-           name: "angularSensibility",
+           name: "ignoreCameraMaxZ",
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L352-L353` → after: `L1059-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1059-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1059-L1060) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L352-L353)

```diff
-             has: II => "angularSensibility" in II,
-             get: II => II.angularSensibility,
+             has: OO => "ignoreCameraMaxZ" in OO,
+             get: OO => OO.ignoreCameraMaxZ,
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L355` → after: `L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1062) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L355)

```diff
-               II.angularSensibility = JI
+               OO.ignoreCameraMaxZ = DO
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L365-L397` → after: `L1072-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1072-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1072-L1097) · [Before (L365-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L365-L397)

```diff
-       })(), II
-     })();
-     gI.b.FreeCameraMouseInput = eI;
-     var PI = iI(43822);
-     let DI = (() => {
-       var II;
-       let JI, iI, mI, EI = [],
-         gI = [],
-         wI = [],
-         uI = [],
-         eI = [],
-         DI = [];
-       return II = class {
-         constructor() {
-           this.wheelPrecisionX = (0, pI.i)(this, EI, 3), this.wheelPrecisionY = ((0, pI.i)(this, gI), (0, pI.i)(this, wI, 3)), this.wheelPrecisionZ = ((0, pI.i)(this, uI), (0, pI.i)(this, eI, 3)), this.onChangedObservable = ((0, pI.i)(this, DI), new xI.c), this._wheelDeltaX = 0,  … [truncated]
-         }
- ... (17 more removed lines; see GitHub link above)
+       })(), OO._CreateDefaultParsedCamera = (OO, DO) => {
+         throw (0, QO.j)("UniversalCamera")
+       }, OO.PERSPECTIVE_CAMERA = 0, OO.ORTHOGRAPHIC_CAMERA = 1, OO.FOVMODE_VERTICAL_FIXED = 0, OO.FOVMODE_HORIZONTAL_FIXED = 1, OO.RIG_MODE_NONE = 0, OO.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, OO.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, OO.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CRO … [truncated]
+     })()
+   },
+   43493: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => IO,
+       e: () => uO
+     });
+     var TO = MO(43048),
+       SO = MO(43247),
+       HO = MO(43461),
+       IO = {};
+     class uO {
+       constructor(OO) {
+ ... (10 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L399-L400` → after: `L1099-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1099-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1099-L1103) · [Before (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L399-L400)

```diff
-         getClassName() {
-           return "BaseCameraMouseWheelInput"
+       }
+       removeByType(OO) {
+         for (const DO in this.attached) {
+           const MO = this.attached[DO];
+           MO.getClassName() === OO && (MO.detachControl(), MO.camera = null, delete this.attached[DO], this.rebuildInputCheck())
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L402-L403` → after: `L1105-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1105-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1105-L1109) · [Before (L402-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L402-L403)

```diff
-         getSimpleName() {
-           return "mousewheel"
+       }
+       _addCheckInputs(OO) {
+         const DO = this.checkInputs;
+         return () => {
+           DO(), OO()
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L405-L416` → after: `L1111-L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1111-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1111-L1155) · [Before (L405-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L405-L416)

```diff
-       }, (() => {
-         const MI = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         JI = [(0, rI.L)()], iI = [(0, rI.L)()], mI = [(0, rI.L)()], (0, pI.g)(null, null, JI, {
-           kind: "field",
-           name: "wheelPrecisionX",
-           static: !1,
-           private: !1,
-           access: {
-             has: II => "wheelPrecisionX" in II,
-             get: II => II.wheelPrecisionX,
-             set: (II, JI) => {
-               II.wheelPrecisionX = JI
+       }
+       attachInput(OO) {
+         this.attachedToElement && OO.attachControl(this.noPreventDefault)
+       }
+       attachElement() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (!this.attachedToElement) {
+           OO = !HO.b.ForceAttachControlToAlwaysPreventDefault && OO, this.attachedToElement = !0, this.noPreventDefault = OO;
+           for (const DO in this.attached) this.attached[DO].attachControl(OO)
+         }
+       }
+       detachElement() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         for (const DO in this.attached) this.attached[DO].detachControl(), OO && (this.attached[DO].camera = null);
+         this.attachedToElement = !1
+       }
+ ... (29 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L418-L429` → after: `L1157-L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1157-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1157-L1163) · [Before (L418-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L418-L429)

```diff
-           },
-           metadata: MI
-         }, EI, gI), (0, pI.g)(null, null, iI, {
-           kind: "field",
-           name: "wheelPrecisionY",
-           static: !1,
-           private: !1,
-           access: {
-             has: II => "wheelPrecisionY" in II,
-             get: II => II.wheelPrecisionY,
-             set: (II, JI) => {
-               II.wheelPrecisionY = JI
+           }
+         } else
+           for (const MO in this.attached) {
+             const DO = IO[this.attached[MO].getClassName()];
+             if (DO) {
+               const TO = SO.d.Parse((() => new DO), OO, null);
+               this.remove(this.attached[MO]), this.add(TO)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L431-L442` → after: `L1165-L1321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1165-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1165-L1321) · [Before (L431-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L431-L442)

```diff
-           },
-           metadata: MI
-         }, wI, uI), (0, pI.g)(null, null, mI, {
-           kind: "field",
-           name: "wheelPrecisionZ",
-           static: !1,
-           private: !1,
-           access: {
-             has: II => "wheelPrecisionZ" in II,
-             get: II => II.wheelPrecisionZ,
-             set: (II, JI) => {
-               II.wheelPrecisionZ = JI
+           }
+       }
+     }
+   },
+   43486: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => SO
+     });
+     var TO = MO(43183);
+     class SO {
+       constructor(OO, DO, MO) {
+         this._cameraPosition = DO, this._behavior = MO, this.activeInput = !1, this.speed = 1, this.NTO = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia =  … [truncated]
+       }
+       computeCurrentFrameDeltas() {
+         const OO = this._scene.Dp().getDeltaTime(),
+           DO = this._getEffectiveDeltaMs(OO);
+ ... (141 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L445-L457` → after: `L1357-L1382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1357-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1357-L1382) · [Before (L445-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L445-L457)

```diff
-           metadata: MI
-         }, eI, DI), MI && Object.defineProperty(II, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: MI
-         })
-       })(), II
-     })();
-     var LI;
-     ! function(II) {
-       II[II.MoveRelative = 0] = "MoveRelative", II[II.RotateRelative = 1] = "RotateRelative", II[II.MoveScene = 2] = "MoveScene"
-     }(LI || (LI = {}));
+           rotate: (OO, DO) => {
+             this.rotationAccumulatedPixels.x += OO, this.rotationAccumulatedPixels.y += DO
+           }
+         }, (() => this._createDefaultInputMap()))
+       }
+       _createDefaultInputMap() {
+         return [{
+           source: "pointer",
+           interaction: "rotate"
+         }, {
+           source: "keyboard",
+           interaction: "translate"
+         }, {
+           source: "keyboard",
+           interaction: "rotate"
+         }, {
+ ... (10 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L460` → after: `L1385-L1392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1385-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1385-L1392) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L460)

```diff
-       let JI, iI, EI, gI, wI, MI, uI, xI, kI, eI = DI,
+       let DO, MO, aO, QO, EO = HO.b,
+         PO = [],
+         xO = [],
+         XO = [],
+         pO = [],
+         wO = [],
+         CO = [],
+         ZO = [],
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L463-L464` → after: `L1395-L1396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1395-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1395-L1396) · [Before (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L463-L464)

```diff
-         constructor() {
-           super(...arguments), this.camera = (0, pI.i)(this, PI), this._moveRelative = mI.v.Zero(), this._rotateRelative = mI.v.Zero(), this._moveScene = mI.v.Zero(), this._wheelXAction = LI.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = LI.MoveRelative, thi … [truncated]
+         get inertia() {
+           return this._targetInertia
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L466-L467` → after: `L1398-L1399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1398-L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1398-L1399) · [Before (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L466-L467)

```diff
-         getClassName() {
-           return "FreeCameraMouseWheelInput"
+         set inertia(OO) {
+           this._targetInertia = OO, this.movement && (this.movement.panInertia = OO, this.movement.rotationInertia = OO)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L469-L470` → after: `L1401-L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1401-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1401-L1402) · [Before (L469-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L469-L470)

```diff
-         set wheelXMoveRelative(II) {
-           null === II && this._wheelXAction !== LI.MoveRelative || (this._wheelXAction = LI.MoveRelative, this._wheelXActionCoordinate = II)
+         constructor(OO, DO, MO) {
+           super(OO, DO, MO, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new IO.p(0, 0, 0), this.cameraRotation = new IO.m(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, TO.m)(this, PO, !1), this.rotation = (( … [truncated]
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L472-L473` → after: `L1404-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1404-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1404-L1408) · [Before (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L472-L473)

```diff
-         get wheelXMoveRelative() {
-           return this._wheelXAction !== LI.MoveRelative ? null : this._wheelXActionCoordinate
+         getFrontPosition(OO) {
+           this.getWorldMatrix();
+           const DO = IO.i.rK[0],
+             MO = IO.i.rK[1];
+           return MO.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(MO, DO), DO.scaleInPlace(OO), this.globalPosition.add(DO)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L475-L476` → after: `L1410-L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1410-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1410-L1416) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L475-L476)

```diff
-         set wheelYMoveRelative(II) {
-           null === II && this._wheelYAction !== LI.MoveRelative || (this._wheelYAction = LI.MoveRelative, this._wheelYActionCoordinate = II)
+         _getLockedTargetPosition() {
+           if (!this.lockedTarget) return null;
+           if (this.lockedTarget.absolutePosition) {
+             const OO = this.lockedTarget;
+             OO.computeWorldMatrix().getTranslationToRef(OO.absolutePosition)
+           }
+           return this.lockedTarget.absolutePosition || this.lockedTarget
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L478-L479` → after: `L1418-L1419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1418-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1418-L1419) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L478-L479)

```diff
-         get wheelYMoveRelative() {
-           return this._wheelYAction !== LI.MoveRelative ? null : this._wheelYActionCoordinate
+         storeState() {
+           return this._storedPosition = this.position.clone(), this._storedRotation = this.rotation.clone(), this.rotationQuaternion && (this._storedRotationQuaternion = this.rotationQuaternion.clone()), super.storeState()
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L481-L482` → after: `L1421-L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1421-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1421-L1422) · [Before (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L481-L482)

```diff
-         set wheelZMoveRelative(II) {
-           null === II && this._wheelZAction !== LI.MoveRelative || (this._wheelZAction = LI.MoveRelative, this._wheelZActionCoordinate = II)
+         _restoreStateValues() {
+           return !!super._restoreStateValues() && (this.position = this._storedPosition.clone(), this.rotation = this._storedRotation.clone(), this.rotationQuaternion && this._storedRotationQuaternion && (this.rotationQuaternion = this._storedRotationQuaternion.clone()), this.cam … [truncated]
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L484-L485` → after: `L1424-L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1424-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1424-L1425) · [Before (L484-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L484-L485)

```diff
-         get wheelZMoveRelative() {
-           return this._wheelZAction !== LI.MoveRelative ? null : this._wheelZActionCoordinate
+         _initCache() {
+           super._initCache(), this._cache.lockedTarget = new IO.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new IO.p(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new IO.g(Number.MAX_VALUE, Number.MAX_V … [truncated]
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L487-L488` → after: `L1427-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1427-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1427-L1430) · [Before (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L487-L488)

```diff
-         set wheelXRotateRelative(II) {
-           null === II && this._wheelXAction !== LI.RotateRelative || (this._wheelXAction = LI.RotateRelative, this._wheelXActionCoordinate = II)
+         _updateCache(OO) {
+           OO || super._updateCache();
+           const DO = this._getLockedTargetPosition();
+           DO ? this._cache.lockedTarget ? this._cache.lockedTarget.lF(DO) : this._cache.lockedTarget = DO.clone() : this._cache.lockedTarget = null, this._cache.rotation.lF(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.lF(this.rotationQuaternion)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L490-L491` → after: `L1432-L1435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1432-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1432-L1435) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L490-L491)

```diff
-         get wheelXRotateRelative() {
-           return this._wheelXAction !== LI.RotateRelative ? null : this._wheelXActionCoordinate
+         _isSynchronizedViewMatrix() {
+           if (!super._isSynchronizedViewMatrix()) return !1;
+           const OO = this._getLockedTargetPosition();
+           return (this._cache.lockedTarget ? this._cache.lockedTarget.equals(OO) : !OO) && (this.rotationQuaternion ? this.rotationQuaternion.equals(this._cache.rotationQuaternion) : this._cache.rotation.equals(this.rotation))
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L493-L494` → after: `L1437-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1437-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1437-L1439) · [Before (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L493-L494)

```diff
-         set wheelYRotateRelative(II) {
-           null === II && this._wheelYAction !== LI.RotateRelative || (this._wheelYAction = LI.RotateRelative, this._wheelYActionCoordinate = II)
+         _computeLocalCameraSpeed() {
+           const OO = this.Dp();
+           return this.speed * Math.sqrt(OO.getDeltaTime() / (100 * OO.getFps()))
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L496-L497` → after: `L1441-L1444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1441-L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1441-L1444) · [Before (L496-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L496-L497)

```diff
-         get wheelYRotateRelative() {
-           return this._wheelYAction !== LI.RotateRelative ? null : this._wheelYActionCoordinate
+         setTarget(OO) {
+           this.upVector.normalize(), this._initialFocalDistance = OO.subtract(this.position).length(), this.position.z === OO.z && (this.position.z += uO.b), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.iG().useRightHandedSystem ? IO.d.LookAtRHT … [truncated]
+           const DO = this.rotationQuaternion || zO;
+           IO.g.FromRotationMatrixToRef(gO, DO), DO.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L499-L500` → after: `L1446-L1447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1446-L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1446-L1447) · [Before (L499-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L499-L500)

```diff
-         set wheelZRotateRelative(II) {
-           null === II && this._wheelZAction !== LI.RotateRelative || (this._wheelZAction = LI.RotateRelative, this._wheelZActionCoordinate = II)
+         get target() {
+           return this.getTarget()
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L502-L503` → after: `L1449-L1450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1449-L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1449-L1450) · [Before (L502-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L502-L503)

```diff
-         get wheelZRotateRelative() {
-           return this._wheelZAction !== LI.RotateRelative ? null : this._wheelZActionCoordinate
+         set target(OO) {
+           this.setTarget(OO)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L505-L506` → after: `L1452-L1453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1452-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1452-L1453) · [Before (L505-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L505-L506)

```diff
-         set wheelXMoveScene(II) {
-           null === II && this._wheelXAction !== LI.MoveScene || (this._wheelXAction = LI.MoveScene, this._wheelXActionCoordinate = II)
+         getTarget() {
+           return this._currentTarget
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L508-L509` → after: `L1455-L1456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1455-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1455-L1456) · [Before (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L508-L509)

```diff
-         get wheelXMoveScene() {
-           return this._wheelXAction !== LI.MoveScene ? null : this._wheelXActionCoordinate
+         _decideIfNeedsToMove() {
+           return Math.abs(this.cameraDirection.x) > 0 || Math.abs(this.cameraDirection.y) > 0 || Math.abs(this.cameraDirection.z) > 0
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L511-L512` → after: `L1458-L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1458-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1458-L1460) · [Before (L511-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L511-L512)

```diff
-         set wheelYMoveScene(II) {
-           null === II && this._wheelYAction !== LI.MoveScene || (this._wheelYAction = LI.MoveScene, this._wheelYActionCoordinate = II)
+         _updatePosition() {
+           if (this.parent) return this.parent.getWorldMatrix().invertToRef(IO.i.Matrix[0]), IO.p.TransformNormalToRef(this.cameraDirection, IO.i.Matrix[0], IO.i.rK[0]), this._deferredPositionUpdate.addInPlace(IO.i.rK[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.p … [truncated]
+           this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.lF(this._deferredPositionUpdate)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L514-L515` → after: `L1462-L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1462-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1462-L1480) · [Before (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L514-L515)

```diff
-         get wheelYMoveScene() {
-           return this._wheelYAction !== LI.MoveScene ? null : this._wheelYActionCoordinate
+         _checkInputs() {
+           const OO = this.movement,
+             DO = 0 !== this.cameraDirection.x || 0 !== this.cameraDirection.y || 0 !== this.cameraDirection.z;
+           OO.panAccumulatedPixels.addInPlace(this.cameraDirection), OO.rotationAccumulatedPixels.x += this.cameraRotation.x, OO.rotationAccumulatedPixels.y += this.cameraRotation.y, OO.computeCurrentFrameDeltas(), this.cameraDirection.lF(OO.panDeltaCurrentFrame), this.cameraRotat … [truncated]
+           const MO = this.speed * this._panningEpsilon;
+           !DO && Math.abs(this.cameraDirection.x) < MO && Math.abs(this.cameraDirection.y) < MO && Math.abs(this.cameraDirection.z) < MO && (this.cameraDirection.Qv(0), OO.resetPanVelocity());
+           const TO = this.invertRotation ? -this.inverseRotationSpeed : 1,
+             SO = this._decideIfNeedsToMove(),
+             HO = !(!this.cameraRotation.x && !this.cameraRotation.y);
+           if (this._deferredUpdated = !1, this._deferredRotationUpdate.lF(this.rotation), this._deferredPositionUpdate.lF(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.lF(this.rotationQuaternion), SO && this._updatePosition(), HO) {
+             if (this.rotationQuaternion && this.rotationQuaternion.toEulerAnglesToRef(this._deferredRotationUpdate), this._deferredRotationUpdate.x += this.cameraRotation.x * TO, this._deferredRotationUpdate.y += this.cameraRotation.y * TO, !this.noRotationConstraint) {
+               const OO = 1.570796;
+               this._deferredRotationUpdate.x > OO && (this._deferredRotationUpdate.x = OO), this._deferredRotationUpdate.x < -OO && (this._deferredRotationUpdate.x = -OO)
+             }
+             if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.lF(this._deferredRotationUpdate), this.rotationQuaternion) {
+               this._deferredRotationUpdate.lengthSquared() && (IO.g.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : th … [truncated]
+ ... (3 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L517-L518` → after: `L1482-L1483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1482-L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1482-L1483) · [Before (L517-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L517-L518)

```diff
-         set wheelZMoveScene(II) {
-           null === II && this._wheelZAction !== LI.MoveScene || (this._wheelZAction = LI.MoveScene, this._wheelZActionCoordinate = II)
+         _updateCameraRotationMatrix() {
+           this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : IO.d.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L520-L521` → after: `L1485-L1486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1485-L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1485-L1486) · [Before (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L520-L521)

```diff
-         get wheelZMoveScene() {
-           return this._wheelZAction !== LI.MoveScene ? null : this._wheelZActionCoordinate
+         _rotateUpVectorWithCameraRotationMatrix() {
+           return IO.p.TransformNormalToRef(IO.p.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L523-L529` → after: `L1488-L1489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1488-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1488-L1489) · [Before (L523-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L523-L529)

```diff
-         checkInputs() {
-           if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
-           this._moveRelative.PB(0), this._rotateRelative.PB(0), this._moveScene.PB(0), this._updateCamera(), this.camera.k_().useRightHandedSystem && (this._moveRelative.z *= -1);
-           const II = mI.e.Zero();
-           this.camera.getViewMatrix().invertToRef(II);
-           const JI = mI.v.Zero();
-           mI.v.TransformNormalToRef(this._moveRelative, II, JI), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(JI), this.camera.cameraDirection.addInPlace(this._mo … [truncated]
+         _getViewMatrix() {
+           return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuater … [truncated]
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L531-L532` → after: `L1491-L1495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1491-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1491-L1495) · [Before (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L531-L532)

```diff
-         _updateCamera() {
-           this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._whee … [truncated]
+         _computeViewMatrix(OO, DO, MO) {
+           if (this.iG().useRightHandedSystem ? IO.d.LookAtRHToRef(OO, DO, MO, this._viewMatrix) : IO.d.LookAtLHToRef(OO, DO, MO, this._viewMatrix), this.parent) {
+             const OO = this.parent.getWorldMatrix();
+             this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(OO, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
+           }
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L534-L546` → after: `L1497-L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1497-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1497-L1500) · [Before (L534-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L534-L546)

```diff
-         _updateCameraProperty(II, JI, iI) {
-           if (0 === II) return;
-           if (null === JI || null === iI) return;
-           let pI = null;
-           switch (JI) {
-             case LI.MoveRelative:
-               pI = this._moveRelative;
-               break;
-             case LI.RotateRelative:
-               pI = this._rotateRelative;
-               break;
-             case LI.MoveScene:
-               pI = this._moveScene
+         createRigCamera(DO, MO) {
+           if (this.cameraRigMode !== HO.b.RIG_MODE_NONE) {
+             const MO = new OO(DO, this.position.clone(), this.iG());
+             return MO.isRigCamera = !0, MO.rigParent = this, this.cameraRigMode === HO.b.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new IO.g), MO._cameraRigParams = {}, MO.rotationQuaternion = new IO.g), MO.mode = this.mode, MO.orthoLeft = this.orthoLef … [truncated]
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L548-L556` → after: `L1502-L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1502-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1502-L1519) · [Before (L548-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L548-L556)

```diff
-           switch (iI) {
-             case 0:
-               pI.set(II, 0, 0);
-               break;
-             case 1:
-               pI.set(0, II, 0);
-               break;
-             case 2:
-               pI.set(0, 0, II)
+           return null
+         }
+         _updateRigCameras() {
+           const OO = this._rigCameras[0],
+             DO = this._rigCameras[1];
+           switch (this.computeWorldMatrix(), this.cameraRigMode) {
+             case HO.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
+             case HO.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
+             case HO.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
+             case HO.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
+             case HO.b.RIG_MODE_STEREOSCOPIC_INTERLACED: {
+               const MO = this.cameraRigMode === HO.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
+                 TO = this.cameraRigMode === HO.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
+               this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * MO, OO), this._getRigCamPositionAndTarget(this._cameraRigParams.stereoHalfAngle * TO, DO);
+               break
+             }
+ ... (2 more added lines; see GitHub link above)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L561-L647` → after: `L1533-L1535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1533-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1533-L1535) · [Before (L561-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L561-L647)

```diff
-         JI = [(0, rI.L)()], iI = [(0, rI.L)()], EI = [(0, rI.L)()], gI = [(0, rI.L)()], wI = [(0, rI.L)()], MI = [(0, rI.L)()], uI = [(0, rI.L)()], xI = [(0, rI.L)()], kI = [(0, rI.L)()], (0, pI.g)(II, null, JI, {
-           kind: "setter",
-           name: "wheelXMoveRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: II => "wheelXMoveRelative" in II,
-             set: (II, JI) => {
-               II.wheelXMoveRelative = JI
-             }
-           },
-           metadata: mI
-         }, null, PI), (0, pI.g)(II, null, iI, {
-           kind: "setter",
-           name: "wheelYMoveRelative",
-           static: !1,
- ... (71 more removed lines; see GitHub link above)
+         DO = [(0, SO.J)()], MO = [(0, SO.I)()], aO = [(0, SO.J)()], QO = [(0, SO.v)("lockedTargetId")], (0, TO.j)(null, null, DO, {
+           kind: "field",
+           name: "updateUpVectorFromRotation",
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L651` → after: `L1539-L1540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1539-L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1539-L1540) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L651)

```diff
-             has: II => "wheelYMoveScene" in II,
+             has: OO => "updateUpVectorFromRotation" in OO,
+             get: OO => OO.updateUpVectorFromRotation,
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L653` → after: `L1542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1542) · [Before (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L653)

```diff
-               II.wheelYMoveScene = JI
+               OO.updateUpVectorFromRotation = DO
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L657-L659` → after: `L1546-L1548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1546-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1546-L1548) · [Before (L657-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L657-L659)

```diff
-         }, null, PI), (0, pI.g)(II, null, kI, {
-           kind: "setter",
-           name: "wheelZMoveScene",
+         }, PO, xO), (0, TO.j)(null, null, MO, {
+           kind: "field",
+           name: "rotation",
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L663` → after: `L1552-L1553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1552-L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1552-L1553) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L663)

```diff
-             has: II => "wheelZMoveScene" in II,
+             has: OO => "rotation" in OO,
+             get: OO => OO.rotation,
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L665` → after: `L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1555) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L665)

```diff
-               II.wheelZMoveScene = JI
+               OO.rotation = DO
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L669-L757` → after: `L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1559) · [Before (L669-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L669-L757)

```diff
-         }, null, PI), mI && Object.defineProperty(II, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: mI
-         })
-       })(), II
-     })();
-     gI.b.FreeCameraMouseWheelInput = XI;
-     let HI = (() => {
-       var II;
-       let JI, iI, EI = [],
-         gI = [],
-         wI = [],
-         uI = [];
-       return II = class {
- ... (73 more removed lines; see GitHub link above)
+         }, XO, pO), (0, TO.j)(null, null, aO, {
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L759` → after: `L1561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1561) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L759)

```diff
-           name: "touchAngularSensibility",
+           name: "speed",
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L763-L764` → after: `L1565-L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1565-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1565-L1566) · [Before (L763-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L763-L764)

```diff
-             has: II => "touchAngularSensibility" in II,
-             get: II => II.touchAngularSensibility,
+             has: OO => "speed" in OO,
+             get: OO => OO.speed,
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L766` → after: `L1568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1568) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L766)

```diff
-               II.touchAngularSensibility = JI
+               OO.speed = DO
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L770` → after: `L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1572) · [Before (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L770)

```diff
-         }, EI, gI), (0, pI.g)(null, null, iI, {
+         }, wO, CO), (0, TO.j)(null, null, QO, {
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L772` → after: `L1574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1574) · [Before (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L772)

```diff
-           name: "touchMoveSensibility",
+           name: "lockedTarget",
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L776-L777` → after: `L1578-L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1578-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1578-L1579) · [Before (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L776-L777)

```diff
-             has: II => "touchMoveSensibility" in II,
-             get: II => II.touchMoveSensibility,
+             has: OO => "lockedTarget" in OO,
+             get: OO => OO.lockedTarget,
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L779` → after: `L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1581) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L779)

```diff
-               II.touchMoveSensibility = JI
+               OO.lockedTarget = DO
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L789-L805` → after: `L1591-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1591-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1591-L1600) · [Before (L789-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L789-L805)

```diff
-       })(), II
-     })();
-     gI.b.FreeCameraTouchInput = HI;
-     var qI, hI, ZI, KI = iI(43498);
-     class yI extends gI.e {
-       constructor(II) {
-         super(II), this._mouseInput = null, this._mouseWheelInput = null
-       }
-       addKeyboard() {
-         return this.add(new uI), this
-       }
-       addMouse() {
-         let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         return this._mouseInput || (this._mouseInput = new eI(II), this.add(this._mouseInput)), this
-       }
-       removeMouse() {
- ... (1 more removed lines; see GitHub link above)
+       })(), OO._RigCamTransformMatrix = new IO.d, OO._TargetTransformMatrix = new IO.d, OO._TargetFocalPoint = new IO.p, OO
+     })()
+   },
+   43547: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => TO
+     });
+     class TO {
+       constructor(OO, DO, MO) {
+         this.bu = OO, this.bv = DO, this.distance = MO, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L807-L808` → after: `L1602-L1612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1602-L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1602-L1612) · [Before (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L807-L808)

```diff
-       addMouseWheel() {
-         return this._mouseWheelInput || (this._mouseWheelInput = new XI, this.add(this._mouseWheelInput)), this
+     }
+   },
+   43351: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => HO
+     });
+     var TO = MO(43183),
+       SO = MO(43360);
+     class HO {
+       constructor() {
+         this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this … [truncated]
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L810-L811` → after: `L1614-L1654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1614-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1614-L1654) · [Before (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L810-L811)

```diff
-       removeMouseWheel() {
-         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
+       getNormal() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (!this.pickedMesh || DO && !this.pickedMesh.isVerticesDataPresent(SO.l.NormalKind)) return null;
+         let MO, HO = this.pickedMesh.lTO();
+         0 === HO?.length && (HO = null);
+         const IO = TO.i.rK[0],
+           uO = TO.i.rK[1],
+           kO = TO.i.rK[2];
+         if (DO) {
+           const OO = this.pickedMesh.getVerticesData(SO.l.NormalKind);
+           let DO = HO ? TO.p.FromArrayToRef(OO, 3 * HO[3 * this.faceId], IO) : IO.EMO(OO[3 * this.faceId * 3], OO[3 * this.faceId * 3 + 1], OO[3 * this.faceId * 3 + 2]),
+             aO = HO ? TO.p.FromArrayToRef(OO, 3 * HO[3 * this.faceId + 1], uO) : uO.EMO(OO[3 * (3 * this.faceId + 1)], OO[3 * (3 * this.faceId + 1) + 1], OO[3 * (3 * this.faceId + 1) + 2]),
+             QO = HO ? TO.p.FromArrayToRef(OO, 3 * HO[3 * this.faceId + 2], kO) : kO.EMO(OO[3 * (3 * this.faceId + 2)], OO[3 * (3 * this.faceId + 2) + 1], OO[3 * (3 * this.faceId + 2) + 2]);
+           DO = DO.scale(this.bu), aO = aO.scale(this.bv), QO = QO.scale(1 - this.bu - this.bv), MO = new TO.p(DO.x + aO.x + QO.x, DO.y + aO.y + QO.y, DO.z + aO.z + QO.z)
+         } else {
+ ... (25 more added lines; see GitHub link above)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L813-L814` → after: `L1656-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1656-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1656-L1666) · [Before (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L813-L814)

```diff
-       addTouch() {
-         return this.add(new HI), this
+       getTextureCoordinates() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SO.l.UVKind;
+         if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(OO)) return null;
+         const DO = this.pickedMesh.lTO();
+         if (!DO) return null;
+         const MO = this.pickedMesh.getVerticesData(OO);
+         if (!MO) return null;
+         let HO = TO.m.FromArray(MO, 2 * DO[3 * this.faceId]),
+           IO = TO.m.FromArray(MO, 2 * DO[3 * this.faceId + 1]),
+           uO = TO.m.FromArray(MO, 2 * DO[3 * this.faceId + 2]);
+         return HO = HO.scale(this.bu), IO = IO.scale(this.bv), uO = uO.scale(1 - this.bu - this.bv), new TO.m(HO.x + IO.x + uO.x, HO.y + IO.y + uO.y)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L816-L817` → after: `L1668-L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1668-L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1668-L1685) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L816-L817)

```diff
-       clear() {
-         super.clear(), this._mouseInput = null
+     }
+   },
+   43667: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => TO
+     });
+     let TO = !1
+   },
+   43556: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => IO
+     });
+     var TO = MO(43198),
+       SO = MO(43183),
+       HO = MO(43192);
+     class IO {
+ ... (2 more added lines; see GitHub link above)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L819-L848` → after: `L1687-L1725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1687-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1687-L1725) · [Before (L819-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L819-L848)

```diff
-     }(qI = yI.prototype).addDeviceOrientation ?? (qI.addDeviceOrientation = (0, KI.g)("FreeCameraInputsManager", "addDeviceOrientation")), (hI = yI.prototype).addVirtualJoystick ?? (hI.addVirtualJoystick = (0, KI.g)("FreeCameraInputsManager", "addVirtualJoystick")), (ZI = yI.prot … [truncated]
-     var cI = iI(43520),
-       nI = iI(43627);
-     let CI = (() => {
-         var II;
-         let JI, iI, gI, wI, uI = EI.e,
-           xI = [],
-           kI = [],
-           eI = [],
-           PI = [],
-           DI = [],
-           LI = [],
-           XI = [],
-           HI = [];
-         return II = class extends uI {
-           get angularSensibility() {
- ... (14 more removed lines; see GitHub link above)
+       reConstruct(OO, DO, MO) {
+         const TO = OO.x,
+           HO = OO.y,
+           IO = OO.z,
+           uO = DO.x,
+           kO = DO.y,
+           aO = DO.z,
+           QO = this.vectors;
+         this.minimum.EMO(TO, HO, IO), this.maximum.EMO(uO, kO, aO), QO[0].EMO(TO, HO, IO), QO[1].EMO(uO, kO, aO), QO[2].EMO(uO, HO, IO), QO[3].EMO(TO, kO, IO), QO[4].EMO(TO, HO, aO), QO[5].EMO(uO, kO, IO), QO[6].EMO(TO, kO, aO), QO[7].EMO(uO, HO, aO), DO.addToRef(OO, this.center) … [truncated]
+       }
+       scale(OO) {
+         const DO = IO._TmpVector3,
+           MO = this.maximum.subtractToRef(this.minimum, DO[0]),
+           TO = MO.length();
+         MO.normalizeFromLength(TO);
+         const SO = TO * OO,
+ ... (23 more added lines; see GitHub link above)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L850-L852` → after: `L1727-L1982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1727-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1727-L1982) · [Before (L850-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L850-L852)

```diff
-           get keysUpward() {
-             const II = this.inputs.attached.keyboard;
-             return II ? II.keysUpward : []
+           MO.subtractToRef(DO, this.extendSizeWorld).scaleInPlace(.5), MO.addToRef(DO, this.centerWorld).scaleInPlace(.5)
+         }
+         SO.p.FromArrayToRef(OO.m, 0, TO[0]), SO.p.FromArrayToRef(OO.m, 4, TO[1]), SO.p.FromArrayToRef(OO.m, 8, TO[2]), this._worldMatrix = OO
+       }
+       isInFrustum(OO) {
+         return IO.IsInFrustum(this.vectorsWorld, OO)
+       }
+       isCompletelyInFrustum(OO) {
+         return IO.IsCompletelyInFrustum(this.vectorsWorld, OO)
+       }
+       intersectsPoint(OO) {
+         const DO = this.minimumWorld,
+           MO = this.maximumWorld,
+           TO = DO.x,
+           SO = DO.y,
+           IO = DO.z,
+ ... (240 more added lines; see GitHub link above)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L854-L856` → after: `L1984-L2003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1984-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L1984-L2003) · [Before (L854-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L854-L856)

```diff
-           set keysUpward(II) {
-             const JI = this.inputs.attached.keyboard;
-             JI && (JI.keysUpward = II)
+         }
+         this._onReleaseRenderPassObservable?.notifyObservers(OO)
+       })
+     }
+   },
+   43155: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => HO
+     });
+     var TO = MO(43037);
+     let SO = !1;
+ 
+     function HO() {
+       SO || (SO = !0, TO.ThinEngine.prototype.setAlphaMode = function(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+ ... (4 more added lines; see GitHub link above)
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L858-L860` → after: `L2005-L2202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR2005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L2005-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L2005-L2202) · [Before (L858-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L858-L860)

```diff
-           get keysDown() {
-             const II = this.inputs.attached.keyboard;
-             return II ? II.keysDown : []
+           return
+         }
+         const TO = 0 === OO;
+         this._alphaState.setAlphaBlend(!TO, MO), this._alphaState.setAlphaMode(OO, MO), DO || (this.depthCullingState.depthMask = TO), this._alphaMode[MO] = OO
+       })
+     }
+   },
+   43158: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => HO
+     });
+     var TO = MO(43037);
+     let SO = !1;
+ 
+     function HO() {
+       SO || (SO = !0, TO.ThinEngine.prototype.updateDynamicIndexBuffer = function(OO, DO) {
+ ... (182 more added lines; see GitHub link above)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L862-L864` → after: `L2204-L2213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR2204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L2204-L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L2204-L2213) · [Before (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L862-L864)

```diff
-           set keysDown(II) {
-             const JI = this.inputs.attached.keyboard;
-             JI && (JI.keysDown = II)
+         } else {
+           const DO = {};
+           if (DO.generateDepthBuffer = this._generateDepthBuffer, DO.generateMipMaps = this.texture?.generateMipMaps ?? !1, DO.generateStencilBuffer = this._generateStencilBuffer, DO.samplingMode = this.texture?.samplingMode, DO.type = this.texture?.type, DO.format = this.texture … [truncated]
+           else {
+             const MO = {
+               width: this.width,
+               height: this.height,
+               layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
+             };
+             OO = this._engine.createRenderTargetTexture(MO, DO)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L866-L868` → after: `L2215-L2231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR2215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L2215-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L2215-L2231) · [Before (L866-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L866-L868)

```diff
-           get keysDownward() {
-             const II = this.inputs.attached.keyboard;
-             return II ? II.keysDownward : []
+           OO.texture && (OO.texture.isReady = !0)
+         }
+         return OO
+       }
+       _swapRenderTargetWrapper(OO) {
+         if (this._textures && OO._textures)
+           for (let DO = 0; DO < this._textures.length; ++DO) this._textures[DO]._swapAndDie(OO._textures[DO], !1), OO._textures[DO].isReady = !0;
+         this._depthStencilTexture && OO._depthStencilTexture && (this._depthStencilTexture._swapAndDie(OO._depthStencilTexture), OO._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
+       }
+       _rebuild() {
+         const OO = this._cloneRenderTargetWrapper();
+         if (OO) {
+           if (this._depthStencilTexture) {
+             const DO = this._depthStencilTexture.samplingMode,
+               MO = this._depthStencilTexture.format,
+               TO = 2 === DO || 3 === DO || 11 === DO;
+ ... (1 more added lines; see GitHub link above)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L870-L872` → after: `L2233-L2458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR2233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L2233-L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L2233-L2458) · [Before (L870-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L870-L872)

```diff
-           set keysDownward(II) {
-             const JI = this.inputs.attached.keyboard;
-             JI && (JI.keysDownward = II)
+           this.samples > 1 && OO.setSamples(this.samples), OO._swapRenderTargetWrapper(this), OO.dispose()
+         }
+       }
+       releaseTextures() {
+         if (this._textures)
+           for (let OO = 0; OO < this._textures.length; ++OO) this._textures[OO].dispose();
+         this._textures = null
+       }
+       dispose() {
+         arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
+       }
+     }
+     class kO extends uO {
+       setDepthStencilTexture(OO) {
+         let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (super.setDepthStencilTexture(OO, DO), !OO) return;
+ ... (210 more added lines; see GitHub link above)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L874-L876` → after: `L2460-L2482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR2460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L2460-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/341.js#L2460-L2482) · [Before (L874-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/341.js#L874-L876)

```diff
-           get keysLeft() {
-             const II = this.inputs.attached.keyboard;
-             return II ? II.keysLeft : []
+           TO += MO + "\n"
+         }
+         for (const SO of this.children) TO += SO.process(OO, DO, MO);
+         return this.additionalDefineKey && (OO[this.additionalDefineKey] = this.additionalDefineValue || "true", MO[this.additionalDefineKey] = OO[this.additionalDefineKey]), TO
+       }
+     }
+     class SO {
+       constructor() {
+         this._lines = []
+       }
+       get currentLine() {
+         return this._lines[this.lineIndex]
+       }
+       get canRead() {
+         return this.lineIndex < this._lines.length - 1
+       }
+ ... (7 more added lines; see GitHub link above)
```
