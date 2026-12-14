# Changed — Bundle Modifications Report (Part 053 / 119)

- **Updated at**: `2026-12-14T23:24 JST`
- **Part**: `53 / 119` (**288** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 052](part-052.md) · [Part 054 →](part-054.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/312.js` (bvbs3a.145410a6 → li2brt.08939313 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/312.js` (142 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5)

#### 117. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3209-L3212` → after: `L3644-L3645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3644-L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3644-L3645) · [Before (L3209-L3212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3209-L3212)

```diff
-           reset(xx) {
-             var Ex;
-             const Hx = xx || yK;
-             null === (Ex = this._widgets.get(Hx)) || void 0 === Ex || Ex.delete(), this._widgets.delete(Hx)
+           get useFramingBehavior() {
+             return null != this._framingBehavior
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3214-L3217` → after: `L3647-L3648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3647-L3648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3647-L3648) · [Before (L3214-L3217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3214-L3217)

```diff
-           getResponse(xx) {
-             var Ex;
-             const Hx = xx || yK;
-             return (null === (Ex = this._widgets.get(Hx)) || void 0 === Ex ? void 0 : Ex.getResponse()) || ""
+           set useFramingBehavior(TT) {
+             TT !== this.useFramingBehavior && (TT ? (this._framingBehavior = new AT, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3219-L3296` → after: `L3650-L3651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3650-L3651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3650-L3651) · [Before (L3219-L3296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3219-L3296)

```diff
-           async execute(xx) {
-             var Ex;
-             const Hx = xx || yK;
-             return null === (Ex = this._widgets.get(Hx)) || void 0 === Ex || Ex.execute(), ""
-           }
-         }
-         class kK {
-           constructor(xx, Ex, Hx) {
-             this.params = Hx, this.timerId = null, this.deleted = !1, this.responseToken = null, this.clickHandler = () => {
-               this.execute()
-             };
-             const Kx = "string" === typeof xx ? document.getElementById(xx) : xx;
-             bx(Kx, "argument-error", {
-               appName: Ex
-             }), this.container = Kx, this.isVisible = "invisible" !== this.params.size, this.isVisible ? this.execute() : this.container.addEventListener("click", this.clickHandler)
-           }
- ... (62 more removed lines; see GitHub link above)
+           get autoRotationBehavior() {
+             return this._autoRotationBehavior
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3298-L3299` → after: `L3653-L3654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3653-L3654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3653-L3654) · [Before (L3298-L3299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3298-L3299)

```diff
-           clearedOneInstance() {
-             this.counter--
+           get useAutoRotationBehavior() {
+             return null != this._autoRotationBehavior
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3301` → after: `L3656-L3659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3656-L3659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3656-L3659) · [Before (L3301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3301)

```diff
-           shouldResolveImmediately(xx) {
+           set useAutoRotationBehavior(TT) {
+             TT !== this.useAutoRotationBehavior && (TT ? (this._autoRotationBehavior = new BT, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
+           }
+           constructor(TT, wT, NT, dT, rT, GT) {
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3303-L3341` → after: `L3661-L3685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3661-L3685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3661-L3685) · [Before (L3303-L3341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3303-L3341)

```diff
-             return !!(null === (Ex = bK().grecaptcha) || void 0 === Ex ? void 0 : Ex.render) && (xx === this.hostLanguage || this.counter > 0 || this.librarySeparatelyLoaded)
-           }
-         }
-         class mK {
-           async load(xx) {
-             return new UK(xx)
-           }
-           clearedOneInstance() {}
-         }
-         const LK = "recaptcha",
-           OK = {
-             theme: "light",
-             type: "image"
-           };
-         class WK {
-           constructor(xx) {
- ... (23 more removed lines; see GitHub link above)
+             let VT = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
+             super(TT, YT.p.Zero(), GT, VT), oT = this, this.alpha = ((0, yT.k)(this, CT), (0, yT.k)(this, ZT, void 0)), this.beta = ((0, yT.k)(this, IT), (0, yT.k)(this, tT, void 0)), this.radius = ((0, yT.k)(this, QT), (0, yT.k)(this, HT, void 0)), this.overrideCloneAlphaBetaRad … [truncated]
+               let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+               NT ? (oT.setPosition(wT), oT.eB && oT.eB(NT)) : oT._previousPosition.I9(oT._position);
+               const dT = Math.cos(oT.alpha),
+                 yT = Math.sin(oT.alpha),
+                 rT = Math.cos(oT.beta);
+               let xT = Math.sin(oT.beta);
+               0 === xT && (xT = 1e-4);
+               const YT = oT._getTargetPosition();
+               oT._computationVector.VdT(oT.radius * dT * xT, oT.radius * rT, oT.radius * yT * xT), YT.addToRef(oT._computationVector, oT._newPosition), oT._position.I9(oT._newPosition);
+               let GT = oT.upVector;
+               oT.allowUpsideDown && oT.beta < 0 && (GT = GT.clone(), GT = GT.AW()), oT._computeViewMatrix(oT._position, YT, GT), oT._viewMatrix.addAtIndex(12, oT.targetScreenOffset.x), oT._viewMatrix.addAtIndex(13, oT.targetScreenOffset.y), oT._collisionTriggered = !1
+             }, this.Nm = YT.p.Zero(), rT && this.setTarget(rT), this.alpha = wT, this.beta = NT, this.radius = dT, this.getViewMatrix(), this.inputs = new KT(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new zT(this.dTT(), this._position), this.m … [truncated]
+           }
+           _initCache() {
+ ... (9 more added lines; see GitHub link above)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3343-L3364` → after: `L3687-L3716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3687-L3716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3687-L3716) · [Before (L3343-L3364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3343-L3364)

```diff
-             return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((xx => {
-               throw this.renderPromise = null, xx
-             }))), this.renderPromise
-           }
-           _reset() {
-             this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
-           }
-           clear() {
-             this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((xx => {
-               this.container.removeChild(xx)
-             }))
-           }
-           validateStartingState() {
-             bx(!this.parameters.sitekey, this.auth, "argument-error"), bx(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), bx("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
-           }
-           makeTokenCallback(xx) {
- ... (6 more removed lines; see GitHub link above)
+             const TT = this._getLockedTargetPosition();
+             return TT || this.Nm
+           }
+           storeState() {
+             return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
+           }
+           _restoreStateValues() {
+             return this.hasStateStored() && this.restoreStateInterpolationFactor > WT.b && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreState … [truncated]
+           }
+           stopInterpolation() {
+             this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
+           }
+           interpolateTo() {
+             let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
+               wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
+               NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
+ ... (14 more added lines; see GitHub link above)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3367-L3375` → after: `L3719-L3743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3719-L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3719-L3743) · [Before (L3367-L3375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3367-L3375)

```diff
-           assertNotDestroyed() {
-             bx(!this.destroyed, this.auth, "internal-error")
-           }
-           async makeRenderPromise() {
-             if (await this.init(), !this.widgetId) {
-               let xx = this.container;
-               if (!this.isInvisible) {
-                 const Ex = document.createElement("div");
-                 xx.appendChild(Ex), xx = Ex
+           detachControl() {
+             this.inputs.detachElement(), this._reset && this._reset()
+           }
+           _applyRotationAndZoomDelta(TT, wT, NT) {
+             const dT = this.invertRotation ? -1 : 1;
+             let yT = TT * this._calculateHandednessMultiplier();
+             this.beta < 0 && (yT *= -1), this.alpha += yT * dT, this.beta += wT * dT, this.radius -= NT
+           }
+           _applyPanDelta(TT, wT) {
+             const NT = YT.j.sE[0].VdT(TT, wT, wT);
+             if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), NT.multiplyInPlace(this.panningAxis), YT.p.TransformNormalToRef(NT, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
+               const TT = this.upVector,
+                 wT = YT.p.CrossToRef(this._transformedDirection, TT, this._transformedDirection);
+               YT.p.CrossToRef(TT, wT, this._transformedDirection)
+             } else this.panningAxis.y || (this._transformedDirection.y = 0);
+             if (!this._targetHost)
+ ... (9 more added lines; see GitHub link above)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3408-L3461` → after: `L3746-L3767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3746-L3767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3746-L3767) · [Before (L3408-L3461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3408-L3461)

```diff
-         }
-         async function zK(xx, Ex, Hx) {
-           const rx = XE(xx),
-             vx = await sK(rx, Ex, (0, Kx.J)(Hx));
-           return new iK(vx, (xx => aH(rx, xx)))
-         }
-         async function NK(xx, Ex, Hx) {
-           const rx = (0, Kx.J)(xx);
-           await dH(!1, rx, "phone");
-           const vx = await sK(rx.auth, Ex, (0, Kx.J)(Hx));
-           return new iK(vx, (xx => RH(rx, xx)))
-         }
-         async function CK(xx, Ex, Hx) {
-           const rx = (0, Kx.J)(xx),
-             vx = await sK(rx.auth, Ex, (0, Kx.J)(Hx));
-           return new iK(vx, (xx => tH(rx, xx)))
- ... (38 more removed lines; see GitHub link above)
+           _checkInputs() {
+             if (this._collisionTriggered) return;
+             this.inputs.checkInputs();
+             let TT = !1;
+             this.movement.computeCurrentFrameDeltas();
+             const wT = this.movement.rotationDeltaCurrentFrame,
+               NT = this.movement.zoomDeltaCurrentFrame,
+               dT = this.movement.panDeltaCurrentFrame;
+             if (0 === wT.x && 0 === wT.y && 0 === NT && 0 === dT.x && 0 === dT.y || (TT = !0, 0 === wT.x && 0 === wT.y && 0 === NT || this._applyRotationAndZoomDelta(wT.x, wT.y, NT), 0 === dT.x && 0 === dT.y || this._applyPanDelta(dT.x, dT.y)), 0 === this._inertialAlphaOffset &&  … [truncated]
+               this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
+               const wT = this._panningEpsilon;
+               Math.abs(this.inertialPanningX) < wT && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < wT && (this.inertialPanningY = 0), TT = !0
+             }
+             if (TT) this.stopInterpolation();
+             else if (this._isInterpolating) {
+               let TT = !1;
+ ... (6 more added lines; see GitHub link above)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3463-L3472` → after: `L3769-L3785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3769-L3785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3769-L3785) · [Before (L3463-L3472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3463-L3472)

```diff
-             } {
-               const {
-                 sessionInfo: Ex
-               } = await async function(xx, Ex) {
-                 return yx(xx, "POST", "/v1/accounts:sendVerificationCode", lx(xx, Ex))
-               }(xx, {
-                 phoneNumber: vx.phoneNumber,
-                 recaptchaToken: rx
-               });
-               return Ex
+               if (!isNaN(this._goalAlpha) || !isNaN(this._goalBeta)) {
+                 const wT = YT.d.RotationAlphaBetaGammaToRef(sT(this._goalAlpha, this.alpha), sT(this._goalBeta, this.beta), 0, YT.j.Quaternion[0]),
+                   dT = YT.d.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, YT.j.Quaternion[1]),
+                   yT = YT.d.SlerpToRef(dT, wT, NT, YT.j.Quaternion[2]);
+                 yT.normalize();
+                 const rT = yT.toAlphaBetaGammaToRef(YT.j.sE[0]);
+                 if (this.alpha = rT.x, this.beta = rT.y, yT.isApprox(wT, WT.b / 5)) {
+                   this._goalAlpha = NaN, this._goalBeta = NaN;
+                   const TT = wT.toAlphaBetaGammaToRef(YT.j.sE[0]);
+                   this.alpha = TT.x, this.beta = TT.y
+                 } else TT = !0
+               }
+               if (isNaN(this._goalRadius) || (this.radius += (dT - this.radius) * NT, Math.abs(dT / this.radius - 1) < WT.b ? (this._goalRadius = NaN, this.radius = dT) : TT = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
+                 const wT = YT.j.Vector2[0].set(sT(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), sT(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
+                 YT.l.LerpToRef(this.targetScreenOffset, wT, NT, this.targetScreenOffset), YT.l.Distance(this.targetScreenOffset, wT) < WT.b ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.I9(wT)) : TT = !0
+               }
+ ... (1 more added lines; see GitHub link above)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3474-L3523` → after: `L3787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3787) · [Before (L3474-L3523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3474-L3523)

```diff
-           } finally {
-             Hx._reset()
-           }
-         }
-         async function xr(xx, Ex) {
-           await SH((0, Kx.J)(xx), Ex)
-         }
-         class Er {
-           constructor(xx) {
-             this.providerId = Er.PROVIDER_ID, this.auth = XE(xx)
-           }
-           verifyPhoneNumber(xx, Ex) {
-             return sK(this.auth, xx, (0, Kx.J)(Ex))
-           }
-           static credential(xx, Ex) {
-             return zE._fromVerification(xx, Ex)
- ... (34 more removed lines; see GitHub link above)
+             this._checkLimits(), super._checkInputs()
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3525-L3526` → after: `L3789-L3790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3789-L3790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3789-L3790) · [Before (L3525-L3526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3525-L3526)

```diff
-           _getReauthenticationResolver(xx) {
-             return OE(xx, this._buildIdpRequest())
+           _checkLimits() {
+             null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === thi … [truncated]
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3528-L3538` → after: `L3792-L3801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3792-L3801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3792-L3801) · [Before (L3528-L3538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3528-L3538)

```diff
-           _buildIdpRequest(xx) {
-             const Ex = {
-               requestUri: this.params.requestUri,
-               sessionId: this.params.sessionId,
-               postBody: this.params.postBody,
-               tenantId: this.params.tenantId,
-               pendingToken: this.params.pendingToken,
-               returnSecureToken: !0,
-               returnIdpCredential: !0
-             };
-             return xx && (Ex.idToken = xx), Ex
+           rebuildAnglesAndRadius() {
+             this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || YT.p.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.ra … [truncated]
+             const TT = this.alpha;
+             var wT, NT;
+             this.alpha = function(TT) {
+               let wT = Math.PI / 2;
+               return 0 === TT.x && 0 === TT.z || (wT = Math.acos(TT.x / Math.sqrt(Math.pow(TT.x, 2) + Math.pow(TT.z, 2)))), TT.z < 0 && (wT = 2 * Math.PI - wT), wT
+             }(this._computationVector), this.beta = (wT = this._computationVector.y, NT = this.radius, Math.acos(wT / NT));
+             const dT = Math.round((TT - this.alpha) / (2 * Math.PI));
+             this.alpha += 2 * dT * Math.PI, this._checkLimits()
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3540-L3563` → after: `L3803-L3804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3803-L3804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3803-L3804) · [Before (L3540-L3563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3540-L3563)

```diff
-         }
- 
-         function rr(xx) {
-           return uH(xx.auth, new Kr(xx), xx.bypassAuthState)
-         }
- 
-         function vr(xx) {
-           const {
-             auth: Ex,
-             user: Hx
-           } = xx;
-           return bx(Hx, Ex, "internal-error"), GH(Hx, new Kr(xx), xx.bypassAuthState)
-         }
-         async function Br(xx) {
-           const {
-             auth: Ex,
- ... (8 more removed lines; see GitHub link above)
+           setPosition(TT) {
+             this._position.equals(TT) || (this._position.I9(TT), this.rebuildAnglesAndRadius())
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3565-L3600` → after: `L3806-L3815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3806-L3815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3806-L3815) · [Before (L3565-L3600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3565-L3600)

```diff
-           execute() {
-             return new Promise((async (xx, Ex) => {
-               this.pendingPromise = {
-                 resolve: xx,
-                 reject: Ex
-               };
-               try {
-                 this.eventManager = await this.resolver._initialize(this.auth), await this.onExecution(), this.eventManager.registerConsumer(this)
-               } catch (Hx) {
-                 this.reject(Hx)
-               }
-             }))
-           }
-           async onAuthEvent(xx) {
-             const {
-               urlResponse: Ex,
- ... (20 more removed lines; see GitHub link above)
+           setTarget(TT) {
+             let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+               NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+               dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+             if (dT = this.overrideCloneAlphaBetaRadius ?? dT, TT.computeWorldMatrix) wT && TT.yTT ? this._targetBoundingCenter = TT.yTT().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, TT.computeWorldMatrix(), this._targetHost = TT, this.Nm = this._getTarget … [truncated]
+             else {
+               const wT = TT,
+                 dT = this._getTargetPosition();
+               if (dT && !NT && dT.equals(wT)) return;
+               this._targetHost = null, this.Nm = wT, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3602-L3618` → after: `L3817-L3832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3817-L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3817-L3832) · [Before (L3602-L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3602-L3618)

```diff
-           }
-           onError(xx) {
-             this.reject(xx)
-           }
-           getIdpTask(xx) {
-             switch (xx) {
-               case "signInViaPopup":
-               case "signInViaRedirect":
-                 return rr;
-               case "linkViaPopup":
-               case "linkViaRedirect":
-                 return Br;
-               case "reauthViaPopup":
-               case "reauthViaRedirect":
-                 return vr;
-               default:
- ... (1 more removed lines; see GitHub link above)
+             dT || this.rebuildAnglesAndRadius()
+           }
+           _getViewMatrix() {
+             const TT = Math.cos(this.alpha),
+               wT = Math.sin(this.alpha),
+               NT = Math.cos(this.beta);
+             let dT = Math.sin(this.beta);
+             0 === dT && (dT = 1e-4), 0 === this.radius && (this.radius = 1e-4);
+             const yT = this._getTargetPosition();
+             if (this._computationVector.VdT(this.radius * TT * dT, this.radius * NT, this.radius * wT * dT), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || YT.p.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationV … [truncated]
+               const TT = this.dTT().collisionCoordinator;
+               this._collider || (this._collider = TT.createCollider()), this._collider._radius = this.collisionRadius, this._newPosition.subtractToRef(this._position, this._collisionVelocity), this._collisionTriggered = !0, TT.getNewPosition(this._position, this._collisionVelocit … [truncated]
+             } else {
+               this._position.I9(this._newPosition);
+               let TT = this.upVector;
+               this.allowUpsideDown && dT < 0 && (TT = TT.AW()), this._computeViewMatrix(this._position, yT, TT), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3621-L3672` → after: `L3836-L3860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3836-L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3836-L3860) · [Before (L3621-L3672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3621-L3672)

```diff
-           resolve(xx) {
-             nx(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(xx), this.unregisterAndCleanUp()
-           }
-           reject(xx) {
-             nx(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(xx), this.unregisterAndCleanUp()
-           }
-           unregisterAndCleanUp() {
-             this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
-           }
-         }
-         const fr = new Xx(2e3, 1e4);
-         async function cr(xx, Ex, Hx) {
-           const Kx = XE(xx);
-           tx(xx, Ex, xH);
-           const rx = Hr(Kx, Hx);
-           return new hr(Kx, "signInViaPopup", Ex, rx).executeNotNull()
- ... (36 more removed lines; see GitHub link above)
+           zoomOn(TT) {
+             let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+             TT = TT || this.dTT().meshes;
+             const NT = VT.e.MinMax(TT);
+             let dT = this._calculateLowerRadiusFromModelBoundingSphere(NT.min, NT.max);
+             if (dT = Math.max(Math.min(dT, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = dT * this.zoomOnFactor, this.mode === DT.b.ORTHOGRAPHIC_CAMERA) {
+               const TT = this.dTT().bS().getAspectRatio(this),
+                 wT = dT * this.zoomOnFactor / 2;
+               this.orthoLeft = -wT * TT, this.orthoRight = wT * TT, this.orthoBottom = -wT, this.orthoTop = wT
+             }
+             this.focusOn({
+               min: NT.min,
+               max: NT.max,
+               distance: dT
+             }, wT)
+           }
+ ... (9 more added lines; see GitHub link above)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3674-L3675` → after: `L3862-L4331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3862-L4331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3862-L4331) · [Before (L3674-L3675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3674-L3675)

```diff
-           cleanUp() {
-             this.authWindow && this.authWindow.close(), this.pollId && window.clearTimeout(this.pollId), this.authWindow = null, this.pollId = null, hr.currentPopupAction = null
+           createRigCamera(wT, NT) {
+             let dT = 0;
+             switch (this.cameraRigMode) {
+               case DT.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
+               case DT.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
+               case DT.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
+               case DT.b.RIG_MODE_STEREOSCOPIC_INTERLACED:
+               case DT.b.RIG_MODE_VR:
+                 dT = this._cameraRigParams.stereoHalfAngle * (0 === NT ? 1 : -1);
+                 break;
+               case DT.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
+                 dT = this._cameraRigParams.stereoHalfAngle * (0 === NT ? -1 : 1)
+             }
+             const yT = new TT(wT, this.alpha + dT, this.beta, this.radius, this.Nm, this.dTT());
+             return yT._cameraRigParams = {}, yT.isRigCamera = !0, yT.rigParent = this, yT.upVector = this.upVector, yT.mode = this.mode, yT.orthoLeft = this.orthoLeft, yT.orthoRight = this.orthoRight, yT.orthoBottom = this.orthoBottom, yT.orthoTop = this.orthoTop, yT
+           }
+ ... (454 more added lines; see GitHub link above)
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3692-L3707` → after: `L4334-L4415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R4334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L4334-L4415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L4334-L4415) · [Before (L3692-L3707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3692-L3707)

```diff
-             super(xx, ["signInViaRedirect", "linkViaRedirect", "reauthViaRedirect", "unknown"], Ex, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.eventId = null
-           }
-           async execute() {
-             let xx = Zr.get(this.auth._key());
-             if (!xx) {
-               try {
-                 const Ex = await async function(xx, Ex) {
-                   const Hx = Gr(Ex),
-                     Kx = dr(xx);
-                   if (!await Kx._isAvailable()) return !1;
-                   const rx = "true" === await Kx._get(Hx);
-                   return await Kx._remove(Hx), rx
-                 }(this.resolver, this.auth) ? await super.execute() : null;
-                 xx = () => Promise.resolve(Ex)
-               } catch (Ex) {
-                 xx = () => Promise.reject(Ex)
+             let NT, yT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+               rT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+               YT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+               oT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+               hT = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
+               DT = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 5,
+               MT = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+               uT = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
+               fT = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+               kT = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : .8,
+               XT = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 0,
+               UT = arguments.length > 13 ? arguments[13] : void 0,
+               pT = arguments.length > 14 ? arguments[14] : void 0;
+             super(wT), this._delayedOnLoad = (0, dT.k)(this, lT), this.onLoadObservable = new VT.e, this.url = (0, dT.k)(this, bT, void 0), this.boundingBoxPosition = ((0, dT.k)(this, gT), (0, dT.k)(this, eT, xT.p.Zero())), this._boundingBoxSize = (0, dT.k)(this, LT), this._rotat … [truncated]
+               let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+               this._loadFile(TT, (TT => {
+ ... (66 more added lines; see GitHub link above)
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3709` → after: `L4417-L4443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R4417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L4417-L4443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L4417-L4443) · [Before (L3709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3709)

```diff
-               Zr.set(this.auth._key(), xx)
+               return this._internalTexturesCache.push(DT), DT
+             }), this.name = TT, this.url = TT, this._noMipmap = rT, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = xT.c.Identity(), this.coordinatesMode = GT.f.CUBIC_MODE;
+             let nT = null;
+             null === yT || Array.isArray(yT) ? (this._noMipmap = rT, this._format = DT, this._createPolynomials = fT, NT = yT, this._loaderOptions = UT, this._useSRGBBuffer = pT, this._lodScale = kT, this._lodOffset = XT) : (NT = yT.extensions ?? null, this._noMipmap = yT.noMipma … [truncated]
+           }
+           getClassName() {
+             return "CubeTexture"
+           }
+           updateURL(TT) {
+             let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+               NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+               dT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+               yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+               rT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+               xT = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+               YT = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+ ... (11 more added lines; see GitHub link above)
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3711-L3795` → after: `L4445-L4479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R4445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L4445-L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L4445-L4479) · [Before (L3711-L3795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3711-L3795)

```diff
-             return this.bypassAuthState || Zr.set(this.auth._key(), (() => Promise.resolve(null))), xx()
-           }
-           async onAuthEvent(xx) {
-             if ("signInViaRedirect" === xx.type) return super.onAuthEvent(xx);
-             if ("unknown" !== xx.type) {
-               if (xx.eventId) {
-                 const Ex = await this.auth._redirectUserForId(xx.eventId);
-                 if (Ex) return this.user = Ex, super.onAuthEvent(xx);
-                 this.resolve(null)
-               }
-             } else this.resolve(null)
-           }
-           async onExecution() {}
-           cleanUp() {}
-         }
-         async function Yr(xx, Ex) {
- ... (69 more removed lines; see GitHub link above)
+             this._buffer = GT, xT ? (this.delayLoadState = 4, this._delayedOnLoad = NT, this._delayedOnError = yT) : this._loadTexture(NT, yT)
+           }
+           delayLoad(TT) {
+             4 === this.delayLoadState && (TT && (this._forcedExtension = TT), this.delayLoadState = 1, this._loadTexture(this._delayedOnLoad, this._delayedOnError))
+           }
+           getReflectionTextureMatrix() {
+             return this._textureMatrix
+           }
+           setReflectionTextureMatrix(TT) {
+             if (TT.updateFlag === this._textureMatrix.updateFlag) return;
+             if (TT.isIdentity() !== this._textureMatrix.isIdentity() && this.dTT()?.markAllMaterialsAsDirty(1, (TT => -1 !== TT.getActiveTextures().indexOf(this))), this._textureMatrix = TT, !this.dTT()?.useRightHandedSystem) return;
+             const wT = xT.j.sE[0],
+               NT = xT.j.Quaternion[0],
+               dT = xT.j.sE[1];
+             this._textureMatrix.decompose(wT, NT, dT), NT.z *= -1, NT.w *= -1, xT.c.ComposeToRef(wT, NT, dT, this._textureMatrixRefraction)
+           }
+ ... (19 more added lines; see GitHub link above)
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3797-L3811` → after: `L4481-L4510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R4481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L4481-L4510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L4481-L4510) · [Before (L3797-L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3797-L3811)

```diff
-           onEvent(xx) {
-             if (this.hasEventBeenHandled(xx)) return !1;
-             let Ex = !1;
-             return this.consumers.forEach((Hx => {
-               this.isEventForConsumer(xx, Hx) && (Ex = !0, this.sendToConsumer(xx, Hx), this.saveEventToCache(xx))
-             })), this.hasHandledPotentialRedirect || ! function(xx) {
-               switch (xx.type) {
-                 case "signInViaRedirect":
-                 case "linkViaRedirect":
-                 case "reauthViaRedirect":
-                   return !0;
-                 case "unknown":
-                   return wr(xx);
-                 default:
-                   return !1
+           clone() {
+             let wT = 0;
+             const NT = this.irradianceTexture,
+               dT = hT.b.Clone((() => {
+                 const NT = new TT(this.url, this.dTT() || this._getEngine(), this._extensions, this._noMipmap, this._files);
+                 return wT = NT.uniqueId, NT
+               }), this);
+             return dT.uniqueId = wT, NT && !this.irradianceTexture && (this.irradianceTexture = NT), dT
+           }
+         }, (() => {
+           const rT = "function" === typeof Symbol && Symbol.metadata ? Object.create(UT[Symbol.metadata] ?? null) : void 0;
+           wT = [(0, yT.J)()], NT = [(0, yT.G)()], oT = [(0, yT.G)()], DT = [(0, yT.J)("rotationY")], MT = [(0, yT.J)("files")], uT = [(0, yT.J)("forcedExtension")], fT = [(0, yT.J)("extensions")], kT = [(0, yT.u)("textureMatrix")], XT = [(0, yT.u)("textureMatrixRefraction")], (0, … [truncated]
+             kind: "getter",
+             name: "boundingBoxSize",
+             static: !1,
+             private: !1,
+ ... (14 more added lines; see GitHub link above)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3813-L3900` → after: `L4512-L4523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R4512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L4512-L4523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L4512-L4523) · [Before (L3813-L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3813-L3900)

```diff
-             }(xx) || (this.hasHandledPotentialRedirect = !0, Ex || (this.queuedRedirectEvent = xx, Ex = !0)), Ex
-           }
-           sendToConsumer(xx, Ex) {
-             var Hx;
-             if (xx.error && !wr(xx)) {
-               const Kx = (null === (Hx = xx.error.code) || void 0 === Hx ? void 0 : Hx.split("auth/")[1]) || "internal-error";
-               Ex.onError(ax(this.auth, Kx))
-             } else Ex.onAuthEvent(xx)
-           }
-           isEventForConsumer(xx, Ex) {
-             const Hx = null === Ex.eventId || !!xx.eventId && xx.eventId === Ex.eventId;
-             return Ex.filter.includes(xx.type) && Hx
-           }
-           hasEventBeenHandled(xx) {
-             return Date.now() - this.lastProcessedEventTime >= 6e5 && this.cachedEventUids.clear(), this.cachedEventUids.has(nr(xx))
-           }
- ... (72 more removed lines; see GitHub link above)
+             },
+             metadata: rT
+           }, null, lT), (0, dT.h)(null, null, wT, {
+             kind: "field",
+             name: "url",
+             static: !1,
+             private: !1,
+             access: {
+               has: TT => "url" in TT,
+               get: TT => TT.url,
+               set: (TT, wT) => {
+                 TT.url = wT
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3902-L3910` → after: `L4525-L4536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R4525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L4525-L4536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L4525-L4536) · [Before (L3902-L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3902-L3910)

```diff
-               if (null === (rx = null === (Kx = bK().gapi) || void 0 === Kx ? void 0 : Kx.iframes) || void 0 === rx ? void 0 : rx.Iframe) Ex(gapi.iframes.getContext());
-               else {
-                 if (!(null === (vx = bK().gapi) || void 0 === vx ? void 0 : vx.load)) {
-                   const Ex = QE("iframefcb");
-                   return bK()[Ex] = () => {
-                     gapi.load ? Bx() : Hx(ax(xx, "network-request-failed"))
-                   }, bE(`https://apis.google.com/js/api.js?onload=${Ex}`).catch((xx => Hx(xx)))
-                 }
-                 Bx()
+             },
+             metadata: rT
+           }, bT, gT), (0, dT.h)(null, null, NT, {
+             kind: "field",
+             name: "boundingBoxPosition",
+             static: !1,
+             private: !1,
+             access: {
+               has: TT => "boundingBoxPosition" in TT,
+               get: TT => TT.boundingBoxPosition,
+               set: (TT, wT) => {
+                 TT.boundingBoxPosition = wT
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3925-L3941` → after: `L4539-L4550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R4539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L4539-L4550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L4539-L4550) · [Before (L3925-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3925-L3941)

```diff
-             "aria-hidden": "true",
-             tabindex: "-1"
-           },
-           kr = new Map([
-             ["identitytoolkit.googleapis.com", "p"],
-             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
-             ["test-identitytoolkit.sandbox.googleapis.com", "t"]
-           ]);
- 
-         function Mr(xx) {
-           const Ex = xx.config;
-           bx(Ex.authDomain, xx, "auth-domain-config-required");
-           const Hx = Ex.emulator ? qx(Ex, "emulator/auth/iframe") : `https://${xx.config.authDomain}/__/auth/iframe`,
-             vx = {
-               apiKey: Ex.apiKey,
-               appName: xx.name,
- ... (1 more removed lines; see GitHub link above)
+             metadata: rT
+           }, eT, LT), (0, dT.h)(null, null, MT, {
+             kind: "field",
+             name: "_files",
+             static: !1,
+             private: !1,
+             access: {
+               has: TT => "_files" in TT,
+               get: TT => TT._files,
+               set: (TT, wT) => {
+                 TT._files = wT
+               }
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3943-L4026` → after: `L4552-L4818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R4552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L4552-L4818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L4552-L4818) · [Before (L3943-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3943-L4026)

```diff
-             Bx = kr.get(xx.config.apiHost);
-           Bx && (vx.eid = Bx);
-           const ox = xx._getFrameworks();
-           return ox.length && (vx.fw = ox.join(",")), `${Hx}?${(0,Kx.db)(vx).slice(1)}`
-         }
-         const Jr = {
-           location: "yes",
-           resizable: "yes",
-           statusbar: "yes",
-           toolbar: "no"
-         };
-         class er {
-           constructor(xx) {
-             this.window = xx, this.associatedEvent = null
-           }
-           close() {
- ... (68 more removed lines; see GitHub link above)
+             metadata: rT
+           }, ET, iT), (0, dT.h)(null, null, uT, {
+             kind: "field",
+             name: "_forcedExtension",
+             static: !1,
+             private: !1,
+             access: {
+               has: TT => "_forcedExtension" in TT,
+               get: TT => TT._forcedExtension,
+               set: (TT, wT) => {
+                 TT._forcedExtension = wT
+               }
+             },
+             metadata: rT
+           }, cT, KT), (0, dT.h)(null, null, fT, {
+             kind: "field",
+ ... (251 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/313.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/313.js` (90 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207)

#### 1. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L4)

```diff
-   42067: (xx, Ex, Hx) => {
+   41460: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L96-L801` → after: `L9-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L9-L181) · [Before (L96-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L96-L801)

```diff
-       ib: () => NE,
-       ic: () => dx,
-       id: () => Rx,
-       ie: () => aH,
-       if: () => nH,
-       ig: () => ZH,
-       jf: () => QH,
-       kb: () => CE,
-       kd: () => gx,
-       ke: () => eH,
-       kf: () => vK,
-       lb: () => Wx,
-       lc: () => Gx,
-       m: () => lx,
-       mf: () => xK,
-       ne: () => PH,
- ... (690 more removed lines; see GitHub link above)
+       j: () => GT
+     });
+     var dT = NT(41230),
+       yT = NT(41165),
+       rT = NT(41374),
+       xT = NT(41263);
+     class YT {
+       get K3() {
+         return this._isDisposed
+       }
+       constructor(TT, wT, NT) {
+         let yT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           rT = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           YT = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           GT = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+           oT = arguments.length > 7 ? arguments[7] : void 0,
+ ... (157 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L803-L804` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L183) · [Before (L803-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L803-L804)

```diff
-     function fH(xx, Ex, Hx, Kx, rx) {
-       var vx, Bx, ox, fx, cx, Tx, px, hx, Px, Zx, jx, Yx, Sx, dx, Gx, ux, ax, Rx, tx, Ax, bx, Qx, nx, wx, Dx;
+     function oT(TT) {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L806-L855` → after: `L185-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L185-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L185-L202) · [Before (L806-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L806-L855)

```diff
-         case 32:
-           return 4 === Kx && (null === (vx = rx.tickEnd) || void 0 === vx || vx.call(rx, SE.zp(Ex, Hx)), !0);
-         case 33:
-           return 12 === Kx && (null === (Bx = rx.entitySpawned) || void 0 === Bx || Bx.call(rx, dE.serverId(Ex, Hx), dE.index(Ex, Hx), dE.kind(Ex, Hx)), !0);
-         case 34:
-           return 12 === Kx && (null === (ox = rx.entityDespawned) || void 0 === ox || ox.call(rx, dE.serverId(Ex, Hx), dE.index(Ex, Hx), dE.kind(Ex, Hx)), !0);
-         case 39:
-           return !(Kx < 20) && (null === (fx = rx.changeBlockFail) || void 0 === fx || fx.call(rx, GE.pos(Ex, Hx, 0), GE.pos(Ex, Hx, 1), GE.pos(Ex, Hx, 2), GE.actual(Ex, Hx), GE.dataLen(Ex, Hx), Hx + 20, Kx - 20), !0);
-         case 46:
-           return 0 === Kx && (null === (cx = rx.changeBlockFailEnd) || void 0 === cx || cx.call(rx), !0);
-         case 48:
-           return 20 === Kx && (null === (Tx = rx.inventoryEvent) || void 0 === Tx || Tx.call(rx, uE.what(Ex, Hx), uE.value(Ex, Hx), uE.pos(Ex, Hx, 0), uE.pos(Ex, Hx, 1), uE.pos(Ex, Hx, 2), uE.block(Ex, Hx)), !0);
-         case 49:
-           return 4 === Kx && (null === (px = rx.heldItemChanged) || void 0 === px || px.call(rx, aE.item(Ex, Hx), aE.slot(Ex, Hx)), !0);
-         case 50:
-           return 16 === Kx && (null === (hx = rx.shotDamage) || void 0 === hx || hx.call(rx, RE.target(Ex, Hx), RE.damage(Ex, Hx), RE.distance(Ex, Hx), RE.crit(Ex, Hx)), !0);
- ... (34 more removed lines; see GitHub link above)
+         case GT.UVKind:
+         case GT.UV2Kind:
+         case GT.UV3Kind:
+         case GT.UV4Kind:
+         case GT.UV5Kind:
+         case GT.UV6Kind:
+           return 2;
+         case GT.NormalKind:
+         case GT.PositionKind:
+           return 3;
+         case GT.ColorKind:
+         case GT.ColorInstanceKind:
+         case GT.MatricesIndicesKind:
+         case GT.MatricesIndicesExtraKind:
+         case GT.MatricesWeightsKind:
+         case GT.MatricesWeightsExtraKind:
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L857` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L204) · [Before (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L857)

```diff
-           return !1
+           throw new Error("Invalid kind '" + TT + "'")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L917` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L209) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L917)

```diff
-       return TH.buffer !== xx.buffer && (TH = new Uint8Array(xx.buffer)), TH
+       return TT instanceof Int8Array ? GT.BYTE : TT instanceof Uint8Array ? GT.UNSIGNED_BYTE : TT instanceof Int16Array ? GT.SHORT : TT instanceof Uint16Array ? GT.UNSIGNED_SHORT : TT instanceof Int32Array ? GT.INT : TT instanceof Uint32Array ? GT.UNSIGNED_INT : GT.FLOAT
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L920-L923` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L212-L213) · [Before (L920-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L920-L923)

```diff
-     function hH(xx, Ex, Hx) {
-       const Kx = xx.Up(66, Ex, 4);
-       if (Kx < 0) return !1;
-       return xx.view.setUint8(Kx + 0, Hx), !0
+     function hT(TT) {
+       return (0, rT.j)(TT)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L926-L929` → after: `L216-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L216-L219) · [Before (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L926-L929)

```diff
-     function PH(xx, Ex, Hx) {
-       const Kx = xx.Up(67, Ex, 4);
-       if (Kx < 0) return !1;
-       return xx.view.setUint32(Kx + 0, Hx, !0), !0
+     function mT(TT, wT, NT, dT, yT, xT, YT, GT) {
+       (0, rT.d)(TT, wT, NT, dT, yT, xT, YT, ((TT, wT) => {
+         for (let NT = 0; NT < dT; NT++) GT(TT[NT], wT + NT)
+       }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L932-L935` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L222-L223) · [Before (L932-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L932-L935)

```diff
-     function ZH(xx, Ex, Hx) {
-       const Kx = xx.Up(68, Ex, 4);
-       if (Kx < 0) return !1;
-       return xx.view.setUint8(Kx + 0, Hx), !0
+     function WT(TT, wT, NT, dT, yT, xT, YT, GT) {
+       return (0, rT.i)(TT, wT, NT, dT, yT, xT, YT, GT)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L938-L942` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L228-L229) · [Before (L938-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L938-L942)

```diff
-     function jH(xx, Ex, Hx, Kx) {
-       const rx = xx.Up(69, Ex, 4 + Kx.length);
-       if (rx < 0) return !1;
-       const vx = xx.view;
-       return vx.setUint8(rx + 0, Hx), pH(vx).set(Kx, vx.byteOffset + rx + 4), !0
+     function FT() {
+       BT || (BT = !0, GT.DeduceStride = oT, GT.GetDataType = VT, GT.GetTypeByteLength = hT, GT.ForEach = mT, GT.GetFloatData = WT)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L945-L949` → after: `L244-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L244-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L244-L272) · [Before (L945-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L945-L949)

```diff
-     function YH(xx, Ex, Hx, Kx, rx) {
-       const vx = xx.Up(128, Ex, 4 + rx.length);
-       if (vx < 0) return !1;
-       const Bx = xx.view;
-       return Bx.setUint8(vx + 0, Hx), Bx.setUint16(vx + 2, Kx, !0), pH(Bx).set(rx, Bx.byteOffset + vx + 4), !0
+     function rT(TT, wT, NT, dT) {
+       switch (wT) {
+         case 5120: {
+           let wT = TT.getInt8(NT);
+           return dT && (wT = Math.max(wT / 127, -1)), wT
+         }
+         case 5121: {
+           let wT = TT.getUint8(NT);
+           return dT && (wT /= 255), wT
+         }
+         case 5122: {
+           let wT = TT.getInt16(NT, !0);
+           return dT && (wT = Math.max(wT / 32767, -1)), wT
+         }
+         case 5123: {
+           let wT = TT.getUint16(NT, !0);
+ ... (13 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L952-L955` → after: `L275-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L275-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L275-L303) · [Before (L952-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L952-L955)

```diff
-     function SH(xx, Ex, Hx) {
-       const Kx = xx.Up(131, Ex, 4);
-       if (Kx < 0) return !1;
-       return xx.view.setInt32(Kx + 0, Hx, !0), !0
+     function xT(TT, wT, NT, dT, rT) {
+       switch (wT) {
+         case 5120:
+           dT && (rT = Math.round(127 * rT)), TT.setInt8(NT, rT);
+           break;
+         case 5121:
+           dT && (rT = Math.round(255 * rT)), TT.setUint8(NT, rT);
+           break;
+         case 5122:
+           dT && (rT = Math.round(32767 * rT)), TT.setInt16(NT, rT, !0);
+           break;
+         case 5123:
+           dT && (rT = Math.round(65535 * rT)), TT.setUint16(NT, rT, !0);
+           break;
+         case 5131:
+           TT.setUint16(NT, (0, yT.j)(rT), !0);
+ ... (13 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L958-L961` → after: `L306-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L306-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L306-L321) · [Before (L958-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L958-L961)

```diff
-     function dH(xx, Ex, Hx) {
-       const Kx = xx.Up(132, Ex, 4);
-       if (Kx < 0) return !1;
-       return xx.view.setUint32(Kx + 0, Hx, !0), !0
+     function YT(TT) {
+       switch (TT) {
+         case 5120:
+         case 5121:
+           return 1;
+         case 5122:
+         case 5123:
+         case 5131:
+           return 2;
+         case 5124:
+         case 5125:
+         case 5126:
+           return 4;
+         default:
+           throw new Error(`Invalid type '${TT}'`)
+       }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L964-L967` → after: `L324-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L324-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L324-L345) · [Before (L964-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L964-L967)

```diff
-     function GH(xx, Ex, Hx) {
-       const Kx = xx.Up(133, Ex, 4);
-       if (Kx < 0) return !1;
-       return xx.view.setUint32(Kx + 0, Hx, !0), !0
+     function GT(TT, wT, NT, dT, yT, GT, oT, VT) {
+       const hT = new Array(dT),
+         mT = new Array(dT);
+       if (TT instanceof Array) {
+         let yT = wT / 4;
+         const rT = NT / 4;
+         for (let wT = 0; wT < GT; wT += dT) {
+           for (let wT = 0; wT < dT; wT++) hT[wT] = mT[wT] = TT[yT + wT];
+           VT(mT, wT);
+           for (let wT = 0; wT < dT; wT++) hT[wT] !== mT[wT] && (TT[yT + wT] = mT[wT]);
+           yT += rT
+         }
+       } else {
+         const WT = ArrayBuffer.isView(TT) ? new DataView(TT.buffer, TT.byteOffset, TT.byteLength) : new DataView(TT),
+           BT = YT(yT);
+         for (let TT = 0; TT < GT; TT += dT) {
+ ... (6 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L970-L973` → after: `L348-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L348-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L348-L368) · [Before (L970-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L970-L973)

```diff
-     function uH(xx, Ex, Hx) {
-       const Kx = xx.Up(144, Ex, 4);
-       if (Kx < 0) return !1;
-       return xx.view.setUint8(Kx + 0, Hx), !0
+     function oT(TT, wT, NT, yT, rT, xT, oT, VT) {
+       const hT = wT * YT(NT),
+         mT = oT * wT;
+       if (5126 !== NT || rT !== hT) {
+         const dT = new Float32Array(mT);
+         return GT(TT, yT, rT, wT, NT, mT, xT, ((TT, NT) => {
+           for (let yT = 0; yT < wT; yT++) dT[NT + yT] = TT[yT]
+         })), dT
+       }
+       if (!(TT instanceof Array || TT instanceof Float32Array) || 0 !== yT || TT.length !== mT) {
+         if (TT instanceof Array) {
+           const wT = yT / 4;
+           return TT.slice(wT, wT + mT)
+         }
+         if (ArrayBuffer.isView(TT)) {
+           const wT = TT.byteOffset + yT;
+ ... (5 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L976-L980` → after: `L371-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L371-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L371-L422) · [Before (L976-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L976-L980)

```diff
-     function aH(xx, Ex, Hx, Kx, rx) {
-       const vx = xx.Up(145, Ex, 12);
-       if (vx < 0) return !1;
-       const Bx = xx.view;
-       return Bx.setInt32(vx + 0, Hx, !0), Bx.setInt32(vx + 4, Kx, !0), Bx.setInt32(vx + 8, rx, !0), !0
+     function VT(TT, wT, NT, yT, rT, xT, oT) {
+       const VT = YT(NT),
+         hT = function(TT) {
+           switch (TT) {
+             case 5120:
+               return Int8Array;
+             case 5121:
+               return Uint8Array;
+             case 5122:
+               return Int16Array;
+             case 5123:
+             case 5131:
+               return Uint16Array;
+             case 5124:
+               return Int32Array;
+             case 5125:
+ ... (36 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L983-L987` → after: `L425-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L425-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L425-L443) · [Before (L983-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L983-L987)

```diff
-     function RH(xx, Ex, Hx, Kx) {
-       const rx = xx.Up(256, Ex, 4 + Kx.length);
-       if (rx < 0) return !1;
-       const vx = xx.view;
-       return vx.setUint16(rx + 0, Hx, !0), pH(vx).set(Kx, vx.byteOffset + rx + 4), !0
+     function hT(TT, wT, NT, yT, rT, xT, oT, VT) {
+       const hT = wT * YT(NT),
+         mT = oT * wT;
+       if (VT.length !== mT) throw new Error("Output length is not valid");
+       if (5126 === NT && rT === hT)
+         if (TT instanceof Array) {
+           const wT = yT / 4;
+           VT.set(TT, wT)
+         } else if (ArrayBuffer.isView(TT)) {
+         const wT = TT.byteOffset + yT;
+         if (0 !== (3 & wT)) return dT.b.Warn("Float array must be aligned to 4-bytes border"), void VT.set(new Float32Array(TT.buffer.slice(wT, wT + mT * Float32Array.BYTES_PER_ELEMENT)));
+         const NT = new Float32Array(TT.buffer, wT, mT);
+         VT.set(NT)
+       } else {
+         const wT = new Float32Array(TT, yT, mT);
+         VT.set(wT)
+ ... (3 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L990-L993` → after: `L446-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L446-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L446-L450) · [Before (L990-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L990-L993)

```diff
-     function tH(xx, Ex, Hx) {
-       const Kx = xx.Up(258, Ex, 4);
-       if (Kx < 0) return !1;
-       return xx.view.setUint8(Kx + 0, Hx), !0
+     function mT(TT) {
+       const wT = TT.buffer;
+       if (wT instanceof ArrayBuffer) return TT;
+       const NT = new ArrayBuffer(TT.byteLength);
+       return new Uint8Array(NT).set(new Uint8Array(wT, TT.byteOffset, TT.byteLength)), NT
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L995-L1003` → after: `L452-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L452-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L452-L463) · [Before (L995-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L995-L1003)

```diff
- 
-     function AH(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
-       const cx = xx.Up(320, Ex, 48 + fx.length);
-       if (cx < 0) return !1;
-       const Tx = xx.view;
-       Tx.setUint32(cx + 0, Hx, !0), Tx.setUint16(cx + 4, Kx, !0), Tx.setUint16(cx + 6, rx, !0), Tx.setUint32(cx + 8, vx, !0);
-       for (let px = 0; px < 3; px++) Tx.setFloat64(cx + 12 + 8 * px, Bx[px], !0);
-       for (let px = 0; px < 3; px++) Tx.setFloat32(cx + 36 + 4 * px, ox[px], !0);
-       return pH(Tx).set(fx, Tx.byteOffset + cx + 48), !0
+   },
+   41230: (TT, wT, NT) => {
+     NT.d(wT, {
+       e: () => dT
+     });
+     class dT {
+       get underlyingResource() {
+         return null
+       }
+       constructor() {
+         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = dT._Counter++
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1005-L1013` → after: `L465-L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L465-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L465-L1166) · [Before (L1005-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1005-L1013)

```diff
- 
-     function bH(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
-       const cx = xx.Up(321, Ex, 48 + fx.length);
-       if (cx < 0) return !1;
-       const Tx = xx.view;
-       Tx.setUint32(cx + 0, Hx, !0), Tx.setInt32(cx + 4, Kx, !0), Tx.setUint16(cx + 8, rx, !0), Tx.setUint16(cx + 10, vx, !0);
-       for (let px = 0; px < 3; px++) Tx.setFloat64(cx + 12 + 8 * px, Bx[px], !0);
-       for (let px = 0; px < 3; px++) Tx.setFloat32(cx + 36 + 4 * px, ox[px], !0);
-       return pH(Tx).set(fx, Tx.byteOffset + cx + 48), !0
+     dT._Counter = 0
+   },
+   41540: (TT, wT, NT) => {
+     NT.d(wT, {
+       b: () => FT
+     });
+     var dT = NT(41319),
+       yT = NT(41323),
+       rT = NT(41430),
+       xT = NT(41143),
+       YT = NT(41278),
+       GT = NT(41544),
+       oT = NT(41165),
+       VT = NT(41188),
+       hT = NT(41548),
+       mT = NT(41515),
+ ... (686 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1015-L1023` → after: `L1168-L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1168-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L1168-L1222) · [Before (L1015-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1015-L1023)

```diff
- 
-     function QH(xx, Ex, Hx, Kx, rx, vx, Bx) {
-       const ox = xx.Up(322, Ex, 44 + Bx.length);
-       if (ox < 0) return !1;
-       const fx = xx.view;
-       fx.setUint32(ox + 0, Hx, !0), fx.setUint32(ox + 4, Kx, !0);
-       for (let cx = 0; cx < 3; cx++) fx.setFloat64(ox + 8 + 8 * cx, rx[cx], !0);
-       for (let cx = 0; cx < 3; cx++) fx.setFloat32(ox + 32 + 4 * cx, vx[cx], !0);
-       return pH(fx).set(Bx, fx.byteOffset + ox + 44), !0
+   },
+   41560: (TT, wT, NT) => {
+     NT.d(wT, {
+       d: () => yT
+     });
+     var dT = NT(41278);
+     class yT {
+       constructor(TT, wT, NT) {
+         this._cameraPosition = wT, this._behavior = NT, this.activeInput = !1, this.speed = 1, this.iyT = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia =  … [truncated]
+       }
+       computeCurrentFrameDeltas() {
+         const TT = this._scene.bS().getDeltaTime(),
+           wT = this._getEffectiveDeltaMs(TT);
+         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
+         this.panDeltaCurrentFrame.I3(0), this.rotationDeltaCurrentFrame.I3(0), this.zoomDeltaCurrentFrame = 0;
+         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.VdT(this._calculateCurrentVelocity(this._p … [truncated]
+ ... (39 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1025-L1029` → after: `L1224-L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1224-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L1224-L1336) · [Before (L1025-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1025-L1029)

```diff
- 
-     function nH(xx, Ex, Hx) {
-       const Kx = xx.Up(323, Ex, 4);
-       if (Kx < 0) return !1;
-       return xx.view.setUint32(Kx + 0, Hx, !0), !0
+   },
+   41562: (TT, wT, NT) => {
+     NT.d(wT, {
+       b: () => dT
+     });
+     class dT {
+       constructor(TT, wT) {
+         this.inputMap = [], this.handlers = TT, this._createDefaultEntries = wT, this.resetInputMap()
+       }
+       resolveInteraction(TT, wT) {
+         for (const NT of this.inputMap)
+           if (NT.source === TT && this._entryMatches(NT, wT)) return NT;
+         return null
+       }
+       resetInputMap() {
+         this.inputMap = this._createDefaultEntries?.() ?? []
+ ... (97 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1031-L1038` → after: `L1338-L1379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1338-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L1338-L1379) · [Before (L1031-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1031-L1038)

```diff
- 
-     function wH(xx, Ex, Hx, Kx, rx, vx) {
-       const Bx = xx.Up(324, Ex, 32 + vx.length);
-       if (Bx < 0) return !1;
-       const ox = xx.view;
-       ox.setUint32(Bx + 0, Hx, !0), ox.setUint32(Bx + 4, Kx, !0);
-       for (let fx = 0; fx < 3; fx++) ox.setFloat64(Bx + 8 + 8 * fx, rx[fx], !0);
-       return pH(ox).set(vx, ox.byteOffset + Bx + 32), !0
+   },
+   41537: (TT, wT, NT) => {
+     NT.d(wT, {
+       d: () => BT
+     });
+     var dT = NT(41319),
+       yT = NT(41323),
+       rT = NT(41540),
+       xT = NT(41278),
+       YT = NT(41284),
+       GT = NT(41553),
+       oT = NT(41560),
+       VT = NT(41562);
+     class hT extends oT.d {
+       constructor(TT, wT, NT) {
+         super(TT, wT, NT), this.input = new VT.b({
+ ... (26 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1040-L1042` → after: `L1381-L1601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1381-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L1381-L1601) · [Before (L1040-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1040-L1042)

```diff
- 
-     function DH(xx, Ex) {
-       return !(xx.Up(325, Ex, 0) < 0)
+     const mT = xT.c.Zero(),
+       WT = xT.d.Identity();
+     let BT = (() => {
+       var TT;
+       let wT, NT, oT, VT, BT = rT.b,
+         FT = [],
+         RT = [],
+         ST = [],
+         AT = [],
+         DT = [],
+         MT = [],
+         uT = [],
+         fT = [];
+       return TT = class extends BT {
+         get inertia() {
+           return this._targetInertia
+ ... (205 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1044-L1049` → after: `L1603-L1667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1603-L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L1603-L1667) · [Before (L1044-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1044-L1049)

```diff
- 
-     function FH(xx, Ex, Hx, Kx, rx, vx) {
-       const Bx = xx.Up(384, Ex, 16);
-       if (Bx < 0) return !1;
-       const ox = xx.view;
-       return ox.setUint32(Bx + 0, Hx, !0), ox.setUint32(Bx + 4, Kx, !0), ox.setFloat32(Bx + 8, rx, !0), ox.setFloat32(Bx + 12, vx, !0), !0
+   },
+   41452: (TT, wT, NT) => {
+     NT.d(wT, {
+       b: () => rT
+     });
+     var dT = NT(41278),
+       yT = NT(41460);
+     class rT {
+       constructor() {
+         this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this … [truncated]
+       }
+       getNormal() {
+         let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (!this.pickedMesh || wT && !this.pickedMesh.isVerticesDataPresent(yT.j.NormalKind)) return null;
+         let NT, rT = this.pickedMesh.jyT();
+ ... (49 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1051-L1058` → after: `L1669-L1802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1669-L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L1669-L1802) · [Before (L1051-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1051-L1058)

```diff
- 
-     function XH(xx, Ex, Hx, Kx, rx, vx, Bx) {
-       const ox = xx.Up(385, Ex, 36 + Bx.length);
-       if (ox < 0) return !1;
-       const fx = xx.view;
-       fx.setUint32(ox + 0, Hx, !0), fx.setUint32(ox + 4, Kx, !0);
-       for (let cx = 0; cx < 3; cx++) fx.setFloat64(ox + 8 + 8 * cx, rx[cx], !0);
-       return fx.setUint32(ox + 32, vx, !0), pH(fx).set(Bx, fx.byteOffset + ox + 36), !0
+   },
+   41736: (TT, wT, NT) => {
+     NT.d(wT, {
+       c: () => dT
+     });
+     let dT = !1
+   },
+   41619: (TT, wT, NT) => {
+     NT.d(wT, {
+       b: () => xT
+     });
+     var dT = NT(41291),
+       yT = NT(41278),
+       rT = NT(41284);
+     class xT {
+       constructor(TT, wT, NT) {
+ ... (118 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1060-L1068` → after: `L1804-L1870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1804-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L1804-L1870) · [Before (L1060-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1060-L1068)

```diff
- 
-     function qH(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
-       const cx = xx.Up(386, Ex, 56 + fx.length);
-       if (cx < 0) return !1;
-       const Tx = xx.view;
-       Tx.setUint32(cx + 0, Hx, !0), Tx.setUint8(cx + 4, Kx);
-       for (let px = 0; px < 4; px++) Tx.setFloat32(cx + 8 + 4 * px, rx[px], !0);
-       for (let px = 0; px < 3; px++) Tx.setFloat64(cx + 24 + 8 * px, vx[px], !0);
-       return Tx.setUint32(cx + 48, Bx, !0), Tx.setUint32(cx + 52, ox, !0), pH(Tx).set(fx, Tx.byteOffset + cx + 56), !0
+     xT._TmpVector3 = (0, dT.e)(3, yT.p.Zero)
+   },
+   41614: (TT, wT, NT) => {
+     NT.d(wT, {
+       e: () => hT
+     });
+     var dT = NT(41291),
+       yT = NT(41278),
+       rT = NT(41619);
+     class xT {
+       constructor(TT, wT, NT) {
+         this.center = yT.p.Zero(), this.centerWorld = yT.p.Zero(), this.minimum = yT.p.Zero(), this.maximum = yT.p.Zero(), this.reConstruct(TT, wT, NT)
+       }
+       reConstruct(TT, wT, NT) {
+         this.minimum.I9(TT), this.maximum.I9(wT);
+         const dT = yT.p.Distance(TT, wT);
+ ... (51 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1070-L1080` → after: `L1872-L1954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1872-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L1872-L1954) · [Before (L1070-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1070-L1080)

```diff
- 
-     function gH(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
-       const cx = xx.Up(387, Ex, 56);
-       if (cx < 0) return !1;
-       const Tx = xx.view;
-       Tx.setUint32(cx + 0, Hx, !0), Tx.setUint16(cx + 4, Kx, !0), Tx.setUint8(cx + 6, rx);
-       for (let px = 0; px < 3; px++) Tx.setFloat64(cx + 8 + 8 * px, vx[px], !0);
-       for (let px = 0; px < 2; px++) Tx.setFloat32(cx + 32 + 4 * px, Bx[px], !0);
-       Tx.setFloat32(cx + 40, ox, !0);
-       for (let px = 0; px < 3; px++) Tx.setFloat32(cx + 44 + 4 * px, fx[px], !0);
-       return !0
+     xT._TmpVector3 = (0, dT.e)(3, yT.p.Zero);
+     const YT = {
+         min: 0,
+         max: 0
+       },
+       GT = {
+         min: 0,
+         max: 0
+       },
+       oT = (TT, wT, NT) => {
+         const dT = yT.p.Dot(wT.centerWorld, TT),
+           rT = Math.abs(yT.p.Dot(wT.directions[0], TT)) * wT.extendSize.x + Math.abs(yT.p.Dot(wT.directions[1], TT)) * wT.extendSize.y + Math.abs(yT.p.Dot(wT.directions[2], TT)) * wT.extendSize.z;
+         NT.min = dT - rT, NT.max = dT + rT
+       },
+       VT = (TT, wT, NT) => (oT(TT, wT, YT), oT(TT, NT, GT), !(YT.min > GT.max || GT.min > YT.max));
+     class hT {
+ ... (67 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1083-L1086` → after: `L1965-L1986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1965-L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L1965-L1986) · [Before (L1083-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1083-L1086)

```diff
-     function VH(xx, Ex, Hx) {
-       const Kx = xx.Up(388, Ex, 4);
-       if (Kx < 0) return !1;
-       return xx.view.setUint32(Kx + 0, Hx, !0), !0
+     function rT() {
+       yT || (yT = !0, dT.c.prototype.getRenderPassNames = function() {
+         return this._renderPassNames
+       }, dT.c.prototype.getCurrentRenderPassName = function() {
+         return this._renderPassNames[this.currentRenderPassId]
+       }, dT.c.prototype.createRenderPassId = function(TT) {
+         const wT = ++dT.c._RenderPassIdCounter;
+         return this._renderPassNames[wT] = TT ?? "NONAME", wT
+       }, dT.c.prototype.releaseRenderPassId = function(TT) {
+         this._renderPassNames[TT] = void 0;
+         for (let wT = 0; wT < this.scenes.length; ++wT) {
+           const NT = this.scenes[wT];
+           for (let wT = 0; wT < NT.meshes.length; ++wT) {
+             const dT = NT.meshes[wT];
+             if (dT._releaseRenderPassId(TT), dT.rK)
+               for (let wT = 0; wT < dT.rK.length; ++wT) {
+ ... (6 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1089-L1093` → after: `L1996-L2009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1996-L2009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L1996-L2009) · [Before (L1089-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1089-L1093)

```diff
-     function IH(xx, Ex, Hx, Kx) {
-       const rx = xx.Up(389, Ex, 8);
-       if (rx < 0) return !1;
-       const vx = xx.view;
-       return vx.setInt32(rx + 0, Hx, !0), vx.setFloat32(rx + 4, Kx, !0), !0
+     function rT() {
+       yT || (yT = !0, dT.ThinEngine.prototype.setAlphaMode = function(TT) {
+         let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         if (this._alphaMode[NT] === TT) {
+           if (!wT) {
+             const wT = 0 === TT;
+             this.depthCullingState.depthMask !== wT && (this.depthCullingState.depthMask = wT)
+           }
+           return
+         }
+         const dT = 0 === TT;
+         this._alphaState.setAlphaBlend(!dT, NT), this._alphaState.setAlphaMode(TT, NT), wT || (this.depthCullingState.depthMask = dT), this._alphaMode[NT] = TT
+       })
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1096-L1100` → after: `L2019-L2027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2019-L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L2019-L2027) · [Before (L1096-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1096-L1100)

```diff
-     function lH(xx, Ex, Hx, Kx) {
-       const rx = xx.Up(390, Ex, 8);
-       if (rx < 0) return !1;
-       const vx = xx.view;
-       return vx.setInt32(rx + 0, Hx, !0), vx.setFloat32(rx + 4, Kx, !0), !0
+     function rT() {
+       yT || (yT = !0, dT.ThinEngine.prototype.updateDynamicIndexBuffer = function(TT, wT) {
+         let NT;
+         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(TT), NT = TT.is32Bits ? wT instanceof Uint32Array ? wT : new Uint32Array(wT) : wT instanceof Uint16Array ? wT : new Uint16Array(wT), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, NT, … [truncated]
+       }, dT.ThinEngine.prototype.updateDynamicVertexBuffer = function(TT, wT, NT, dT) {
+         this.bindArrayBuffer(TT), void 0 === NT && (NT = 0);
+         const yT = wT.byteLength || wT.length;
+         void 0 === dT || dT >= yT && 0 === NT ? wT instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, NT, new Float32Array(wT)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, NT, wT) : wT instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, NT, new Floa … [truncated]
+       })
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1102-L1107` → after: `L2029-L2243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2029-L2243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L2029-L2243) · [Before (L1102-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1102-L1107)

```diff
- 
-     function yH(xx, Ex, Hx, Kx, rx, vx) {
-       const Bx = xx.Up(391, Ex, 12);
-       if (Bx < 0) return !1;
-       const ox = xx.view;
-       return ox.setFloat32(Bx + 0, Hx, !0), ox.setFloat32(Bx + 4, Kx, !0), ox.setUint8(Bx + 8, rx), ox.setUint8(Bx + 9, vx), !0
+   },
+   41270: (TT, wT, NT) => {
+     var dT = NT(41136),
+       yT = NT(41165),
+       rT = NT(41153),
+       xT = NT(41241);
+     class YT {
+       get depthStencilTexture() {
+         return this._depthStencilTexture
+       }
+       setDepthStencilTexture(TT) {
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = TT, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, T … [truncated]
+       }
+       get depthStencilTextureWithStencil() {
+         return this._depthStencilTextureWithStencil
+       }
+ ... (199 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1109-L1113` → after: `L2245-L2347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2245-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L2245-L2347) · [Before (L1109-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1109-L1113)

```diff
- 
-     function UH(xx, Ex, Hx) {
-       const Kx = xx.Up(392, Ex, 4);
-       if (Kx < 0) return !1;
-       return xx.view.setUint32(Kx + 0, Hx, !0), !0
+     class GT extends YT {
+       setDepthStencilTexture(TT) {
+         let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (super.setDepthStencilTexture(TT, wT), !TT) return;
+         const NT = this._engine,
+           dT = this._context,
+           yT = TT._hardwareTexture;
+         if (yT && TT._autoMSAAManagement && this._MSAAFramebuffer) {
+           const wT = NT._currentFramebuffer;
+           NT._bindUnboundFramebuffer(this._MSAAFramebuffer), dT.framebufferRenderbuffer(dT.FRAMEBUFFER, (0, xT.d)(TT.format) ? dT.DEPTH_STENCIL_ATTACHMENT : dT.DEPTH_ATTACHMENT, dT.RENDERBUFFER, yT.getMSAARenderBuffer()), NT._bindUnboundFramebuffer(wT)
+         }
+       }
+       constructor(TT, wT, NT, dT, yT) {
+         super(TT, wT, NT, dT), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = yT
+       }
+       _cloneRenderTargetWrapper() {
+ ... (87 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1115-L1120` → after: `L2349-L2464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2349-L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L2349-L2464) · [Before (L1115-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1115-L1120)

```diff
- 
-     function kH(xx, Ex, Hx, Kx, rx) {
-       const vx = xx.Up(393, Ex, 12);
-       if (vx < 0) return !1;
-       const Bx = xx.view;
-       return Bx.setUint32(vx + 0, Hx, !0), Bx.setUint16(vx + 4, Kx, !0), Bx.setFloat32(vx + 8, rx, !0), !0
+     let oT = !1;
+     oT || (oT = !0, rT.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(TT, wT, NT) {
+       const dT = new GT(TT, wT, NT, this, this._gl);
+       return this._renderTargetWrapperCache.push(dT), dT
+     }, rT.ThinEngine.prototype.createRenderTargetTexture = function(TT, wT) {
+       const NT = this._createHardwareRenderTargetWrapper(!1, !1, TT);
+       let dT, yT, rT = !0,
+         xT = !1,
+         YT = !1,
+         GT = 1;
+       void 0 !== wT && "object" === typeof wT && (rT = wT.generateDepthBuffer ?? !0, xT = !!wT.generateStencilBuffer, YT = !!wT.noColorAttachment, dT = wT.colorAttachment, GT = wT.samples ?? 1, yT = wT.label);
+       const oT = dT || (YT ? null : this._createInternalTexture(TT, wT, !0, 5)),
+         VT = TT.width || TT,
+         hT = TT.height || TT,
+         mT = this._currentFramebuffer,
+         WT = this._gl,
+ ... (100 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1122-L1131` → after: `L2466-L2501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2466-L2501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L2466-L2501) · [Before (L1122-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1122-L1131)

```diff
- 
-     function MH(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx, cx, Tx, px) {
-       const hx = xx.Up(394, Ex, 56 + px.length);
-       if (hx < 0) return !1;
-       const Px = xx.view;
-       Px.setUint32(hx + 0, Hx, !0), Px.setUint16(hx + 4, Kx, !0), Px.setUint8(hx + 6, rx), Px.setUint8(hx + 7, vx);
-       for (let Zx = 0; Zx < 3; Zx++) Px.setFloat64(hx + 8 + 8 * Zx, Bx[Zx], !0);
-       Px.setFloat32(hx + 32, ox, !0), Px.setInt32(hx + 36, fx, !0);
-       for (let Zx = 0; Zx < 3; Zx++) Px.setFloat32(hx + 40 + 4 * Zx, cx[Zx], !0);
-       return Px.setFloat32(hx + 52, Tx, !0), pH(Px).set(px, Px.byteOffset + hx + 56), !0
+     class yT {
+       constructor() {
+         this._lines = []
+       }
+       get currentLine() {
+         return this._lines[this.lineIndex]
+       }
+       get canRead() {
+         return this.lineIndex < this._lines.length - 1
+       }
+       set lines(TT) {
+         this._lines.length = 0;
+         for (const wT of TT) {
+           if (!wT || "\r" === wT) continue;
+           if ("#" === wT[0]) {
+             this._lines.push(wT);
+ ... (20 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1133-L1137` → after: `L2503-L2510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2503-L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L2503-L2510) · [Before (L1133-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1133-L1137)

```diff
- 
-     function JH(xx, Ex, Hx) {
-       const Kx = xx.Up(398, Ex, 4);
-       if (Kx < 0) return !1;
-       return xx.view.setUint32(Kx + 0, Hx, !0), !0
+     class rT extends dT {
+       process(TT, wT, NT) {
+         for (let dT = 0; dT < this.children.length; dT++) {
+           const yT = this.children[dT];
+           if (yT.isValid(TT)) return yT.process(TT, wT, NT)
+         }
+         return ""
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1139-L1144` → after: `L2512-L2590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2512-L2590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L2512-L2590) · [Before (L1139-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1139-L1144)

```diff
- 
-     function eH(xx, Ex, Hx, Kx, rx) {
-       const vx = xx.Up(399, Ex, 12);
-       if (vx < 0) return !1;
-       const Bx = xx.view;
-       return Bx.setUint32(vx + 0, Hx, !0), Bx.setUint32(vx + 4, Kx, !0), Bx.setFloat32(vx + 8, rx, !0), !0
+     class xT extends dT {
+       isValid(TT) {
+         return this.testExpression.isTrue(TT)
+       }
+     }
+     class YT {
+       isTrue(TT) {
+         return !0
+       }
+       static postfixToInfix(TT) {
+         const wT = [];
+         for (const NT of TT)
+           if (void 0 === YT._OperatorPriority[NT]) wT.push(NT);
+           else {
+             const TT = wT[wT.length - 1],
+               dT = wT[wT.length - 2];
+ ... (63 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1147-L1150` → after: `L2642-L2643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2642-L2643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L2642-L2643) · [Before (L1147-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1147-L1150)

```diff
-     function mH(xx, Ex, Hx) {
-       const Kx = xx.Up(448, Ex, 4);
-       if (Kx < 0) return !1;
-       return xx.view.setFloat32(Kx + 0, Hx, !0), !0
+     function fT(TT) {
+       TT.processor && TT.processor.initializeShaders && TT.processor.initializeShaders(TT.processingContext)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1154-L1158` → after: `L2647-L2668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2647-L2668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L2647-L2668) · [Before (L1154-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1154-L1158)

```diff
-       const rx = xx.Up(450, Ex, 12);
-       if (rx < 0) return !1;
-       const vx = xx.view;
-       for (let Bx = 0; Bx < 2; Bx++) vx.setFloat32(rx + 0 + 4 * Bx, Hx[Bx], !0);
-       return vx.setUint8(rx + 8, Kx), !0
+       wT.processor?.preProcessShaderCode && (TT = wT.processor.preProcessShaderCode(TT, wT.isFragment)), ET(TT, wT, (TT => {
+         wT.processCodeAfterIncludes && (TT = wT.processCodeAfterIncludes(wT.isFragment ? "fragment" : "vertex", TT, wT.defines));
+         const yT = function(TT, wT, NT) {
+           let dT = function(TT, wT) {
+             if (wT.processor?.noPrecision) return TT;
+             const NT = wT.shouldUseHighPrecisionShader; - 1 === TT.indexOf("precision highp float") ? TT = NT ? "precision highp float;\n" + TT : "precision mediump float;\n" + TT : NT || (TT = TT.replace("precision highp float", "precision mediump float"));
+             return TT
+           }(TT, wT);
+           if (!wT.processor) return dT;
+           if (0 === wT.processor.shaderLanguage && -1 !== dT.indexOf("#version 3") && (dT = dT.replace("#version 300 es", ""), !wT.processor.parseGLES3)) return dT;
+           const yT = wT.defines,
+             rT = LT(wT, NT);
+           wT.processor.preProcessor && (dT = wT.processor.preProcessor(dT, yT, rT, wT.isFragment, wT.processingContext));
+           const xT = {};
+           dT = eT(dT, rT, wT, xT), wT.processor.postProcessor && (dT = wT.processor.postProcessor(dT, yT, wT.isFragment, wT.processingContext, NT ? {
+             drawBuffersExtensionDisabled: !NT.getCaps().drawBuffersExtension
+ ... (6 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1161-L1165` → after: `L2671-L2675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2671-L2675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L2671-L2675) · [Before (L1161-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1161-L1165)

```diff
-     function OH(xx, Ex, Hx, Kx) {
-       const rx = xx.Up(452, Ex, 8);
-       if (rx < 0) return !1;
-       const vx = xx.view;
-       return vx.setFloat32(rx + 0, Hx, !0), vx.setUint8(rx + 4, Kx), !0
+     function XT(TT, wT, NT) {
+       return NT.processor && NT.processor.finalizeShaders ? NT.processor.finalizeShaders(TT, wT, NT.processingContext) : {
+         vertexCode: TT,
+         fragmentCode: wT
+       }
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1168-L1172` → after: `L2678-L2689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2678-L2689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L2678-L2689) · [Before (L1168-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1168-L1172)

```diff
-     function WH(xx, Ex, Hx, Kx, rx) {
-       const vx = xx.Up(454, Ex, 4);
-       if (vx < 0) return !1;
-       const Bx = xx.view;
-       return Bx.setUint8(vx + 0, Hx), Bx.setUint8(vx + 1, Kx), Bx.setUint8(vx + 2, rx), !0
+     function UT(TT) {
+       const wT = /defined\((.+)\)/.exec(TT);
+       if (wT && wT.length) return new GT(wT[1].trim(), "!" === TT[0]);
+       const NT = ["==", "!=", ">=", "<=", "<", ">"];
+       let dT = "",
+         yT = 0;
+       for (dT of NT)
+         if (yT = TT.indexOf(dT), yT > -1) break;
+       if (-1 === yT) return new GT(TT);
+       const rT = TT.substring(0, yT).trim(),
+         xT = TT.substring(yT + dT.length).trim();
+       return new hT(rT, dT, xT)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1175-L1180` → after: `L2692-L2711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2692-L2711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L2692-L2711) · [Before (L1175-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1175-L1180)

```diff
-     function iH(xx, Ex, Hx, Kx) {
-       const rx = xx.Up(455, Ex, 40);
-       if (rx < 0) return !1;
-       const vx = xx.view;
-       for (let Bx = 0; Bx < 9; Bx++) vx.setInt32(rx + 0 + 4 * Bx, Hx[Bx], !0);
-       return vx.setUint32(rx + 36, Kx, !0), !0
+     function lT(TT, wT) {
+       const NT = new xT,
+         dT = TT.substring(0, wT);
+       let yT = TT.substring(wT);
+       return yT = yT.substring(0, (yT.indexOf("//") + 1 || yT.length + 1) - 1).trim(), NT.testExpression = "#ifdef" === dT ? new GT(yT) : "#ifndef" === dT ? new GT(yT, !0) : function(TT) {
+         TT = TT.replace(BT, "defined[$1]");
+         const wT = YT.infixToPostfix(TT),
+           NT = [];
+         for (const yT of wT)
+           if ("||" !== yT && "&&" !== yT) NT.push(yT);
+           else if (NT.length >= 2) {
+           let TT = NT[NT.length - 1],
+             wT = NT[NT.length - 2];
+           NT.length -= 2;
+           const dT = "&&" == yT ? new VT : new oT;
+           "string" === typeof TT && (TT = TT.replace(FT, "defined($1)")), "string" === typeof wT && (wT = wT.replace(FT, "defined($1)")), dT.leftOperand = "string" === typeof wT ? UT(wT) : wT, dT.rightOperand = "string" === typeof TT ? UT(TT) : TT, NT.push(dT)
+ ... (4 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1184-L1187` → after: `L2715-L2727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2715-L2727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L2715-L2727) · [Before (L1184-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1184-L1187)

```diff
-       const rx = xx.Up(456, Ex, 8);
-       if (rx < 0) return !1;
-       const vx = xx.view;
-       return vx.setFloat32(rx + 0, Hx, !0), vx.setUint8(rx + 4, Kx), !0
+       let rT;
+       for (; gT(TT, NT, yT);) {
+         rT = TT.currentLine;
+         const xT = rT.substring(0, 5).toLowerCase();
+         if ("#else" === xT) {
+           const NT = new dT;
+           return wT.children.push(NT), void gT(TT, NT, yT)
+         }
+         if ("#elif" === xT) {
+           const TT = lT(rT, 5);
+           wT.children.push(TT), NT = TT
+         }
+       }
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1190-L1196` → after: `L2730-L2773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2730-L2773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L2730-L2773) · [Before (L1190-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1190-L1196)

```diff
-     function NH(xx, Ex, Hx, Kx, rx) {
-       const vx = xx.Up(457, Ex, 16);
-       if (vx < 0) return !1;
-       const Bx = xx.view;
-       for (let ox = 0; ox < 3; ox++) Bx.setInt32(vx + 0 + 4 * ox, Hx[ox], !0);
-       for (let ox = 0; ox < 3; ox++) Bx.setInt8(vx + 12 + 1 * ox, Kx[ox]);
-       return Bx.setUint8(vx + 15, rx), !0
+     function gT(TT, wT, NT) {
+       for (; TT.canRead;) {
+         TT.lineIndex++;
+         const yT = TT.currentLine;
+         if (yT.indexOf("#") >= 0) {
+           const dT = uT.exec(yT);
+           if (dT && dT.length) {
+             switch (dT[0]) {
+               case "#ifdef": {
+                 const dT = new rT;
+                 wT.children.push(dT);
+                 const xT = lT(yT, 6);
+                 dT.children.push(xT), bT(TT, dT, xT, NT);
+                 break
+               }
+               case "#else":
+ ... (28 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1200-L1204` → after: `L2777-L2779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2777-L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L2777-L2779) · [Before (L1200-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1200-L1204)

```diff
-       const rx = xx.Up(458, Ex, 16);
-       if (rx < 0) return !1;
-       const vx = xx.view;
-       for (let Bx = 0; Bx < 3; Bx++) vx.setFloat32(rx + 0 + 4 * Bx, Hx[Bx], !0);
-       return vx.setFloat32(rx + 12, Kx, !0), !0
+       const xT = new dT,
+         YT = new yT;
+       return YT.lineIndex = -1, YT.lines = TT.split("\n"), gT(YT, xT, rT), xT.process(wT, NT, rT)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1207-L1211` → after: `L2782-L2789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2782-L2789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L2782-L2789) · [Before (L1207-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1207-L1211)

```diff
-     function sH(xx, Ex, Hx, Kx) {
-       const rx = xx.Up(530, Ex, 4 + Kx.length);
-       if (rx < 0) return !1;
-       const vx = xx.view;
-       return vx.setUint8(rx + 0, Hx), pH(vx).set(Kx, vx.byteOffset + rx + 4), !0
+     function LT(TT, wT) {
+       const NT = TT.defines,
+         dT = {};
+       for (const yT of NT) {
+         const TT = yT.replace("#define", "").replace(";", "").trim().split(" ");
+         dT[TT[0]] = TT.length > 1 ? TT[1] : ""
+       }
+       return 0 === TT.processor?.shaderLanguage && (dT.GL_ES = "true"), dT.__VERSION__ = TT.version, dT[TT.platformName] = "true", (0, WT.l)(dT, wT?.isNDCHalfZRange, wT?.J9, wT?.useExactSrgbConversions), dT
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1214-L1218` → after: `L2792-L2836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2792-L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L2792-L2836) · [Before (L1214-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1214-L1218)

```diff
-     function xK(xx, Ex, Hx, Kx, rx, vx) {
-       const Bx = xx.Up(531, Ex, 12 + vx.length);
-       if (Bx < 0) return !1;
-       const ox = xx.view;
-       return ox.setFloat32(Bx + 0, Hx, !0), ox.setFloat32(Bx + 4, Kx, !0), ox.setUint32(Bx + 8, rx, !0), pH(ox).set(vx, ox.byteOffset + Bx + 12), !0
+     function ET(TT, wT, NT) {
+       let dT;
+       for (MT.length = 0; null !== (dT = RT.exec(TT));) MT.push(dT);
+       let yT = [TT],
+         rT = !1;
+       for (const YT of MT) {
+         let TT = YT[1];
+         if (-1 !== TT.indexOf("__decl__") && (TT = TT.replace(ST, ""), wT.supportsUniformBuffers && (TT = TT.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), TT += "Declaration"), !wT.includesShadersStore[TT]) {
+           const dT = wT.shadersRepository + "ShadersInclude/" + TT + ".fx";
+           return void iT.loadFile(dT, (dT => {
+             wT.includesShadersStore[TT] = dT, ET(yT.join(""), wT, NT)
+           }))
+         } {
+           let NT = wT.includesShadersStore[TT];
+           if (YT[2]) {
+             const TT = YT[3].split(",");
+ ... (29 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1220-L1225` → after: `L2838-L2841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2838-L2841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L2838-L2841) · [Before (L1220-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1220-L1225)

```diff
- 
-     function EK(xx, Ex, Hx, Kx, rx, vx) {
-       const Bx = xx.Up(532, Ex, 12 + vx.length);
-       if (Bx < 0) return !1;
-       const ox = xx.view;
-       return ox.setInt32(Bx + 0, Hx, !0), ox.setInt32(Bx + 4, Kx, !0), ox.setUint32(Bx + 8, rx, !0), pH(ox).set(vx, ox.byteOffset + Bx + 12), !0
+     const iT = {
+       loadFile: (TT, wT, NT, dT, yT, rT) => {
+         throw (0, mT.l)("FileTools")
+       }
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1227-L1232` → after: `L2843-L2880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2843-L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L2843-L2880) · [Before (L1227-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1227-L1232)

```diff
- 
-     function HK(xx, Ex, Hx, Kx, rx) {
-       const vx = xx.Up(533, Ex, 8 + rx.length);
-       if (vx < 0) return !1;
-       const Bx = xx.view;
-       return Bx.setInt32(vx + 0, Hx, !0), Bx.setInt32(vx + 4, Kx, !0), pH(Bx).set(rx, Bx.byteOffset + vx + 8), !0
+   },
+   41235: (TT, wT, NT) => {
+     NT.d(wT, {
+       d: () => dT
+     });
+     class dT {
+       get underlyingResource() {
+         return this._webGLTexture
+       }
+       constructor() {
+         let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           wT = arguments.length > 1 ? arguments[1] : void 0;
+         if (this._MSAARenderBuffers = null, this._context = wT, !TT && (TT = wT.createTexture(), !TT)) throw new Error("Unable to create webGL texture");
+         this.set(TT)
+       }
+       setUsage() {}
+ ... (22 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1236` → after: `L2895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L2895) · [Before (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1236)

```diff
-       return !(xx.Up(576, Ex, 0) < 0)
+       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (wT ? wT + "\n" : "") + TT
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1239-L1246` → after: `L2898-L2901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2898-L2901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L2898-L2901) · [Before (L1239-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1239-L1246)

```diff
-     function rK(xx, Ex, Hx, Kx, rx, vx) {
-       const Bx = xx.Up(577, Ex, 36 + vx.length);
-       if (Bx < 0) return !1;
-       const ox = xx.view;
-       ox.setUint8(Bx + 0, Hx);
-       for (let fx = 0; fx < 16; fx++) ox.setUint8(Bx + 4 + 1 * fx, Kx[fx]);
-       for (let fx = 0; fx < 16; fx++) ox.setUint8(Bx + 20 + 1 * fx, rx[fx]);
-       return pH(ox).set(vx, ox.byteOffset + Bx + 36), !0
+     function xT(TT, wT, NT, rT, xT, YT, GT) {
+       const oT = GT || yT.loadFile;
+       if (!oT) throw (0, dT.l)("FileTools");
+       return oT(TT, wT, NT, rT, xT, YT)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1250-L1253` → after: `L2905-L2909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2905-L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L2905-L2909) · [Before (L1250-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1250-L1253)

```diff
-       const rx = xx.Up(578, Ex, 4 + Kx.length);
-       if (rx < 0) return !1;
-       const vx = xx.view;
-       return vx.setUint8(rx + 0, Hx), pH(vx).set(Kx, vx.byteOffset + rx + 4), !0
+       if (TT) return wT ? TT.IS_NDC_HALF_ZRANGE = "" : delete TT.IS_NDC_HALF_ZRANGE, NT ? TT.USE_REVERSE_DEPTHBUFFER = "" : delete TT.USE_REVERSE_DEPTHBUFFER, void(dT ? TT.USE_EXACT_SRGB_CONVERSIONS = "" : delete TT.USE_EXACT_SRGB_CONVERSIONS);
+       {
+         let TT = "";
+         return wT && (TT += "#define IS_NDC_HALF_ZRANGE"), NT && (TT && (TT += "\n"), TT += "#define USE_REVERSE_DEPTHBUFFER"), dT && (TT && (TT += "\n"), TT += "#define USE_EXACT_SRGB_CONVERSIONS"), TT
+       }
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1256-L1260` → after: `L2912-L3795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R2912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L2912-L3795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L2912-L3795) · [Before (L1256-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1256-L1260)

```diff
-     function BK(xx, Ex, Hx, Kx, rx, vx, Bx, ox) {
-       const fx = xx.Up(579, Ex, 36);
-       if (fx < 0) return !1;
-       const cx = xx.view;
-       return cx.setFloat64(fx + 0, Hx, !0), cx.setFloat64(fx + 8, Kx, !0), cx.setFloat64(fx + 16, rx, !0), cx.setFloat64(fx + 24, vx, !0), cx.setUint16(fx + 32, Bx, !0), cx.setUint8(fx + 34, ox), !0
+     function GT(TT, wT) {
+       let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         dT = arguments.length > 3 ? arguments[3] : void 0;
+       switch (TT) {
+         case 3: {
+           const TT = new Int8Array(wT);
+           return dT && TT.set(new Int8Array(dT)), TT
+         }
+         case 0: {
+           const TT = new Uint8Array(wT);
+           return dT && TT.set(new Uint8Array(dT)), TT
+         }
+         case 4: {
+           const TT = "number" !== typeof wT ? new Int16Array(wT) : new Int16Array(NT ? wT / 2 : wT);
+           return dT && TT.set(new Int16Array(dT)), TT
+         }
+ ... (868 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1264` → after: `L28787-L29294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R28787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L28787-L29294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L28787-L29294) · [Before (L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1264)

```diff
-         this.core = xx, this.afterCall = Ex
+         this._inputManager = new nT(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new JT.f(.2, .2, .3, 1), this.onClearColorChangedObservable = new xT.e, … [truncated]
+           data: [],
+           length: 0
+         }, this._defaultSubMeshCandidates = {
+           data: [],
+           length: 0
+         }, this.onReadyTimeoutObservable = new xT.e, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipp … [truncated]
+         const NT = {
+           useGeometryUniqueIdsMap: !0,
+           useMaterialMeshMap: !0,
+           useClonedMeshMap: !0,
+           virtual: !1,
+           defaultCameraLayerMask: 268435455,
+           defaultRenderableLayerMask: 268435455,
+           ...wT
+         };
+ ... (492 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1266-L1268` → after: `L29296-L29298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29296-L29298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29296-L29298) · [Before (L1266-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1266-L1268)

```diff
-       canModify(xx, Ex, Hx) {
-         const Kx = this.core.J_(xx, Ex, Hx);
-         return this.afterCall(), Kx
+       getMaterialById(TT) {
+         let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this._getMaterial(wT, (wT => wT.id === TT))
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1270-L1272` → after: `L29300-L29302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29300-L29302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29300-L29302) · [Before (L1270-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1270-L1272)

```diff
-       terrainBlocked(xx, Ex, Hx, Kx, rx) {
-         const vx = this.core.xEx(xx, Ex, Hx, Kx, rx);
-         return this.afterCall(), vx
+       getMaterialByName(TT) {
+         let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this._getMaterial(wT, (wT => wT.name === TT))
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1274-L1276` → after: `L29304-L29311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29304-L29311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29304-L29311) · [Before (L1274-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1274-L1276)

```diff
-       Sh(xx, Ex, Hx, Kx) {
-         const rx = this.core.vj(xx, Ex, Hx, Kx);
-         return this.afterCall(), rx
+       getLastMaterialById(TT) {
+         let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         for (let NT = this.materials.length - 1; NT >= 0; NT--)
+           if (this.materials[NT].id === TT) return this.materials[NT];
+         if (wT)
+           for (let NT = this.multiMaterials.length - 1; NT >= 0; NT--)
+             if (this.multiMaterials[NT].id === TT) return this.multiMaterials[NT];
+         return null
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1278-L1280` → after: `L29313-L29316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29313-L29316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29313-L29316) · [Before (L1278-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1278-L1280)

```diff
-       blockData(xx, Ex, Hx) {
-         const Kx = this.core.jW(xx, Ex, Hx);
-         return this.afterCall(), Kx
+       getTextureByUniqueId(TT) {
+         for (let wT = 0; wT < this.textures.length; wT++)
+           if (this.textures[wT].uniqueId === TT) return this.textures[wT];
+         return null
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1282-L1284` → after: `L29318-L29321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29318-L29321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29318-L29321) · [Before (L1282-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1282-L1284)

```diff
-       cameraSweep(xx, Ex, Hx, Kx, rx, vx, Bx) {
-         const ox = this.core.M_(xx, Ex, Hx, Kx, rx, vx, Bx);
-         return this.afterCall(), ox
+       getTextureByName(TT) {
+         for (let wT = 0; wT < this.textures.length; wT++)
+           if (this.textures[wT].name === TT) return this.textures[wT];
+         return null
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1286-L1288` → after: `L29323-L29326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29323-L29326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29323-L29326) · [Before (L1286-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1286-L1288)

```diff
-       hasServerTarget(xx) {
-         const Ex = this.core.Kxx(xx);
-         return this.afterCall(), Ex
+       getCameraById(TT) {
+         for (let wT = 0; wT < this.cameras.length; wT++)
+           if (this.cameras[wT].id === TT) return this.cameras[wT];
+         return null
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1290-L1292` → after: `L29328-L29331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29328-L29331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29328-L29331) · [Before (L1290-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1290-L1292)

```diff
-       entityInteractable(xx) {
-         const Ex = this.core.u6(xx);
-         return this.afterCall(), Ex
+       getCameraByUniqueId(TT) {
+         for (let wT = 0; wT < this.cameras.length; wT++)
+           if (this.cameras[wT].uniqueId === TT) return this.cameras[wT];
+         return null
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1294-L1296` → after: `L29333-L29336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29333-L29336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29333-L29336) · [Before (L1294-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1294-L1296)

```diff
-       entityCrouching(xx) {
-         const Ex = this.core.i4(xx);
-         return this.afterCall(), Ex
+       getCameraByName(TT) {
+         for (let wT = 0; wT < this.cameras.length; wT++)
+           if (this.cameras[wT].name === TT) return this.cameras[wT];
+         return null
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1298-L1300` → after: `L29338-L29344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29338-L29344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29338-L29344) · [Before (L1298-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1298-L1300)

```diff
-       entityDrawn(xx) {
-         const Ex = this.core.E1(xx);
-         return this.afterCall(), Ex
+       getBoneById(TT) {
+         for (let wT = 0; wT < this.skeletons.length; wT++) {
+           const NT = this.skeletons[wT];
+           for (let wT = 0; wT < NT.bones.length; wT++)
+             if (NT.bones[wT].id === TT) return NT.bones[wT]
+         }
+         return null
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1302-L1304` → after: `L29346-L29352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29346-L29352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29346-L29352) · [Before (L1302-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1302-L1304)

```diff
-       predictServerPosition(xx, Ex, Hx, Kx) {
-         const rx = this.core.Gxx(xx, Ex, Hx, Kx);
-         return this.afterCall(), rx
+       getBoneByName(TT) {
+         for (let wT = 0; wT < this.skeletons.length; wT++) {
+           const NT = this.skeletons[wT];
+           for (let wT = 0; wT < NT.bones.length; wT++)
+             if (NT.bones[wT].name === TT) return NT.bones[wT]
+         }
+         return null
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1306-L1308` → after: `L29354-L29357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29354-L29357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29354-L29357) · [Before (L1306-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1306-L1308)

```diff
-       setOtherEntitySetting(xx, Ex, Hx) {
-         const Kx = this.core.kxx(xx, Ex, Hx);
-         return this.afterCall(), Kx
+       getLightByName(TT) {
+         for (let wT = 0; wT < this.lights.length; wT++)
+           if (this.lights[wT].name === TT) return this.lights[wT];
+         return null
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1310-L1312` → after: `L29359-L29362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29359-L29362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29359-L29362) · [Before (L1310-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1310-L1312)

```diff
-       entityInfoBatch(xx) {
-         const Ex = this.core.H6(xx);
-         return this.afterCall(), Ex
+       getLightById(TT) {
+         for (let wT = 0; wT < this.lights.length; wT++)
+           if (this.lights[wT].id === TT) return this.lights[wT];
+         return null
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1314-L1316` → after: `L29364-L29367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29364-L29367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29364-L29367) · [Before (L1314-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1314-L1316)

```diff
-       entityName(xx) {
-         const Ex = this.core.vW(xx);
-         return this.afterCall(), Ex
+       getLightByUniqueId(TT) {
+         for (let wT = 0; wT < this.lights.length; wT++)
+           if (this.lights[wT].uniqueId === TT) return this.lights[wT];
+         return null
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1318-L1320` → after: `L29369-L29372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29369-L29372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29369-L29372) · [Before (L1318-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1318-L1320)

```diff
-       hasEffect(xx, Ex) {
-         const Hx = this.core.cW(xx, Ex);
-         return this.afterCall(), Hx
+       getParticleSystemById(TT) {
+         for (let wT = 0; wT < this.GK.length; wT++)
+           if (this.GK[wT].id === TT) return this.GK[wT];
+         return null
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1322-L1324` → after: `L29374-L29377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29374-L29377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29374-L29377) · [Before (L1322-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1322-L1324)

```diff
-       scratchPtr() {
-         const xx = this.core.Xxx();
-         return this.afterCall(), xx
+       getGeometryById(TT) {
+         for (let wT = 0; wT < this.geometries.length; wT++)
+           if (this.geometries[wT].id === TT) return this.geometries[wT];
+         return null
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1326-L1328` → after: `L29379-L29386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29379-L29386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29379-L29386) · [Before (L1326-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1326-L1328)

```diff
-       invSwap(xx, Ex) {
-         const Hx = this.core.cxx(xx, Ex);
-         return this.afterCall(), Hx
+       _getGeometryByUniqueId(TT) {
+         if (this._geometriesByUniqueId) {
+           const wT = this._geometriesByUniqueId[TT];
+           if (void 0 !== wT) return this.geometries[wT]
+         } else
+           for (let wT = 0; wT < this.geometries.length; wT++)
+             if (this.geometries[wT].uniqueId === TT) return this.geometries[wT];
+         return null
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1330-L1332` → after: `L29388-L29391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29388-L29391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29388-L29391) · [Before (L1330-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1330-L1332)

```diff
-       invMove(xx, Ex, Hx) {
-         const Kx = this.core.Bxx(xx, Ex, Hx);
-         return this.afterCall(), Kx
+       getFrameGraphByName(TT) {
+         for (let wT = 0; wT < this.frameGraphs.length; wT++)
+           if (this.frameGraphs[wT].name === TT) return this.frameGraphs[wT];
+         return null
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1334-L1336` → after: `L29393-L29396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29393-L29396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29393-L29396) · [Before (L1334-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1334-L1336)

```diff
-       invQuickMove(xx, Ex, Hx, Kx) {
-         const rx = this.core.oxx(xx, Ex, Hx, Kx);
-         return this.afterCall(), rx
+       pushGeometry(TT, wT) {
+         return !(!wT && this._getGeometryByUniqueId(TT.uniqueId)) && (this.addGeometry(TT), yT.d.SetImmediate((() => {
+           this.onNewGeometryAddedObservable.notifyObservers(TT)
+         })), !0)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1338-L1340` → after: `L29398-L29407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29398-L29407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29398-L29407) · [Before (L1338-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1338-L1340)

```diff
-       invRemove(xx, Ex, Hx) {
-         const Kx = this.core.fxx(xx, Ex, Hx);
-         return this.afterCall(), Kx
+       removeGeometry(TT) {
+         let wT;
+         if (this._geometriesByUniqueId) {
+           if (wT = this._geometriesByUniqueId[TT.uniqueId], void 0 === wT) return !1
+         } else if (wT = this.geometries.indexOf(TT), wT < 0) return !1;
+         if (wT !== this.geometries.length - 1) {
+           const TT = this.geometries[this.geometries.length - 1];
+           TT && (this.geometries[wT] = TT, this._geometriesByUniqueId && (this._geometriesByUniqueId[TT.uniqueId] = wT))
+         }
+         return this._geometriesByUniqueId && (this._geometriesByUniqueId[TT.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(TT), !0
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1342-L1344` → after: `L29409-L29410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29409-L29410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29409-L29410) · [Before (L1342-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1342-L1344)

```diff
-       invEnchant(xx, Ex, Hx, Kx, rx) {
-         const vx = this.core.vxx(xx, Ex, Hx, Kx, rx);
-         return this.afterCall(), vx
+       getGeometries() {
+         return this.geometries
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1346-L1348` → after: `L29412-L29415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29412-L29415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29412-L29415) · [Before (L1346-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1346-L1348)

```diff
-       craft(xx, Ex, Hx) {
-         const Kx = this.core.craft(xx, Ex, Hx);
-         return this.afterCall(), Kx
+       getMeshById(TT) {
+         for (let wT = 0; wT < this.meshes.length; wT++)
+           if (this.meshes[wT].id === TT) return this.meshes[wT];
+         return null
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1350-L1352` → after: `L29417-L29420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29417-L29420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29417-L29420) · [Before (L1350-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1350-L1352)

```diff
-       salvage(xx, Ex, Hx) {
-         const Kx = this.core.salvage(xx, Ex, Hx);
-         return this.afterCall(), Kx
+       getMeshesById(TT) {
+         return this.meshes.filter((function(wT) {
+           return wT.id === TT
+         }))
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1354-L1356` → after: `L29422-L29425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29422-L29425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29422-L29425) · [Before (L1354-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1354-L1356)

```diff
-       selectSlot(xx) {
-         const Ex = this.core.qxx(xx);
-         return this.afterCall(), Ex
+       getTransformNodeById(TT) {
+         for (let wT = 0; wT < this.transformNodes.length; wT++)
+           if (this.transformNodes[wT].id === TT) return this.transformNodes[wT];
+         return null
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1358-L1360` → after: `L29427-L29430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29427-L29430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29427-L29430) · [Before (L1358-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1358-L1360)

```diff
-       closeChest() {
-         const xx = this.core.e_();
-         return this.afterCall(), xx
+       getTransformNodeByUniqueId(TT) {
+         for (let wT = 0; wT < this.transformNodes.length; wT++)
+           if (this.transformNodes[wT].uniqueId === TT) return this.transformNodes[wT];
+         return null
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1362-L1364` → after: `L29432-L29435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29432-L29435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29432-L29435) · [Before (L1362-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1362-L1364)

```diff
-       itemAttributesBatch(xx) {
-         const Ex = this.core.Txx(xx);
-         return this.afterCall(), Ex
+       getTransformNodesById(TT) {
+         return this.transformNodes.filter((function(wT) {
+           return wT.id === TT
+         }))
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1366-L1368` → after: `L29437-L29440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29437-L29440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29437-L29440) · [Before (L1366-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1366-L1368)

```diff
-       itemNames() {
-         const xx = this.core.tV();
-         return this.afterCall(), xx
+       getMeshByUniqueId(TT) {
+         for (let wT = 0; wT < this.meshes.length; wT++)
+           if (this.meshes[wT].uniqueId === TT) return this.meshes[wT];
+         return null
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1370-L1372` → after: `L29442-L29445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29442-L29445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29442-L29445) · [Before (L1370-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1370-L1372)

```diff
-       blockProps() {
-         const xx = this.core.k_();
-         return this.afterCall(), xx
+       getLastMeshById(TT) {
+         for (let wT = this.meshes.length - 1; wT >= 0; wT--)
+           if (this.meshes[wT].id === TT) return this.meshes[wT];
+         return null
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1374-L1376` → after: `L29447-L29450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29447-L29450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29447-L29450) · [Before (L1374-L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1374-L1376)

```diff
-       itemProps() {
-         const xx = this.core.pxx();
-         return this.afterCall(), xx
+       getLastTransformNodeById(TT) {
+         for (let wT = this.transformNodes.length - 1; wT >= 0; wT--)
+           if (this.transformNodes[wT].id === TT) return this.transformNodes[wT];
+         return null
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1378-L1380` → after: `L29452-L29467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29452-L29467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29452-L29467) · [Before (L1378-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1378-L1380)

```diff
-       salvageRecipe(xx) {
-         const Ex = this.core.Fxx(xx);
-         return this.afterCall(), Ex
+       getLastEntryById(TT) {
+         let wT;
+         for (wT = this.meshes.length - 1; wT >= 0; wT--)
+           if (this.meshes[wT].id === TT) return this.meshes[wT];
+         for (wT = this.transformNodes.length - 1; wT >= 0; wT--)
+           if (this.transformNodes[wT].id === TT) return this.transformNodes[wT];
+         for (wT = this.cameras.length - 1; wT >= 0; wT--)
+           if (this.cameras[wT].id === TT) return this.cameras[wT];
+         for (wT = this.lights.length - 1; wT >= 0; wT--)
+           if (this.lights[wT].id === TT) return this.lights[wT];
+         for (wT = this.skeletons.length - 1; wT >= 0; wT--) {
+           const NT = this.skeletons[wT];
+           for (let wT = NT.bones.length - 1; wT >= 0; wT--)
+             if (NT.bones[wT].id === TT) return NT.bones[wT]
+         }
+         return null
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1382-L1384` → after: `L29469-L29479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29469-L29479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29469-L29479) · [Before (L1382-L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1382-L1384)

```diff
-       craftingView(xx, Ex, Hx) {
-         const Kx = this.core.K4(xx, Ex, Hx);
-         return this.afterCall(), Kx
+       getNodeById(TT) {
+         const wT = this.getMeshById(TT);
+         if (wT) return wT;
+         const NT = this.getTransformNodeById(TT);
+         if (NT) return NT;
+         const dT = this.getLightById(TT);
+         if (dT) return dT;
+         const yT = this.getCameraById(TT);
+         if (yT) return yT;
+         const rT = this.getBoneById(TT);
+         return rT || null
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1386-L1388` → after: `L29481-L29491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29481-L29491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29481-L29491) · [Before (L1386-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1386-L1388)

```diff
-       directorView() {
-         const xx = this.core.O4();
-         return this.afterCall(), xx
+       getNodeByName(TT) {
+         const wT = this.getMeshByName(TT);
+         if (wT) return wT;
+         const NT = this.getTransformNodeByName(TT);
+         if (NT) return NT;
+         const dT = this.getLightByName(TT);
+         if (dT) return dT;
+         const yT = this.getCameraByName(TT);
+         if (yT) return yT;
+         const rT = this.getBoneByName(TT);
+         return rT || null
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1390-L1392` → after: `L29493-L29496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29493-L29496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29493-L29496) · [Before (L1390-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1390-L1392)

```diff
-       directorDefaultPose() {
-         const xx = this.core.o4();
-         return this.afterCall(), xx
+       getMeshByName(TT) {
+         for (let wT = 0; wT < this.meshes.length; wT++)
+           if (this.meshes[wT].name === TT) return this.meshes[wT];
+         return null
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1394-L1396` → after: `L29498-L29501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29498-L29501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29498-L29501) · [Before (L1394-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1394-L1396)

```diff
-       directorEntity(xx) {
-         const Ex = this.core.f4(xx);
-         return this.afterCall(), Ex
+       getTransformNodeByName(TT) {
+         for (let wT = 0; wT < this.transformNodes.length; wT++)
+           if (this.transformNodes[wT].name === TT) return this.transformNodes[wT];
+         return null
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1398-L1400` → after: `L29503-L29506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29503-L29506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29503-L29506) · [Before (L1398-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1398-L1400)

```diff
-       directorPose(xx, Ex, Hx, Kx, rx, vx) {
-         const Bx = this.core.q4(xx, Ex, Hx, Kx, rx, vx);
-         return this.afterCall(), Bx
+       getLastSkeletonById(TT) {
+         for (let wT = this.skeletons.length - 1; wT >= 0; wT--)
+           if (this.skeletons[wT].id === TT) return this.skeletons[wT];
+         return null
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1402-L1404` → after: `L29508-L29511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29508-L29511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29508-L29511) · [Before (L1402-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1402-L1404)

```diff
-       passTimings(xx) {
-         const Ex = this.core.jxx(xx);
-         return this.afterCall(), Ex
+       getSkeletonByUniqueId(TT) {
+         for (let wT = 0; wT < this.skeletons.length; wT++)
+           if (this.skeletons[wT].uniqueId === TT) return this.skeletons[wT];
+         return null
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L1406-L1408` → after: `L29513-L29516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R29513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L29513-L29516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/313.js#L29513-L29516) · [Before (L1406-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/313.js#L1406-L1408)

```diff
-       drawCensus() {
-         const xx = this.core.W4();
-         return this.afterCall(), xx
+       getSkeletonById(TT) {
+         for (let wT = 0; wT < this.skeletons.length; wT++)
+           if (this.skeletons[wT].id === TT) return this.skeletons[wT];
+         return null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/314.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/314.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L4)

```diff
-   42103: (xx, Ex, Hx) => {
+   41528: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L6-L8)

```diff
-       b: () => fx,
-       f: () => ox,
-       h: () => Bx
+       e: () => lT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L10-L86` → after: `L8-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L8-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L8-L76) · [Before (L10-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L10-L86)

```diff
-     var Kx = Hx(42108),
-       rx = Hx(7155),
-       vx = Hx(42110);
- 
-     function Bx(xx) {
-       return xx.payloadKind === rx.tc.Msgpack ? (0, Kx.b)(xx.payload) : void 0
-     }
- 
-     function ox(xx, Ex) {
-       if (Ex.payloadKind === rx.tc.Bytes || Ex.payloadKind === rx.tc.MsgpackBin) return (0, vx.d)(xx, Ex.payload)
-     }
- 
-     function fx(xx) {
-       return null !== xx && "object" === typeof xx
-     }
-   },
- ... (61 more removed lines; see GitHub link above)
+     var dT = NT(41319),
+       yT = NT(41323),
+       rT = NT(41278),
+       xT = NT(41537),
+       YT = NT(41571),
+       GT = NT(41502),
+       oT = NT(41408);
+     let VT = (() => {
+       var TT;
+       let wT, NT, xT, YT, VT, hT, mT, WT, BT, FT, RT, ST = [],
+         AT = [],
+         DT = [],
+         MT = [],
+         uT = [],
+         fT = [],
+         kT = [],
+ ... (53 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L88-L211` → after: `L78-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L78-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L78-L321) · [Before (L88-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L88-L211)

```diff
-       },
-       close: function(xx) {
-         cx = Math.max(cx, xx, fx), 0 !== fx && (fx = 0, jx(!1))
-       }
-     }
-   },
-   42108: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => rx,
-       f: () => Tx
-     });
-     const Kx = new TextDecoder;
- 
-     function rx(xx) {
-       const Ex = new vx(xx),
-         Hx = Ex.value();
- ... (108 more removed lines; see GitHub link above)
+         }
+         getClassName() {
+           return "FreeCameraKeyboardMoveInput"
+         }
+         _onLostFocus() {
+           this._keys.length = 0
+         }
+         getSimpleName() {
+           return "keyboard"
+         }
+         _getLocalRotation() {
+           const TT = this.camera._calculateHandednessMultiplier();
+           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * TT
+         }
+       }, (() => {
+         const rT = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+ ... (228 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L213-L251` → after: `L323-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L323-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L323-L416) · [Before (L213-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L213-L251)

```diff
-           return rx
-         }
-         return Kx.decode(Hx.subarray(Ex, Ex + xx))
-       }
-       bin(xx) {
-         const Ex = this.take(xx);
-         return this.bytes.subarray(Ex, Ex + xx)
-       }
-       enter() {
-         if (++this.depth > 512) throw new Error("msgpack: nested too deep")
-       }
-       array(xx) {
-         this.enter();
-         const Ex = [];
-         for (let Hx = 0; Hx < xx; Hx++) Ex.push(this.value());
-         return this.depth--, Ex
- ... (23 more removed lines; see GitHub link above)
+           this._activePointerId = -1, this._currentActiveButton = -1
+         }
+         getClassName() {
+           return "FreeCameraMouseInput"
+         }
+         getSimpleName() {
+           return "mouse"
+         }
+       }, (() => {
+         const oT = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         wT = [(0, yT.J)()], NT = [(0, yT.J)()], (0, dT.h)(null, null, wT, {
+           kind: "field",
+           name: "buttons",
+           static: !1,
+           private: !1,
+           access: {
+ ... (78 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L253-L256` → after: `L418-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L418-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L418-L429) · [Before (L253-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L253-L256)

```diff
-             if (12 === xx) {
-               const xx = this.view.getUint32(Hx, !1),
-                 Ex = 4294967296 * this.view.getInt32(Hx + 4, !1) + this.view.getUint32(Hx + 8, !1);
-               return new Date(1e3 * Ex + xx / 1e6)
+           },
+           metadata: oT
+         }, xT, YT), (0, dT.h)(null, null, NT, {
+           kind: "field",
+           name: "wheelPrecisionY",
+           static: !1,
+           private: !1,
+           access: {
+             has: TT => "wheelPrecisionY" in TT,
+             get: TT => TT.wheelPrecisionY,
+             set: (TT, wT) => {
+               TT.wheelPrecisionY = wT
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L261-L304` → after: `L559-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L559-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L559-L713) · [Before (L261-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L261-L304)

```diff
-       }
-     }
-     const Bx = new TextEncoder,
-       ox = -(2n ** 63n),
-       fx = 2n ** 63n - 1n,
-       cx = 2n ** 64n - 1n;
- 
-     function Tx(xx) {
-       const Ex = new px;
-       return Ex.value(xx, 0), Ex.bytes()
-     }
-     class px {
-       constructor() {
-         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
-       }
-       bytes() {
- ... (28 more removed lines; see GitHub link above)
+       }, (() => {
+         const rT = "function" === typeof Symbol && Symbol.metadata ? Object.create(WT[Symbol.metadata] ?? null) : void 0;
+         wT = [(0, yT.J)()], NT = [(0, yT.J)()], xT = [(0, yT.J)()], YT = [(0, yT.J)()], GT = [(0, yT.J)()], oT = [(0, yT.J)()], VT = [(0, yT.J)()], hT = [(0, yT.J)()], mT = [(0, yT.J)()], (0, dT.h)(TT, null, wT, {
+           kind: "setter",
+           name: "wheelXMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: TT => "wheelXMoveRelative" in TT,
+             set: (TT, wT) => {
+               TT.wheelXMoveRelative = wT
+             }
+           },
+           metadata: rT
+         }, null, BT), (0, dT.h)(TT, null, NT, {
+           kind: "setter",
+ ... (139 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L307-L309` → after: `L726-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L726-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L726-L1072) · [Before (L307-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L307-L309)

```diff
-             return;
-           default:
-             throw new Error("msgpack: can't encode a " + typeof xx)
+             this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
+           }
+         }
+         checkInputs() {
+           if (null === this._offsetX || null === this._offsetY) return;
+           if (0 === this._offsetX && 0 === this._offsetY) return;
+           const TT = this.camera,
+             wT = TT.movement.input,
+             NT = wT.getEntry("touch", "rotate"),
+             dT = wT.getEntry("touch", "translate"),
+             yT = TT._calculateHandednessMultiplier(),
+             xT = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
+           if (NT) {
+             const wT = NT.sensitivity ?? 1 / this.touchAngularSensibility;
+             TT.cameraRotation.y = this._offsetX * yT * wT, xT && (TT.cameraRotation.x = -this._offsetY * yT * wT)
+           }
+ ... (331 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L312-L313` → after: `L1075-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1075-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1075-L1076) · [Before (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L312-L313)

```diff
-       number(xx) {
-         Number.isInteger(xx) && xx >= -2147483648 && xx <= 4294967295 ? xx >= 0 ? xx < 128 ? this.u8(xx) : xx < 256 ? (this.u8(204), this.u8(xx)) : xx < 65536 ? (this.u8(205), this.u16(xx)) : (this.u8(206), this.u32(xx)) : xx >= -32 ? this.u8(xx + 256) : xx >= -128 ? (this.u8(208 … [truncated]
+       get shaderPath() {
+         return this._shaderPath
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L315-L318` → after: `L1078-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1078-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1078-L1079) · [Before (L315-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L315-L318)

```diff
-       bigint(xx) {
-         const Ex = xx >= ox && xx <= fx;
-         if (!Ex && (xx < 0n || xx > cx)) throw new Error("msgpack: a BigInt past 64 bits");
-         this.u8(Ex ? 211 : 207), this.room(8), Ex ? this.view.setBigInt64(this.at, xx, !1) : this.view.setBigUint64(this.at, xx, !1), this.at += 8
+       set shaderPath(TT) {
+         this._shaderPath = TT
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L320-L322` → after: `L1081-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1081-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1081-L1082) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L320-L322)

```diff
-       string(xx) {
-         const Ex = Bx.encode(xx);
-         this.head(Ex.length, 217, 160, 218, 219), this.room(Ex.length), this.buf.set(Ex, this.at), this.at += Ex.length
+       get options() {
+         return this._options
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L324-L325` → after: `L1084-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1084-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1084-L1085) · [Before (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L324-L325)

```diff
-       head(xx, Ex, Hx, Kx, rx) {
-         Hx >= 0 && xx < (160 === Hx ? 32 : 16) ? this.u8(Hx | xx) : Ex !== Kx && xx < 256 ? (this.u8(Ex), this.u8(xx)) : xx < 65536 ? (this.u8(Kx), this.u16(xx)) : (this.u8(rx), this.u32(xx))
+       get isMultiview() {
+         return this._multiview
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L327-L332` → after: `L1087-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1087-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1087-L1088) · [Before (L327-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L327-L332)

```diff
-       room(xx) {
-         if (this.at + xx <= this.buf.length) return;
-         let Ex = 2 * this.buf.length;
-         for (; Ex < this.at + xx;) Ex *= 2;
-         const Hx = new Uint8Array(Ex);
-         Hx.set(this.buf.subarray(0, this.at)), this.buf = Hx, this.view = new DataView(Hx.buffer)
+       getClassName() {
+         return "ShaderMaterial"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L334-L335` → after: `L1090-L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1090-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1090-L1091) · [Before (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L334-L335)

```diff
-       u8(xx) {
-         this.room(1), this.buf[this.at++] = xx
+       needAlphaBlending() {
+         return this.alpha < 1 || this._options.needAlphaBlending
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L337-L338` → after: `L1093-L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1093-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1093-L1094) · [Before (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L337-L338)

```diff
-       u16(xx) {
-         this.room(2), this.view.setUint16(this.at, xx, !1), this.at += 2
+       needAlphaTesting() {
+         return this._options.needAlphaTesting
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L340-L341` → after: `L1096-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1096-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1096-L1097) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L340-L341)

```diff
-       u32(xx) {
-         this.room(4), this.view.setUint32(this.at, xx, !1), this.at += 4
+       _checkUniform(TT) {
+         -1 === this._options.uniforms.indexOf(TT) && this._options.uniforms.push(TT)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L343-L391` → after: `L1099-L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1099-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1099-L1100) · [Before (L343-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L343-L391)

```diff
-     }
-   },
-   42110: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Bx
-     });
-     var Kx = Hx(42100);
-     const rx = new TextDecoder("utf-8", {
-       ignoreBOM: !0
-     });
-     class vx {
-       constructor(xx) {
-         this.buf = xx, this.at = 0, this.view = null
-       }
-       bool() {
-         return 0 !== this.u8()
- ... (33 more removed lines; see GitHub link above)
+       setTexture(TT, wT) {
+         return -1 === this._options.samplers.indexOf(TT) && this._options.samplers.push(TT), this._textures[TT] = wT, this
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L393-L394` → after: `L1102-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1102-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1102-L1103) · [Before (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L393-L394)

```diff
-       bytes() {
-         return this.fixed(this.size())
+       setInternalTexture(TT, wT) {
+         return -1 === this._options.samplers.indexOf(TT) && this._options.samplers.push(TT), this._internalTextures[TT] = wT, this
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L396-L398` → after: `L1105-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1105-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1105-L1106) · [Before (L396-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L396-L398)

```diff
-       fixed(xx) {
-         const Ex = this.take(xx);
-         return this.buf.slice(Ex, Ex + xx)
+       removeTexture(TT) {
+         delete this._textures[TT]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L400-L403` → after: `L1108-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1108-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1108-L1109) · [Before (L400-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L400-L403)

```diff
-       index(xx) {
-         const Ex = this.long();
-         if (!(Ex >= 0 && Ex < xx)) throw new RangeError(`avro: index ${Ex} of ${xx}`);
-         return Ex
+       setTextureArray(TT, wT) {
+         return -1 === this._options.samplers.indexOf(TT) && this._options.samplers.push(TT), this._checkUniform(TT), this._textureArrays[TT] = wT, this
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L405-L411` → after: `L1111-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1111-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1111-L1112) · [Before (L405-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L405-L411)

```diff
-       np(xx) {
-         const Ex = [];
-         for (let Hx = this.long(); 0 !== Hx; Hx = this.long()) {
-           Hx = this.block(Hx);
-           for (let Kx = 0; Kx < Hx; Kx++) Ex.push(xx(this))
-         }
-         return Ex
+       setExternalTexture(TT, wT) {
+         return -1 === this._options.externalTextures.indexOf(TT) && this._options.externalTextures.push(TT), this._externalTextures[TT] = wT, this
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L413-L421` → after: `L1114-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1114-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1114-L1115) · [Before (L413-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L413-L421)

```diff
-       map(xx) {
-         const Ex = {};
-         for (let Hx = this.long(); 0 !== Hx; Hx = this.long()) {
-           Hx = this.block(Hx);
-           for (let Kx = 0; Kx < Hx; Kx++) {
-             Ex[this.str()] = xx(this)
-           }
-         }
-         return Ex
+       setFloat(TT, wT) {
+         return this._checkUniform(TT), this._floats[TT] = wT, this
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L423-L424` → after: `L1117-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1117-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1117-L1118) · [Before (L423-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L423-L424)

```diff
-       end() {
-         if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
+       setInt(TT, wT) {
+         return this._checkUniform(TT), this._ints[TT] = wT, this
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L426-L429` → after: `L1120-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1120-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1120-L1121) · [Before (L426-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L426-L429)

```diff
-       block(xx) {
-         let Ex = xx;
-         if (Ex < 0 && (Ex = -Ex, this.long()), Ex > this.buf.length - this.at) throw new RangeError(`avro: block of ${Ex} items in ${this.buf.length-this.at} bytes`);
-         return Ex
+       setUInt(TT, wT) {
+         return this._checkUniform(TT), this._uints[TT] = wT, this
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L431-L432` → after: `L1123-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1123-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1123-L1124) · [Before (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L431-L432)

```diff
-       floats() {
-         return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
+       setFloats(TT, wT) {
+         return this._checkUniform(TT), this._floatsArrays[TT] = wT, this
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L434-L437` → after: `L1126-L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1126-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1126-L1127) · [Before (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L434-L437)

```diff
-       size() {
-         const xx = this.long();
-         if (xx < 0) throw new RangeError(`avro: length ${xx}`);
-         return xx
+       setColor3(TT, wT) {
+         return this._checkUniform(TT), this._colors3[TT] = wT, this
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L439-L442` → after: `L1129-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1129-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1129-L1130) · [Before (L439-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L439-L442)

```diff
-       u8() {
-         const xx = this.buf[this.at];
-         if (void 0 === xx) throw new RangeError("avro: truncated");
-         return this.at++, xx
+       setColor3Array(TT, wT) {
+         return this._checkUniform(TT), this._colors3Arrays[TT] = wT.reduce(((TT, wT) => (TT.push(wT.r, wT.g, wT.b), TT)), []), this
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L444-L447` → after: `L1132-L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1132-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1132-L1133) · [Before (L444-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L444-L447)

```diff
-       take(xx) {
-         const Ex = this.at;
-         if (xx > this.buf.length - Ex) throw new RangeError("avro: truncated");
-         return this.at = Ex + xx, Ex
+       setColor4(TT, wT) {
+         return this._checkUniform(TT), this._colors4[TT] = wT, this
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L449-L680` → after: `L1135-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1135-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1135-L1136) · [Before (L449-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L449-L680)

```diff
-     }
- 
-     function Bx(xx, Ex) {
-       const Hx = new vx(Ex),
-         rx = (0, Kx.jb)(xx, Hx);
-       return Hx.end(), rx
-     }
-   },
-   42100: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       $: () => Zx,
-       D: () => nx,
-       E: () => rx,
-       G: () => ox,
-       K: () => Px,
-       N: () => bx,
- ... (216 more removed lines; see GitHub link above)
+       setColor4Array(TT, wT) {
+         return this._checkUniform(TT), this._colors4Arrays[TT] = wT.reduce(((TT, wT) => (TT.push(wT.r, wT.g, wT.b, wT.a), TT)), []), this
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L682-L686` → after: `L1138-L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1138-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1138-L1139) · [Before (L682-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L682-L686)

```diff
-     }
- 
-     function Dx(xx) {
-       return {
-         entityName: xx.str()
+       setVector2(TT, wT) {
+         return this._checkUniform(TT), this._vectors2[TT] = wT, this
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L688-L704` → after: `L1141-L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1141-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1141-L1142) · [Before (L688-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L688-L704)

```diff
-     }
- 
-     function Fx(xx) {
-       const Ex = xx.index(4);
-       return 0 === Ex ? xx.str() : 1 === Ex ? xx.long() : 2 === Ex ? xx.bool() : Dx(xx)
-     }
- 
-     function Xx(xx) {
-       return 0 === xx.index(2) ? null : function(xx) {
-         return xx.map(Fx)
-       }(xx)
-     }
- 
-     function qx(xx) {
-       return {
-         translationKey: xx.str(),
- ... (1 more removed lines; see GitHub link above)
+       setVector3(TT, wT) {
+         return this._checkUniform(TT), this._vectors3[TT] = wT, this
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L706-L725` → after: `L1144-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1144-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1144-L1145) · [Before (L706-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L706-L725)

```diff
-     }
- 
-     function gx(xx) {
-       return 0 === xx.index(2) ? null : xx.str()
-     }
- 
-     function Vx(xx) {
-       return 0 === xx.index(2) ? null : function(xx) {
-         return {
-           color: gx(xx),
-           colour: gx(xx),
-           fontSize: gx(xx)
-         }
-       }(xx)
-     }
- 
- ... (4 more removed lines; see GitHub link above)
+       setVector4(TT, wT) {
+         return this._checkUniform(TT), this._vectors4[TT] = wT, this
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L727-L736` → after: `L1147-L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1147-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1147-L1148) · [Before (L727-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L727-L736)

```diff
-     }
- 
-     function lx(xx) {
-       const Ex = xx.index(3);
-       return 0 === Ex ? {
-         string: xx.str()
-       } : 1 === Ex ? {
-         styledEntityName: Dx(xx)
-       } : {
-         styledTranslatedText: qx(xx)
+       setQuaternion(TT, wT) {
+         return this._checkUniform(TT), this._quaternions[TT] = wT, this
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L738-L766` → after: `L1150-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1150-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1150-L1151) · [Before (L738-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L738-L766)

```diff
-     }
- 
-     function yx(xx) {
-       const Ex = xx.index(3);
-       return 0 === Ex ? null : 1 === Ex ? xx.str() : xx.long()
-     }
- 
-     function Ux(xx) {
-       return 0 === xx.index(2) ? null : xx.float()
-     }
- 
-     function kx(xx) {
-       return 0 === xx.index(2) ? null : function(xx) {
-         return {
-           color: gx(xx),
-           colour: gx(xx),
- ... (13 more removed lines; see GitHub link above)
+       setQuaternionArray(TT, wT) {
+         return this._checkUniform(TT), this._quaternionsArrays[TT] = wT.reduce(((TT, wT) => (wT.toArray(TT, TT.length), TT)), []), this
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L768-L789` → after: `L1153-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1153-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1153-L1154) · [Before (L768-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L768-L789)

```diff
-     }
- 
-     function Jx(xx) {
-       return xx.str()
-     }
- 
-     function ex(xx) {
-       return xx.np(Jx)
-     }
- 
-     function mx(xx) {
-       return 0 === xx.index(2) ? null : ex(xx)
-     }
- 
-     function Lx(xx) {
-       return {
- ... (6 more removed lines; see GitHub link above)
+       setMatrix(TT, wT) {
+         return this._checkUniform(TT), this._matrices[TT] = wT, this
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L791-L797` → after: `L1156-L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1156-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1156-L1162) · [Before (L791-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L791-L797)

```diff
-     }
- 
-     function Ox(xx) {
-       return {
-         type: xx.str(),
-         action: xx.str(),
-         style: kx(xx)
+       setMatrices(TT, wT) {
+         this._checkUniform(TT);
+         const NT = new Float32Array(16 * wT.length);
+         for (let dT = 0; dT < wT.length; dT++) {
+           wT[dT].copyToArray(NT, 16 * dT)
+         }
+         return this._matrixArrays[TT] = NT, this
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L799-L816` → after: `L1164-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1164-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1164-L1165) · [Before (L799-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L799-L816)

```diff
-     }
- 
-     function Wx(xx) {
-       const Ex = xx.index(7);
-       return 0 === Ex ? {
-         string: xx.str()
-       } : 1 === Ex ? {
-         entityName: Dx(xx)
-       } : 2 === Ex ? {
-         translatedText: qx(xx)
-       } : 3 === Ex ? {
-         styledIcon: Ix(xx)
-       } : 4 === Ex ? {
-         Rx: Mx(xx)
-       } : 5 === Ex ? {
-         styledProgressBar: Lx(xx)
- ... (2 more removed lines; see GitHub link above)
+       setMatrix3x3(TT, wT) {
+         return this._checkUniform(TT), this._matrices3x3[TT] = wT, this
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L818-L921` → after: `L1167-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1167-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1167-L1168) · [Before (L818-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L818-L921)

```diff
-     }
- 
-     function ix(xx) {
-       return xx.np(Wx)
-     }
-     const zx = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];
- 
-     function Nx(xx) {
-       return zx[xx.index(5)]
-     }
- 
-     function Cx(xx) {
-       return 0 === xx.index(2) ? null : xx.double()
-     }
- 
-     function sx(xx) {
- ... (88 more removed lines; see GitHub link above)
+       setMatrix2x2(TT, wT) {
+         return this._checkUniform(TT), this._matrices2x2[TT] = wT, this
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L923-L976` → after: `L1170-L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1170-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1170-L1171) · [Before (L923-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L923-L976)

```diff
-     }
-     const oE = ["playerGone", "rateLimited"];
- 
-     function fE(xx) {
-       return 0 === xx.index(2) ? null : function(xx) {
-         return oE[xx.index(2)]
-       }(xx)
-     }
- 
-     function cE(xx) {
-       return xx.float()
-     }
- 
-     function TE(xx) {
-       return xx.np(cE)
-     }
- ... (38 more removed lines; see GitHub link above)
+       setArray2(TT, wT) {
+         return this._checkUniform(TT), this._vectors2Arrays[TT] = wT, this
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L978-L985` → after: `L1173-L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1173-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1173-L1174) · [Before (L978-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L978-L985)

```diff
-     }
- 
-     function dE(xx) {
-       return {
-         KH: xx.str(),
-         rH: gx(xx),
-         vH: gx(xx),
-         BH: ex(xx)
+       setArray3(TT, wT) {
+         return this._checkUniform(TT), this._vectors3Arrays[TT] = wT, this
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L987-L998` → after: `L1176-L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1176-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1176-L1177) · [Before (L987-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L987-L998)

```diff
-     }
- 
-     function GE(xx) {
-       return xx.np(dE)
-     }
- 
-     function uE(xx) {
-       return {
-         qK: xx.str(),
-         x: xx.long(),
-         y: xx.long(),
-         z: xx.long()
+       setArray4(TT, wT) {
+         return this._checkUniform(TT), this._vectors4Arrays[TT] = wT, this
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1000-L1025` → after: `L1179-L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1179-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1179-L1180) · [Before (L1000-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L1000-L1025)

```diff
-     }
- 
-     function aE(xx) {
-       return xx.np(uE)
-     }
- 
-     function RE(xx) {
-       return 0 === xx.index(2) ? null : function(xx) {
-         return {
-           Kr: xx.float(),
-           rr: xx.long(),
-           vr: xx.long()
-         }
-       }(xx)
-     }
- 
- ... (10 more removed lines; see GitHub link above)
+       setUniformBuffer(TT, wT) {
+         return -1 === this._options.uniformBuffers.indexOf(TT) && this._options.uniformBuffers.push(TT), this._uniformBuffers[TT] = wT, this
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1027-L1038` → after: `L1182-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1182-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1182-L1183) · [Before (L1027-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L1027-L1038)

```diff
-     }
- 
-     function AE(xx) {
-       return 0 === xx.index(2) ? null : function(xx) {
-         return xx.np(tE)
-       }(xx)
-     }
- 
-     function bE(xx) {
-       return {
-         eK: xx.str(),
-         mK: AE(xx)
+       setTextureSampler(TT, wT) {
+         return -1 === this._options.samplerObjects.indexOf(TT) && this._options.samplerObjects.push(TT), this._textureSamplers[TT] = wT, this
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1040-L1045` → after: `L1185-L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1185-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1185-L1186) · [Before (L1040-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L1040-L1045)

```diff
-     }
- 
-     function QE(xx) {
-       return {
-         blockName: xx.str(),
-         frequency: xx.float()
+       setStorageBuffer(TT, wT) {
+         return -1 === this._options.storageBuffers.indexOf(TT) && this._options.storageBuffers.push(TT), this._storageBuffers[TT] = wT, this
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1047-L1058` → after: `L1188-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1188-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1188-L1191) · [Before (L1047-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L1047-L1058)

```diff
-     }
- 
-     function nE(xx) {
-       return xx.np(QE)
-     }
- 
-     function wE(xx) {
-       return {
-         Tr: xx.str(),
-         pr: xx.str(),
-         frequency: xx.float(),
-         hr: nE(xx)
+       setDefine(TT, wT) {
+         const NT = TT.trimEnd() + " ",
+           dT = this.options.defines.findIndex((wT => wT === TT || wT.startsWith(NT)));
+         return dT >= 0 && this.options.defines.splice(dT, 1), ("boolean" !== typeof wT || wT) && this.options.defines.push(NT + wT), this
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1060-L1073` → after: `L1193-L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1193-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1193-L1194) · [Before (L1060-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L1060-L1073)

```diff
-     }
- 
-     function DE(xx) {
-       return xx.np(wE)
-     }
- 
-     function FE(xx) {
-       return {
-         blockName: xx.str(),
-         radius: xx.long(),
-         Yr: xx.long(),
-         lK: xx.long(),
-         yK: xx.long(),
-         Sr: xx.float()
+       isReadyForSubMesh(TT, wT, NT) {
+         return this.isReady(TT, NT, wT)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1075-L1089` → after: `L1196-L1360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1196-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1196-L1360) · [Before (L1075-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L1075-L1089)

```diff
-     }
- 
-     function XE(xx) {
-       return xx.np(FE)
-     }
- 
-     function qE(xx) {
-       return {
-         lK: xx.long(),
-         yK: xx.long(),
-         UK: xx.long(),
-         kK: xx.bool(),
-         MK: bE(xx),
-         Br: DE(xx),
-         Zr: XE(xx)
+       isReady(TT, wT, NT) {
+         const dT = NT && this._storeEffectOnSubMeshes;
+         if (this.isFrozen) {
+           const TT = dT ? NT._drawWrapper : this._drawWrapper;
+           if (TT.effect && TT._wasPreviouslyReady && TT._wasPreviouslyUsingInstances === wT) return !0
+         }
+         const rT = this.dTT(),
+           xT = rT.bS(),
+           YT = [],
+           GT = [];
+         let VT = null,
+           mT = this._shaderPath,
+           ST = this._options.uniforms,
+           AT = this._options.uniformBuffers,
+           DT = this._options.samplers;
+         xT.getCaps().multiview && rT.activeCamera && rT.activeCamera.outputRenderTarget && rT.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, YT.push("#define MULTIVIEW"), -1 !== ST.indexOf("viewProjection") && -1 === ST.indexOf("viewProjectionR") &&  … [truncated]
+ ... (149 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1091-L1101` → after: `L1362-L1372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1362-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1362-L1372) · [Before (L1091-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L1091-L1101)

```diff
-     }
- 
-     function gE(xx) {
-       return xx.np(qE)
-     }
- 
-     function VE(xx) {
-       return 0 === xx.index(2) ? null : function(xx) {
-         return {
-           name: xx.str(),
-           ar: gx(xx)
+       hasTexture(TT) {
+         if (super.hasTexture(TT)) return !0;
+         for (const NT in this._textures)
+           if (this._textures[NT] === TT) return !0;
+         const wT = TT.getInternalTexture();
+         for (const NT in this._internalTextures)
+           if (this._internalTextures[NT] === wT) return !0;
+         for (const NT in this._textureArrays) {
+           const wT = this._textureArrays[NT];
+           for (let NT = 0; NT < wT.length; NT++)
+             if (wT[NT] === TT) return !0
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1103-L1110` → after: `L1374-L1450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1374-L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1374-L1450) · [Before (L1103-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L1103-L1110)

```diff
-       }(xx)
-     }
- 
-     function IE(xx) {
-       return 0 === xx.index(2) ? null : function(xx) {
-         return {
-           terrain: VE(xx),
-           Rr: XE(xx)
+         return !1
+       }
+       clone(TT) {
+         const wT = GT.b.Clone((() => new ST(TT, this.dTT(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
+         wT.name = TT, wT.id = TT, "object" === typeof wT._shaderPath && (wT._shaderPath = {
+           ...wT._shaderPath
+         }), this._options = {
+           ...this._options
+         };
+         const NT = Object.keys(this._options);
+         for (const dT of NT) {
+           const TT = this._options[dT];
+           Array.isArray(TT) && (this._options[dT] = TT.slice(0))
+         }
+         this.stencil.copyTo(wT.stencil);
+         for (const dT in this._textures) wT.setTexture(dT, this._textures[dT]);
+ ... (61 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1112` → after: `L1452-L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1452-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1452-L1475) · [Before (L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L1112)

```diff
-       }(xx)
+         for (wT in TT.colors4Arrays = {}, this._colors4Arrays) TT.colors4Arrays[wT] = this._colors4Arrays[wT];
+         for (wT in TT.vectors2 = {}, this._vectors2) {
+           const NT = this._vectors2[wT];
+           TT.vectors2[wT] = [NT.x, NT.y]
+         }
+         for (wT in TT.vectors3 = {}, this._vectors3) {
+           const NT = this._vectors3[wT];
+           TT.vectors3[wT] = [NT.x, NT.y, NT.z]
+         }
+         for (wT in TT.vectors4 = {}, this._vectors4) {
+           const NT = this._vectors4[wT];
+           TT.vectors4[wT] = [NT.x, NT.y, NT.z, NT.w]
+         }
+         for (wT in TT.quaternions = {}, this._quaternions) TT.quaternions[wT] = this._quaternions[wT].xdT();
+         for (wT in TT.matrices = {}, this._matrices) TT.matrices[wT] = this._matrices[wT].xdT();
+         for (wT in TT.matrixArray = {}, this._matrixArrays) TT.matrixArray[wT] = this._matrixArrays[wT];
+ ... (8 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1114-L1119` → after: `L1477-L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1477-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1477-L1552) · [Before (L1114-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L1114-L1119)

```diff
- 
-     function lE(xx) {
-       return 0 === xx.index(2) ? null : function(xx) {
-         return {
-           layers: gE(xx),
-           dr: IE(xx)
+     ST.SnippetUrl = "https://snippet.babylonjs.com";
+     var AT, DT, MT = NT(41188);
+     class uT extends rT.e {
+       _isShaderMaterial(TT) {
+         return !!TT && "ShaderMaterial" === TT.getClassName()
+       }
+       constructor(TT) {
+         let wT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           rT = arguments.length > 5 ? arguments[5] : void 0,
+           xT = arguments.length > 6 ? arguments[6] : void 0,
+           YT = arguments.length > 7 ? arguments[7] : void 0;
+         super(TT, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, wT, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = rT, this.useVertexAlpha = xT, this.color = new  … [truncated]
+         const GT = {
+           attributes: [yT.j.PositionKind],
+           uniforms: ["world", "viewProjection"],
+           needAlphaBlending: !0,
+ ... (60 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1121` → after: `L1554-L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1554-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/314.js#L1554-L1570) · [Before (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/314.js#L1121)

```diff
-       }(xx)
+         return new uT(TT, this.dTT(), wT, this, NT)
+       }
+       createInstance(TT) {
+         const wT = new fT(TT, this);
+         if (this.nyT) {
+           wT.nyT = {};
+           for (const TT in this.nyT) wT.nyT[TT] = this.nyT[TT]
+         }
+         return wT
+       }
+       serialize(TT) {
+         super.serialize(TT), TT.color = this.color.xdT(), TT.alpha = this.alpha
+       }
+       static Parse(TT, wT) {
+         const NT = new uT(TT.name, wT);
+         return NT.color = dT.d.FromArray(TT.color), NT.alpha = TT.alpha, NT
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/315.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/315.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/315.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/315.js#L4-L7)

```diff
-   42286: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => rx,
-       f: () => vx
+   41760: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       default: () => zN
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L9` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/315.js#L8-L12) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/315.js#L9)

```diff
-     let Kx = Number.NEGATIVE_INFINITY;
+     var dT = NT(78),
+       yT = NT(1318),
+       rT = NT.n(yT);
+     const xT = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       YT = 3e3;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L11-L12` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/315.js#L14-L15) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/315.js#L11-L12)

```diff
-     function rx() {
-       Kx = performance.now()
+     function GT(TT) {
+       return TT.down && TT.inPlay && !TT.bound
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L16` → after: `L19-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L19-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/315.js#L19-L37) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/315.js#L16)

```diff
-       return Ex - Kx <= xx
+       let NT = 0,
+         dT = TT.length;
+       for (; NT < dT;) {
+         const yT = NT + dT >> 1;
+         TT[yT].atMs <= wT ? NT = yT + 1 : dT = yT
+       }
+       return NT - 1
+     }
+ 
+     function VT(TT) {
+       let {
+         code: wT,
+         unbound: NT
+       } = TT;
+       return `${wT}:${NT}`
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L24-L45` → after: `L40-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L40-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/315.js#L40-L72) · [Before (L24-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/315.js#L24-L45)

```diff
-       stop: () => Kx,
-       fade: () => Kx,
-       rate: () => Kx,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => Kx,
-       setPannerAttr: () => Kx,
-       setPosition: () => Kx,
-       setMuffle: () => Kx
-     }
-   },
-   42290: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Tx,
-       f: () => cx,
-       j: () => fx
- ... (6 more removed lines; see GitHub link above)
+       Mouse1: "Left click",
+       Mouse2: "Middle click",
+       Mouse3: "Right click",
+       Mouse4: "Back button",
+       Mouse5: "Forward button",
+       Space: "Space",
+       Escape: "Esc",
+       ShiftLeft: "Shift",
+       ShiftRight: "Right Shift",
+       ControlLeft: "Ctrl",
+       ControlRight: "Right Ctrl",
+       AltLeft: "Alt",
+       AltRight: "Right Alt",
+       MetaLeft: "Meta",
+       MetaRight: "Right Meta",
+       ArrowUp: "\u2191",
+ ... (17 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L48-L53` → after: `L75-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L75-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/315.js#L75-L91) · [Before (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/315.js#L48-L53)

```diff
-       Bx = !0;
-       try {
-         xx()
-       } finally {
-         Bx = !1
-       }
+       var wT;
+       const NT = mT[TT];
+       if (void 0 !== NT) return NT;
+       const dT = null !== (wT = /^(?:Key|Digit)(.)$/.exec(TT)) && void 0 !== wT ? wT : /^Numpad(.+)$/.exec(TT);
+       return null !== dT ? TT.startsWith("Numpad") ? `Num ${dT[1]}` : dT[1] : TT
+     }
+     const BT = 250,
+       FT = 60;
+     var RT = NT(1513);
+     const ST = 6;
+ 
+     function AT(TT) {
+       const wT = Math.max(0, Math.floor(TT / 1e3)),
+         NT = Math.floor(wT / 3600),
+         dT = Math.floor(wT % 3600 / 60),
+         yT = String(wT % 60).padStart(2, "0");
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L57-L68` → after: `L95-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L95-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/315.js#L95-L103) · [Before (L57-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/315.js#L57-L68)

```diff
-       if (Bx) return !1;
-       switch (xx) {
-         case Kx.L.MouseDown:
-         case Kx.L.MouseUp:
-         case Kx.L.TouchStart:
-         case Kx.L.TouchEnd:
-         case Kx.L.TouchCancel:
-         case Kx.L.TouchButton:
-           return !0;
-         case Kx.L.KeyDown:
-         case Kx.L.KeyUp:
-           return 0 === (Ex & rx.f.Repeat) && !(0, vx.e)(document.activeElement);
+       return getComputedStyle(TT).getPropertyValue(wT).trim()
+     }
+ 
+     function MT(TT, wT) {
+       switch (TT.kind) {
+         case "note":
+           return TT.label;
+         case "hidden":
+           return wT.tabHidden;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L70` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/315.js#L105) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/315.js#L70)

```diff
-           return !1
+           return wT[TT.kind]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L75-L77` → after: `L110-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L110-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/315.js#L110-L535) · [Before (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/315.js#L75-L77)

```diff
-       ox || (ox = !0, queueMicrotask((() => {
-         ox = !1, xx()
-       })))
+       let {
+         draw: wT,
+         className: NT
+       } = TT;
+       const yT = (0, dT.useRef)(null);
+       return (0, dT.useEffect)((() => {
+         const TT = yT.current,
+           NT = TT.getContext("2d");
+         if (null === wT || null === NT) return;
+         const {
+           clientWidth: dT,
+           clientHeight: rT
+         } = TT, xT = window.devicePixelRatio;
+         TT.width = Math.round(dT * xT), TT.height = Math.round(rT * xT), NT.setTransform(xT, 0, 0, xT, 0, 0), wT(NT, dT, rT, TT)
+       }), [wT]), (0, RT.jsx)("canvas", {
+         ref: yT,
+ ... (410 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L95` → after: `L539-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/315.js#L539-L540) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/315.js#L95)

```diff
-       Kx = xx
+       var wT, NT, dT;
+       return TT.type === cT.b.IncrementalSnapshot ? pT.has(null !== (NT = null === (dT = TT.data) || void 0 === dT ? void 0 : dT.source) && void 0 !== NT ? NT : -1) : TT.type === cT.b.Custom && (null === (wT = TT.data) || void 0 === wT ? void 0 : wT.tag) === nT
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L99` → after: `L553-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L553-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/315.js#L553-L561) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/315.js#L99)

```diff
-       Kx === xx && (Kx = null)
+       var wT, NT;
+       const dT = TT.data;
+       if (TT.type !== cT.b.IncrementalSnapshot || (null === dT || void 0 === dT ? void 0 : dT.source) !== cT.e.MouseInteraction) return null;
+       const yT = IT[null !== (wT = dT.type) && void 0 !== wT ? wT : -1],
+         rT = null !== yT && void 0 !== yT ? yT : tT[null !== (NT = dT.type) && void 0 !== NT ? NT : -1];
+       return void 0 === rT ? null : {
+         kind: 1 === dT.pointerType ? "touch" : rT,
+         change: void 0 === yT ? -1 : 1
+       }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L102` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/315.js#L564) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/315.js#L102)

```diff
-     function Bx() {
+     function HT(TT) {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L104` → after: `L566-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L566-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/315.js#L566-L601) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/315.js#L104)

```diff
-       null === (xx = Kx) || void 0 === xx || xx()
+       return TT.type === cT.b.IncrementalSnapshot && (null === (wT = TT.data) || void 0 === wT ? void 0 : wT.source) === cT.e.Scroll
+     }
+ 
+     function Tw(TT, wT, NT) {
+       const dT = [],
+         yT = {},
+         rT = (TT, wT) => {
+           const NT = yT[TT];
+           void 0 !== NT && (dT.push({
+             startMs: NT.sinceMs,
+             endMs: Math.min(wT, NT.sinceMs + 6e4)
+           }), delete yT[TT])
+         };
+       let xT = 0;
+       const YT = TT => {
+         for (; xT < NT.length && NT[xT].startMs <= TT; xT++) rT("mouse", NT[xT].startMs), rT("touch", NT[xT].startMs)
+ ... (20 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L106-L107` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/315.js#L603) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/315.js#L106-L107)

```diff
-   },
-   42263: (xx, Ex, Hx) => {
+ 
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L109` → after: `L605-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L605-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/315.js#L605-L622) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/315.js#L109)

```diff
-       if (!Object.prototype.hasOwnProperty.call(xx, Ex)) throw new TypeError("attempted to use private field on non-instance");
+       const NT = [];
+       for (const xT of TT)
+         if (xT.type === cT.b.Custom) {
+           var dT;
+           const TT = null === (dT = xT.data) || void 0 === dT ? void 0 : dT.tag,
+             yT = void 0 === TT ? void 0 : OT[TT];
+           void 0 !== yT && NT.push({
+             kind: yT,
+             atMs: wT.toEpoch(xT.timestamp)
+           })
+         } else if (xT.type === cT.b.Plugin) {
+         var yT, rT;
+         const TT = xT.data;
+         "rrweb/console@1" !== (null === TT || void 0 === TT ? void 0 : TT.plugin) || "error" !== (null === (yT = TT.payload) || void 0 === yT ? void 0 : yT.level) && "assert" !== (null === (rT = TT.payload) || void 0 === rT ? void 0 : rT.level) || NT.push({
+           kind: "error",
+           atMs: wT.toEpoch(xT.timestamp)
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L112-L120` → after: `L625-L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L625-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/315.js#L625-L1043) · [Before (L112-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/315.js#L112-L120)

```diff
-     Hx.d(Ex, {
-       c: () => Kx
-     })
-   },
-   42265: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => rx
-     });
-     var Kx = 0;
+     const Nw = 3e6;
+     class dw {
+       constructor(TT, wT) {
+         let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
+           dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Nw;
+         this.fetchUrls = TT, this.onUrls = wT, this.wallNowMs = NT, this.refreshableAfterMs = dT, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = NT()
+       }
+       get refreshing() {
+         return this.inFlight
+       }
+       request() {
+         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
+         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
+         const TT = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
+         TT > 0 ? this.timer = setTimeout((() => {
+           this.timer = null, this.request()
+ ... (403 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L123` → after: `L1046-L2710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L1046-L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/315.js#L1046-L2710) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/315.js#L123)

```diff
-       return "__private_" + Kx++ + "_" + xx
+       return uw.test(TT.replace(Aw, '""'))
+     }
+ 
+     function gw(TT) {
+       let wT = "between";
+       for (let NT = 0; NT < TT.length; NT++) {
+         const dT = TT[NT];
+         if ("/" === dT && "*" === TT[NT + 1]) {
+           if (NT = TT.indexOf("*/", NT + 2), -1 === NT) return "open";
+           NT++, wT = "between"
+         } else if ('"' === dT || "'" === dT) {
+           for (NT++; NT < TT.length && TT[NT] !== dT && !/[\n\r\f]/.test(TT[NT]); NT++) "\\" === TT[NT] && NT++;
+           if (NT >= TT.length) return "open";
+           wT = "token"
+         } else "\\" === dT ? (NT++, wT = "token") : ";" === dT || "{" === dT || "}" === dT ? wT = "between" : /\s/.test(dT) || (wT = "token")
+       }
+ ... (1649 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/316.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/316.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/316.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/316.js#L4)

```diff
-   42407: (xx, Ex, Hx) => {
+   41762: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6-L8` → after: `L7-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/316.js#L7-L10) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/316.js#L6-L8)

```diff
-       d: () => hx,
-       f: () => fx,
-       g: () => Tx
+       b: () => Lx,
+       e: () => Ex,
+       h: () => ix,
+       l: () => VG
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10-L15` → after: `L12-L9364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L12-L9364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/316.js#L12-L9364) · [Before (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/316.js#L10-L15)

```diff
-     var Kx = Hx(2440),
-       rx = Hx(1518),
-       vx = Hx(42100),
-       Bx = Hx(42103),
-       ox = Hx(42115);
-     const fx = new class {
+     var dT, yT = Object.defineProperty,
+       rT = (TT, wT, NT) => ((TT, wT, NT) => wT in TT ? yT(TT, wT, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: NT
+       }) : TT[wT] = NT)(TT, "symbol" !== typeof wT ? wT + "" : wT, NT),
+       xT = Object.defineProperty,
+       YT = (TT, wT, NT) => ((TT, wT, NT) => wT in TT ? xT(TT, wT, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: NT
+       }) : TT[wT] = NT)(TT, "symbol" !== typeof wT ? wT + "" : wT, NT),
+       GT = (TT => (TT[TT.Document = 0] = "Document", TT[TT.DocumentType = 1] = "DocumentType", TT[TT.Element = 2] = "Element", TT[TT.Text = 3] = "Text", TT[TT.CDATA = 4] = "CDATA", TT[TT.Comment = 5] = "Comment", TT))(GT || {});
+     const oT = {
+ ... (9337 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L17` → after: `L9366-L9476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9366-L9476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/316.js#L9366-L9476) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/316.js#L17)

```diff
-         this.members = new Map
+         let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
+           wT = arguments.length > 1 ? arguments[1] : void 0;
+         rT(this, "timeOffset", 0), rT(this, "speed"), rT(this, "actions"), rT(this, "raf", null), rT(this, "lastTimestamp"), this.actions = TT, this.speed = wT.speed
+       }
+       addAction(TT) {
+         const wT = !0 === this.raf;
+         if (!this.actions.length || this.actions[this.actions.length - 1].delay <= TT.delay) this.actions.push(TT);
+         else {
+           const wT = this.findActionIndex(TT);
+           this.actions.splice(wT, 0, TT)
+         }
+         wT && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
+       }
+       start() {
+         this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
+       }
+ ... (95 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L19-L23` → after: `L9478-L9601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9478-L9601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/316.js#L9478-L9601) · [Before (L19-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/316.js#L19-L23)

```diff
-       apply(xx) {
-         const Ex = {
-           added: [],
-           removed: [],
-           settingChanges: []
+     }
+ 
+     function nY(TT) {
+       return "string" == typeof TT ? {
+         type: TT
+       } : TT
+     }
+ 
+     function vY(TT, wT) {
+       return {
+         value: TT,
+         context: wT,
+         actions: [],
+         changed: !1,
+         matches: pY(TT)
+       }
+ ... (108 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L25-L37` → after: `L9603-L9719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9603-L9719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/316.js#L9603-L9719) · [Before (L25-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/316.js#L25-L37)

```diff
-         for (const Kx of xx.HH) {
-           let xx = this.members.get(Kx.KH);
-           if (xx || (xx = {
-               name: null,
-               settings: {}
-             }, this.members.set(Kx.KH, xx), Ex.added.push(Kx.KH)), null !== Kx.rH && (xx.name = Kx.rH), null !== Kx.vH || Kx.BH.length > 0) {
-             const Hx = null === Kx.vH ? {} : JSON.parse(Kx.vH);
-             Object.assign(xx.settings, Hx);
-             for (const Ex of Kx.BH) delete xx.settings[Ex], Hx[Ex] = void 0;
-             Ex.settingChanges.push({
-               playerId: Kx.KH,
-               settings: Hx
-             })
+       return rT
+     }
+     var CY = function(TT, wT) {
+       return TT.actions.forEach((function(NT) {
+         var dT = NT.exec;
+         return dT && dT(TT.context, wT)
+       }))
+     };
+ 
+     function ZY(TT) {
+       var wT = TT.initialState,
+         NT = jY.NotStarted,
+         dT = new Set,
+         yT = {
+           _machine: TT,
+           send: function(yT) {
+ ... (101 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L40-L46` → after: `L9722-L9870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9722-L9870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/316.js#L9722-L9870) · [Before (L40-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/316.js#L40-L46)

```diff
-         for (const Kx of xx.oH) {
-           const xx = this.members.get(Kx);
-           var Hx;
-           if (xx) this.members.delete(Kx), Ex.removed.push({
-             playerId: Kx,
-             name: null !== (Hx = xx.name) && void 0 !== Hx ? Hx : void 0
-           })
+       }, {
+         actions: {
+           castEvent: sY({
+             lastPlayedEvent: (TT, wT) => "CAST_EVENT" === wT.type ? wT.payload.event : TT.lastPlayedEvent
+           }),
+           recordTimeOffset: sY(((TT, wT) => {
+             let NT = TT.timeOffset;
+             return "payload" in wT && "timeOffset" in wT.payload && (NT = wT.payload.timeOffset), {
+               ...TT,
+               timeOffset: NT,
+               baselineTime: TT.events[0].timestamp + NT
+             }
+           })),
+           play(TT) {
+             var wT;
+             const {
+ ... (133 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L50-L51` → after: `L9874-L9963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9874-L9963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/316.js#L9874-L9963) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/316.js#L50-L51)

```diff
-       has(xx) {
-         return this.members.has(xx)
+     }
+     const TG = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
+     async function wG(TT) {
+       let {
+         mutation: wT,
+         target: NT,
+         type: dT,
+         imageMap: yT,
+         errorHandler: rT
+       } = TT;
+       try {
+         const TT = function(TT, wT) {
+           try {
+             return wT === Kx.WebGL ? TT.getContext("webgl") || TT.getContext("experimental-webgl") : TT.getContext("webgl2")
+           } catch (NT) {
+             return null
+ ... (74 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L53-L54` → after: `L9965-L9970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9965-L9970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/316.js#L9965-L9970) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/316.js#L53-L54)

```diff
-       ids() {
-         return [...this.members.keys()]
+     }
+     class dG {
+       constructor(TT) {
+         rT(this, "mediaMap", new Map), rT(this, "warn"), rT(this, "service"), rT(this, "speedService"), rT(this, "emitter"), rT(this, "getCurrentTime"), rT(this, "metadataCallbackMap", new Map), this.warn = TT.warn, this.service = TT.service, this.speedService = TT.speedService,  … [truncated]
+           this.syncAllMediaElements()
+         }))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L56-L58` → after: `L9972-L9978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9972-L9978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/316.js#L9972-L9978) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/316.js#L56-L58)

```diff
-       getName(xx) {
-         var Ex, Hx;
-         return null !== (Ex = null === (Hx = this.members.get(xx)) || void 0 === Hx ? void 0 : Hx.name) && void 0 !== Ex ? Ex : void 0
+       syncAllMediaElements() {
+         let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           pause: !1
+         };
+         this.mediaMap.forEach(((wT, NT) => {
+           this.syncTargetWithState(NT), TT.pause && NT.pause()
+         }))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L60-L62` → after: `L9980-L9981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9980-L9981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/316.js#L9980-L9981) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/316.js#L60-L62)

```diff
-       getSettings(xx) {
-         var Ex;
-         return null === (Ex = this.members.get(xx)) || void 0 === Ex ? void 0 : Ex.settings
+       start() {
+         this.syncAllMediaElements()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L64-L66` → after: `L9983-L9986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9983-L9986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/316.js#L9983-L9986) · [Before (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/316.js#L64-L66)

```diff
-       getSetting(xx, Ex) {
-         var Hx;
-         return null === (Hx = this.members.get(xx)) || void 0 === Hx ? void 0 : Hx.settings[Ex]
+       pause() {
+         this.syncAllMediaElements({
+           pause: !0
+         })
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L68-L69` → after: `L9988-L10000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9988-L10000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/316.js#L9988-L10000) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/316.js#L68-L69)

```diff
-       clear() {
-         this.members.clear()
+       seekTo(TT) {
+         let {
+           time: wT,
+           target: NT,
+           mediaState: dT
+         } = TT;
+         if (dT.isPlaying) {
+           const TT = (wT - dT.lastInteractionTimeOffset) / 1e3 * dT.playbackRate,
+             yT = "duration" in NT && NT.duration;
+           if (Number.isNaN(yT)) return void this.waitForMetadata(NT);
+           let rT = dT.currentTimeAtLastInteraction + TT;
+           NT.loop && !1 !== yT && (rT %= yT), NT.currentTime = rT
+         } else NT.pause(), NT.currentTime = dT.currentTimeAtLastInteraction
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L71-L72` → after: `L10002-L10108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10002-L10108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/316.js#L10002-L10108) · [Before (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/316.js#L71-L72)

```diff
-     };
-     let cx = {};
+       waitForMetadata(TT) {
+         if (this.metadataCallbackMap.has(TT)) return;
+         if (!("addEventListener" in TT)) return;
+         const wT = () => {
+           this.metadataCallbackMap.delete(TT);
+           const wT = this.mediaMap.get(TT);
+           wT && this.seekTo({
+             time: this.getCurrentTime(),
+             target: TT,
+             mediaState: wT
+           })
+         };
+         this.metadataCallbackMap.set(TT, wT), TT.addEventListener("loadedmetadata", wT, {
+           once: !0
+         })
+       }
+ ... (91 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L74-L75` → after: `L10110-L10118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10110-L10118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/316.js#L10110-L10118) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/316.js#L74-L75)

```diff
-     function Tx(xx) {
-       return cx[xx]
+     function yG(TT, wT) {
+       if ("DIALOG" !== TT.nodeName || TT instanceof dr) return;
+       const NT = TT,
+         dT = NT.open,
+         yT = dT && NT.matches("dialog:modal"),
+         rT = NT.getAttribute("rr_open_mode"),
+         xT = "string" === typeof(null == wT ? void 0 : wT.attributes.open) || "string" === typeof NT.getAttribute("open"),
+         YT = "modal" === rT;
+       dT && !(yT && "non-modal" === rT || !yT && YT) || (NT.isConnected ? (dT && NT.close(), xT && (YT ? NT.showModal() : NT.show())) : console.warn("dialog is not attached to the dom", NT))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L79-L80` → after: `L10121-L10124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10121-L10124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/316.js#L10121-L10124) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/316.js#L79-L80)

```diff
-     function hx(xx) {
-       return px.add(xx)
+     function rG(TT, wT) {
+       if ("DIALOG" !== TT.nodeName || TT instanceof dr) return;
+       const NT = TT;
+       NT.isConnected ? null === wT.attributes.open && (NT.removeAttribute("open"), NT.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", NT)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L84-L127` → after: `L10156-L10262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10156-L10262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/316.js#L10156-L10262) · [Before (L84-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/316.js#L84-L127)

```diff
-       px.callEach(xx, "a roster listener")
-     }(0, ox.g)(vx._, (xx => {
-       const Ex = (0, Bx.f)(vx._, xx);
-       if (void 0 === Ex) return;
-       const Hx = Ex.HH.some((xx => {
-           let {
-             KH: Ex,
-             rH: Hx
-           } = xx;
-           return null !== Hx && fx.has(Ex) && fx.getName(Ex) !== Hx
-         })),
-         {
-           added: rx,
-           removed: ox,
-           settingChanges: cx
-         } = fx.apply(Ex),
- ... (28 more removed lines; see GitHub link above)
+       return TT.type == Lx.IncrementalSnapshot && (TT.data.source == Ex.TouchMove || TT.data.source == Ex.MouseInteraction && TT.data.type == ix.TouchStart)
+     }
+     class VG {
+       constructor(TT, wT) {
+         var NT = this;
+         if (rT(this, "wrapper"), rT(this, "iframe"), rT(this, "UNSAFE_replayCanvas", !1), rT(this, "service"), rT(this, "speedService"), rT(this, "config"), rT(this, "usingVirtualDom", !1), rT(this, "virtualDom", new Ur), rT(this, "mouse"), rT(this, "mouseTail", null), rT(this, " … [truncated]
+             this.iframe.style.display = "inherit";
+             for (const wT of [this.mouseTail, this.iframe]) wT && (wT.setAttribute("width", String(TT.width)), wT.setAttribute("height", String(TT.height)))
+           })), rT(this, "applyEventsSynchronously", (TT => {
+             for (const wT of TT) {
+               switch (wT.type) {
+                 case Lx.DomContentLoaded:
+                 case Lx.Load:
+                   continue;
+                 case Lx.FullSnapshot:
+                 case Lx.Meta:
+ ... (91 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L129-L132` → after: `L10264-L10411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10264-L10411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/316.js#L10264-L10411) · [Before (L129-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/316.js#L129-L132)

```diff
-         Px({
-           kind: "cosmetics",
-           updates: Ex
-         })
+         this.config = Object.assign({}, dT, wT), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(Px.Resize, this.handleResize), this.setupDom();
+         for (const rT of this.config.plugins || []) rT.getMirror && rT.getMirror({
+           nodeMirror: this.mirror
+         });
+         this.emitter.on(Px.Flush, (() => {
+           if (this.usingVirtualDom) {
+             const NT = {
+               mirror: this.mirror,
+               applyCanvas: (TT, wT, NT) => {
+                 NG({
+                   event: TT,
+                   mutation: wT,
+                   target: NT,
+                   imageMap: this.imageMap,
+                   canvasEventMap: this.canvasEventMap,
+                   errorHandler: this.warnCanvasMutationFailed.bind(this)
+ ... (132 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L134-L173` → after: `L10413-L10455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10413-L10455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/316.js#L10413-L10455) · [Before (L134-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/316.js#L134-L173)

```diff
-     })), (0, ox.d)((() => {
-       fx.clear(), cx = {}, Kx.c.clear(), Px({
-         kind: "reset",
-         resume: !1
-       })
-     })), (0, ox.f)((() => {
-       fx.clear(), Px({
-         kind: "reset",
-         resume: !0
-       })
-     }))
-   },
-   54415: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       packetTapSource: () => hx
-     });
- ... (24 more removed lines; see GitHub link above)
+       get timer() {
+         return this.service.state.context.timer
+       }
+       on(TT, wT) {
+         return this.emitter.on(TT, wT), this
+       }
+       off(TT, wT) {
+         return this.emitter.off(TT, wT), this
+       }
+       setConfig(TT) {
+         Object.keys(TT).forEach((wT => {
+           TT[wT], this.config[wT] = TT[wT]
+         })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof TT.speed && this.speedService.send({
+           type: "SET_SPEED",
+           payload: {
+             speed: TT.speed
+ ... (27 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L175-L177` → after: `L10457-L10464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10457-L10464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/316.js#L10457-L10464) · [Before (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/316.js#L175-L177)

```diff
-         const xx = null !== (px = null === ox || void 0 === ox ? void 0 : ox.firstView) && void 0 !== px ? px : cx.cb.NotYet,
-           Ex = null !== (hx = null === ox || void 0 === ox ? void 0 : ox.renderPending) && void 0 !== hx ? hx : 0;
-         xx === cx.cb.NotYet && (Tx = !1, Hx.push("the first view hasn't drawn")), 0 !== Ex && (Tx = !1, Hx.push(`${Ex} renderer jobs pending`))
+         this.service.state.matches("paused") || this.service.send({
+           type: "PAUSE"
+         }), this.service.send({
+           type: "PLAY",
+           payload: {
+             timeOffset: TT
+           }
+         }), null == (NT = null == (wT = this.iframe.contentDocument) ? void 0 : wT.getElementsByTagName("html")[0]) || NT.classList.remove("rrweb-paused"), this.emitter.emit(Px.Start)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L179-L227` → after: `L10466-L10589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10466-L10589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/316.js#L10466-L10589) · [Before (L179-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/316.js#L179-L227)

```diff
-       const Px = Bx ? 0 : 1;
-       return {
-         gameState: fx.d.get("gameState"),
-         playerChunkReady: Bx,
-         pendingChunks: Px,
-         pendingByQueue: {
-           playerChunk: Px
-         },
-         sceneReady: Tx,
-         notReady: Hx,
-         playerPosition: Kx,
-         playerSpeed: vx
-       }
-     }
-     const px = [
-       [0, 0, 0],
- ... (33 more removed lines; see GitHub link above)
+       pause(TT) {
+         var wT, NT;
+         void 0 === TT && this.service.state.matches("playing") && this.service.send({
+           type: "PAUSE"
+         }), "number" === typeof TT && (this.play(TT), this.service.send({
+           type: "PAUSE"
+         })), null == (NT = null == (wT = this.iframe.contentDocument) ? void 0 : wT.getElementsByTagName("html")[0]) || NT.classList.add("rrweb-paused"), this.emitter.emit(Px.Pause)
+       }
+       resume() {
+         let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(TT), this.emitter.emit(Px.Resume)
+       }
+       destroy() {
+         this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(Px.Destroy)
+       }
+       startLive(TT) {
+ ... (108 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L230-L242` → after: `L10609-L10685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10609-L10685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/316.js#L10609-L10685) · [Before (L230-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/316.js#L230-L242)

```diff
-         },
-         ticksRun: () => {
-           var Ex, Hx;
-           return null !== (Ex = null === (Hx = xx.header()) || void 0 === Hx ? void 0 : Hx.tickIndex) && void 0 !== Ex ? Ex : null
-         },
-         pose: () => {
-           const xx = Ex();
-           if (null === xx || void 0 === xx || !xx.api.readPosition(xx.api.localId, Hx)) return null;
-           const Kx = xx.api.apiView;
-           return {
-             p: [Hx[0], Hx[1], Hx[2]],
-             h: rx.y.heading(Kx, 0),
-             pi: rx.y.pitch(Kx, 0)
+           of dT) this.attachDocumentToIframe(xT, YT), this.newDocumentQueue = this.newDocumentQueue.filter((TT => TT !== xT));
+         yT.forEach((TT => yG(TT)))
+       }
+       collectIframeAndAttachDocument(TT, wT) {
+         if (Ax(wT, this.mirror)) {
+           const NT = this.newDocumentQueue.find((TT => TT.parentId === this.mirror.getId(wT)));
+           NT && TT.push({
+             mutationInQueue: NT,
+             builtNode: wT
+           })
+         }
+       }
+       waitForStylesheetLoad() {
+         var TT;
+         const wT = null == (TT = this.iframe.contentDocument) ? void 0 : TT.head;
+         if (wT) {
+ ... (61 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L244-L255` → after: `L10687-L10862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10687-L10862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/316.js#L10687-L10862) · [Before (L244-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/316.js#L244-L255)

```diff
-         },
-         eye: () => {
-           const xx = Ex();
-           if (!xx) return null;
-           const Hx = xx.api.apiView;
-           return [rx.y.FEx(Hx, 0, 0), rx.y.FEx(Hx, 0, 1), rx.y.FEx(Hx, 0, 2)]
-         },
-         look: xx => {
-           const Hx = Ex();
-           return !!Hx && (Hx.clientApi.turnCamera([xx[0], xx[1], xx[2]], 0), !0)
-         },
-         move: xx => {
+         }
+       }
+       applyIncremental(TT, wT) {
+         var NT, dT, yT;
+         const {
+           data: rT
+         } = TT;
+         switch (rT.source) {
+           case Ex.Mutation:
+             try {
+               this.applyMutation(rT, wT)
+             } catch (xT) {
+               this.warn(`Exception in mutation ${xT.message||xT}`, rT)
+             }
+             break;
+           case Ex.Drag:
+ ... (160 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L257-L265` → after: `L10864-L10950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10864-L10950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/316.js#L10864-L10950) · [Before (L257-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/316.js#L257-L265)

```diff
-           const Kx = Ex();
-           return null !== (Hx = null === Kx || void 0 === Kx ? void 0 : Kx.padMove(xx.x, xx.y, xx.speed, xx.headingOffset, xx.padBits, 0)) && void 0 !== Hx && Hx
-         },
-         blockAt: (xx, Hx, Kx) => {
-           const rx = Ex();
-           return rx ? rx.chunks.fT(xx, Hx, Kx) : null
-         },
-         roomPlayers: () => Bx.f.ids().length,
-         otherPlayerNames: () => {
+           const yT = NT.YH(wT.id);
+           if (!yT) return;
+           let rT = NT.YH(wT.parentId);
+           if (!rT) return this.warnNodeNotFound(TT, wT.parentId);
+           if (wT.isShadow && ux(rT) && (rT = rT.shadowRoot), NT.removeNodeFromMap(yT), rT) try {
+             rT.removeChild(yT), this.usingVirtualDom && "#text" === yT.nodeName && "STYLE" === rT.nodeName && (null == (dT = rT.rules) ? void 0 : dT.length) > 0 && (rT.rules = [])
+           } catch (YT) {
+             if (!(YT instanceof DOMException)) throw YT;
+             this.warn("parent could not remove child in mutation", rT, yT, TT)
+           }
+         }));
+         const dT = {
+             ...this.legacy_missingNodeRetryMap
+           },
+           yT = [],
+           rT = TT => {
+ ... (71 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L267-L272` → after: `L10952-L11218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R10952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L10952-L11218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/316.js#L10952-L11218) · [Before (L267-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/316.js#L267-L272)

```diff
-           const Hx = null === (xx = Ex()) || void 0 === xx ? void 0 : xx.api.localId;
-           return Bx.f.ids().filter((xx => +xx !== Hx)).map((xx => Bx.f.getName(xx))).filter((xx => !!xx))
-         },
-         clientOption: xx => Kx.d.values[xx],
-         onTicks: xx => (0, vx.C)((Ex => {
-           Ex > 0 && xx()
+           const yT = NT.YH(wT.id);
+           if (!yT) {
+             if (TT.removes.find((TT => TT.id === wT.id))) return;
+             return this.warnNodeNotFound(TT, wT.id)
+           }
+           const rT = yT.parentElement;
+           if (wT.value && rT && "STYLE" === rT.tagName ? yT.textContent = tN(wT.value, this.cache) : yT.textContent = wT.value, this.usingVirtualDom) {
+             const TT = yT.parentNode;
+             (null == (dT = null == TT ? void 0 : TT.rules) ? void 0 : dT.length) > 0 && (TT.rules = [])
+           }
+         })), TT.attributes.forEach((wT => {
+           var dT;
+           const yT = NT.YH(wT.id);
+           if (!yT) {
+             if (TT.removes.find((TT => TT.id === wT.id))) return;
+             return this.warnNodeNotFound(TT, wT.id)
+ ... (251 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/317.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/317.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691)

#### 1. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/317.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/317.js#L4)

```diff
-   42464: (xx, Ex, Hx) => {
+   41775: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L6-L9` → after: `L7-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L7-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/317.js#L7-L24) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/317.js#L6-L9)

```diff
-       AchievementsMenuBody: () => bx,
-       AchievementsTabLabel: () => Gx,
-       AchievementsTabShown: () => tx,
-       default: () => ax
+       FirebaseError: () => dT.e,
+       SDK_VERSION: () => dT.g,
+       _DEFAULT_ENTRY_NAME: () => dT.i,
+       o5: () => dT.k,
+       _addOrOverwriteComponent: () => dT.o,
+       _apps: () => dT.p,
+       _clearComponents: () => dT.q,
+       _components: () => dT.s,
+       _getProvider: () => dT.w,
+       _registerComponent: () => dT.y,
+       _removeServiceInstance: () => dT.z,
+       deleteApp: () => dT.D,
+       getApp: () => dT.G,
+       getApps: () => dT.F,
+       initializeApp: () => dT.K,
+       onLog: () => dT.N,
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L11-L197` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/317.js#L26-L27) · [Before (L11-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/317.js#L11-L197)

```diff
-     Hx(40204);
-     var Kx = Hx(76),
-       rx = Hx(452),
-       vx = Hx(25),
-       Bx = Hx(1391),
-       ox = Hx(1811),
-       fx = Hx(42469),
-       cx = Hx(42499),
-       Tx = Hx(42505),
-       px = Hx(42520),
-       hx = Hx(42581),
-       Px = Hx(42537),
-       Zx = Hx(42587),
-       jx = Hx(40234),
-       Yx = Hx(42605),
-       Sx = Hx(1482);
- ... (171 more removed lines; see GitHub link above)
+     var dT = NT(41778);
+     (0, dT.O)("firebase", "9.23.0", "app")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/318.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/318.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L4)

```diff
-   42471: (xx, Ex, Hx) => {
+   41794: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L7-L8` → after: `L23-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L23-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L23-L30) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L7-L8)

```diff
-       f: () => Bx,
-       h: () => rx
+       h: () => kT,
+       i: () => fT,
+       m: () => uT,
+       q: () => YT,
+       r: () => xT,
+       t: () => zT,
+       x: () => ET,
+       z: () => lT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L10-L14` → after: `L32-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L32-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L32-L177) · [Before (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L10-L14)

```diff
-     var Kx = Hx(40244);
- 
-     function rx(xx) {
-       const Ex = new Map;
-       for (const Kx of xx) {
+     const dT = function(TT) {
+         const wT = [];
+         let NT = 0;
+         for (let dT = 0; dT < TT.length; dT++) {
+           let yT = TT.charCodeAt(dT);
+           yT < 128 ? wT[NT++] = yT : yT < 2048 ? (wT[NT++] = yT >> 6 | 192, wT[NT++] = 63 & yT | 128) : 55296 === (64512 & yT) && dT + 1 < TT.length && 56320 === (64512 & TT.charCodeAt(dT + 1)) ? (yT = 65536 + ((1023 & yT) << 10) + (1023 & TT.charCodeAt(++dT)), wT[NT++] = yT >> 1 … [truncated]
+         }
+         return wT
+       },
+       yT = {
+         byteToCharMap_: null,
+         charToByteMap_: null,
+         byteToCharMapWebSafe_: null,
+         charToByteMapWebSafe_: null,
+         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
+         get ENCODED_VALS() {
+ ... (130 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L16` → after: `L179-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L179-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L179-L189) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L16)

```diff
-         if (Kx) Ex.set(Kx.currency, (null !== (Hx = Ex.get(Kx.currency)) && void 0 !== Hx ? Hx : 0) + Kx.amount)
+         return null === (TT = oT()) || void 0 === TT ? void 0 : TT.config
+       },
+       mT = TT => {
+         var wT;
+         return null === (wT = oT()) || void 0 === wT ? void 0 : wT[`_${TT}`]
+       };
+     class WT {
+       constructor() {
+         this.reject = () => {}, this.resolve = () => {}, this.promise = new Promise(((TT, wT) => {
+           this.resolve = TT, this.reject = wT
+         }))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L18-L22` → after: `L191-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L191-L193) · [Before (L18-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L18-L22)

```diff
-       return [...Ex].map((xx => {
-         let [Ex, Hx] = xx;
-         return {
-           currency: Ex,
-           amount: Hx
+       wrapCallback(TT) {
+         return (wT, NT) => {
+           wT ? this.reject(wT) : this.resolve(NT), "function" === typeof TT && (this.promise.catch((() => {})), 1 === TT.length ? TT(wT) : TT(wT, NT))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L24` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L195) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L24)

```diff
-       }))
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L27-L44` → after: `L198-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L198-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L198-L240) · [Before (L27-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L27-L44)

```diff
-     function vx(xx) {
-       let Ex = 0;
-       for (const Hx of xx.achClaims) Ex += Hx.achXp;
-       return {
-         keys: xx.achClaims.map((xx => {
-           let {
-             achKey: Ex
-           } = xx;
-           return Ex
-         })),
-         xp: Ex,
-         rewards: rx(xx.achClaims.map((xx => {
-           let {
-             achReward: Ex
-           } = xx;
-           return Ex && {
- ... (2 more removed lines; see GitHub link above)
+     function BT() {
+       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
+     }
+ 
+     function FT() {
+       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(BT())
+     }
+ 
+     function RT() {
+       const TT = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
+       return "object" === typeof TT && void 0 !== TT.id
+     }
+ 
+     function ST() {
+       return "object" === typeof navigator && "ReactNative" === navigator.product
+     }
+ ... (27 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L46-L47` → after: `L242-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L242-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L242-L253) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L46-L47)

```diff
-         }))),
-         newLevel: Kx.e ? xx.achNewLevel : null
+         } catch (NT) {
+           wT(NT)
+         }
+       }))
+     }
+ 
+     function uT() {
+       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
+     }
+     class fT extends Error {
+       constructor(TT, wT, NT) {
+         super(wT), this.code = TT, this.customData = NT, this.name = "FirebaseError", Object.setPrototypeOf(this, fT.prototype), Error.captureStackTrace && Error.captureStackTrace(this, kT.prototype.create)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L52-L58` → after: `L283-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L283-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L283-L330) · [Before (L52-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L52-L58)

```diff
-       const Hx = [xx.newLevel, Ex.newLevel].filter((xx => null !== xx));
-       return {
-         keys: [...xx.keys, ...Ex.keys],
-         xp: xx.xp + Ex.xp,
-         rewards: rx([...xx.rewards, ...Ex.rewards]),
-         newLevel: 0 === Hx.length ? null : Math.max(...Hx)
-       }
+       if (TT === wT) return !0;
+       const NT = Object.keys(TT),
+         dT = Object.keys(wT);
+       for (const yT of NT) {
+         if (!dT.includes(yT)) return !1;
+         const NT = TT[yT],
+           rT = wT[yT];
+         if (bT(NT) && bT(rT)) {
+           if (!lT(NT, rT)) return !1
+         } else if (NT !== rT) return !1
+       }
+       for (const yT of dT)
+         if (!NT.includes(yT)) return !1;
+       return !0
+     }
+ 
+ ... (32 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L76-L78` → after: `L334-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L334-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L334-L338) · [Before (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L76-L78)

```diff
-         let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
-           Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ox.e)(Ex, "all");
-         this.record = xx, this.Xp = Ex, this.isScopeUnlockable = Hx, this.releaseNow = Kx
+         this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = wT, this.task.then((() => {
+           TT(this)
+         })).catch((TT => {
+           this.error(TT)
+         }))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L80-L81` → after: `L340-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L340-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L340-L343) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L80-L81)

```diff
-       get release() {
-         return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
+       next(TT) {
+         this.forEachObserver((wT => {
+           wT.next(TT)
+         }))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L83-L84` → after: `L345-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L345-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L345-L348) · [Before (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L83-L84)

```diff
-       isUnlocked(xx) {
-         return Object.hasOwn(this.record.unlocks, xx)
+       error(TT) {
+         this.forEachObserver((wT => {
+           wT.error(TT)
+         })), this.close(TT)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L86-L87` → after: `L350-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L350-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L350-L353) · [Before (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L86-L87)

```diff
-       isClaimed(xx) {
-         return Object.hasOwn(this.record.claims, xx)
+       complete() {
+         this.forEachObserver((TT => {
+           TT.complete()
+         })), this.close()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L89-L90` → after: `L355-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L355-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L355-L373) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L89-L90)

```diff
-       isClaimable(xx) {
-         return this.isUnlocked(xx) && !this.isClaimed(xx) && null !== this.Xp.getDefinition(xx) && this.release.isKeyShown(xx)
+       subscribe(TT, wT, NT) {
+         let dT;
+         if (void 0 === TT && void 0 === wT && void 0 === NT) throw new Error("Missing Observer.");
+         dT = function(TT, wT) {
+           if ("object" !== typeof TT || null === TT) return !1;
+           for (const NT of wT)
+             if (NT in TT && "function" === typeof TT[NT]) return !0;
+           return !1
+         }(TT, ["next", "error", "complete"]) ? TT : {
+           next: TT,
+           error: wT,
+           complete: NT
+         }, void 0 === dT.next && (dT.next = cT), void 0 === dT.error && (dT.error = cT), void 0 === dT.complete && (dT.complete = cT);
+         const yT = this.unsubscribeOne.bind(this, this.observers.length);
+         return this.finalized && this.task.then((() => {
+           try {
+ ... (3 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L92-L97` → after: `L375-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L375-L376) · [Before (L92-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L92-L97)

```diff
-       getClaimableKeys() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         return Object.keys(this.record.unlocks).filter((Ex => {
-           var Hx;
-           return this.isClaimable(Ex) && (null === xx || (null === (Hx = (0, Kx.i)(Ex)) || void 0 === Hx ? void 0 : Hx.scope) === xx)
-         })).sort(((xx, Ex) => this.record.unlocks[xx] - this.record.unlocks[Ex]))
+       unsubscribeOne(TT) {
+         void 0 !== this.observers && void 0 !== this.observers[TT] && (delete this.observers[TT], this.observerCount -= 1, 0 === this.observerCount && void 0 !== this.onNoObservers && this.onNoObservers(this))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L99-L101` → after: `L378-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L378-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L378-L380) · [Before (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L99-L101)

```diff
-       getCounter(xx, Ex) {
-         var Hx;
-         return xx === rx.eb && rx.z.includes(Ex) ? this.getDerivedCounters()[Ex] : null !== (Hx = this.record.counters[(0, Kx.f)(xx, Ex)]) && void 0 !== Hx ? Hx : 0
+       forEachObserver(TT) {
+         if (!this.finalized)
+           for (let wT = 0; wT < this.observers.length; wT++) this.sendOne(wT, TT)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L103-L115` → after: `L382-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L382-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L382-L389) · [Before (L103-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L103-L115)

```diff
-       getDerivedCounters() {
-         const {
-           shown: xx
-         } = this.release;
-         let Ex = 0;
-         for (const Kx in this.record.unlocks) !Kx.startsWith(`${rx.eb}/`) && xx.getDefinition(Kx) && Ex++;
-         const Hx = xx.sets.filter((Ex => Ex !== xx.globalSet && this.isSetMastered(Ex))).length;
-         return {
-           modes_played: this.record.modesPlayed.length,
-           achievements_unlocked: Ex,
-           achievement_xp: this.getAchievementXp(),
-           games_mastered: Hx
-         }
+       sendOne(TT, wT) {
+         this.task.then((() => {
+           if (void 0 !== this.observers && void 0 !== this.observers[TT]) try {
+             wT(this.observers[TT])
+           } catch (NT) {
+             "undefined" !== typeof console && console.error && console.error(NT)
+           }
+         }))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L117-L124` → after: `L391-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L391-L394) · [Before (L117-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L117-L124)

```diff
-       getShownDerivedCounters() {
-         const xx = this.getDerivedCounters(),
-           Ex = {};
-         for (const Hx of rx.z) {
-           const vx = (0, Kx.f)(rx.eb, Hx);
-           this.release.isCounterShown(vx) && (Ex[vx] = xx[Hx])
-         }
-         return Ex
+       close(TT) {
+         this.finalized || (this.finalized = !0, void 0 !== TT && (this.finalError = TT), this.task.then((() => {
+           this.observers = void 0, this.onNoObservers = void 0
+         })))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L126-L130` → after: `L396-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L396-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L396-L450) · [Before (L126-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L126-L130)

```diff
-       getAchievementXp() {
-         let xx = 0;
-         for (const Ex in this.record.claims) {
-           const Hx = this.Xp.getDefinition(Ex);
-           Hx && this.isUnlocked(Ex) && (xx += (0, rx._)(Hx))
+     }
+ 
+     function cT() {}
+     const KT = 1e3,
+       jT = 2,
+       PT = 144e5,
+       qT = .5;
+ 
+     function zT(TT) {
+       let wT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jT;
+       const NT = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KT) * Math.pow(wT, TT),
+         dT = Math.round(qT * NT * (Math.random() - .5) * 2);
+       return Math.min(PT, NT + dT)
+     }
+ 
+     function sT(TT) {
+ ... (39 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L132-L142` → after: `L452-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L452-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L452-L468) · [Before (L132-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L132-L142)

```diff
-         return xx
-       }
-       getPlayXp() {
-         var xx;
-         return Math.floor(null !== (xx = this.record.counters[Kx.c]) && void 0 !== xx ? xx : 0) * fx.c
-       }
-       getXp() {
-         return this.getPlayXp() + this.getAchievementXp()
-       }
-       getLevel() {
-         return (0, cx.i)(this.getXp())
+         return RT(TT[wT])
+       },
+       set: (TT, wT, NT) => (TT[wT] = NT, !0),
+       has: (TT, wT) => TT instanceof IDBTransaction && ("done" === wT || "store" === wT) || wT in TT
+     };
+ 
+     function BT(TT) {
+       return TT !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (YT || (YT = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(TT) ? function() {
+         for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
+         return TT.apply(ST(this), NT), RT(GT.get(this))
+       } : function() {
+         for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
+         return RT(TT.apply(ST(this), NT))
+       } : function(wT) {
+         for (var NT = arguments.length, dT = new Array(NT > 1 ? NT - 1 : 0), yT = 1; yT < NT; yT++) dT[yT - 1] = arguments[yT];
+         const rT = TT.call(ST(this), wT, ...dT);
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L144-L146` → after: `L470-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L470-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L470-L553) · [Before (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L144-L146)

```diff
-       isSetMastered(xx) {
-         const Ex = (0, rx.bb)(xx);
-         return (0, rx.bb)(xx, Number.POSITIVE_INFINITY).length > 0 && Ex.length > 0 && Ex.every((Ex => this.isUnlocked((0, Kx.f)(xx.scope, Ex))))
+     }
+ 
+     function FT(TT) {
+       return "function" === typeof TT ? BT(TT) : (TT instanceof IDBTransaction && function(TT) {
+         if (oT.has(TT)) return;
+         const wT = new Promise(((wT, NT) => {
+           const dT = () => {
+               TT.removeEventListener("complete", yT), TT.removeEventListener("error", rT), TT.removeEventListener("abort", rT)
+             },
+             yT = () => {
+               wT(), dT()
+             },
+             rT = () => {
+               NT(TT.error || new DOMException("AbortError", "AbortError")), dT()
+             };
+           TT.addEventListener("complete", yT), TT.addEventListener("error", rT), TT.addEventListener("abort", rT)
+ ... (68 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L148-L150` → after: `L555-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L555-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L555-L619) · [Before (L148-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L148-L150)

```diff
-       applyIncrement(xx, Ex, Hx, Kx) {
-         const rx = this.addToSum(xx, Ex, Hx);
-         return rx ? this.unlockReachedTargets(rx, Ex, Kx) : []
+     }
+     const kT = "@firebase/app",
+       XT = "0.9.13",
+       UT = new yT.c("@firebase/app"),
+       lT = "@firebase/app-compat",
+       bT = "@firebase/analytics-compat",
+       gT = "@firebase/analytics",
+       eT = "@firebase/app-check-compat",
+       LT = "@firebase/app-check",
+       ET = "@firebase/auth",
+       iT = "@firebase/auth-compat",
+       cT = "@firebase/database",
+       KT = "@firebase/database-compat",
+       jT = "@firebase/functions",
+       PT = "@firebase/functions-compat",
+       qT = "@firebase/installations",
+ ... (49 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L152-L154` → after: `L621-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L621-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L621-L666) · [Before (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L152-L154)

```diff
-       unlockCounterTargets(xx, Ex, Hx) {
-         const Kx = this.getStoredCounterSet(xx, Ex, "sum");
-         return Kx ? this.unlockReachedTargets(Kx, Ex, Hx) : []
+     }
+ 
+     function dw(TT, wT) {
+       TT.container.addOrOverwriteComponent(wT)
+     }
+ 
+     function yw(TT) {
+       const wT = TT.name;
+       if (ww.has(wT)) return UT.debug(`There were multiple attempts to register component ${wT}.`), !1;
+       ww.set(wT, TT);
+       for (const NT of Tw.values()) Nw(NT, TT);
+       return !0
+     }
+ 
+     function rw(TT, wT) {
+       const NT = TT.container.getProvider("heartbeat").getImmediate({
+ ... (30 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L156-L157` → after: `L668-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L668-L669) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L156-L157)

```diff
-       applyMax(xx, Ex, Hx, Kx) {
-         return this.raiseCounter(this.getStoredCounterSet(xx, Ex, "max"), xx, Ex, Hx, Kx)
+       get automaticDataCollectionEnabled() {
+         return this.checkDestroyed(), this._automaticDataCollectionEnabled
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L159-L161` → after: `L671-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L671-L672) · [Before (L159-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L159-L161)

```diff
-       seedCounter(xx, Ex, Hx, Kx) {
-         var rx;
-         return this.raiseCounter(null !== (rx = this.getStoredCounterSet(xx, Ex, "sum")) && void 0 !== rx ? rx : this.getStoredCounterSet(xx, Ex, "max"), xx, Ex, Hx, Kx)
+       set automaticDataCollectionEnabled(TT) {
+         this.checkDestroyed(), this._automaticDataCollectionEnabled = TT
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L163-L167` → after: `L674-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L674-L675) · [Before (L163-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L163-L167)

```diff
-       raiseCounter(xx, Ex, Hx, rx, vx) {
-         var Bx;
-         if (!xx || !(Number.isSafeInteger(rx) && rx >= 0)) return console.warn(`Ignored achievement counter ${Ex}/${Hx} raised to ${rx}`), [];
-         const ox = (0, Kx.f)(Ex, Hx);
-         return rx <= (null !== (Bx = this.record.counters[ox]) && void 0 !== Bx ? Bx : 0) ? [] : (this.record.counters[ox] = rx, this.unlockReachedTargets(xx, Hx, vx))
+       get name() {
+         return this.checkDestroyed(), this._name
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L169-L170` → after: `L677-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L677-L678) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L169-L170)

```diff
-       unlock(xx, Ex, Hx) {
-         return this.unlockWithoutMeta(xx, Ex, Hx) ? [(0, Kx.f)(xx, Ex), ...this.evaluateDerivedUnlocks(Hx)] : []
+       get options() {
+         return this.checkDestroyed(), this._options
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L172-L175` → after: `L680-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L680-L681) · [Before (L172-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L172-L175)

```diff
-       unlockWithoutMeta(xx, Ex, Hx) {
-         const vx = (0, Kx.f)(xx, Ex),
-           Bx = this.Xp.getDefinition(vx);
-         return !Bx || Bx.progress || (0, rx.gb)(Bx, 1e3 * Hx) ? (console.warn(`Ignored direct unlock of achievement ${vx}`), !1) : !(this.isUnlocked(vx) || !this.isScopeUnlockable(xx)) && (this.record.unlocks[vx] = Hx, !0)
+       get config() {
+         return this.checkDestroyed(), this._config
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L177-L181` → after: `L683-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L683-L684) · [Before (L177-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L177-L181)

```diff
-       takeUnannouncedOutOfGame() {
-         const {
-           announcedOutOfGame: xx
-         } = this.record, Ex = px.c.filter((Ex => this.isUnlocked(Ex) && !xx.includes(Ex)));
-         return this.record.announcedOutOfGame = (0, Bx.p)([...xx, ...Ex]), Ex
+       get container() {
+         return this._container
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L183-L185` → after: `L686-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L686-L687) · [Before (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L183-L185)

```diff
-       markModePlayed(xx, Ex) {
-         const Hx = this.Xp.getModeKey(xx);
-         return !this.record.modesPlayed.includes(Hx) && this.record.modesPlayed.length < Bx.e && this.record.modesPlayed.push(Hx), this.evaluateDerivedUnlocks(Ex)
+       get isDeleted() {
+         return this._isDeleted
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L187-L196` → after: `L689-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L689-L690) · [Before (L187-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L187-L196)

```diff
-       evaluateDerivedUnlocks(xx) {
-         const Ex = this.release.shown.globalSet,
-           Hx = [];
-         let Kx;
-         do {
-           Kx = Hx.length;
-           const vx = this.getDerivedCounters();
-           for (const Kx of rx.z) Object.hasOwn(Ex.counters, Kx) && Hx.push(...this.unlockTargetsAt(Ex, Kx, vx[Kx], xx))
-         } while (Hx.length > Kx);
-         return Hx
+       set isDeleted(TT) {
+         this._isDeleted = TT
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L198-L206` → after: `L692-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L692-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L692-L695) · [Before (L198-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L198-L206)

```diff
-       getUnlockSteps(xx) {
-         return xx.map((xx => {
-           const Ex = this.Xp.getDefinition(xx);
-           return {
-             key: xx,
-             unlockedAt: this.record.unlocks[xx],
-             xp: Ex ? (0, rx._)(Ex) : 0
-           }
-         }))
+       checkDestroyed() {
+         if (this.isDeleted) throw ow.create("app-deleted", {
+           appName: this._name
+         })
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L208-L210` → after: `L697-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L697-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L697-L706) · [Before (L208-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L208-L210)

```diff
-       claimWithoutMeta(xx, Ex) {
-         const Hx = (0, Kx.i)(xx);
-         return !!(Hx && this.isClaimable(xx) && this.isScopeUnlockable(Hx.scope)) && (this.record.claims[xx] = Ex, !0)
+     }
+     const hw = "9.23.0";
+ 
+     function mw(TT) {
+       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         NT = TT;
+       if ("object" !== typeof wT) {
+         wT = {
+           name: wT
+         }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L212-L229` → after: `L708-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L708-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L708-L722) · [Before (L212-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L212-L229)

```diff
-       getClaimSteps(xx) {
-         const Ex = xx.map((xx => {
-           const Ex = this.Xp.getDefinition(xx);
-           return Ex ? (0, rx._)(Ex) : 0
-         }));
-         let Hx = this.getXp();
-         for (const rx of Ex) Hx -= rx;
-         let Kx = (0, cx.i)(Hx).level;
-         return xx.map(((xx, rx) => {
-           Hx += Ex[rx];
-           const vx = (0, cx.i)(Hx).level,
-             Bx = {
-               key: xx,
-               xp: Ex[rx],
-               newLevel: vx > Kx ? vx : null
-             };
- ... (2 more removed lines; see GitHub link above)
+       const yT = Object.assign({
+           name: QT,
+           automaticDataCollectionEnabled: !1
+         }, wT),
+         xT = yT.name;
+       if ("string" !== typeof xT || !xT) throw ow.create("bad-app-name", {
+         appName: String(xT)
+       });
+       if (NT || (NT = (0, rT.E)()), !NT) throw ow.create("no-options");
+       const YT = Tw.get(xT);
+       if (YT) {
+         if ((0, rT.z)(NT, YT.options) && (0, rT.z)(yT, YT.config)) return YT;
+         throw ow.create("duplicate-app", {
+           appName: xT
+         })
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L231-L234` → after: `L724-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L724-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L724-L812) · [Before (L231-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L231-L234)

```diff
-       setShowcase(xx) {
-         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-         const Hx = xx.length <= Bx.f && new Set(xx).size === xx.length && xx.every((xx => this.isUnlocked(xx) && null !== this.Xp.getDefinition(xx) && this.release.isKeyShown(xx)));
-         return Hx && (this.record.showcase = [...xx], this.record.showcaseChosenAt = Math.max(Ex, this.record.showcaseChosenAt + 1)), Hx
+       const GT = new dT.e(xT);
+       for (const dT of ww.values()) GT.YTT(dT);
+       const oT = new Vw(NT, yT, GT);
+       return Tw.set(xT, oT), oT
+     }
+ 
+     function Ww() {
+       let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : QT;
+       const wT = Tw.get(TT);
+       if (!wT && TT === QT && (0, rT.E)()) return mw();
+       if (!wT) throw ow.create("no-app", {
+         appName: TT
+       });
+       return wT
+     }
+ 
+ ... (73 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L236-L238` → after: `L814-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L814-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L814-L871) · [Before (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L236-L238)

```diff
-       unlockStoredTargets(xx, Ex) {
-         const Hx = this.Xp.getAchievementSet(xx);
-         return Hx ? Object.keys(Hx.counters).flatMap((xx => "derived" === (0, rx.D)(Hx, xx) ? [] : this.unlockReachedTargets(Hx, xx, Ex))) : []
+     }
+ 
+     function kw(TT) {
+       return `${TT.name}!${TT.options.appId}`
+     }
+     class Xw {
+       constructor(TT) {
+         this.container = TT, this._heartbeatsCache = null;
+         const wT = this.container.getProvider("app").getImmediate();
+         this.yrT = new lw(wT), this._heartbeatsCachePromise = this.yrT.read().then((TT => (this._heartbeatsCache = TT, TT)))
+       }
+       async triggerHeartbeat() {
+         const TT = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
+           wT = Uw();
+         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== wT && !this._heartbeatsCache.heartbeats.some((TT => TT.date === wT))) return this._heartbeatsCache.heartbeats.push({
+           date: wT,
+ ... (42 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L240-L242` → after: `L873-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L873-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L873-L906) · [Before (L240-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L240-L242)

```diff
-       getStoredCounterSet(xx, Ex, Hx) {
-         const Kx = this.Xp.getAchievementSet(xx);
-         return Kx && Object.hasOwn(Kx.counters, Ex) && (0, rx.D)(Kx, Ex) === Hx ? Kx : null
+     }
+ 
+     function Uw() {
+       return (new Date).toISOString().substring(0, 10)
+     }
+     class lw {
+       constructor(TT) {
+         this.app = TT, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
+       }
+       async runIndexedDBEnvironmentCheck() {
+         return !!(0, rT.X)() && (0, rT.db)().then((() => !0)).catch((() => !1))
+       }
+       async read() {
+         if (await this._canUseIndexedDBPromise) {
+           return await async function(TT) {
+             try {
+ ... (18 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L244` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L908) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L244)

```diff
-       addToSum(xx, Ex, Hx) {
+       async overwrite(TT) {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L246-L253` → after: `L910-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L910-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L910-L916) · [Before (L246-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L246-L253)

```diff
-         const vx = this.getStoredCounterSet(xx, Ex, "sum");
-         if (!vx || !(Number.isSafeInteger(Hx) && Hx > 0)) return console.warn(`Ignored achievement increment of ${xx}/${Ex} by ${Hx}`), null;
-         const Bx = (0, Kx.f)(xx, Ex);
-         return this.record.counters[Bx] = (null !== (rx = this.record.counters[Bx]) && void 0 !== rx ? rx : 0) + Hx, vx
-       }
-       unlockReachedTargets(xx, Ex, Hx) {
-         const rx = this.unlockTargetsAt(xx, Ex, this.record.counters[(0, Kx.f)(xx.scope, Ex)], Hx);
-         return rx.length > 0 ? [...rx, ...this.evaluateDerivedUnlocks(Hx)] : []
+         if (await this._canUseIndexedDBPromise) {
+           const NT = await this.read();
+           return fw(this.app, {
+             lastSentHeartbeatDate: null !== (wT = TT.lastSentHeartbeatDate) && void 0 !== wT ? wT : NT.lastSentHeartbeatDate,
+             heartbeats: TT.heartbeats
+           })
+         }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L255-L261` → after: `L918-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L918-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L918-L925) · [Before (L255-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L255-L261)

```diff
-       unlockTargetsAt(xx, Ex, Hx, vx) {
-         const Bx = [];
-         if (!this.isScopeUnlockable(xx.scope)) return Bx;
-         for (const ox of (0, rx.M)(xx, Ex)) {
-           const Ex = (0, Kx.f)(xx.scope, ox),
-             fx = xx.achievements[ox];
-           !(0, rx.gb)(fx, 1e3 * vx) && !this.isUnlocked(Ex) && Hx >= fx.progress.target && (this.record.unlocks[Ex] = vx, this.record.showcase = (0, Tx.b)(this.Xp, Ex, this.record.showcase), Bx.push(Ex))
+       async add(TT) {
+         var wT;
+         if (await this._canUseIndexedDBPromise) {
+           const NT = await this.read();
+           return fw(this.app, {
+             lastSentHeartbeatDate: null !== (wT = TT.lastSentHeartbeatDate) && void 0 !== wT ? wT : NT.lastSentHeartbeatDate,
+             heartbeats: [...NT.heartbeats, ...TT.heartbeats]
+           })
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L269-L309` → after: `L931-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L931-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L931-L934) · [Before (L269-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L269-L309)

```diff
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vx.c;
-       const Hx = {
-           ...(0, Bx.h)(),
-           unlocks: {
-             ...xx.unlocks
-           },
-           claims: {
-             ...xx.claims
-           },
-           counters: {
-             ...xx.counters
-           }
-         },
-         Kx = (0, ox.e)(Ex, xx.releasedScopes),
-         rx = new hx(Hx, Ex, void 0, Kx),
-         fx = {
- ... (25 more removed lines; see GitHub link above)
+       return (0, rT.r)(JSON.stringify({
+         version: 2,
+         heartbeats: TT
+       })).length
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L312-L315` → after: `L939-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L939-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L939-L942) · [Before (L312-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L312-L315)

```diff
-   42469: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       AchievementClientState: () => Sx,
-       achievementClientState: () => ux
+   41785: (TT, wT, NT) => {
+     NT.d(wT, {
+       e: () => YT,
+       i: () => yT
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L317-L329` → after: `L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L944) · [Before (L317-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L317-L329)

```diff
-     var Kx = Hx(142),
-       rx = Hx(30),
-       vx = Hx(40217),
-       Bx = Hx(40840),
-       ox = Hx(40228),
-       fx = Hx(4199),
-       cx = Hx(42492),
-       Tx = Hx(42484),
-       px = Hx(42471),
-       hx = Hx(42474),
-       Px = Hx(2437),
-       Zx = Hx(1646),
-       jx = Hx(1659);
+     var dT = NT(41794);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L331-L341` → after: `L946-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L946-L947) · [Before (L331-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L331-L341)

```diff
-       constructor() {
-         this.listeners = new Set, this.held = []
-       }
-       subscribe(xx) {
-         return this.listeners.add(xx), this.held.length > 0 && queueMicrotask((() => {
-           const xx = this.held;
-           this.held = [];
-           for (const Ex of xx) this.tell(Ex)
-         })), () => {
-           this.listeners.delete(xx)
-         }
+       constructor(TT, wT, NT) {
+         this.name = TT, this.instanceFactory = wT, this.type = NT, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L343-L344` → after: `L949-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L949-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L949-L950) · [Before (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L343-L344)

```diff
-       emit(xx) {
-         0 === this.listeners.size ? this.held.push(xx) : this.tell(xx)
+       setInstantiationMode(TT) {
+         return this.instantiationMode = TT, this
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L346-L347` → after: `L952-L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L952-L953) · [Before (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L346-L347)

```diff
-       dropHeld() {
-         this.held = []
+       setMultipleInstances(TT) {
+         return this.multipleInstances = TT, this
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L349-L350` → after: `L955-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L955-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L955-L959) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L349-L350)

```diff
-       tell(xx) {
-         for (const Ex of this.listeners) Ex(xx)
+       setServiceProps(TT) {
+         return this.serviceProps = TT, this
+       }
+       setInstanceCreatedCallback(TT) {
+         return this.onInstanceCreated = TT, this
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L354-L359` → after: `L964-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L964-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L964-L978) · [Before (L354-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L354-L359)

```diff
-       constructor(xx) {
-         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vx.c;
-         this.sender = xx, this.Xp = Ex, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new Yx, this.backfills = new Yx, this.claimed = new Yx, this.announced = new Set, this.snapshot = this.buildSnapshot(dx())
-       }
-       getSnapshot() {
-         return this.snapshot
+       constructor(TT, wT) {
+         this.name = TT, this.container = wT, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
+       }
+       get(TT) {
+         const wT = this.normalizeInstanceIdentifier(TT);
+         if (!this.instancesDeferred.has(wT)) {
+           const TT = new dT.e;
+           if (this.instancesDeferred.set(wT, TT), this.isInitialized(wT) || this.shouldAutoInitialize()) try {
+             const NT = this.getOrInitializeService({
+               instanceIdentifier: wT
+             });
+             NT && TT.resolve(NT)
+           } catch (NT) {}
+         }
+         return this.instancesDeferred.get(wT).promise
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L361-L363` → after: `L980-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L980-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L980-L994) · [Before (L361-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L361-L363)

```diff
-       subscribe(xx) {
-         return this.listeners.add(xx), () => {
-           this.listeners.delete(xx)
+       getImmediate(TT) {
+         var wT;
+         const NT = this.normalizeInstanceIdentifier(null === TT || void 0 === TT ? void 0 : TT.identifier),
+           dT = null !== (wT = null === TT || void 0 === TT ? void 0 : TT.optional) && void 0 !== wT && wT;
+         if (!this.isInitialized(NT) && !this.shouldAutoInitialize()) {
+           if (dT) return null;
+           throw Error(`Service ${this.name} is not available`)
+         }
+         try {
+           return this.getOrInitializeService({
+             instanceIdentifier: NT
+           })
+         } catch (yT) {
+           if (dT) return null;
+           throw yT
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L366-L367` → after: `L997-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L997-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L997-L1020) · [Before (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L366-L367)

```diff
-       onUnlock(xx) {
-         return this.unlocks.subscribe(xx)
+       getComponent() {
+         return this.component
+       }
+       setComponent(TT) {
+         if (TT.name !== this.name) throw Error(`Mismatching Component ${TT.name} for Provider ${this.name}.`);
+         if (this.component) throw Error(`Component for ${this.name} has already been provided`);
+         if (this.component = TT, this.shouldAutoInitialize()) {
+           if (function(TT) {
+               return "EAGER" === TT.instantiationMode
+             }(TT)) try {
+             this.getOrInitializeService({
+               instanceIdentifier: rT
+             })
+           } catch (wT) {}
+           for (const [TT, NT] of this.instancesDeferred.entries()) {
+             const dT = this.normalizeInstanceIdentifier(TT);
+ ... (8 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L369-L370` → after: `L1022-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1022-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L1022-L1024) · [Before (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L369-L370)

```diff
-       onBackfill(xx) {
-         return this.backfills.subscribe(xx)
+       clearInstance() {
+         let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rT;
+         this.instancesDeferred.delete(TT), this.instancesOptions.delete(TT), this.instances.delete(TT)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L372-L373` → after: `L1026-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1026-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L1026-L1028) · [Before (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L372-L373)

```diff
-       onClaimed(xx) {
-         return this.claimed.subscribe(xx)
+       async delete() {
+         const TT = Array.from(this.instances.values());
+         await Promise.all([...TT.filter((TT => "INTERNAL" in TT)).map((TT => TT.INTERNAL.delete())), ...TT.filter((TT => "_delete" in TT)).map((TT => TT._delete()))])
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L375-L377` → after: `L1030-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L1030-L1031) · [Before (L375-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L375-L377)

```diff
-       setRequestSender(xx) {
-         const Ex = this.sender;
-         return this.sender = xx, Ex
+       isComponentSet() {
+         return null != this.component
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L379-L381` → after: `L1033-L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1033-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L1033-L1035) · [Before (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L379-L381)

```diff
-       applyServerMessage(xx) {
-         const Ex = (0, Bx.h)(xx);
-         Ex && this.apply(Ex)
+       isInitialized() {
+         let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rT;
+         return this.instances.has(TT)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L383-L390` → after: `L1037-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1037-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L1037-L1039) · [Before (L383-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L383-L390)

```diff
-       setShowcase(xx) {
-         return xx.length <= ox.f && new Set(xx).size === xx.length && xx.every((xx => Object.hasOwn(this.snapshot.unlocks, xx) && null !== this.snapshot.shown.getDefinition(xx))) && this.sendShown({
-           achKind: "setShowcase",
-           achKeys: [...xx]
-         }, {
-           ...this.snapshot,
-           showcase: [...xx]
-         })
+       getOptions() {
+         let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rT;
+         return this.instancesOptions.get(TT) || {}
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L392-L401` → after: `L1041-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1041-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L1041-L1053) · [Before (L392-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L392-L401)

```diff
-       claim(xx) {
-         const Ex = [...new Set(xx)].filter((xx => this.snapshot.claimable.includes(xx)));
-         let Hx = !1;
-         for (let Kx = 0; Kx < Ex.length; Kx += Bx.d) {
-           const xx = Ex.slice(Kx, Kx + Bx.d);
-           if (!this.sendShown({
-               achKind: "claim",
-               achKeys: xx
-             }, this.withClaimed(xx))) break;
-           Hx = !0
+       initialize() {
+         let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         const {
+           options: wT = {}
+         } = TT, NT = this.normalizeInstanceIdentifier(TT.instanceIdentifier);
+         if (this.isInitialized(NT)) throw Error(`${this.name}(${NT}) has already been initialized`);
+         if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
+         const dT = this.getOrInitializeService({
+           instanceIdentifier: NT,
+           options: wT
+         });
+         for (const [yT, rT] of this.instancesDeferred.entries()) {
+           NT === this.normalizeInstanceIdentifier(yT) && rT.resolve(dT)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L405-L463` → after: `L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L1057) · [Before (L405-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L405-L463)

```diff
-       claimAll(xx) {
-         const Ex = this.snapshot.claimable.filter((Ex => {
-           var Hx;
-           return null === xx || (null === (Hx = (0, fx.i)(Ex)) || void 0 === Hx ? void 0 : Hx.scope) === xx
-         }));
-         return Ex.length > 0 && this.sendShown({
-           achKind: "claimAll",
-           achScope: xx
-         }, this.withClaimed(Ex))
-       }
-       sendShown(xx, Ex) {
-         const Hx = this.snapshot;
-         return this.snapshot = Ex, this.notify(), !!this.sender.send(xx) || (this.snapshot === Ex && (this.snapshot = Hx, this.notify()), !1)
-       }
-       apply(xx) {
-         switch (xx.achKind) {
- ... (43 more removed lines; see GitHub link above)
+       ym(TT, wT) {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L465-L556` → after: `L1059-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1059-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L1059-L1065) · [Before (L465-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L465-L556)

```diff
-         const Hx = xx.achCreatorSet;
-         for (const Kx of this.announced) Object.hasOwn(xx.achUnlocks, Kx) || this.announced.delete(Kx);
-         this.snapshot = this.buildSnapshot({
-           hasRecord: !0,
-           releasedScopes: null !== (Ex = xx.achReleasedScopes) && void 0 !== Ex ? Ex : [],
-           scopes: xx.achScopes,
-           rewardScopes: xx.achRewardScopes,
-           unlocks: Gx(xx.achUnlocks),
-           claims: Gx(xx.achClaims),
-           counters: Gx(xx.achCounters),
-           companions: Gx(xx.achCompanions),
-           showcase: xx.achShowcase,
-           creatorGames: xx.achCreatorGames.map((xx => {
-             let {
-               achScope: Ex,
-               achGameName: Hx,
- ... (76 more removed lines; see GitHub link above)
+         const dT = this.normalizeInstanceIdentifier(wT),
+           yT = null !== (NT = this.onInitCallbacks.get(dT)) && void 0 !== NT ? NT : new Set;
+         yT.add(TT), this.onInitCallbacks.set(dT, yT);
+         const rT = this.instances.get(dT);
+         return rT && TT(rT, dT), () => {
+           yT.delete(TT)
+         }
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L558` → after: `L1067-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1067-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L1067-L1084) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L558)

```diff
-       withCreatorGameFirst(xx, Ex) {
+       invokeOnInitCallbacks(TT, wT) {
+         const NT = this.onInitCallbacks.get(wT);
+         if (NT)
+           for (const yT of NT) try {
+             yT(TT, wT)
+           } catch (dT) {}
+       }
+       getOrInitializeService(TT) {
+         let {
+           instanceIdentifier: wT,
+           options: NT = {}
+         } = TT, dT = this.instances.get(wT);
+         if (!dT && this.component && (dT = this.component.instanceFactory(this.container, {
+             instanceIdentifier: (yT = wT, yT === rT ? void 0 : yT),
+             options: NT
+           }), this.instances.set(wT, dT), this.instancesOptions.set(wT, NT), this.invokeOnInitCallbacks(dT, wT), this.component.onInstanceCreated)) try {
+ ... (2 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L560-L570` → after: `L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L1086) · [Before (L560-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L560-L570)

```diff
-         const {
-           creatorGames: Kx,
-           creatorSet: rx
-         } = this.snapshot, vx = null === (Hx = (0, fx.i)(xx)) || void 0 === Hx ? void 0 : Hx.scope;
-         if (!rx || vx !== rx.game.scope) return Kx;
-         const Bx = Kx.filter((xx => xx.scope !== vx));
-         return [{
-           scope: vx,
-           name: rx.game.name,
-           playedAt: Ex
-         }, ...Bx].slice(0, ox.l)
+         return dT || null
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L572-L573` → after: `L1088-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1088-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L1088-L1090) · [Before (L572-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L572-L573)

```diff
-       buildSnapshot(xx) {
-         return (0, hx.b)(xx, this.Xp)
+       normalizeInstanceIdentifier() {
+         let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rT;
+         return this.component ? this.component.multipleInstances ? TT : rT : TT
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L575-L576` → after: `L1092-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1092-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L1092-L1093) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L575-L576)

```diff
-       notify() {
-         for (const xx of this.listeners) xx()
+       shouldAutoInitialize() {
+         return !!this.component && "EXPLICIT" !== this.component.instantiationMode
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L579-L592` → after: `L1096-L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1096-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L1096-L1098) · [Before (L579-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L579-L592)

```diff
- 
-     function dx() {
-       return {
-         hasRecord: !1,
-         releasedScopes: Tx.c.releasedSets,
-         scopes: [],
-         rewardScopes: [],
-         unlocks: (0, Kx.f)(),
-         claims: (0, Kx.f)(),
-         counters: (0, Kx.f)(),
-         showcase: [],
-         creatorGames: [],
-         creatorSet: null,
-         companions: (0, Kx.f)()
+     class YT {
+       constructor(TT) {
+         this.name = TT, this.providers = new Map
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L594-L605` → after: `L1100-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1100-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L1100-L1103) · [Before (L594-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L594-L605)

```diff
-     }
- 
-     function Gx(xx) {
-       const Ex = (0, Kx.f)();
-       for (const Hx in xx) Ex[Hx] = xx[Hx];
-       return Ex
-     }
-     const ux = new Sx(new class {
-       constructor() {
-         this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, jx.c.subscribe("connectedGameChanged", (() => {
-           (0, Zx.c)().websocketUrl !== this.queuedFor && this.dropQueued()
-         }))
+       YTT(TT) {
+         const wT = this.getProvider(TT.name);
+         if (wT.isComponentSet()) throw new Error(`Component ${TT.name} has already been registered with ${this.name}`);
+         wT.setComponent(TT)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L607-L615` → after: `L1105-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1105-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L1105-L1106) · [Before (L607-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L607-L615)

```diff
-       send(xx) {
-         if (null === (0, Zx.c)().websocketUrl) return !1;
-         0 === this.queued.length && (this.queuedFor = (0, Zx.c)().websocketUrl), this.queued.push(xx);
-         try {
-           this.flush()
-         } catch (Ex) {
-           return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", Ex), !1
-         }
-         return !0
+       addOrOverwriteComponent(TT) {
+         this.getProvider(TT.name).isComponentSet() && this.providers.delete(TT.name), this.YTT(TT)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L617-L618` → after: `L1108-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1108-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L1108-L1111) · [Before (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L617-L618)

```diff
-       dropQueued() {
-         this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
+       getProvider(TT) {
+         if (this.providers.has(TT)) return this.providers.get(TT);
+         const wT = new xT(TT, this);
+         return this.providers.set(TT, wT), wT
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L620-L634` → after: `L1113-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1113-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L1113-L1114) · [Before (L620-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L620-L634)

```diff
-       flush() {
-         const xx = Date.now();
-         for (; this.sentAtMs.length > 0 && xx - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
-         for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
-           const Ex = this.queued.shift();
-           Px.gameBridge.send("achievementRequest", Ex), this.sentAtMs.push(xx)
-         }
-         this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
-           this.timer = null;
-           try {
-             this.flush()
-           } catch (xx) {
-             this.dropQueued(), console.warn("Dropped achievement requests", xx)
-           }
-         }), this.sentAtMs[0] + 1e4 - xx))
+       getProviders() {
+         return Array.from(this.providers.values())
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L636` → after: `L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L1116) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L636)

```diff
-     })
+     }
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L638` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L1118) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L638)

```diff
-   42484: (xx, Ex, Hx) => {
+   41800: (TT, wT, NT) => {
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L642` → after: `L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L1123) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L642)

```diff
-       j: () => cx
+       k: () => hT
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L644-L660` → after: `L1125-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1125-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L1125-L1129) · [Before (L644-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L644-L660)

```diff
-     var Kx = Hx(40221),
-       rx = Hx(4211),
-       vx = Hx(4199),
-       Bx = Hx(4202);
- 
-     function ox(xx) {
-       return (0, rx.f)() || Kx.g.includes(xx)
-     }
- 
-     function fx(xx, Ex) {
-       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
-       return (0, rx.f)() || (0, Kx.e)(xx, Ex, Hx)
-     }
- 
-     function cx(xx, Ex) {
-       return Ex === Bx.eb || (0, vx.g)(Ex) || ("all" === xx || xx.includes(Ex)) && ox(Ex)
- ... (1 more removed lines; see GitHub link above)
+     const dT = [];
+     var yT;
+     ! function(TT) {
+       TT[TT.DEBUG = 0] = "DEBUG", TT[TT.VERBOSE = 1] = "VERBOSE", TT[TT.INFO = 2] = "INFO", TT[TT.WARN = 3] = "WARN", TT[TT.ERROR = 4] = "ERROR", TT[TT.SILENT = 5] = "SILENT"
+     }(yT || (yT = {}));
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L662-L683` → after: `L1131-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1131-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L1131-L1200) · [Before (L662-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L662-L683)

```diff
-       writes: !0,
-       ui: !0,
-       disabledScopes: [],
-       releasedSets: (0, rx.f)() ? "all" : [],
-       reason: "",
-       by: "",
-       changedAtMs: 0
-     };
-     new Set(Object.keys(Tx)), new Set(["rewards", "unreleasedSets", "playXpRates"])
-   },
-   42480: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => jx
-     });
-     var Kx = Hx(142),
-       rx = Hx(42484),
- ... (6 more removed lines; see GitHub link above)
+         debug: yT.DEBUG,
+         verbose: yT.VERBOSE,
+         info: yT.INFO,
+         warn: yT.WARN,
+         error: yT.ERROR,
+         silent: yT.SILENT
+       },
+       xT = yT.INFO,
+       YT = {
+         [yT.DEBUG]: "log",
+         [yT.VERBOSE]: "log",
+         [yT.INFO]: "info",
+         [yT.WARN]: "warn",
+         [yT.ERROR]: "error"
+       },
+       GT = function(TT, wT) {
+ ... (54 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L687-L693` → after: `L1204-L1205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1204-L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L1204-L1205) · [Before (L687-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L687-L693)

```diff
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fx(xx)).reduce(((Ex, Hx) => Ex + (0, ox._)(xx.achievements[Hx])), 0)
-     }
- 
-     function Tx(xx, Ex, Hx) {
-       return fx(xx).filter((Kx => {
-         const rx = xx.achievements[Kx].progress;
-         return (null === rx || void 0 === rx ? void 0 : rx.counter) === Ex && rx.target > Hx
+       dT.forEach((wT => {
+         wT.setLogLevel(TT)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L697-L742` → after: `L1209-L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1209-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L1209-L1222) · [Before (L697-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L697-L742)

```diff
-     function px(xx) {
-       const Ex = Ex => (0, rx.g)(xx.scope, Ex),
-         Hx = Ex => (0, rx.g)(xx.scope, Ex, "counter");
-       return Object.keys(xx.achievements).every(Ex) && Object.keys(xx.counters).every(Hx) ? xx : {
-         ...xx,
-         achievements: (0, Kx.h)(xx.achievements, Ex),
-         counters: (0, Kx.h)(xx.counters, Hx)
-       }
-     }
-     class hx {
-       constructor(xx, Ex) {
-         this.shown = void 0, this.scopes = void 0, this.isScopeShown = xx => (0, vx.g)(xx) || null !== this.shown.getAchievementSet(xx), this.isKeyShown = xx => {
-           var Ex;
-           const Hx = null === (Ex = (0, vx.i)(xx)) || void 0 === Ex ? void 0 : Ex.scope;
-           return void 0 !== Hx && ((0, vx.g)(Hx) || null !== this.shown.getDefinition(xx))
-         }, this.isCounterShown = xx => {
- ... (30 more removed lines; see GitHub link above)
+     function hT(TT, wT) {
+       for (const NT of dT) {
+         let dT = null;
+         wT && wT.level && (dT = rT[wT.level]), NT.userLogHandler = null === TT ? null : function(wT, NT) {
+           for (var rT = arguments.length, xT = new Array(rT > 2 ? rT - 2 : 0), YT = 2; YT < rT; YT++) xT[YT - 2] = arguments[YT];
+           const GT = xT.map((TT => {
+             if (null == TT) return null;
+             if ("string" === typeof TT) return TT;
+             if ("number" === typeof TT || "boolean" === typeof TT) return TT.toString();
+             if (TT instanceof Error) return TT.message;
+             try {
+               return JSON.stringify(TT)
+             } catch (wT) {
+               return null
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L744-L752` → after: `L1224-L1231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L1224-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/318.js#L1224-L1231) · [Before (L744-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/318.js#L744-L752)

```diff
-           }(px(xx.globalSet), Hx),
-           hx = [Kx, ...Hx],
-           Px = hx.length === xx.sets.length && hx.every((Ex => xx.sets.includes(Ex)));
-         this.shown = Px ? xx : new Bx.b(hx), this.scopes = hx.map((xx => {
-           let {
-             scope: Ex
-           } = xx;
-           return Ex
-         }))
+           })).filter((TT => TT)).join(" ");
+           NT >= (null !== dT && void 0 !== dT ? dT : wT.logLevel) && TT({
+             level: yT[NT].toLowerCase(),
+             message: GT,
+             args: xT,
+             type: wT.name
+           })
+         }
```
