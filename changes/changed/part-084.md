# Changed — Bundle Modifications Report (Part 084 / 175)

- **Updated at**: `2026-12-05T00:12 JST`
- **Part**: `84 / 175` (**410** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 083](part-083.md) · [Part 085 →](part-085.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/322.js` (0vgmun.d6cc5321 → d74n7s.47e0d8cb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/322.js` (181 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6)

#### 13. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L123)

```diff
-     var qI = sI(44704);
+     var Vs = xs(44815);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L139-L140` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L139-L140) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L139-L140)

```diff
-           if (II && (II.computeWorldMatrix(!0), II.kN)) {
-             const RI = II.kN().diagonalLength;
+           if (ss && (ss.computeWorldMatrix(!0), ss.A_)) {
+             const ds = ss.A_().diagonalLength;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L162-L163` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L162-L163) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L162-L163)

```diff
-         this._radiusBounceTransition || (XI.EasingFunction.setEasingMode(XI.EasingMode), this._radiusBounceTransition = qI.d.CreateAnimation("radius", qI.d.ANIMATIONTYPE_FLOAT, 60, XI.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attach … [truncated]
-         const RI = qI.d.TransitionTo("radius", this._attachedCamera.radius + II, this._attachedCamera, this._attachedCamera.rU(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
+         this._radiusBounceTransition || (Fs.EasingFunction.setEasingMode(Fs.EasingMode), this._radiusBounceTransition = Vs.c.CreateAnimation("radius", Vs.c.ANIMATIONTYPE_FLOAT, 60, Fs.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attach … [truncated]
+         const ds = Vs.c.TransitionTo("radius", this._attachedCamera.radius + ss, this._attachedCamera, this._attachedCamera.x_(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L185` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L185) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L185)

```diff
-         this.onTargetFramingAnimationEndObservable = new TI.d, this._mode = wI.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1,  … [truncated]
+         this.onTargetFramingAnimationEndObservable = new Gs.c, this._mode = is.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1,  … [truncated]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L244) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L244)

```diff
-         const RI = this._attachedCamera.rU();
+         const ds = this._attachedCamera.x_();
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L246` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L246) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L246)

```diff
-           II.type !== lI.b.POINTERDOWN ? II.type === lI.b.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
+           ss.type !== qs.c.POINTERDOWN ? ss.type === qs.c.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L248` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L248) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L248)

```diff
-           II && II.kN && this.zoomOnMesh(II, void 0, (() => {
+           ss && ss.A_ && this.zoomOnMesh(ss, void 0, (() => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L257` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L257) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L257)

```diff
-         const II = this._attachedCamera.rU();
+         const ss = this._attachedCamera.x_();
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L264)

```diff
-         const WI = II.kN().boundingBox;
+         const fs = ss.A_().boundingBox;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L277-L278` → after: `L277-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L277-L278) · [Before (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L277-L278)

```diff
-         const WI = new eI.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
-           QI = new eI.n(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+         const fs = new Ys.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+           Bs = new Ys.o(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L281)

```diff
-           eI.n.CheckExtends(RI.min, WI, QI), eI.n.CheckExtends(RI.max, WI, QI)
+           Ys.o.CheckExtends(ds.min, fs, Bs), Ys.o.CheckExtends(ds.max, fs, Bs)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L293` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L293) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L293)

```diff
-         if (WI) sI = new eI.n(0, gI, 0);
+         if (fs) xs = new Ys.o(0, Xs, 0);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L296)

```diff
-           sI = new eI.n(RI.x, gI, RI.z)
+           xs = new Ys.o(ds.x, Xs, ds.z)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L298-L299` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L298-L299) · [Before (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L298-L299)

```diff
-         this._vectorTransition || (this._vectorTransition = qI.d.CreateAnimation("target", qI.d.ANIMATIONTYPE_VECTOR3, 60, wI.EasingFunction)), this._betaIsAnimating = !0;
-         let OI = qI.d.TransitionTo("target", sI, this._attachedCamera, this._attachedCamera.rU(), 60, this._vectorTransition, this._framingTime);
+         this._vectorTransition || (this._vectorTransition = Vs.c.CreateAnimation("target", Vs.c.ANIMATIONTYPE_VECTOR3, 60, is.EasingFunction)), this._betaIsAnimating = !0;
+         let Es = Vs.c.TransitionTo("target", xs, this._attachedCamera, this._attachedCamera.x_(), 60, this._vectorTransition, this._framingTime);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L310` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L310) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L310)

```diff
-         return this._radiusTransition || (this._radiusTransition = qI.d.CreateAnimation("radius", qI.d.ANIMATIONTYPE_FLOAT, 60, wI.EasingFunction)), OI = qI.d.TransitionTo("radius", lI, this._attachedCamera, this._attachedCamera.rU(), 60, this._radiusTransition, this._framingTime … [truncated]
+         return this._radiusTransition || (this._radiusTransition = Vs.c.CreateAnimation("radius", Vs.c.ANIMATIONTYPE_FLOAT, 60, is.EasingFunction)), Es = Vs.c.TransitionTo("radius", qs, this._attachedCamera, this._attachedCamera.x_(), 60, this._radiusTransition, this._framingTime … [truncated]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L322) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L322)

```diff
-         const II = AI.d.Now - this._lastInteractionTime,
+         const ss = Ns.c.Now - this._lastInteractionTime,
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L326-L327` → after: `L326-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L326-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L326-L327) · [Before (L326-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L326-L327)

```diff
-           this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = qI.d.CreateAnimation("beta", qI.d.ANIMATIONTYPE_FLOAT, 60, wI.EasingFunction));
-           const II = qI.d.TransitionTo("beta", RI, this._attachedCamera, this._attachedCamera.rU(), 60, this._betaTransition, this._elevationReturnTime, (() => {
+           this._betaIsAnimating = !0, this.stopAllAnimations(), this._betaTransition || (this._betaTransition = Vs.c.CreateAnimation("beta", Vs.c.ANIMATIONTYPE_FLOAT, 60, is.EasingFunction));
+           const ss = Vs.c.TransitionTo("beta", ds, this._attachedCamera, this._attachedCamera.x_(), 60, this._betaTransition, this._elevationReturnTime, (() => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L337` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L337) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L337)

```diff
-         this.isUserIsMoving && (this._lastInteractionTime = AI.d.Now, this.stopAllAnimations(), this._clearAnimationLocks())
+         this.isUserIsMoving && (this._lastInteractionTime = Ns.c.Now, this.stopAllAnimations(), this._clearAnimationLocks())
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L352` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L352) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L352)

```diff
-         return this.exponent <= 0 ? II : (Math.exp(this.exponent * II) - 1) / (Math.exp(this.exponent) - 1)
+         return this.exponent <= 0 ? ss : (Math.exp(this.exponent * ss) - 1) / (Math.exp(this.exponent) - 1)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L355-L358` → after: `L355-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L355-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L355-L358) · [Before (L355-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L355-L358)

```diff
-     var EI = sI(43853),
-       kI = sI(43847),
-       bI = sI(43881),
-       xI = sI(43721);
+     var Os = xs(43928),
+       ps = xs(43923),
+       us = xs(43957),
+       gs = xs(43823);
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L368-L369` → after: `L368-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L368-L369) · [Before (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L368-L369)

```diff
-             II = xI.j.BackCompatCameraNoPreventDefault(arguments);
-             const RI = this.camera.iJ(),
+             ss = gs.f.BackCompatCameraNoPreventDefault(arguments);
+             const ds = this.camera.IK(),
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L376` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L376) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L376)

```diff
-               if (TI.type !== lI.b.POINTERMOVE && -1 === this.buttons.indexOf(eI.button)) return;
+               if (Gs.type !== qs.c.POINTERMOVE && -1 === this.buttons.indexOf(Ys.button)) return;
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L383-L387` → after: `L383-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L383-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L383-L387) · [Before (L383-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L383-L387)

```diff
-                 if (TI.type !== lI.b.POINTERDOWN && TI.type !== lI.b.POINTERDOUBLETAP && gI && this._pointA?.pointerId !== eI.pointerId && this._pointB?.pointerId !== eI.pointerId) return;
-                 if (TI.type !== lI.b.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !gI)
-                   if (TI.type === lI.b.POINTERDOUBLETAP) this.onDoubleTap(eI.pointerType, eI);
-                   else if (TI.type !== lI.b.POINTERUP || this._currentMousePointerIdDown !== eI.pointerId && !gI) {
-                   if (TI.type === lI.b.POINTERMOVE)
+                 if (Gs.type !== qs.c.POINTERDOWN && Gs.type !== qs.c.POINTERDOUBLETAP && Xs && this._pointA?.pointerId !== Ys.pointerId && this._pointB?.pointerId !== Ys.pointerId) return;
+                 if (Gs.type !== qs.c.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !Xs)
+                   if (Gs.type === qs.c.POINTERDOUBLETAP) this.onDoubleTap(Ys.pointerType, Ys);
+                   else if (Gs.type !== qs.c.POINTERUP || this._currentMousePointerIdDown !== Ys.pointerId && !Xs) {
+                   if (Gs.type === qs.c.POINTERMOVE)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L434` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L434) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L434)

```diff
-             }, this._observer = this.camera.rU()._inputManager._addCameraPointerObserver(this._pointerInput, lI.b.POINTERDOWN | lI.b.POINTERUP | lI.b.POINTERMOVE | lI.b.POINTERDOUBLETAP), this._onLostFocus = () => {
+             }, this._observer = this.camera.x_()._inputManager._addCameraPointerObserver(this._pointerInput, qs.c.POINTERDOWN | qs.c.POINTERUP | qs.c.POINTERMOVE | qs.c.POINTERDOUBLETAP), this._onLostFocus = () => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L437-L438` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L437-L438) · [Before (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L437-L438)

```diff
-             const TI = this.camera.rU().iJ().getHostWindow();
-             TI && xI.j.RegisterTopRootEvents(TI, [{
+             const Gs = this.camera.x_().IK().getHostWindow();
+             Gs && gs.f.RegisterTopRootEvents(Gs, [{
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L445-L446` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L445-L446) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L445-L446)

```diff
-               const II = this.camera.rU().iJ().getHostWindow();
-               II && xI.j.UnregisterTopRootEvents(II, [{
+               const ss = this.camera.x_().IK().getHostWindow();
+               ss && gs.f.UnregisterTopRootEvents(ss, [{
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L452-L453` → after: `L452-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L452-L453) · [Before (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L452-L453)

```diff
-               if (this.camera.rU()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
-                 const II = this.camera.rU().iJ().getInputElement();
+               if (this.camera.x_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
+                 const ss = this.camera.x_().IK().getInputElement();
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L477` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L477) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L477)

```diff
-           RI = [(0, QI.D)()], (0, WI.k)(null, null, RI, {
+           ds = [(0, Bs.I)()], (0, fs.h)(null, null, ds, {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L524` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L524) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L524)

```diff
-           RI = [(0, QI.D)()], sI = [(0, QI.D)()], TI = [(0, QI.D)()], (0, WI.k)(null, null, RI, {
+           ds = [(0, Bs.I)()], xs = [(0, Bs.I)()], Gs = [(0, Bs.I)()], (0, fs.h)(null, null, ds, {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L537` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L537) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L537)

```diff
-           }, gI, MI), (0, WI.k)(null, null, sI, {
+           }, Xs, rs), (0, fs.h)(null, null, xs, {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L550` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L550) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L550)

```diff
-           }, OI, lI), (0, WI.k)(null, null, TI, {
+           }, Es, qs), (0, fs.h)(null, null, Gs, {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L625` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L625) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L625)

```diff
-             const WI = this._activeEntry ?? (this.camera.iJ().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
+             const fs = this._activeEntry ?? (this.camera.IK().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L631-L632` → after: `L631-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L631-L632) · [Before (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L631-L632)

```diff
-               const II = WI.JII ?? WI.sensitivity ?? 1 / this.angularSensibilityX,
-                 QI = WI.qII ?? WI.sensitivity ?? 1 / this.angularSensibilityY;
+               const ss = fs.Vjs ?? fs.sensitivity ?? 1 / this.angularSensibilityX,
+                 Bs = fs.Fjs ?? fs.sensitivity ?? 1 / this.angularSensibilityY;
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L653` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L653) · [Before (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L653)

```diff
-           RI = [(0, QI.D)()], sI = [(0, QI.D)()], TI = [(0, QI.D)()], eI = [(0, QI.D)()], gI = [(0, QI.D)()], MI = [(0, QI.D)()], OI = [(0, QI.D)()], (0, WI.k)(null, null, RI, {
+           ds = [(0, Bs.I)()], xs = [(0, Bs.I)()], Gs = [(0, Bs.I)()], Ys = [(0, Bs.I)()], Xs = [(0, Bs.I)()], rs = [(0, Bs.I)()], Es = [(0, Bs.I)()], (0, fs.h)(null, null, ds, {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L666` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L666) · [Before (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L666)

```diff
-           }, AI, cI), (0, WI.k)(null, null, sI, {
+           }, Ns, Ks), (0, fs.h)(null, null, xs, {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L679` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L679) · [Before (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L679)

```diff
-           }, zI, JI), (0, WI.k)(null, null, TI, {
+           }, ws, Ls), (0, fs.h)(null, null, Gs, {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L692` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L692) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L692)

```diff
-           }, qI, XI), (0, WI.k)(null, null, eI, {
+           }, Vs, Fs), (0, fs.h)(null, null, Ys, {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L705` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L705) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L705)

```diff
-           }, wI, EI), (0, WI.k)(null, null, gI, {
+           }, is, Os), (0, fs.h)(null, null, Xs, {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L718` → after: `L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L718) · [Before (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L718)

```diff
-           }, kI, bI), (0, WI.k)(null, null, MI, {
+           }, ps, us), (0, fs.h)(null, null, rs, {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L731` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L731) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L731)

```diff
-           }, xI, SI), (0, WI.k)(null, null, OI, {
+           }, gs, es), (0, fs.h)(null, null, Es, {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L752-L753` → after: `L752-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L752-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L752-L753) · [Before (L752-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L752-L753)

```diff
-     bI.b.ArcRotateCameraPointersInput = pI;
-     var vI = sI(43818);
+     us.d.ArcRotateCameraPointersInput = Ss;
+     var bs = xs(43904);
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L776` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L776) · [Before (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L776)

```diff
-         VI = [];
+         as = [];
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L779` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L779) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L779)

```diff
-           this.camera = (0, WI.l)(this, qI), this.keysUp = (0, WI.l)(this, XI, [38]), this.keysDown = ((0, WI.l)(this, wI), (0, WI.l)(this, EI, [40])), this.keysLeft = ((0, WI.l)(this, kI), (0, WI.l)(this, bI, [37])), this.keysRight = ((0, WI.l)(this, SI), (0, WI.l)(this, HI, [39 … [truncated]
+           this.camera = (0, fs.l)(this, Vs), this.keysUp = (0, fs.l)(this, Fs, [38]), this.keysDown = ((0, fs.l)(this, is), (0, fs.l)(this, Os, [40])), this.keysLeft = ((0, fs.l)(this, ps), (0, fs.l)(this, us, [37])), this.keysRight = ((0, fs.l)(this, es), (0, fs.l)(this, Rs, [39 … [truncated]
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L784` → after: `L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L784) · [Before (L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L784)

```diff
-           }, this._rotateDirection = new eI.j, this._panDirection = new eI.j
+           }, this._rotateDirection = new Ys.m, this._panDirection = new Ys.m
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L809` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L809) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L809)

```diff
-           II = xI.j.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.rU(), this._engine = this._scene.iJ(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
+           ss = gs.f.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.x_(), this._engine = this._scene.IK(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L814` → after: `L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L814) · [Before (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L814)

```diff
-               if (RI.type === vI.c.KEYDOWN) {
+               if (ds.type === bs.b.KEYDOWN) {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L858` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L858) · [Before (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L858)

```diff
-         RI = [(0, QI.D)()], sI = [(0, QI.D)()], TI = [(0, QI.D)()], gI = [(0, QI.D)()], MI = [(0, QI.D)()], OI = [(0, QI.D)()], lI = [(0, QI.D)()], AI = [(0, QI.D)()], cI = [(0, QI.D)()], zI = [(0, QI.D)()], JI = [(0, QI.D)()], (0, WI.k)(II, null, JI, {
+         ds = [(0, Bs.I)()], xs = [(0, Bs.I)()], Gs = [(0, Bs.I)()], Xs = [(0, Bs.I)()], rs = [(0, Bs.I)()], Es = [(0, Bs.I)()], qs = [(0, Bs.I)()], Ns = [(0, Bs.I)()], Ks = [(0, Bs.I)()], ws = [(0, Bs.I)()], Ls = [(0, Bs.I)()], (0, fs.h)(ss, null, Ls, {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L868` → after: `L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L868) · [Before (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L868)

```diff
-         }, null, qI), (0, WI.k)(null, null, RI, {
+         }, null, Vs), (0, fs.h)(null, null, ds, {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L881` → after: `L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L881) · [Before (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L881)

```diff
-         }, XI, wI), (0, WI.k)(null, null, sI, {
+         }, Fs, is), (0, fs.h)(null, null, xs, {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L894` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L894) · [Before (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L894)

```diff
-         }, EI, kI), (0, WI.k)(null, null, TI, {
+         }, Os, ps), (0, fs.h)(null, null, Gs, {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L907` → after: `L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L907) · [Before (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L907)

```diff
-         }, bI, SI), (0, WI.k)(null, null, gI, {
+         }, us, es), (0, fs.h)(null, null, Xs, {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L920` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L920) · [Before (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L920)

```diff
-         }, HI, pI), (0, WI.k)(null, null, MI, {
+         }, Rs, Ss), (0, fs.h)(null, null, rs, {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L933` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L933) · [Before (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L933)

```diff
-         }, KI, rI), (0, WI.k)(null, null, OI, {
+         }, Ws, cs), (0, fs.h)(null, null, Es, {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L946` → after: `L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L946) · [Before (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L946)

```diff
-         }, dI, jI), (0, WI.k)(null, null, lI, {
+         }, Hs, vs), (0, fs.h)(null, null, qs, {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L959` → after: `L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L959) · [Before (L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L959)

```diff
-         }, nI, ZI), (0, WI.k)(null, null, AI, {
+         }, Us, Ts), (0, fs.h)(null, null, Ns, {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L972` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L972) · [Before (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L972)

```diff
-         }, LI, CI), (0, WI.k)(null, null, cI, {
+         }, ys, Zs), (0, fs.h)(null, null, Ks, {
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L985` → after: `L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L985) · [Before (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L985)

```diff
-         }, FI, iI), (0, WI.k)(null, null, zI, {
+         }, Cs, As), (0, fs.h)(null, null, ws, {
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L998` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L998) · [Before (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L998)

```diff
-         }, mI, VI), eI && Object.defineProperty(II, Symbol.metadata, {
+         }, zs, as), Ys && Object.defineProperty(ss, Symbol.metadata, {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1006-L1008` → after: `L1006-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1006-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1006-L1008) · [Before (L1006-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1006-L1008)

```diff
-     bI.b.ArcRotateCameraKeyboardMoveInput = KI;
-     var rI = sI(40938),
-       dI = sI(43821);
+     us.d.ArcRotateCameraKeyboardMoveInput = Ws;
+     var cs = xs(40997),
+       Hs = xs(43908);
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1019` → after: `L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1019) · [Before (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1019)

```diff
-           this.wheelPrecision = (0, WI.l)(this, MI, 3), this.zoomToMouseLocation = ((0, WI.l)(this, OI), (0, WI.l)(this, AI, !1)), this.wheelDeltaPercentage = ((0, WI.l)(this, zI), (0, WI.l)(this, JI, 0)), this.customComputeDeltaFromMouseWheel = ((0, WI.l)(this, qI), null), this. … [truncated]
+           this.wheelPrecision = (0, fs.l)(this, rs, 3), this.zoomToMouseLocation = ((0, fs.l)(this, Es), (0, fs.l)(this, Ns, !1)), this.wheelDeltaPercentage = ((0, fs.l)(this, ws), (0, fs.l)(this, Ls, 0)), this.customComputeDeltaFromMouseWheel = ((0, fs.l)(this, Vs), null), this. … [truncated]
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1027-L1028` → after: `L1027-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1027-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1027-L1028) · [Before (L1027-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1027-L1028)

```diff
-           II = xI.j.BackCompatCameraNoPreventDefault(arguments), this._wheel = RI => {
-             if (RI.type !== lI.b.POINTERWHEEL) return;
+           ss = gs.f.BackCompatCameraNoPreventDefault(arguments), this._wheel = ds => {
+             if (ds.type !== qs.c.POINTERWHEEL) return;
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1031` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1031) · [Before (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1031)

```diff
-             const QI = sI.deltaMode === dI.d.DOM_DELTA_LINE ? 40 : 1,
+             const Bs = xs.deltaMode === Hs.e.DOM_DELTA_LINE ? 40 : 1,
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1047` → after: `L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1047) · [Before (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1047)

```diff
-           }, this._observer = this.camera.rU()._inputManager._addCameraPointerObserver(this._wheel, lI.b.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.qsI(0)
+           }, this._observer = this.camera.x_()._inputManager._addCameraPointerObserver(this._wheel, qs.c.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.vxs(0)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1050` → after: `L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1050) · [Before (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1050)

```diff
-           this._observer && (this.camera.rU()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
+           this._observer && (this.camera.x_()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1058` → after: `L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1058) · [Before (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1058)

```diff
-             this._inertialPanning.scaleInPlace(RI), this._zoomToMouseRadiusOffset *= RI, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < cI.c && (this._zoomToMouseRadiusOffset = 0)
+             this._inertialPanning.scaleInPlace(ds), this._zoomToMouseRadiusOffset *= ds, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < Ks.b && (this._zoomToMouseRadiusOffset = 0)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1070` → after: `L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1070) · [Before (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1070)

```diff
-           this._hitPlane = rI.c.FromPositionAndNormal(II.target, RI)
+           this._hitPlane = cs.b.FromPositionAndNormal(ss.target, ds)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1074-L1076` → after: `L1074-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1074-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1074-L1076) · [Before (L1074-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1074-L1076)

```diff
-             RI = II.rU(),
-             sI = RI.createPickingRay(RI.pointerX, RI.pointerY, eI.c.Identity(), II, !1);
-           0 === II.targetScreenOffset.x && 0 === II.targetScreenOffset.y || (this._viewOffset.set(II.targetScreenOffset.x, II.targetScreenOffset.y, 0), II.getViewMatrix().invertToRef(II._cameraTransformMatrix), this._globalOffset = eI.n.TransformNormal(this._viewOffset, II._camer … [truncated]
+             ds = ss.x_(),
+             xs = ds.createPickingRay(ds.pointerX, ds.pointerY, Ys.d.Identity(), ss, !1);
+           0 === ss.targetScreenOffset.x && 0 === ss.targetScreenOffset.y || (this._viewOffset.set(ss.targetScreenOffset.x, ss.targetScreenOffset.y, 0), ss.getViewMatrix().invertToRef(ss._cameraTransformMatrix), this._globalOffset = Ys.o.TransformNormal(this._viewOffset, ss._camer … [truncated]
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1094` → after: `L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1094) · [Before (L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1094)

```diff
-             gI = eI.i.VJ[6];
+             Xs = Ys.k.kK[6];
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1098` → after: `L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1098) · [Before (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1098)

```diff
-           Math.abs(II.x) < cI.c && (II.x = 0), Math.abs(II.y) < cI.c && (II.y = 0), Math.abs(II.z) < cI.c && (II.z = 0)
+           Math.abs(ss.x) < Ks.b && (ss.x = 0), Math.abs(ss.y) < Ks.b && (ss.y = 0), Math.abs(ss.z) < Ks.b && (ss.z = 0)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1102` → after: `L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1102) · [Before (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1102)

```diff
-         RI = [(0, QI.D)()], sI = [(0, QI.D)()], TI = [(0, QI.D)()], (0, WI.k)(null, null, RI, {
+         ds = [(0, Bs.I)()], xs = [(0, Bs.I)()], Gs = [(0, Bs.I)()], (0, fs.h)(null, null, ds, {
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1115` → after: `L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1115) · [Before (L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1115)

```diff
-         }, MI, OI), (0, WI.k)(null, null, sI, {
+         }, rs, Es), (0, fs.h)(null, null, xs, {
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1128` → after: `L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1128) · [Before (L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1128)

```diff
-         }, AI, zI), (0, WI.k)(null, null, TI, {
+         }, Ns, ws), (0, fs.h)(null, null, Gs, {
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1149-L1151` → after: `L1149-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1149-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1149-L1151) · [Before (L1149-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1149-L1151)

```diff
-     bI.b.ArcRotateCameraMouseWheelInput = jI;
-     var nI, ZI, LI = sI(43516);
-     class CI extends bI.c {
+     us.d.ArcRotateCameraMouseWheelInput = vs;
+     var Us, Ts, ys = xs(43610);
+     class Zs extends us.h {
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1164-L1168` → after: `L1164-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1164-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1164-L1168) · [Before (L1164-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1164-L1168)

```diff
-     }(nI = CI.prototype).addVRDeviceOrientation ?? (nI.addVRDeviceOrientation = (0, LI.h)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (ZI = CI.prototype).addGamepad ?? (ZI.addGamepad = (0, LI.h)("ArcRotateCameraInputsManager", "addGamepad"));
-     var FI = sI(40277),
-       iI = sI(43870),
-       mI = sI(43873);
-     class VI extends iI.d {
+     }(Us = Zs.prototype).addVRDeviceOrientation ?? (Us.addVRDeviceOrientation = (0, ys.g)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (Ts = Zs.prototype).addGamepad ?? (Ts.addGamepad = (0, ys.g)("ArcRotateCameraInputsManager", "addGamepad"));
+     var Cs = xs(40317),
+       As = xs(43944),
+       zs = xs(43949);
+     class as extends As.b {
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1170` → after: `L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1170) · [Before (L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1170)

```diff
-         super(II, RI, sI), this.input = new mI.b({
+         super(ss, ds, xs), this.input = new zs.e({
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1225` → after: `L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1225) · [Before (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1225)

```diff
-       return isNaN(II) ? RI : II
+       return isNaN(ss) ? ds : ss
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1229` → after: `L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1229) · [Before (L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1229)

```diff
-         let RI, sI, MI, lI, AI, JI, qI, bI, SI, HI, pI, vI, KI, rI, dI, jI, nI, ZI, LI, FI, iI, mI, BI, tI, fI, YI, UI, GI, uI = kI.c,
+         let ds, xs, rs, qs, Ns, Ls, Vs, us, es, Rs, Ss, bs, Ws, cs, Hs, vs, Us, Ts, ys, Cs, As, zs, os, ms, Is, Qs, ks, Ps, ns = ps.h,
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1279` → after: `L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1279) · [Before (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1279)

```diff
-             return this.ZA
+             return this.aE
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1300` → after: `L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1300) · [Before (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1300)

```diff
-             this._upToYMatrix || (this._yToUpMatrix = new eI.c, this._upToYMatrix = new eI.c, this._upVector = eI.n.Zero()), II.normalize(), this._upVector.VV(II), this.setMatUp()
+             this._upToYMatrix || (this._yToUpMatrix = new Ys.d, this._upToYMatrix = new Ys.d, this._upVector = Ys.o.Zero()), ss.normalize(), this._upVector.Xk(ss), this.setMatUp()
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1306` → after: `L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1306) · [Before (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1306)

```diff
-             eI.c.RotationAlignToRef(eI.n.UpReadOnly, this._upVector, this._yToUpMatrix), eI.c.RotationAlignToRef(this._upVector, eI.n.UpReadOnly, this._upToYMatrix)
+             Ys.d.RotationAlignToRef(Ys.o.UpReadOnly, this._upVector, this._yToUpMatrix), Ys.d.RotationAlignToRef(this._upVector, Ys.o.UpReadOnly, this._upToYMatrix)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1526` → after: `L1526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1526) · [Before (L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1526)

```diff
-             super(II, eI.n.Zero(), MI, lI), OI = this, this.alpha = ((0, WI.l)(this, NI), (0, WI.l)(this, aI, void 0)), this.beta = ((0, WI.l)(this, oI), (0, WI.l)(this, PI, void 0)), this.radius = ((0, WI.l)(this, yI), (0, WI.l)(this, hI, void 0)), this.overrideCloneAlphaBetaRad … [truncated]
+             super(ss, Ys.o.Zero(), rs, qs), Es = this, this.alpha = ((0, fs.l)(this, Ms), (0, fs.l)(this, ts, void 0)), this.beta = ((0, fs.l)(this, hs), (0, fs.l)(this, Ds, void 0)), this.radius = ((0, fs.l)(this, sj), (0, fs.l)(this, jj, void 0)), this.overrideCloneAlphaBetaRad … [truncated]
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1528` → after: `L1528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1528) · [Before (L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1528)

```diff
-               sI ? (OI.setPosition(RI), OI.Cc && OI.Cc(sI)) : OI._previousPosition.VV(OI._position);
+               xs ? (Es.setPosition(ds), Es.kq && Es.kq(xs)) : Es._previousPosition.Xk(Es._position);
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1535` → after: `L1535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1535) · [Before (L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1535)

```diff
-               OI._computationVector.GsI(OI.radius * WI * eI, OI.radius * TI, OI.radius * QI * eI), gI.addToRef(OI._computationVector, OI._newPosition), OI._position.VV(OI._newPosition);
+               Es._computationVector.Bfs(Es.radius * fs * Ys, Es.radius * Gs, Es.radius * Bs * Ys), Xs.addToRef(Es._computationVector, Es._newPosition), Es._position.Xk(Es._newPosition);
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1537-L1538` → after: `L1537-L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1537-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1537-L1538) · [Before (L1537-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1537-L1538)

```diff
-               OI.allowUpsideDown && OI.beta < 0 && (MI = MI.clone(), MI = MI.gq()), OI._computeViewMatrix(OI._position, gI, MI), OI._viewMatrix.addAtIndex(12, OI.targetScreenOffset.x), OI._viewMatrix.addAtIndex(13, OI.targetScreenOffset.y), OI._collisionTriggered = !1
-             }, this.ZA = eI.n.Zero(), gI && this.setTarget(gI), this.alpha = RI, this.beta = sI, this.radius = QI, this.getViewMatrix(), this.inputs = new CI(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new VI(this.rU(), this._position), this.mo … [truncated]
+               Es.allowUpsideDown && Es.beta < 0 && (rs = rs.clone(), rs = rs.EL()), Es._computeViewMatrix(Es._position, Xs, rs), Es._viewMatrix.addAtIndex(12, Es.targetScreenOffset.x), Es._viewMatrix.addAtIndex(13, Es.targetScreenOffset.y), Es._collisionTriggered = !1
+             }, this.aE = Ys.o.Zero(), Xs && this.setTarget(Xs), this.alpha = ds, this.beta = xs, this.radius = Bs, this.getViewMatrix(), this.inputs = new Zs(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new as(this.x_(), this._position), this.mo … [truncated]
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1541` → after: `L1541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1541) · [Before (L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1541)

```diff
-             super._initCache(), this._cache.ZA = new eI.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = eI.j.Zero()
+             super._initCache(), this._cache.aE = new Ys.o(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.alpha = void 0, this._cache.beta = void 0, this._cache.radius = void 0, this._cache.targetScreenOffset = Ys.m.Zero()
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1544` → after: `L1544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1544) · [Before (L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1544)

```diff
-             II || super._updateCache(), this._cache.ZA.VV(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.VV(this.targetScreenOffset)
+             ss || super._updateCache(), this._cache.aE.Xk(this._getTargetPosition()), this._cache.alpha = this.alpha, this._cache.beta = this.beta, this._cache.radius = this.radius, this._cache.targetScreenOffset.Xk(this.targetScreenOffset)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1549` → after: `L1549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1549) · [Before (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1549)

```diff
-               this._targetBoundingCenter ? II.addToRef(this._targetBoundingCenter, this.ZA) : this.ZA.VV(II)
+               this._targetBoundingCenter ? ss.addToRef(this._targetBoundingCenter, this.aE) : this.aE.Xk(ss)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1552` → after: `L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1552) · [Before (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1552)

```diff
-             return II || this.ZA
+             return ss || this.aE
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1558` → after: `L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1558) · [Before (L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1558)

```diff
-             return this.hasStateStored() && this.restoreStateInterpolationFactor > cI.c && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreState … [truncated]
+             return this.hasStateStored() && this.restoreStateInterpolationFactor > Ks.b && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreState … [truncated]
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1570` → after: `L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1570) · [Before (L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1570)

```diff
-             this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != TI ? this._currentInterpolationFactor = TI : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolation … [truncated]
+             this.inertialAlphaOffset = 0, this.inertialBetaOffset = 0, this.inertialRadiusOffset = 0, this.inertialPanningX = 0, this.inertialPanningY = 0, null != Gs ? this._currentInterpolationFactor = Gs : 0 !== this.restoreStateInterpolationFactor ? this._currentInterpolation … [truncated]
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1573` → after: `L1573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1573) · [Before (L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1573)

```diff
-             return !!super._isSynchronizedViewMatrix() && (this._cache.ZA.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset … [truncated]
+             return !!super._isSynchronizedViewMatrix() && (this._cache.aE.equals(this._getTargetPosition()) && this._cache.alpha === this.alpha && this._cache.beta === this.beta && this._cache.radius === this.radius && this._cache.targetScreenOffset.equals(this.targetScreenOffset … [truncated]
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1579` → after: `L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1579) · [Before (L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1579)

```diff
-             RI = xI.j.BackCompatCameraNoPreventDefault(QI), this._useCtrlForPanning = sI, this._panningMouseButton = WI, "boolean" === typeof QI[0] && (QI.length > 1 && (this._useCtrlForPanning = QI[1]), QI.length > 2 && (this._panningMouseButton = QI[2])), this.inputs.attachElem … [truncated]
+             ds = gs.f.BackCompatCameraNoPreventDefault(Bs), this._useCtrlForPanning = xs, this._panningMouseButton = fs, "boolean" === typeof Bs[0] && (Bs.length > 1 && (this._useCtrlForPanning = Bs[1]), Bs.length > 2 && (this._panningMouseButton = Bs[2])), this.inputs.attachElem … [truncated]
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1592-L1593` → after: `L1592-L1593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1592-L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1592-L1593) · [Before (L1592-L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1592-L1593)

```diff
-             const sI = eI.i.VJ[0].GsI(II, RI, RI);
-             if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), sI.multiplyInPlace(this.panningAxis), eI.n.TransformNormalToRef(sI, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
+             const xs = Ys.k.kK[0].Bfs(ss, ds, ds);
+             if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), xs.multiplyInPlace(this.panningAxis), Ys.o.TransformNormalToRef(xs, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1595-L1596` → after: `L1595-L1596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1595-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1595-L1596) · [Before (L1595-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1595-L1596)

```diff
-                 RI = eI.n.CrossToRef(this._transformedDirection, II, this._transformedDirection);
-               eI.n.CrossToRef(II, RI, this._transformedDirection)
+                 ds = Ys.o.CrossToRef(this._transformedDirection, ss, this._transformedDirection);
+               Ys.o.CrossToRef(ss, ds, this._transformedDirection)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1600-L1601` → after: `L1600-L1601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1600-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1600-L1601) · [Before (L1600-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1600-L1601)

```diff
-                 this._transformedDirection.addInPlace(this.ZA);
-                 eI.n.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.ZA.VV(this._transformedDirection)
+                 this._transformedDirection.addInPlace(this.aE);
+                 Ys.o.DistanceSquared(this._transformedDirection, this.panningOriginTarget) <= this.panningDistanceLimit * this.panningDistanceLimit && this.aE.Xk(this._transformedDirection)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1604-L1605` → after: `L1604-L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1604-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1604-L1605) · [Before (L1604-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1604-L1605)

```diff
-                   const II = eI.i.Matrix[0];
-                   this.parent.getWorldMatrix().getRotationMatrixToRef(II), II.transposeToRef(II), eI.n.TransformCoordinatesToRef(this._transformedDirection, II, this._transformedDirection)
+                   const ss = Ys.k.Matrix[0];
+                   this.parent.getWorldMatrix().getRotationMatrixToRef(ss), ss.transposeToRef(ss), Ys.o.TransformCoordinatesToRef(this._transformedDirection, ss, this._transformedDirection)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1607` → after: `L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1607) · [Before (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1607)

```diff
-                 this.ZA.addInPlace(this._transformedDirection)
+                 this.aE.addInPlace(this._transformedDirection)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1626` → after: `L1626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1626) · [Before (L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1626)

```diff
-               const RI = this._scene.iJ().getDeltaTime() / 1e3,
+               const ds = this._scene.IK().getDeltaTime() / 1e3,
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1630-L1631` → after: `L1630-L1631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1630-L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1630-L1631) · [Before (L1630-L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1630-L1631)

```diff
-                 const RI = eI.i.VJ[0].set(DI(this._goalTarget.x, this.ZA.x), DI(this._goalTarget.y, this.ZA.y), DI(this._goalTarget.z, this.ZA.z));
-                 eI.n.LerpToRef(this.target, RI, sI, this.ZA), 10 * eI.n.Distance(this.target, RI) / WI < cI.c ? (this._goalTarget.set(NaN, NaN, NaN), this.target.VV(RI), this.setTarget(this.target, !1, !0, !0)) : II = !0
+                 const ds = Ys.k.kK[0].set(ls(this._goalTarget.x, this.aE.x), ls(this._goalTarget.y, this.aE.y), ls(this._goalTarget.z, this.aE.z));
+                 Ys.o.LerpToRef(this.target, ds, xs, this.aE), 10 * Ys.o.Distance(this.target, ds) / fs < Ks.b ? (this._goalTarget.set(NaN, NaN, NaN), this.target.Xk(ds), this.setTarget(this.target, !1, !0, !0)) : ss = !0
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1634-L1636` → after: `L1634-L1636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1634-L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1634-L1636) · [Before (L1634-L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1634-L1636)

```diff
-                 const RI = eI.d.RotationAlphaBetaGammaToRef(DI(this._goalAlpha, this.alpha), DI(this._goalBeta, this.beta), 0, eI.i.Quaternion[0]),
-                   WI = eI.d.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, eI.i.Quaternion[1]),
-                   QI = eI.d.SlerpToRef(WI, RI, sI, eI.i.Quaternion[2]);
+                 const ds = Ys.f.RotationAlphaBetaGammaToRef(ls(this._goalAlpha, this.alpha), ls(this._goalBeta, this.beta), 0, Ys.k.Quaternion[0]),
+                   fs = Ys.f.RotationAlphaBetaGammaToRef(this.alpha, this.beta, 0, Ys.k.Quaternion[1]),
+                   Bs = Ys.f.SlerpToRef(fs, ds, xs, Ys.k.Quaternion[2]);
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1638-L1639` → after: `L1638-L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1638-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1638-L1639) · [Before (L1638-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1638-L1639)

```diff
-                 const TI = QI.toAlphaBetaGammaToRef(eI.i.VJ[0]);
-                 if (this.alpha = TI.x, this.beta = TI.y, QI.isApprox(RI, cI.c / 5)) {
+                 const Gs = Bs.toAlphaBetaGammaToRef(Ys.k.kK[0]);
+                 if (this.alpha = Gs.x, this.beta = Gs.y, Bs.isApprox(ds, Ks.b / 5)) {
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1641` → after: `L1641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1641) · [Before (L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1641)

```diff
-                   const II = RI.toAlphaBetaGammaToRef(eI.i.VJ[0]);
+                   const ss = ds.toAlphaBetaGammaToRef(Ys.k.kK[0]);
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1645-L1647` → after: `L1645-L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1645-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1645-L1647) · [Before (L1645-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1645-L1647)

```diff
-               if (isNaN(this._goalRadius) || (this.radius += (WI - this.radius) * sI, Math.abs(WI / this.radius - 1) < cI.c ? (this._goalRadius = NaN, this.radius = WI) : II = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
-                 const RI = eI.i.Vector2[0].set(DI(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), DI(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
-                 eI.j.LerpToRef(this.targetScreenOffset, RI, sI, this.targetScreenOffset), eI.j.Distance(this.targetScreenOffset, RI) < cI.c ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.VV(RI)) : II = !0
+               if (isNaN(this._goalRadius) || (this.radius += (fs - this.radius) * xs, Math.abs(fs / this.radius - 1) < Ks.b ? (this._goalRadius = NaN, this.radius = fs) : ss = !0), !isNaN(this._goalTargetScreenOffset.x) || !isNaN(this._goalTargetScreenOffset.y)) {
+                 const ds = Ys.k.Vector2[0].set(ls(this._goalTargetScreenOffset.x, this.targetScreenOffset.x), ls(this._goalTargetScreenOffset.y, this.targetScreenOffset.y));
+                 Ys.m.LerpToRef(this.targetScreenOffset, ds, xs, this.targetScreenOffset), Ys.m.Distance(this.targetScreenOffset, ds) < Ks.b ? (this._goalTargetScreenOffset.set(NaN, NaN), this.targetScreenOffset.Xk(ds)) : ss = !0
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1657` → after: `L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1657) · [Before (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1657)

```diff
-             this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || eI.n.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.ra … [truncated]
+             this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Ys.o.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.ra … [truncated]
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1668` → after: `L1668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1668) · [Before (L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1668)

```diff
-             this._position.equals(II) || (this._position.VV(II), this.rebuildAnglesAndRadius())
+             this._position.equals(ss) || (this._position.Xk(ss), this.rebuildAnglesAndRadius())
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1674` → after: `L1674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1674) · [Before (L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1674)

```diff
-             if (WI = this.overrideCloneAlphaBetaRadius ?? WI, II.computeWorldMatrix) RI && II.kN ? this._targetBoundingCenter = II.kN().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, II.computeWorldMatrix(), this._targetHost = II, this.ZA = this._getTargetPo … [truncated]
+             if (fs = this.overrideCloneAlphaBetaRadius ?? fs, ss.computeWorldMatrix) ds && ss.A_ ? this._targetBoundingCenter = ss.A_().boundingBox.centerWorld.clone() : this._targetBoundingCenter = null, ss.computeWorldMatrix(), this._targetHost = ss, this.aE = this._getTargetPo … [truncated]
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1679` → after: `L1679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1679) · [Before (L1679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1679)

```diff
-               this._targetHost = null, this.ZA = RI, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
+               this._targetHost = null, this.aE = ds, this._targetBoundingCenter = null, this.onMeshTargetChangedObservable.notifyObservers(null)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1690-L1691` → after: `L1690-L1691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1690-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1690-L1691) · [Before (L1690-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1690-L1691)

```diff
-             if (this._computationVector.GsI(this.radius * II * WI, this.radius * sI, this.radius * RI * WI), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || eI.n.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationV … [truncated]
-               const II = this.rU().collisionCoordinator;
+             if (this._computationVector.Bfs(this.radius * ss * fs, this.radius * xs, this.radius * ds * fs), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Ys.o.TransformCoordinatesToRef(this._computationVector, this._yToUpMatrix, this._computationV … [truncated]
+               const ss = this.x_().collisionCoordinator;
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1694` → after: `L1694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1694) · [Before (L1694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1694)

```diff
-               this._position.VV(this._newPosition);
+               this._position.Xk(this._newPosition);
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1696` → after: `L1696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1696) · [Before (L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1696)

```diff
-               this.allowUpsideDown && WI < 0 && (II = II.gq()), this._computeViewMatrix(this._position, QI, II), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
+               this.allowUpsideDown && fs < 0 && (ss = ss.EL()), this._computeViewMatrix(this._position, Bs, ss), this._viewMatrix.addAtIndex(12, this.targetScreenOffset.x), this._viewMatrix.addAtIndex(13, this.targetScreenOffset.y)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1698` → after: `L1698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1698) · [Before (L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1698)

```diff
-             return this._currentTarget.VV(QI), this._viewMatrix
+             return this._currentTarget.Xk(Bs), this._viewMatrix
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1702-L1703` → after: `L1702-L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1702-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1702-L1703) · [Before (L1702-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1702-L1703)

```diff
-             II = II || this.rU().meshes;
-             const sI = OI.d.MinMax(II);
+             ss = ss || this.x_().meshes;
+             const xs = Es.b.MinMax(ss);
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1705-L1706` → after: `L1705-L1706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1705-L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1705-L1706) · [Before (L1705-L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1705-L1706)

```diff
-             if (WI = Math.max(Math.min(WI, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = WI * this.zoomOnFactor, this.mode === EI.d.ORTHOGRAPHIC_CAMERA) {
-               const II = this.rU().iJ().getAspectRatio(this),
+             if (fs = Math.max(Math.min(fs, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = fs * this.zoomOnFactor, this.mode === Os.b.ORTHOGRAPHIC_CAMERA) {
+               const ss = this.x_().IK().getAspectRatio(this),
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1719-L1720` → after: `L1719-L1720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1719-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1719-L1720) · [Before (L1719-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1719-L1720)

```diff
-               const WI = II || this.rU().meshes;
-               RI = OI.d.MinMax(WI), sI = eI.n.Distance(RI.min, RI.max)
+               const fs = ss || this.x_().meshes;
+               ds = Es.b.MinMax(fs), xs = Ys.o.Distance(ds.min, ds.max)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1724` → after: `L1724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1724) · [Before (L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1724)

```diff
-             this.ZA = OI.d.Center(RI), WI || (this.maxZ = 2 * sI)
+             this.aE = Es.b.Center(ds), fs || (this.maxZ = 2 * xs)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1729-L1733` → after: `L1729-L1733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1729-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1729-L1733) · [Before (L1729-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1729-L1733)

```diff
-               case EI.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
-               case EI.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
-               case EI.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
-               case EI.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
-               case EI.d.RIG_MODE_VR:
+               case Os.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
+               case Os.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
+               case Os.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
+               case Os.b.RIG_MODE_STEREOSCOPIC_INTERLACED:
+               case Os.b.RIG_MODE_VR:
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1736` → after: `L1736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1736) · [Before (L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1736)

```diff
-               case EI.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
+               case Os.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1739` → after: `L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1739) · [Before (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1739)

```diff
-             const QI = new II(RI, this.alpha + WI, this.beta, this.radius, this.ZA, this.rU());
+             const Bs = new ss(ds, this.alpha + fs, this.beta, this.radius, this.aE, this.x_());
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1746-L1750` → after: `L1746-L1750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1746-L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1746-L1750) · [Before (L1746-L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1746-L1750)

```diff
-               case EI.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
-               case EI.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
-               case EI.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
-               case EI.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
-               case EI.d.RIG_MODE_VR:
+               case Os.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
+               case Os.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
+               case Os.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
+               case Os.b.RIG_MODE_STEREOSCOPIC_INTERLACED:
+               case Os.b.RIG_MODE_VR:
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1753` → after: `L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1753) · [Before (L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1753)

```diff
-               case EI.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
+               case Os.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1760-L1761` → after: `L1760-L1761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1760-L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1760-L1761) · [Before (L1760-L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1760-L1761)

```diff
-             const WI = eI.n.Distance(II, RI),
-               QI = this.rU().iJ().getAspectRatio(this),
+             const fs = Ys.o.Distance(ss, ds),
+               Bs = this.x_().IK().getAspectRatio(this),
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1777` → after: `L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1777) · [Before (L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1777)

```diff
-           RI = [(0, QI.D)()], sI = [(0, QI.D)()], MI = [(0, QI.D)()], lI = [(0, QI.D)()], AI = [(0, QI.z)("target")], JI = [(0, QI.q)("targetHost")], qI = [(0, QI.D)()], bI = [(0, QI.D)()], SI = [(0, QI.D)()], HI = [(0, QI.D)()], pI = [(0, QI.D)()], vI = [(0, QI.D)()], KI = [(0,  … [truncated]
+           ds = [(0, Bs.I)()], xs = [(0, Bs.I)()], rs = [(0, Bs.I)()], qs = [(0, Bs.I)()], Ns = [(0, Bs.H)("target")], Ls = [(0, Bs.u)("targetHost")], Vs = [(0, Bs.I)()], us = [(0, Bs.I)()], es = [(0, Bs.I)()], Rs = [(0, Bs.I)()], Ss = [(0, Bs.I)()], bs = [(0, Bs.I)()], Ws = [(0,  … [truncated]
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1787` → after: `L1787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1787) · [Before (L1787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1787)

```diff
-           }, null, NI), (0, WI.k)(II, null, bI, {
+           }, null, Ms), (0, fs.h)(ss, null, us, {
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1797` → after: `L1797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1797) · [Before (L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1797)

```diff
-           }, null, NI), (0, WI.k)(II, null, SI, {
+           }, null, Ms), (0, fs.h)(ss, null, es, {
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1807` → after: `L1807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1807) · [Before (L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1807)

```diff
-           }, null, NI), (0, WI.k)(II, null, mI, {
+           }, null, Ms), (0, fs.h)(ss, null, zs, {
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1817` → after: `L1817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1817) · [Before (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1817)

```diff
-           }, null, NI), (0, WI.k)(II, null, BI, {
+           }, null, Ms), (0, fs.h)(ss, null, os, {
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1827` → after: `L1827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1827) · [Before (L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1827)

```diff
-           }, null, NI), (0, WI.k)(null, null, RI, {
+           }, null, Ms), (0, fs.h)(null, null, ds, {
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1840` → after: `L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1840) · [Before (L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1840)

```diff
-           }, aI, oI), (0, WI.k)(null, null, sI, {
+           }, ts, hs), (0, fs.h)(null, null, xs, {
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1853` → after: `L1853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1853) · [Before (L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1853)

```diff
-           }, PI, yI), (0, WI.k)(null, null, MI, {
+           }, Ds, sj), (0, fs.h)(null, null, rs, {
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1866` → after: `L1866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1866) · [Before (L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1866)

```diff
-           }, hI, IR), (0, WI.k)(null, null, lI, {
+           }, jj, dj), (0, fs.h)(null, null, qs, {
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1879` → after: `L1879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1879) · [Before (L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1879)

```diff
-           }, RR, sR), (0, WI.k)(null, null, AI, {
+           }, xj, fj), (0, fs.h)(null, null, Ns, {
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1881` → after: `L1881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1881) · [Before (L1881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1881)

```diff
-             name: "ZA",
+             name: "aE",
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1885-L1886` → after: `L1885-L1886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1885-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1885-L1886) · [Before (L1885-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1885-L1886)

```diff
-               has: II => "ZA" in II,
-               get: II => II.ZA,
+               has: ss => "aE" in ss,
+               get: ss => ss.aE,
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1888` → after: `L1888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1888) · [Before (L1888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1888)

```diff
-                 II.ZA = RI
+                 ss.aE = ds
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1892` → after: `L1892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1892) · [Before (L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1892)

```diff
-           }, WR, QR), (0, WI.k)(null, null, JI, {
+           }, Jj, Bj), (0, fs.h)(null, null, Ls, {
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1905` → after: `L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1905) · [Before (L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1905)

```diff
-           }, TR, eR), (0, WI.k)(null, null, HI, {
+           }, Gj, Yj), (0, fs.h)(null, null, Rs, {
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1918` → after: `L1918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1918) · [Before (L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1918)

```diff
-           }, gR, MR), (0, WI.k)(null, null, pI, {
+           }, Xj, rj), (0, fs.h)(null, null, Ss, {
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1931` → after: `L1931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1931) · [Before (L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1931)

```diff
-           }, OR, lR), (0, WI.k)(null, null, vI, {
+           }, Ej, qj), (0, fs.h)(null, null, bs, {
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1944` → after: `L1944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1944) · [Before (L1944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1944)

```diff
-           }, AR, cR), (0, WI.k)(null, null, KI, {
+           }, Nj, Kj), (0, fs.h)(null, null, Ws, {
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1957` → after: `L1957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1957) · [Before (L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1957)

```diff
-           }, zR, JR), (0, WI.k)(null, null, rI, {
+           }, wj, Lj), (0, fs.h)(null, null, cs, {
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1970` → after: `L1970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1970) · [Before (L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1970)

```diff
-           }, qR, XR), (0, WI.k)(null, null, dI, {
+           }, Vj, Fj), (0, fs.h)(null, null, Hs, {
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1983` → after: `L1983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1983) · [Before (L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1983)

```diff
-           }, wR, ER), (0, WI.k)(null, null, jI, {
+           }, ij, Oj), (0, fs.h)(null, null, vs, {
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1996` → after: `L1996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L1996) · [Before (L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L1996)

```diff
-           }, kR, bR), (0, WI.k)(null, null, nI, {
+           }, pj, uj), (0, fs.h)(null, null, Us, {
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2009` → after: `L2009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R2009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L2009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L2009) · [Before (L2009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L2009)

```diff
-           }, xR, SR), (0, WI.k)(null, null, ZI, {
+           }, gj, ej), (0, fs.h)(null, null, Ts, {
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2022` → after: `L2022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R2022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L2022) · [Before (L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L2022)

```diff
-           }, HR, pR), (0, WI.k)(null, null, LI, {
+           }, Rj, Sj), (0, fs.h)(null, null, ys, {
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2035` → after: `L2035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R2035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L2035) · [Before (L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L2035)

```diff
-           }, vR, KR), (0, WI.k)(null, null, FI, {
+           }, bj, Wj), (0, fs.h)(null, null, Cs, {
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2048` → after: `L2048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R2048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L2048) · [Before (L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L2048)

```diff
-           }, rR, dR), (0, WI.k)(null, null, iI, {
+           }, cj, Hj), (0, fs.h)(null, null, As, {
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2061` → after: `L2061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R2061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L2061) · [Before (L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L2061)

```diff
-           }, jR, nR), (0, WI.k)(null, null, tI, {
+           }, vj, Uj), (0, fs.h)(null, null, ms, {
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2074` → after: `L2074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R2074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L2074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L2074) · [Before (L2074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L2074)

```diff
-           }, ZR, LR), (0, WI.k)(null, null, fI, {
+           }, Tj, yj), (0, fs.h)(null, null, Is, {
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2087` → after: `L2087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R2087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L2087) · [Before (L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L2087)

```diff
-           }, CR, FR), (0, WI.k)(null, null, YI, {
+           }, Zj, Cj), (0, fs.h)(null, null, Qs, {
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2100` → after: `L2100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R2100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L2100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L2100) · [Before (L2100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L2100)

```diff
-           }, iR, mR), (0, WI.k)(null, null, UI, {
+           }, Aj, zj), (0, fs.h)(null, null, ks, {
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2113` → after: `L2113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R2113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L2113) · [Before (L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L2113)

```diff
-           }, VR, DR), (0, WI.k)(null, null, GI, {
+           }, aj, lj), (0, fs.h)(null, null, Ps, {
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2135` → after: `L2135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R2135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L2135) · [Before (L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L2135)

```diff
-     tI || (tI = !0, MI.d.AddNodeConstructor("ArcRotateCamera", ((II, RI) => () => new BI(II, 0, 0, 1, eI.n.Zero(), RI))), (0, FI.e)("BABYLON.ArcRotateCamera", BI))
+     ms || (ms = !0, rs.e.AddNodeConstructor("ArcRotateCamera", ((ss, ds) => () => new os(ss, 0, 0, 1, Ys.o.Zero(), ds))), (0, Cs.e)("BABYLON.ArcRotateCamera", os))
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2137` → after: `L2137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R2137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L2137) · [Before (L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L2137)

```diff
-   43887: (II, RI, sI) => {
+   43965: (ss, ds, xs) => {
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2139` → after: `L2139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R2139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L2139) · [Before (L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L2139)

```diff
-       b: () => WI.c
+       e: () => fs.b
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2141-L2142` → after: `L2141-L2142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R2141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L2141-L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L2141-L2142) · [Before (L2141-L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L2141-L2142)

```diff
-     var WI = sI(43892);
-     (0, WI.g)()
+     var fs = xs(43970);
+     (0, fs.c)()
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2144` → after: `L2144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R2144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L2144) · [Before (L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L2144)

```diff
-   43892: (II, RI, sI) => {
+   43970: (ss, ds, xs) => {
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2146-L2147` → after: `L2146-L2147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R2146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L2146-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L2146-L2147) · [Before (L2146-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L2146-L2147)

```diff
-       c: () => lI,
-       g: () => cI
+       b: () => qs,
+       c: () => Ks
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2149-L2155` → after: `L2149-L2155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R2149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L2149-L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L2149-L2155) · [Before (L2149-L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L2149-L2155)

```diff
-     var WI = sI(43623),
-       QI = sI(43626),
-       TI = sI(40244),
-       eI = sI(40354),
-       gI = sI(43897),
-       MI = sI(43859),
-       OI = sI(40277);
+     var fs = xs(43720),
+       Bs = xs(43723),
+       Gs = xs(40273),
+       Ys = xs(40390),
+       Xs = xs(43974),
+       rs = xs(43930),
+       Es = xs(40317);
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2158` → after: `L2158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R2158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L2158) · [Before (L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L2158)

```diff
-         let RI, sI, MI = gI.d,
+         let ds, xs, rs = Xs.e,
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2165` → after: `L2165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R2165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L2165) · [Before (L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L2165)

```diff
-             super(II, sI, QI), this.groundColor = (0, WI.l)(this, OI, new eI.e(0, 0, 0)), this.direction = ((0, WI.l)(this, lI), (0, WI.l)(this, AI, void 0)), (0, WI.l)(this, cI), this.direction = RI || TI.n.Up()
+             super(ss, xs, Bs), this.groundColor = (0, fs.l)(this, Es, new Ys.c(0, 0, 0)), this.direction = ((0, fs.l)(this, qs), (0, fs.l)(this, Ns, void 0)), (0, fs.l)(this, Ks), this.direction = ds || Gs.o.Up()
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2174` → after: `L2174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R2174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L2174) · [Before (L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L2174)

```diff
-             return this.direction = TI.n.Normalize(II.subtract(TI.n.Zero())), this.direction
+             return this.direction = Gs.o.Normalize(ss.subtract(Gs.o.Zero())), this.direction
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2180` → after: `L2180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R2180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L2180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L2180) · [Before (L2180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L2180)

```diff
-             const sI = TI.n.Normalize(this.direction);
+             const xs = Gs.o.Normalize(this.direction);
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2184` → after: `L2184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R2184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L2184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L2184) · [Before (L2184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L2184)

```diff
-             const sI = TI.n.Normalize(this.direction);
+             const xs = Gs.o.Normalize(this.direction);
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2188` → after: `L2188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R2188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L2188) · [Before (L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L2188)

```diff
-             return this._worldMatrix || (this._worldMatrix = TI.c.Identity()), this._worldMatrix
+             return this._worldMatrix || (this._worldMatrix = Gs.d.Identity()), this._worldMatrix
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2191` → after: `L2191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R2191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L2191) · [Before (L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L2191)

```diff
-             return gI.d.LIGHTTYPEID_HEMISPHERICLIGHT
+             return Xs.e.LIGHTTYPEID_HEMISPHERICLIGHT
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2198` → after: `L2198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R2198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L2198) · [Before (L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L2198)

```diff
-           RI = [(0, QI.h)()], sI = [(0, QI.z)()], (0, WI.k)(null, null, RI, {
+           ds = [(0, Bs.p)()], xs = [(0, Bs.H)()], (0, fs.h)(null, null, ds, {
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2211` → after: `L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R2211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L2211) · [Before (L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L2211)

```diff
-           }, OI, lI), (0, WI.k)(null, null, sI, {
+           }, Es, qs), (0, fs.h)(null, null, xs, {
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L2235` → after: `L2235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R2235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/322.js#L2235) · [Before (L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/322.js#L2235)

```diff
-       AI || (AI = !0, MI.d.AddNodeConstructor("Light_Type_3", ((II, RI) => () => new lI(II, TI.n.Zero(), RI))), (0, OI.e)("BABYLON.HemisphericLight", lI))
+       Ns || (Ns = !0, rs.e.AddNodeConstructor("Light_Type_3", ((ss, ds) => () => new qs(ss, Gs.o.Zero(), ds))), (0, Es.e)("BABYLON.HemisphericLight", qs))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/323.js` (0vgmun.d6cc5321 → d74n7s.47e0d8cb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/323.js` (273 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L4)

```diff
-   44037: (II, RI, sI) => {
+   44128: (ss, ds, xs) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L6)

```diff
-       d: () => QI
+       b: () => Bs
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L8)

```diff
-     var WI = sI(43635);
+     var fs = xs(43727);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L19)

```diff
-           const RI = (0, WI.c)(II[Symbol.metadata]);
+           const ds = (0, fs.e)(ss[Symbol.metadata]);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L32)

```diff
-           II !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !II && this.rU ? this._imageProcessingConfiguration = this.r … [truncated]
+           ss !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !ss && this.x_ ? this._imageProcessingConfiguration = this.x … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L81)

```diff
-   43921: (II, RI, sI) => {
+   43998: (ss, ds, xs) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L83)

```diff
-       e: () => TI,
+       d: () => Gs,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L86` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L86) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L86)

```diff
-     var WI = sI(43927);
+     var fs = xs(44005);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L95)

```diff
-     class TI extends WI.c {
+     class Gs extends fs.e {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L101) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L101)

```diff
-   44008: (II, RI, sI) => {
+   44089: (ss, ds, xs) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L105-L112` → after: `L105-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L105-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L105-L112) · [Before (L105-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L105-L112)

```diff
-     var WI = sI(43623),
-       QI = sI(43932),
-       TI = sI(43626),
-       eI = sI(43985),
-       gI = sI(43927),
-       MI = sI(44016),
-       OI = sI(43974);
-     class lI extends gI.c {
+     var fs = xs(43720),
+       Bs = xs(44014),
+       Gs = xs(43723),
+       Ys = xs(44075),
+       Xs = xs(44005),
+       rs = xs(44098),
+       Es = xs(44060);
+     class qs extends Xs.e {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L119)

```diff
-       let AI, cI, zI, JI, qI, XI, wI = MI.c,
+       let Ns, Ks, ws, Ls, Vs, Fs, is = rs.b,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L134) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L134)

```diff
-           return (0, WI.d)(this, RI, "f")
+           return (0, fs.b)(this, ds, "f")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L137` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L137) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L137)

```diff
-           (0, WI.h)(this, RI, II, "f")
+           (0, fs.d)(this, ds, ss, "f")
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L140` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L140) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L140)

```diff
-           return (0, WI.d)(this, sI, "f")
+           return (0, fs.b)(this, xs, "f")
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L143)

```diff
-           (0, WI.h)(this, sI, II, "f")
+           (0, fs.d)(this, xs, ss, "f")
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L146)

```diff
-           return (0, WI.d)(this, gI, "f")
+           return (0, fs.b)(this, Xs, "f")
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L149) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L149)

```diff
-           (0, WI.h)(this, gI, II, "f")
+           (0, fs.d)(this, Xs, ss, "f")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L162` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L162) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L162)

```diff
-           return !this._isEnabled || !(II._areTexturesDirty && RI.texturesEnabled && sI.getCaps().standardDerivatives && this._texture && eI.e.DetailTextureEnabled && !this._texture.isReady())
+           return !this._isEnabled || !(ss._areTexturesDirty && ds.texturesEnabled && xs.getCaps().standardDerivatives && this._texture && Ys.b.DetailTextureEnabled && !this._texture.isReady())
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L167-L168` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L167-L168) · [Before (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L167-L168)

```diff
-             const sI = RI.iJ();
-             II._areTexturesDirty && (sI.getCaps().standardDerivatives && this._texture && eI.e.DetailTextureEnabled && this._isEnabled ? ((0, OI.bb)(this._texture, II, "DETAIL"), II.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : II.DETAIL = !1)
+             const xs = ds.IK();
+             ss._areTexturesDirty && (xs.getCaps().standardDerivatives && this._texture && Ys.b.DetailTextureEnabled && this._isEnabled ? ((0, Es.jb)(this._texture, ss, "DETAIL"), ss.DETAIL_NORMALBLENDMETHOD = this._normalBlendMethod) : ss.DETAIL = !1)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L174` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L174) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L174)

```diff
-           II.useUbo && sI && II.isSync || this._texture && eI.e.DetailTextureEnabled && (II.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, OI.x)(this._texture, II, "detail")), RI.texturesEnabled  … [truncated]
+           ss.useUbo && xs && ss.isSync || this._texture && Ys.b.DetailTextureEnabled && (ss.updateFloat4("vDetailInfos", this._texture.coordinatesIndex, this.diffuseBlendLevel, this.bumpLevel, this.roughnessBlendLevel), (0, Es.H)(this._texture, ss, "detail")), ds.texturesEnabled  … [truncated]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L209` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L209) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L209)

```diff
-         AI = [(0, TI.s)("detailTexture"), (0, TI.c)("_markAllSubMeshesAsTexturesDirty")], cI = [(0, TI.D)()], zI = [(0, TI.D)()], JI = [(0, TI.D)()], qI = [(0, TI.D)(), (0, TI.c)("_markAllSubMeshesAsTexturesDirty")], XI = [(0, TI.D)(), (0, TI.c)("_markAllSubMeshesAsTexturesDirty" … [truncated]
+         Ns = [(0, Gs.A)("detailTexture"), (0, Gs.e)("_markAllSubMeshesAsTexturesDirty")], Ks = [(0, Gs.I)()], ws = [(0, Gs.I)()], Ls = [(0, Gs.I)()], Vs = [(0, Gs.I)(), (0, Gs.e)("_markAllSubMeshesAsTexturesDirty")], Fs = [(0, Gs.I)(), (0, Gs.e)("_markAllSubMeshesAsTexturesDirty" … [truncated]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L222` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L222) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L222)

```diff
-         }, EI, kI), (0, WI.k)(II, null, qI, {
+         }, Os, ps), (0, fs.h)(ss, null, Vs, {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L235) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L235)

```diff
-         }, KI, rI), (0, WI.k)(II, null, XI, {
+         }, Ws, cs), (0, fs.h)(ss, null, Fs, {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L248` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L248) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L248)

```diff
-         }, dI, jI), (0, WI.k)(null, null, cI, {
+         }, Hs, vs), (0, fs.h)(null, null, Ks, {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L261` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L261) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L261)

```diff
-         }, bI, xI), (0, WI.k)(null, null, zI, {
+         }, us, gs), (0, fs.h)(null, null, ws, {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L274` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L274) · [Before (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L274)

```diff
-         }, SI, HI), (0, WI.k)(null, null, JI, {
+         }, es, Rs), (0, fs.h)(null, null, Ls, {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L296)

```diff
-   43927: (II, RI, sI) => {
+   44005: (ss, ds, xs) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L298` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L298) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L298)

```diff
-       c: () => WI
+       e: () => fs
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L395` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L395) · [Before (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L395)

```diff
-   44025: (II, RI, sI) => {
+   44114: (ss, ds, xs) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L397-L399` → after: `L397-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L397-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L397-L399) · [Before (L397-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L397-L399)

```diff
-       c: () => gI,
-       f: () => eI,
-       i: () => TI
+       b: () => Xs,
+       d: () => Ys,
+       e: () => Gs
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L401` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L401) · [Before (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L401)

```diff
-     var WI, QI = sI(40244);
+     var fs, Bs = xs(40273);
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L406` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L406) · [Before (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L406)

```diff
-       if (!Number.isInteger(WI) || WI < 0 || WI > sI) throw new Error(`Invalid geometry object ID ${WI} for mesh "${II.name}". Object IDs must be integers between 0 and 0x${sI.toString(16).toUpperCase()}.`);
+       if (!Number.isInteger(fs) || fs < 0 || fs > xs) throw new Error(`Invalid geometry object ID ${fs} for mesh "${ss.name}". Object IDs must be integers between 0 and 0x${xs.toString(16).toUpperCase()}.`);
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L412` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L412) · [Before (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L412)

```diff
-       if (!Number.isInteger(sI) || sI < 0 || sI > 255 || 0 !== sI && 0 === (63 & sI)) throw new Error(`Invalid geometry mesh-blending tag ${sI} for mesh "${II.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
+       if (!Number.isInteger(xs) || xs < 0 || xs > 255 || 0 !== xs && 0 === (63 & xs)) throw new Error(`Invalid geometry mesh-blending tag ${xs} for mesh "${ss.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L422-L423` → after: `L422-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L422-L423) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L422-L423)

```diff
-           previousViewProjection: QI.c.Zero(),
-           currentViewProjection: QI.c.Zero(),
+           previousViewProjection: Bs.d.Zero(),
+           currentViewProjection: Bs.d.Zero(),
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L443` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L443) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L443)

```diff
-           void 0 !== II && (QI += `#define ${TI.define}\n#define ${TI.defineIndex} ${II}\n`)
+           void 0 !== ss && (Bs += `#define ${Gs.define}\n#define ${Gs.defineIndex} ${ss}\n`)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L445` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L445) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L445)

```diff
-         WI.objectIdIsRedFormat && (QI += "#define PREPASS_OBJECT_ID_R8\n"), WI._defines = QI + `#define SCENE_MRT_COUNT ${RI.length}\n`
+         fs.objectIdIsRedFormat && (Bs += "#define PREPASS_OBJECT_ID_R8\n"), fs._defines = Bs + `#define SCENE_MRT_COUNT ${ds.length}\n`
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L479-L480` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L479-L480) · [Before (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L479-L480)

```diff
-           if (sI.HZ)
-             for (const RI of sI.HZ) RI._removeDrawWrapper(II)
+           if (xs.KU)
+             for (const ds of xs.KU) ds._removeDrawWrapper(ss)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L500-L501` → after: `L500-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L500-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L500-L501) · [Before (L500-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L500-L501)

```diff
-         const OI = sI.rU(),
-           lI = OI.iJ();
+         const Es = xs.x_(),
+           qs = Es.IK();
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L506` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L506) · [Before (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L506)

```diff
-           else if (WI > II) throw new Error(`Invalid geometry object ID ${WI} for mesh "${sI.name}". Object IDs must be integers between 0 and 0x${II.toString(16).toUpperCase()}.`);
+           else if (fs > ss) throw new Error(`Invalid geometry object ID ${fs} for mesh "${xs.name}". Object IDs must be integers between 0 and 0x${ss.toString(16).toUpperCase()}.`);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L516` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L516) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L516)

```diff
-           if (II[sI.uniqueId] || (II[sI.uniqueId] = WI.clone(), MI.previousWorldMatrices[sI.uniqueId] = WI.clone()), QI[sI.uniqueId] !== lI.frameId && (MI.previousWorldMatrices[sI.uniqueId].VV(II[sI.uniqueId]), QI[sI.uniqueId] = lI.frameId), II[sI.uniqueId].VV(WI), -1 === MI.last … [truncated]
+           if (ss[xs.uniqueId] || (ss[xs.uniqueId] = fs.clone(), rs.previousWorldMatrices[xs.uniqueId] = fs.clone()), Bs[xs.uniqueId] !== qs.frameId && (rs.previousWorldMatrices[xs.uniqueId].Xk(ss[xs.uniqueId]), Bs[xs.uniqueId] = qs.frameId), ss[xs.uniqueId].Xk(fs), -1 === rs.last … [truncated]
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L630` → after: `L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L630) · [Before (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L630)

```diff
-   44016: (II, RI, sI) => {
+   44098: (ss, ds, xs) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L632` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L632) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L632)

```diff
-       c: () => cI,
+       b: () => Ks,
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L635-L638` → after: `L635-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L635-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L635-L638) · [Before (L635-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L635-L638)

```diff
-     var WI = sI(43623),
-       QI = sI(43626),
-       TI = sI(43518),
-       eI = sI(43483);
+     var fs = xs(43720),
+       Bs = xs(43723),
+       Gs = xs(43617),
+       Ys = xs(43583);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L642` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L642) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L642)

```diff
-         this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = II, this._scene = II.rU(), this._engine = this._scene.iJ()
+         this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = ss, this._scene = ss.x_(), this._engine = this._scene.IK()
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L647` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L647) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L647)

```diff
-         if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !II.isCompatible(this._material.shaderLanguage)) throw `The plugin "${II.name}" can't be added to the material "${this._material.name}" because the pl … [truncated]
+         if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !ss.isCompatible(this._material.shaderLanguage)) throw `The plugin "${ss.name}" can't be added to the material "${this._material.name}" because the pl … [truncated]
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L747` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L747) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L747)

```diff
-                             II = `${RI.type}f`
+                             ss = `${ds.type}f`
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L749-L750` → after: `L749-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L749-L750) · [Before (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L749-L750)

```diff
-                         this._uboDeclaration += WI > 0 ? `uniform ${RI.name}: array<${II}, ${WI}>;\n` : `uniform ${RI.name}: ${II};\n`
-                       } else this._uboDeclaration += `${RI.type} ${RI.name}${WI>0?`[${WI}]`:""};\n`
+                         this._uboDeclaration += fs > 0 ? `uniform ${ds.name}: array<${ss}, ${fs}>;\n` : `uniform ${ds.name}: ${ss};\n`
+                       } else this._uboDeclaration += `${ds.type} ${ds.name}${fs>0?`[${fs}]`:""};\n`
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L790` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L790) · [Before (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L790)

```diff
-                 OeI: this._engine.OeI,
+                 bGs: this._engine.bGs,
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L792` → after: `L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L792) · [Before (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L792)

```diff
-               }), MI.isFragment = "fragment" === sI, (0, TI.j)(OI, MI, (II => OI = II))), QI += OI + "\n")
+               }), rs.isFragment = "fragment" === xs, (0, Gs.l)(Es, rs, (ss => Es = ss))), Bs += Es + "\n")
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L829-L830` → after: `L829-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L829-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L829-L830) · [Before (L829-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L829-L830)

```diff
-     var lI = sI(43645),
-       AI = sI(40277);
+     var qs = xs(43740),
+       Ns = xs(40317);
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L852` → after: `L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L852) · [Before (L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L852)

```diff
-             this.name = (0, WI.l)(this, gI, void 0), this.priority = ((0, WI.l)(this, OI), (0, WI.l)(this, AI, 500)), this.resolveIncludes = ((0, WI.l)(this, cI), (0, WI.l)(this, zI, !1)), this.registerForExtraEvents = ((0, WI.l)(this, JI), (0, WI.l)(this, qI, !1)), this.doNotSer … [truncated]
+             this.name = (0, fs.l)(this, Xs, void 0), this.priority = ((0, fs.l)(this, Es), (0, fs.l)(this, Ns, 500)), this.resolveIncludes = ((0, fs.l)(this, Ks), (0, fs.l)(this, ws, !1)), this.registerForExtraEvents = ((0, fs.l)(this, Ls), (0, fs.l)(this, Vs, !1)), this.doNotSer … [truncated]
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L900` → after: `L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L900) · [Before (L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L900)

```diff
-             lI.c.Clone((() => II), this)
+             qs.b.Clone((() => ss), this)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L903` → after: `L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L903) · [Before (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L903)

```diff
-             return lI.c.Serialize(this)
+             return qs.b.Serialize(this)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L906` → after: `L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L906) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L906)

```diff
-             lI.c.Parse((() => this), II, RI, sI)
+             qs.b.Parse((() => this), ss, ds, xs)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L910` → after: `L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L910) · [Before (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L910)

```diff
-           RI = [(0, QI.D)()], sI = [(0, QI.D)()], TI = [(0, QI.D)()], eI = [(0, QI.D)()], (0, WI.k)(null, null, RI, {
+           ds = [(0, Bs.I)()], xs = [(0, Bs.I)()], Gs = [(0, Bs.I)()], Ys = [(0, Bs.I)()], (0, fs.h)(null, null, ds, {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L923` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L923) · [Before (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L923)

```diff
-           }, gI, OI), (0, WI.k)(null, null, sI, {
+           }, Xs, Es), (0, fs.h)(null, null, xs, {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L936` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L936) · [Before (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L936)

```diff
-           }, AI, cI), (0, WI.k)(null, null, TI, {
+           }, Ns, Ks), (0, fs.h)(null, null, Gs, {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L949` → after: `L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L949) · [Before (L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L949)

```diff
-           }, zI, JI), (0, WI.k)(null, null, eI, {
+           }, ws, Ls), (0, fs.h)(null, null, Ys, {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L976` → after: `L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L976) · [Before (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L976)

```diff
-   43915: (II, RI, sI) => {
+   43992: (ss, ds, xs) => {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L991-L992` → after: `L991-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L991-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L991-L992) · [Before (L991-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L991-L992)

```diff
-           const QI = RI.iJ();
-           this.currentViewProjection.updateFlag !== RI.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = QI.frameId, this.previousViewProjection.VV(this.currentViewProjection), this.currentViewProjection.VV(RI.getTransformMatrix())) : this._lastUpdateFrameId !== QI.fra … [truncated]
+           const Bs = ds.IK();
+           this.currentViewProjection.updateFlag !== ds.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = Bs.frameId, this.previousViewProjection.Xk(this.currentViewProjection), this.currentViewProjection.Xk(ds.getTransformMatrix())) : this._lastUpdateFrameId !== Bs.fra … [truncated]
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L997` → after: `L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L997) · [Before (L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L997)

```diff
-   44035: (II, RI, sI) => {
+   44123: (ss, ds, xs) => {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1006` → after: `L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1006) · [Before (L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1006)

```diff
-       d: () => WI
+       e: () => fs
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1009` → after: `L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1009) · [Before (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1009)

```diff
-   43904: (II, RI, sI) => {
+   43983: (ss, ds, xs) => {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1011` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1011) · [Before (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1011)

```diff
-       StandardMaterial: () => WI.h
+       StandardMaterial: () => fs.g
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1013-L1014` → after: `L1013-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1013-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1013-L1014) · [Before (L1013-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1013-L1014)

```diff
-     var WI = sI(43906);
-     (0, WI.e)()
+     var fs = xs(43988);
+     (0, fs.c)()
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1016` → after: `L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1016) · [Before (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1016)

```diff
-   43906: (II, RI, sI) => {
+   43988: (ss, ds, xs) => {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1018-L1019` → after: `L1018-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1018-L1019) · [Before (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1018-L1019)

```diff
-       e: () => iI,
-       h: () => CI
+       c: () => As,
+       g: () => Zs
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1021-L1046` → after: `L1021-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1021-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1021-L1046) · [Before (L1021-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1021-L1046)

```diff
-     var WI = sI(43623),
-       QI = sI(43626),
-       TI = sI(43738),
-       eI = sI(43714),
-       gI = sI(40354),
-       MI = sI(43774),
-       OI = sI(43915),
-       lI = sI(43921),
-       AI = sI(43746),
-       cI = sI(43932),
-       zI = sI(43927),
-       JI = sI(43993),
-       qI = sI(43985),
-       XI = sI(44e3),
-       wI = sI(44008),
-       EI = sI(43982),
- ... (10 more removed lines; see GitHub link above)
+     var fs = xs(43720),
+       Bs = xs(43723),
+       Gs = xs(43834),
+       Ys = xs(43818),
+       Xs = xs(40390),
+       rs = xs(43867),
+       Es = xs(43992),
+       qs = xs(43998),
+       Ns = xs(43843),
+       Ks = xs(44014),
+       ws = xs(44005),
+       Ls = xs(44082),
+       Vs = xs(44075),
+       Fs = xs(44086),
+       is = xs(44089),
+       Os = xs(44066),
+ ... (10 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1051` → after: `L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1051) · [Before (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1051)

```diff
-     class nI extends((0, vI.d)((0, pI.b)(zI.c))) {}
+     class Us extends((0, bs.e)((0, Ss.e)(ws.e))) {}
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1057` → after: `L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1057) · [Before (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1057)

```diff
-     class LI extends((0, KI.d)(JI.e)) {}
+     class ys extends((0, Ws.b)(Ls.d)) {}
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1059` → after: `L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1059) · [Before (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1059)

```diff
-         var II, RI, lI, zI, pI, vI, KI, rI, dI, nI, CI, FI, iI, mI, VI, DI, BI, tI, fI, YI, UI, GI, uI, NI, aI, oI, PI, yI, hI, IR, RR, sR, WR;
+         var ss, ds, qs, ws, Ss, bs, Ws, cs, Hs, Us, Zs, Cs, As, zs, as, ls, os, ms, Is, Qs, ks, Ps, ns, Ms, ts, hs, Ds, sj, jj, dj, xj, fj, Jj;
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1209` → after: `L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1209) · [Before (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1209)

```diff
-             return (0, WI.d)(this, RI, "f")
+             return (0, fs.b)(this, ds, "f")
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1212` → after: `L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1212) · [Before (L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1212)

```diff
-             (0, WI.h)(this, RI, II, "f")
+             (0, fs.d)(this, ds, ss, "f")
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1215` → after: `L1215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1215) · [Before (L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1215)

```diff
-             return (0, WI.d)(this, lI, "f")
+             return (0, fs.b)(this, qs, "f")
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1218` → after: `L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1218) · [Before (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1218)

```diff
-             (0, WI.h)(this, lI, II, "f")
+             (0, fs.d)(this, qs, ss, "f")
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1221` → after: `L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1221) · [Before (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1221)

```diff
-             return (0, WI.d)(this, zI, "f")
+             return (0, fs.b)(this, ws, "f")
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1224` → after: `L1224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1224) · [Before (L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1224)

```diff
-             (0, WI.h)(this, zI, II, "f")
+             (0, fs.d)(this, ws, ss, "f")
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1227` → after: `L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1227) · [Before (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1227)

```diff
-             return (0, WI.d)(this, pI, "f")
+             return (0, fs.b)(this, Ss, "f")
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1230` → after: `L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1230) · [Before (L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1230)

```diff
-             (0, WI.h)(this, pI, II, "f")
+             (0, fs.d)(this, Ss, ss, "f")
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1233` → after: `L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1233) · [Before (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1233)

```diff
-             return (0, WI.d)(this, vI, "f")
+             return (0, fs.b)(this, bs, "f")
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1236` → after: `L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1236) · [Before (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1236)

```diff
-             (0, WI.h)(this, vI, II, "f")
+             (0, fs.d)(this, bs, ss, "f")
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1239` → after: `L1239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1239) · [Before (L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1239)

```diff
-             return (0, WI.d)(this, KI, "f")
+             return (0, fs.b)(this, Ws, "f")
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1242` → after: `L1242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1242) · [Before (L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1242)

```diff
-             (0, WI.h)(this, KI, II, "f")
+             (0, fs.d)(this, Ws, ss, "f")
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1245` → after: `L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1245) · [Before (L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1245)

```diff
-             return (0, WI.d)(this, rI, "f")
+             return (0, fs.b)(this, cs, "f")
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1248` → after: `L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1248) · [Before (L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1248)

```diff
-             (0, WI.h)(this, rI, II, "f")
+             (0, fs.d)(this, cs, ss, "f")
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1251` → after: `L1251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1251) · [Before (L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1251)

```diff
-             return (0, WI.d)(this, dI, "f")
+             return (0, fs.b)(this, Hs, "f")
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1254` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1254) · [Before (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1254)

```diff
-             (0, WI.h)(this, dI, II, "f")
+             (0, fs.d)(this, Hs, ss, "f")
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1257` → after: `L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1257) · [Before (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1257)

```diff
-             return (0, WI.d)(this, nI, "f")
+             return (0, fs.b)(this, Us, "f")
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1260` → after: `L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1260) · [Before (L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1260)

```diff
-             (0, WI.h)(this, nI, II, "f")
+             (0, fs.d)(this, Us, ss, "f")
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1263` → after: `L1263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1263) · [Before (L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1263)

```diff
-             return (0, WI.d)(this, CI, "f")
+             return (0, fs.b)(this, Zs, "f")
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1266` → after: `L1266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1266) · [Before (L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1266)

```diff
-             (0, WI.h)(this, CI, II, "f")
+             (0, fs.d)(this, Zs, ss, "f")
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1269` → after: `L1269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1269) · [Before (L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1269)

```diff
-             return (0, WI.d)(this, FI, "f")
+             return (0, fs.b)(this, Cs, "f")
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1272` → after: `L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1272) · [Before (L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1272)

```diff
-             (0, WI.h)(this, FI, II, "f")
+             (0, fs.d)(this, Cs, ss, "f")
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1275` → after: `L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1275) · [Before (L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1275)

```diff
-             return (0, WI.d)(this, iI, "f")
+             return (0, fs.b)(this, As, "f")
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1278` → after: `L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1278) · [Before (L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1278)

```diff
-             (0, WI.h)(this, iI, II, "f")
+             (0, fs.d)(this, As, ss, "f")
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1281` → after: `L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1281) · [Before (L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1281)

```diff
-             return (0, WI.d)(this, mI, "f")
+             return (0, fs.b)(this, zs, "f")
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1284` → after: `L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1284) · [Before (L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1284)

```diff
-             (0, WI.h)(this, mI, II, "f")
+             (0, fs.d)(this, zs, ss, "f")
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1287` → after: `L1287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1287) · [Before (L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1287)

```diff
-             return (0, WI.d)(this, VI, "f")
+             return (0, fs.b)(this, as, "f")
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1290` → after: `L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1290) · [Before (L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1290)

```diff
-             (0, WI.h)(this, VI, II, "f")
+             (0, fs.d)(this, as, ss, "f")
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1293` → after: `L1293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1293) · [Before (L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1293)

```diff
-             return (0, WI.d)(this, DI, "f")
+             return (0, fs.b)(this, ls, "f")
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1296` → after: `L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1296) · [Before (L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1296)

```diff
-             (0, WI.h)(this, DI, II, "f")
+             (0, fs.d)(this, ls, ss, "f")
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1299` → after: `L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1299) · [Before (L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1299)

```diff
-             return (0, WI.d)(this, BI, "f")
+             return (0, fs.b)(this, os, "f")
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1302` → after: `L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1302) · [Before (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1302)

```diff
-             (0, WI.h)(this, BI, II, "f")
+             (0, fs.d)(this, os, ss, "f")
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1305` → after: `L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1305) · [Before (L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1305)

```diff
-             return (0, WI.d)(this, tI, "f")
+             return (0, fs.b)(this, ms, "f")
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1308` → after: `L1308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1308) · [Before (L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1308)

```diff
-             (0, WI.h)(this, tI, II, "f")
+             (0, fs.d)(this, ms, ss, "f")
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1311` → after: `L1311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1311) · [Before (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1311)

```diff
-             return (0, WI.d)(this, fI, "f")
+             return (0, fs.b)(this, Is, "f")
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1314` → after: `L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1314) · [Before (L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1314)

```diff
-             (0, WI.h)(this, fI, II, "f")
+             (0, fs.d)(this, Is, ss, "f")
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1317` → after: `L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1317) · [Before (L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1317)

```diff
-             return (0, WI.d)(this, YI, "f")
+             return (0, fs.b)(this, Qs, "f")
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1320` → after: `L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1320) · [Before (L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1320)

```diff
-             (0, WI.h)(this, YI, II, "f")
+             (0, fs.d)(this, Qs, ss, "f")
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1323` → after: `L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1323) · [Before (L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1323)

```diff
-             return (0, WI.d)(this, UI, "f")
+             return (0, fs.b)(this, ks, "f")
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1326` → after: `L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1326) · [Before (L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1326)

```diff
-             (0, WI.h)(this, UI, II, "f")
+             (0, fs.d)(this, ks, ss, "f")
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1329` → after: `L1329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1329) · [Before (L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1329)

```diff
-             return (0, WI.d)(this, GI, "f")
+             return (0, fs.b)(this, Ps, "f")
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1332` → after: `L1332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1332) · [Before (L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1332)

```diff
-             (0, WI.h)(this, GI, II, "f")
+             (0, fs.d)(this, Ps, ss, "f")
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1335` → after: `L1335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1335) · [Before (L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1335)

```diff
-             return (0, WI.d)(this, uI, "f")
+             return (0, fs.b)(this, ns, "f")
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1338` → after: `L1338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1338) · [Before (L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1338)

```diff
-             (0, WI.h)(this, uI, II, "f")
+             (0, fs.d)(this, ns, ss, "f")
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1341` → after: `L1341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1341) · [Before (L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1341)

```diff
-             return (0, WI.d)(this, NI, "f")
+             return (0, fs.b)(this, Ms, "f")
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1344` → after: `L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1344) · [Before (L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1344)

```diff
-             (0, WI.h)(this, NI, II, "f")
+             (0, fs.d)(this, Ms, ss, "f")
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1347` → after: `L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1347) · [Before (L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1347)

```diff
-             return (0, WI.d)(this, aI, "f")
+             return (0, fs.b)(this, ts, "f")
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1350` → after: `L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1350) · [Before (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1350)

```diff
-             (0, WI.h)(this, aI, II, "f")
+             (0, fs.d)(this, ts, ss, "f")
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1353` → after: `L1353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1353) · [Before (L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1353)

```diff
-             return (0, WI.d)(this, oI, "f")
+             return (0, fs.b)(this, hs, "f")
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1356` → after: `L1356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1356) · [Before (L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1356)

```diff
-             (0, WI.h)(this, oI, II, "f")
+             (0, fs.d)(this, hs, ss, "f")
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1359` → after: `L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1359) · [Before (L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1359)

```diff
-             return (0, WI.d)(this, PI, "f")
+             return (0, fs.b)(this, Ds, "f")
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1362` → after: `L1362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1362) · [Before (L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1362)

```diff
-             (0, WI.h)(this, PI, II, "f")
+             (0, fs.d)(this, Ds, ss, "f")
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1365` → after: `L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1365) · [Before (L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1365)

```diff
-             return (0, WI.d)(this, yI, "f")
+             return (0, fs.b)(this, sj, "f")
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1368` → after: `L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1368) · [Before (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1368)

```diff
-             (0, WI.h)(this, yI, II, "f")
+             (0, fs.d)(this, sj, ss, "f")
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1371` → after: `L1371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1371) · [Before (L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1371)

```diff
-             return (0, WI.d)(this, hI, "f")
+             return (0, fs.b)(this, jj, "f")
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1374` → after: `L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1374) · [Before (L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1374)

```diff
-             (0, WI.h)(this, hI, II, "f")
+             (0, fs.d)(this, jj, ss, "f")
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1377` → after: `L1377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1377) · [Before (L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1377)

```diff
-             return (0, WI.d)(this, IR, "f")
+             return (0, fs.b)(this, dj, "f")
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1380` → after: `L1380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1380) · [Before (L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1380)

```diff
-             (0, WI.h)(this, IR, II, "f")
+             (0, fs.d)(this, dj, ss, "f")
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1383` → after: `L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1383) · [Before (L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1383)

```diff
-             return (0, WI.d)(this, RR, "f")
+             return (0, fs.b)(this, xj, "f")
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1386` → after: `L1386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1386) · [Before (L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1386)

```diff
-             (0, WI.h)(this, RR, II, "f")
+             (0, fs.d)(this, xj, ss, "f")
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1389` → after: `L1389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1389) · [Before (L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1389)

```diff
-             return (0, WI.d)(this, sR, "f")
+             return (0, fs.b)(this, fj, "f")
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1392` → after: `L1392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1392) · [Before (L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1392)

```diff
-             (0, WI.h)(this, sR, II, "f")
+             (0, fs.d)(this, fj, ss, "f")
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1395` → after: `L1395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1395) · [Before (L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1395)

```diff
-             return (0, WI.d)(this, WR, "f")
+             return (0, fs.b)(this, Jj, "f")
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1398` → after: `L1398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1398) · [Before (L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1398)

```diff
-             (0, WI.h)(this, WR, II, "f")
+             (0, fs.d)(this, Jj, ss, "f")
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1407` → after: `L1407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1407) · [Before (L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1407)

```diff
-             super(sI, QI, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || II.ForceGLSL), this._diffuseTexture = (0, WI.l)(this, rs, null), RI.set(this, ((0, WI.l)(this, ds), (0, WI.l)(this, ns, void 0))), this._ambientTexture = ((0, WI.l)(this, Zs), (0, … [truncated]
+             super(xs, Bs, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] || ss.ForceGLSL), this._diffuseTexture = (0, fs.l)(this, cd, null), ds.set(this, ((0, fs.l)(this, Hd), (0, fs.l)(this, vd, void 0))), this._ambientTexture = ((0, fs.l)(this, Ud), (0, … [truncated]
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1436` → after: `L1436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1436) · [Before (L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1436)

```diff
-             const TI = this.rU(),
+             const Gs = this.x_(),
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1439-L1443` → after: `L1439-L1443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1439-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1439-L1443) · [Before (L1439-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1439-L1443)

```diff
-             const gI = TI.iJ();
-             if (eI._needNormals = (0, bI.$)(TI, RI, eI, !0, this._maxSimultaneousLights, this._disableLighting), !(0, bI.d)(TI, RI, this._maxSimultaneousLights, this._disableLighting)) return !1;
-             (0, bI.eb)(TI, eI);
-             const lI = this.needAlphaBlendingForMesh(RI) && this.rU().useOrderIndependentTransparency;
-             if ((0, bI.ib)(TI, eI, this.canRenderToMRT && !lI), (0, bI.fb)(TI, eI, lI), HI.c.PrepareDefines(gI.currentRenderPassId, RI, eI), eI._areTexturesDirty) {
+             const Xs = Gs.IK();
+             if (Ys._needNormals = (0, us.fb)(Gs, ds, Ys, !0, this._maxSimultaneousLights, this._disableLighting), !(0, us.e)(Gs, ds, this._maxSimultaneousLights, this._disableLighting)) return !1;
+             (0, us.pb)(Gs, Ys);
+             const qs = this.needAlphaBlendingForMesh(ds) && this.x_().useOrderIndependentTransparency;
+             if ((0, us.sb)(Gs, Ys, this.canRenderToMRT && !qs), (0, us.qb)(Gs, Ys, qs), Rs.b.PrepareDefines(Xs.currentRenderPassId, ds, Ys), Ys._areTexturesDirty) {
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1449` → after: `L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1449) · [Before (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1449)

```diff
-                   (0, bI.bb)(this._diffuseTexture, eI, "DIFFUSE")
+                   (0, us.jb)(this._diffuseTexture, Ys, "DIFFUSE")
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1453` → after: `L1453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1453) · [Before (L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1453)

```diff
-                   (0, bI.bb)(this._ambientTexture, eI, "AMBIENT")
+                   (0, us.jb)(this._ambientTexture, Ys, "AMBIENT")
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1457` → after: `L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1457) · [Before (L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1457)

```diff
-                   (0, bI.bb)(this._opacityTexture, eI, "OPACITY"), eI.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
+                   (0, us.jb)(this._opacityTexture, Ys, "OPACITY"), Ys.OPACITYRGB = this._opacityTexture.getAlphaFromRGB
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1459` → after: `L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1459) · [Before (L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1459)

```diff
-                 if (this._reflectionTexture && II.ReflectionTextureEnabled ? (eI.ROUGHNESS = this._roughness > 0, eI.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (eI.ROUGHNESS = !1, eI.REFLECTIONOVERALPHA = !1), !(0, bI._)(TI, this._reflectionTexture, eI)) return !1;
+                 if (this._reflectionTexture && ss.ReflectionTextureEnabled ? (Ys.ROUGHNESS = this._roughness > 0, Ys.REFLECTIONOVERALPHA = this._useReflectionOverAlpha) : (Ys.ROUGHNESS = !1, Ys.REFLECTIONOVERALPHA = !1), !(0, us.db)(Gs, this._reflectionTexture, Ys)) return !1;
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1462` → after: `L1462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1462) · [Before (L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1462)

```diff
-                   (0, bI.bb)(this._emissiveTexture, eI, "EMISSIVE")
+                   (0, us.jb)(this._emissiveTexture, Ys, "EMISSIVE")
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1466` → after: `L1466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1466) · [Before (L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1466)

```diff
-                   (0, bI.bb)(this._lightmapTexture, eI, "LIGHTMAP"), eI.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, eI.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
+                   (0, us.jb)(this._lightmapTexture, Ys, "LIGHTMAP"), Ys.USELIGHTMAPASSHADOWMAP = this._useLightmapAsShadowmap, Ys.RGBDLIGHTMAP = this._lightmapTexture.isRGBD
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1470` → after: `L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1470) · [Before (L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1470)

```diff
-                   (0, bI.bb)(this._specularTexture, eI, "SPECULAR"), eI.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
+                   (0, us.jb)(this._specularTexture, Ys, "SPECULAR"), Ys.GLOSSINESS = this._useGlossinessFromSpecularMapAlpha
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1472` → after: `L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1472) · [Before (L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1472)

```diff
-                 if (TI.iJ().getCaps().standardDerivatives && this._bumpTexture && II.BumpTextureEnabled) {
+                 if (Gs.IK().getCaps().standardDerivatives && this._bumpTexture && ss.BumpTextureEnabled) {
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1474` → after: `L1474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1474) · [Before (L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1474)

```diff
-                   (0, bI.bb)(this._bumpTexture, eI, "BUMP"), eI.PARALLAX = this._useParallax, eI.PARALLAX_RHS = TI.useRightHandedSystem, eI.PARALLAXOCCLUSION = this._useParallaxOcclusion, eI.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
+                   (0, us.jb)(this._bumpTexture, Ys, "BUMP"), Ys.PARALLAX = this._useParallax, Ys.PARALLAX_RHS = Gs.useRightHandedSystem, Ys.PARALLAXOCCLUSION = this._useParallaxOcclusion, Ys.OBJECTSPACE_NORMALMAP = this._useObjectSpaceNormalMap
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1492` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1492) · [Before (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1492)

```diff
-             (0, bI.cb)(RI, TI, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(RI), eI, this._applyDecalMapAfterDetailMap, this._useVertexPulling, sI.getRenderingMesh(), this._isVertexOutputInvariant), (0, bI.X)(TI, gI, this, eI, WI, nul … [truncated]
+             (0, us.mb)(ds, Gs, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, this.needAlphaTestingForMesh(ds), Ys, this._applyDecalMapAfterDetailMap, this._useVertexPulling, xs.getRenderingMesh(), this._isVertexOutputInvariant), (0, us.$)(Gs, Xs, this, Ys, fs, nul … [truncated]
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1497-L1502` → after: `L1497-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1497-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1497-L1502) · [Before (L1497-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1497-L1502)

```diff
-               const QI = new XI.d;
-               eI.REFLECTION && QI.addFallback(0, "REFLECTION"), eI.SPECULAR && QI.addFallback(0, "SPECULAR"), eI.BUMP && QI.addFallback(0, "BUMP"), eI.PARALLAX && QI.addFallback(1, "PARALLAX"), eI.PARALLAX_RHS && QI.addFallback(1, "PARALLAX_RHS"), eI.PARALLAXOCCLUSION && QI.addFa … [truncated]
-               const lI = [MI.i.PositionKind];
-               eI.NORMAL && lI.push(MI.i.NormalKind), eI.TANGENT && lI.push(MI.i.TangentKind);
-               for (let II = 1; II <= 6; ++II) eI["UV" + II] && lI.push(`uv${1===II?"":II}`);
-               eI.VERTEXCOLOR && lI.push(MI.i.ColorKind), (0, bI.H)(lI, RI, eI, QI), (0, bI.L)(lI, eI), (0, bI.O)(lI, RI, eI), (0, bI.D)(lI, RI, eI);
+               const Bs = new Fs.c;
+               Ys.REFLECTION && Bs.addFallback(0, "REFLECTION"), Ys.SPECULAR && Bs.addFallback(0, "SPECULAR"), Ys.BUMP && Bs.addFallback(0, "BUMP"), Ys.PARALLAX && Bs.addFallback(1, "PARALLAX"), Ys.PARALLAX_RHS && Bs.addFallback(1, "PARALLAX_RHS"), Ys.PARALLAXOCCLUSION && Bs.addFa … [truncated]
+               const qs = [rs.l.PositionKind];
+               Ys.NORMAL && qs.push(rs.l.NormalKind), Ys.TANGENT && qs.push(rs.l.TangentKind);
+               for (let ss = 1; ss <= 6; ++ss) Ys["UV" + ss] && qs.push(`uv${1===ss?"":ss}`);
+               Ys.VERTEXCOLOR && qs.push(rs.l.ColorKind), (0, us.Q)(qs, ds, Ys, Bs), (0, us.S)(qs, Ys), (0, us.W)(qs, ds, Ys), (0, us.M)(qs, ds, Ys);
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1506` → after: `L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1506) · [Before (L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1506)

```diff
-               (0, bI.mb)(JI, qI, !1);
+               (0, us.zb)(Ls, Vs, !1);
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1512` → after: `L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1512) · [Before (L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1512)

```diff
-               if (this._eventInfo.fallbacks = QI, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = eI, this._eventInfo.uniforms = JI, this._eventInfo.attributes = lI, this._eventInfo.samplers = qI, this._eventInfo.uniformBuffersNames = wI, this._eventInfo.customCode =  … [truncated]
+               if (this._eventInfo.fallbacks = Bs, this._eventInfo.fallbackRank = 0, this._eventInfo.defines = Ys, this._eventInfo.uniforms = Ls, this._eventInfo.attributes = qs, this._eventInfo.samplers = Vs, this._eventInfo.uniformBuffersNames = is, this._eventInfo.customCode =  … [truncated]
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1519` → after: `L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1519) · [Before (L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1519)

```diff
-                 }), (0, EI.d)(JI), this._useVertexPulling) {
+                 }), (0, Os.e)(Ls), this._useVertexPulling) {
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1522-L1523` → after: `L1522-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1522-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1522-L1523) · [Before (L1522-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1522-L1523)

```diff
-                 RI && (this._vertexPullingMetadata = (0, kI.e)(RI), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((II, RI) => {
-                   JI.push(`vp_${RI}_info`)
+                 ds && (this._vertexPullingMetadata = (0, ps.f)(ds), this._vertexPullingMetadata && this._vertexPullingMetadata.forEach(((ss, ds) => {
+                   Ls.push(`vp_${ds}_info`)
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1530` → after: `L1530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1530) · [Before (L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1530)

```diff
-                 KI = TI.iJ().createEffect(zI, {
+                 Ws = Gs.IK().createEffect(ws, {
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1555` → after: `L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1555) · [Before (L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1555)

```diff
-             II.addUniform("diffuseLeftColor", 4), II.addUniform("diffuseRightColor", 4), II.addUniform("opacityParts", 4), II.addUniform("reflectionLeftColor", 4), II.addUniform("reflectionRightColor", 4), II.addUniform("refractionLeftColor", 4), II.addUniform("refractionRightCol … [truncated]
+             ss.addUniform("diffuseLeftColor", 4), ss.addUniform("diffuseRightColor", 4), ss.addUniform("opacityParts", 4), ss.addUniform("reflectionLeftColor", 4), ss.addUniform("reflectionRightColor", 4), ss.addUniform("refractionLeftColor", 4), ss.addUniform("refractionRightCol … [truncated]
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1558` → after: `L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1558) · [Before (L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1558)

```diff
-             const QI = this.rU(),
+             const Bs = this.x_(),
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1563` → after: `L1563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1563) · [Before (L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1563)

```diff
-             this._activeEffect = MI, sI.getMeshUniformBuffer().bindToEffect(MI, "Mesh"), sI.transferToEffect(RI), this._uniformBuffer.bindToEffect(MI, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, QI, sI, RI, this.isFrozen), HI.c.Bind(QI.iJ().currentRe … [truncated]
+             this._activeEffect = rs, xs.getMeshUniformBuffer().bindToEffect(rs, "Mesh"), xs.transferToEffect(ds), this._uniformBuffer.bindToEffect(rs, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, Bs, xs, ds, this.isFrozen), Rs.b.Bind(Bs.IK().currentRe … [truncated]
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1569-L1570` → after: `L1569-L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1569-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1569-L1570) · [Before (L1569-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1569-L1570)

```diff
-               cI = QI.iJ()._features.needToAlwaysBindUniformBuffers;
-             (0, bI.e)(sI, MI), this._vertexPullingMetadata && (0, kI.d)(MI, this._vertexPullingMetadata);
+               Ks = Bs.IK()._features.needToAlwaysBindUniformBuffers;
+             (0, us.i)(xs, rs), this._vertexPullingMetadata && (0, ps.b)(rs, this._vertexPullingMetadata);
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1581` → after: `L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1581) · [Before (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1581)

```diff
-                 if (TI.ALPHATEST && zI.updateFloat("alphaCutOff", this.alphaCutOff), QI.texturesEnabled && (this._diffuseTexture && II.DiffuseTextureEnabled && (zI.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, bI.x)(this._di … [truncated]
+                 if (Gs.ALPHATEST && ws.updateFloat("alphaCutOff", this.alphaCutOff), Bs.texturesEnabled && (this._diffuseTexture && ss.DiffuseTextureEnabled && (ws.updateFloat2("vDiffuseInfos", this._diffuseTexture.coordinatesIndex, this._diffuseTexture.level), (0, us.H)(this._di … [truncated]
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1583` → after: `L1583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1583) · [Before (L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1583)

```diff
-                   if (this._refractionTexture.isCube || (zI.nsI("refractionMatrix", this._refractionTexture.getReflectionTextureMatrix()), this._refractionTexture.depth && (II = this._refractionTexture.depth)), zI.updateFloat4("vRefractionInfos", this._refractionTexture.level, th … [truncated]
+                   if (this._refractionTexture.isCube || (ws.Qxs("refractionMatrix", this._refractionTexture.getReflectionTextureMatrix()), this._refractionTexture.depth && (ss = this._refractionTexture.depth)), ws.updateFloat4("vRefractionInfos", this._refractionTexture.level, th … [truncated]
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1588` → after: `L1588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1588) · [Before (L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1588)

```diff
-                 this.pointsCloud && zI.updateFloat("pointSize", this.pointSize), zI.updateColor4("vSpecularColor", this.specularColor, this.specularPower), zI.updateColor3("vEmissiveColor", II.EmissiveTextureEnabled ? this.emissiveColor : gI.e.BlackReadOnly), zI.updateColor4("vDi … [truncated]
+                 this.pointsCloud && ws.updateFloat("pointSize", this.pointSize), ws.updateColor4("vSpecularColor", this.specularColor, this.specularPower), ws.updateColor3("vEmissiveColor", ss.EmissiveTextureEnabled ? this.emissiveColor : Xs.c.BlackReadOnly), ws.updateColor4("vDi … [truncated]
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1590` → after: `L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1590) · [Before (L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1590)

```diff
-               QI.texturesEnabled && (this._diffuseTexture && II.DiffuseTextureEnabled && MI.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && II.AmbientTextureEnabled && MI.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && II.Op … [truncated]
+               Bs.texturesEnabled && (this._diffuseTexture && ss.DiffuseTextureEnabled && rs.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && ss.AmbientTextureEnabled && rs.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && ss.Op … [truncated]
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1592` → after: `L1592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1592) · [Before (L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1592)

```diff
-             !AI && this.isFrozen && !cI || !QI.lightsEnabled || this._disableLighting || (0, bI.o)(QI, sI, MI, TI, this._maxSimultaneousLights), !AI && this.isFrozen || ((QI.fogEnabled && sI.applyFog && QI.fogMode !== eI.g.FOGMODE_NONE || this._reflectionTexture || this._refracti … [truncated]
+             !Ns && this.isFrozen && !Ks || !Bs.lightsEnabled || this._disableLighting || (0, us.v)(Bs, xs, rs, Gs, this._maxSimultaneousLights), !Ns && this.isFrozen || ((Bs.fogEnabled && xs.applyFog && Bs.fogMode !== Ys.h.FOGMODE_NONE || this._reflectionTexture || this._refracti … [truncated]
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1596` → after: `L1596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1596) · [Before (L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1596)

```diff
-             return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === II.prototype.isReadyForSubMesh && this.bindForSubMesh === II.prototype.bindForSubMesh && this._mustRebind === JI.e.prototy … [truncated]
+             return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === ss.prototype.isReadyForSubMesh && this.bindForSubMesh === ss.prototype.bindForSubMesh && this._mustRebind === Ls.d.prototy … [truncated]
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1624` → after: `L1624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1624) · [Before (L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1624)

```diff
-             const QI = xI.c.Clone((() => new II(RI, this.rU())), this, {
+             const Bs = gs.b.Clone((() => new ss(ds, this.x_())), this, {
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1630` → after: `L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1630) · [Before (L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1630)

```diff
-             const QI = xI.c.Parse((() => new II(RI.name, sI)), RI, sI, WI);
+             const Bs = gs.b.Parse((() => new ss(ds.name, xs)), ds, xs, fs);
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1634` → after: `L1634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1634) · [Before (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1634)

```diff
-             return qI.e.DiffuseTextureEnabled
+             return Vs.b.DiffuseTextureEnabled
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1637` → after: `L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1637) · [Before (L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1637)

```diff
-             qI.e.DiffuseTextureEnabled = II
+             Vs.b.DiffuseTextureEnabled = ss
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1640` → after: `L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1640) · [Before (L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1640)

```diff
-             return qI.e.DetailTextureEnabled
+             return Vs.b.DetailTextureEnabled
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1643` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1643) · [Before (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1643)

```diff
-             qI.e.DetailTextureEnabled = II
+             Vs.b.DetailTextureEnabled = ss
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1646` → after: `L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1646) · [Before (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1646)

```diff
-             return qI.e.AmbientTextureEnabled
+             return Vs.b.AmbientTextureEnabled
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1649` → after: `L1649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1649) · [Before (L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1649)

```diff
-             qI.e.AmbientTextureEnabled = II
+             Vs.b.AmbientTextureEnabled = ss
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1652` → after: `L1652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1652) · [Before (L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1652)

```diff
-             return qI.e.OpacityTextureEnabled
+             return Vs.b.OpacityTextureEnabled
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1655` → after: `L1655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1655) · [Before (L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1655)

```diff
-             qI.e.OpacityTextureEnabled = II
+             Vs.b.OpacityTextureEnabled = ss
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1658` → after: `L1658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1658) · [Before (L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1658)

```diff
-             return qI.e.ReflectionTextureEnabled
+             return Vs.b.ReflectionTextureEnabled
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1661` → after: `L1661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1661) · [Before (L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1661)

```diff
-             qI.e.ReflectionTextureEnabled = II
+             Vs.b.ReflectionTextureEnabled = ss
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1664` → after: `L1664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1664) · [Before (L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1664)

```diff
-             return qI.e.EmissiveTextureEnabled
+             return Vs.b.EmissiveTextureEnabled
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1667` → after: `L1667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1667) · [Before (L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1667)

```diff
-             qI.e.EmissiveTextureEnabled = II
+             Vs.b.EmissiveTextureEnabled = ss
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1670` → after: `L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1670) · [Before (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1670)

```diff
-             return qI.e.SpecularTextureEnabled
+             return Vs.b.SpecularTextureEnabled
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1673` → after: `L1673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1673) · [Before (L1673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1673)

```diff
-             qI.e.SpecularTextureEnabled = II
+             Vs.b.SpecularTextureEnabled = ss
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1676` → after: `L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1676) · [Before (L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1676)

```diff
-             return qI.e.BumpTextureEnabled
+             return Vs.b.BumpTextureEnabled
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1679` → after: `L1679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1679) · [Before (L1679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1679)

```diff
-             qI.e.BumpTextureEnabled = II
+             Vs.b.BumpTextureEnabled = ss
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1682` → after: `L1682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1682) · [Before (L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1682)

```diff
-             return qI.e.LightmapTextureEnabled
+             return Vs.b.LightmapTextureEnabled
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1685` → after: `L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1685) · [Before (L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1685)

```diff
-             qI.e.LightmapTextureEnabled = II
+             Vs.b.LightmapTextureEnabled = ss
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1688` → after: `L1688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1688) · [Before (L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1688)

```diff
-             return qI.e.RefractionTextureEnabled
+             return Vs.b.RefractionTextureEnabled
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1691` → after: `L1691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1691) · [Before (L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1691)

```diff
-             qI.e.RefractionTextureEnabled = II
+             Vs.b.RefractionTextureEnabled = ss
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1694` → after: `L1694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1694) · [Before (L1694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1694)

```diff
-             return qI.e.ColorGradingTextureEnabled
+             return Vs.b.ColorGradingTextureEnabled
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1697` → after: `L1697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1697) · [Before (L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1697)

```diff
-             qI.e.ColorGradingTextureEnabled = II
+             Vs.b.ColorGradingTextureEnabled = ss
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1700` → after: `L1700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1700) · [Before (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1700)

```diff
-             return qI.e.FresnelEnabled
+             return Vs.b.FresnelEnabled
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1703` → after: `L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1703) · [Before (L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1703)

```diff
-             qI.e.FresnelEnabled = II
+             Vs.b.FresnelEnabled = ss
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1705` → after: `L1705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1705) · [Before (L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1705)

```diff
-         }, RI = new WeakMap, lI = new WeakMap, zI = new WeakMap, pI = new WeakMap, vI = new WeakMap, KI = new WeakMap, rI = new WeakMap, dI = new WeakMap, nI = new WeakMap, CI = new WeakMap, FI = new WeakMap, iI = new WeakMap, mI = new WeakMap, VI = new WeakMap, DI = new WeakMap, … [truncated]
+         }, ds = new WeakMap, qs = new WeakMap, ws = new WeakMap, Ss = new WeakMap, bs = new WeakMap, Ws = new WeakMap, cs = new WeakMap, Hs = new WeakMap, Us = new WeakMap, Zs = new WeakMap, Cs = new WeakMap, As = new WeakMap, zs = new WeakMap, as = new WeakMap, ls = new WeakMap, … [truncated]
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1707` → after: `L1707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1707) · [Before (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1707)

```diff
-           QR = [(0, QI.s)("diffuseTexture")], TR = [(0, QI.c)("_markAllSubMeshesAsTexturesAndMiscDirty")], eR = [(0, QI.s)("ambientTexture")], gR = [(0, QI.c)("_markAllSubMeshesAsTexturesDirty")], MR = [(0, QI.s)("opacityTexture")], OR = [(0, QI.c)("_markAllSubMeshesAsTexturesAnd … [truncated]
+           Bj = [(0, Bs.A)("diffuseTexture")], Gj = [(0, Bs.e)("_markAllSubMeshesAsTexturesAndMiscDirty")], Yj = [(0, Bs.A)("ambientTexture")], Xj = [(0, Bs.e)("_markAllSubMeshesAsTexturesDirty")], rj = [(0, Bs.A)("opacityTexture")], Ej = [(0, Bs.e)("_markAllSubMeshesAsTexturesAnd … [truncated]
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1717` → after: `L1717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1717) · [Before (L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1717)

```diff
-           })], jR = [(0, QI.D)("useEmissiveAsIllumination")], nR = [(0, QI.c)("_markAllSubMeshesAsTexturesDirty")], ZR = [(0, QI.D)("linkEmissiveWithDiffuse")], LR = [(0, QI.c)("_markAllSubMeshesAsTexturesDirty")], CR = [(0, QI.D)("useSpecularOverAlpha")], FR = [(0, QI.c)("_markA … [truncated]
+           })], vj = [(0, Bs.I)("useEmissiveAsIllumination")], Uj = [(0, Bs.e)("_markAllSubMeshesAsTexturesDirty")], Tj = [(0, Bs.I)("linkEmissiveWithDiffuse")], yj = [(0, Bs.e)("_markAllSubMeshesAsTexturesDirty")], Zj = [(0, Bs.I)("useSpecularOverAlpha")], Cj = [(0, Bs.e)("_markA … [truncated]
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1730` → after: `L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1730) · [Before (L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1730)

```diff
-           }, ns, Zs), (0, WI.k)(II, null, gR, {
+           }, vd, Ud), (0, fs.h)(ss, null, Xj, {
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1743` → after: `L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1743) · [Before (L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1743)

```diff
-           }, Fs, is), (0, WI.k)(II, null, OR, {
+           }, Zd, Cd), (0, fs.h)(ss, null, Ej, {
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1756` → after: `L1756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1756) · [Before (L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1756)

```diff
-           }, Ds, Bs), (0, WI.k)(II, null, AR, {
+           }, ld, od), (0, fs.h)(ss, null, Nj, {
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1769` → after: `L1769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1769) · [Before (L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1769)

```diff
-           }, Ys, Us), (0, WI.k)(II, null, zR, {
+           }, Qd, kd), (0, fs.h)(ss, null, wj, {
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1782` → after: `L1782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1782) · [Before (L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1782)

```diff
-           }, Ns, as), (0, WI.k)(II, null, qR, {
+           }, Md, td), (0, fs.h)(ss, null, Vj, {
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1795` → after: `L1795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1795) · [Before (L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1795)

```diff
-           }, ys, hs), (0, WI.k)(II, null, wR, {
+           }, sx, jx), (0, fs.h)(ss, null, ij, {
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1808` → after: `L1808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1808) · [Before (L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1808)

```diff
-           }, sW, WW), (0, WI.k)(II, null, kR, {
+           }, fx, Jx), (0, fs.h)(ss, null, pj, {
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1821` → after: `L1821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1821) · [Before (L1821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1821)

```diff
-           }, eW, gW), (0, WI.k)(II, null, xR, {
+           }, Yx, Xx), (0, fs.h)(ss, null, gj, {
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1834` → after: `L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1834) · [Before (L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1834)

```diff
-           }, lW, AW), (0, WI.k)(II, null, dR, {
+           }, qx, Nx), (0, fs.h)(ss, null, Hj, {
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1847` → after: `L1847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1847) · [Before (L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1847)

```diff
-           }, pW, vW), (0, WI.k)(II, null, nR, {
+           }, Sx, bx), (0, fs.h)(ss, null, Uj, {
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1860` → after: `L1860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1860) · [Before (L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1860)

```diff
-           }, dW, jW), (0, WI.k)(II, null, LR, {
+           }, Hx, vx), (0, fs.h)(ss, null, yj, {
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1873` → after: `L1873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1873) · [Before (L1873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1873)

```diff
-           }, LW, CW), (0, WI.k)(II, null, FR, {
+           }, yx, Zx), (0, fs.h)(ss, null, Cj, {
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1886` → after: `L1886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1886) · [Before (L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1886)

```diff
-           }, mW, VW), (0, WI.k)(II, null, mR, {
+           }, zx, ax), (0, fs.h)(ss, null, zj, {
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1899` → after: `L1899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1899) · [Before (L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1899)

```diff
-           }, tW, fW), (0, WI.k)(II, null, DR, {
+           }, mx, Ix), (0, fs.h)(ss, null, lj, {
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1912` → after: `L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1912) · [Before (L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1912)

```diff
-           }, GW, uW), (0, WI.k)(II, null, tR, {
+           }, Px, nx), (0, fs.h)(ss, null, mj, {
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1925` → after: `L1925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1925) · [Before (L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1925)

```diff
-           }, oW, PW), (0, WI.k)(II, null, YR, {
+           }, hx, Dx), (0, fs.h)(ss, null, Qj, {
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1938` → after: `L1938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1938) · [Before (L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1938)

```diff
-           }, IQ, RQ), (0, WI.k)(II, null, GR, {
+           }, df, xf), (0, fs.h)(ss, null, Pj, {
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1951` → after: `L1951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1951) · [Before (L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1951)

```diff
-           }, QQ, TQ), (0, WI.k)(II, null, aR, {
+           }, Bf, Gf), (0, fs.h)(ss, null, tj, {
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1964` → after: `L1964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1964) · [Before (L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1964)

```diff
-           }, lQ, AQ), (0, WI.k)(II, null, Is, {
+           }, qf, Nf), (0, fs.h)(ss, null, dd, {
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1977` → after: `L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1977) · [Before (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1977)

```diff
-           }, bQ, xQ), (0, WI.k)(II, null, ss, {
+           }, gf, ef), (0, fs.h)(ss, null, fd, {
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L1990` → after: `L1990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L1990) · [Before (L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L1990)

```diff
-           }, pQ, vQ), (0, WI.k)(II, null, Qs, {
+           }, bf, Wf), (0, fs.h)(ss, null, Bd, {
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2003` → after: `L2003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L2003) · [Before (L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L2003)

```diff
-           }, dQ, jQ), (0, WI.k)(II, null, es, {
+           }, Uf, Tf), (0, fs.h)(ss, null, Yd, {
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2016` → after: `L2016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L2016) · [Before (L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L2016)

```diff
-           }, LQ, CQ), (0, WI.k)(II, null, Ms, {
+           }, Cf, Af), (0, fs.h)(ss, null, rd, {
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2029` → after: `L2029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L2029) · [Before (L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L2029)

```diff
-           }, mQ, VQ), (0, WI.k)(II, null, ls, {
+           }, lf, of), (0, fs.h)(ss, null, qd, {
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2042` → after: `L2042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L2042) · [Before (L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L2042)

```diff
-           }, tQ, fQ), (0, WI.k)(II, null, cs, {
+           }, Qf, kf), (0, fs.h)(ss, null, Kd, {
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2055` → after: `L2055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L2055) · [Before (L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L2055)

```diff
-           }, GQ, uQ), (0, WI.k)(II, null, qs, {
+           }, Mf, tf), (0, fs.h)(ss, null, Ld, {
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2068` → after: `L2068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L2068) · [Before (L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L2068)

```diff
-           }, oQ, PQ), (0, WI.k)(II, null, ws, {
+           }, sJ, jJ), (0, fs.h)(ss, null, Fd, {
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2081` → after: `L2081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L2081) · [Before (L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L2081)

```diff
-           }, IT, RT), (0, WI.k)(II, null, ks, {
+           }, fJ, JJ), (0, fs.h)(ss, null, pd, {
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2094` → after: `L2094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L2094) · [Before (L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L2094)

```diff
-           }, QT, TT), (0, WI.k)(II, null, xs, {
+           }, YJ, XJ), (0, fs.h)(ss, null, gd, {
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2107` → after: `L2107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L2107) · [Before (L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L2107)

```diff
-           }, MT, OT), (0, WI.k)(II, null, Hs, {
+           }, qJ, NJ), (0, fs.h)(ss, null, Rd, {
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2120` → after: `L2120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L2120) · [Before (L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L2120)

```diff
-           }, cT, zT), (0, WI.k)(II, null, vs, {
+           }, LJ, VJ), (0, fs.h)(ss, null, bd, {
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2133` → after: `L2133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L2133) · [Before (L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L2133)

```diff
-           }, XT, wT), (0, WI.k)(null, null, QR, {
+           }, OJ, pJ), (0, fs.h)(null, null, Bj, {
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2146` → after: `L2146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L2146) · [Before (L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L2146)

```diff
-           }, rs, ds), (0, WI.k)(null, null, eR, {
+           }, cd, Hd), (0, fs.h)(null, null, Yj, {
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2159` → after: `L2159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L2159) · [Before (L2159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L2159)

```diff
-           }, Ls, Cs), (0, WI.k)(null, null, MR, {
+           }, Td, yd), (0, fs.h)(null, null, rj, {
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2172` → after: `L2172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L2172) · [Before (L2172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L2172)

```diff
-           }, ms, Vs), (0, WI.k)(null, null, lR, {
+           }, Ad, zd), (0, fs.h)(null, null, qj, {
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2185` → after: `L2185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L2185) · [Before (L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L2185)

```diff
-           }, ts, fs), (0, WI.k)(null, null, cR, {
+           }, md, Id), (0, fs.h)(null, null, Kj, {
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2198` → after: `L2198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L2198) · [Before (L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L2198)

```diff
-           }, Gs, us), (0, WI.k)(null, null, JR, {
+           }, Pd, nd), (0, fs.h)(null, null, Lj, {
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2211` → after: `L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L2211) · [Before (L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L2211)

```diff
-           }, os, Ps), (0, WI.k)(null, null, XR, {
+           }, hd, Dd), (0, fs.h)(null, null, Fj, {
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2224` → after: `L2224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L2224) · [Before (L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L2224)

```diff
-           }, IW, RW), (0, WI.k)(null, null, ER, {
+           }, dx, xx), (0, fs.h)(null, null, Oj, {
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2237` → after: `L2237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L2237) · [Before (L2237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L2237)

```diff
-           }, QW, TW), (0, WI.k)(null, null, bR, {
+           }, Bx, Gx), (0, fs.h)(null, null, uj, {
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2250` → after: `L2250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L2250) · [Before (L2250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L2250)

```diff
-           }, MW, OW), (0, WI.k)(null, null, SR, {
+           }, rx, Ex), (0, fs.h)(null, null, ej, {
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2263` → after: `L2263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L2263) · [Before (L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L2263)

```diff
-           }, cW, zW), (0, WI.k)(null, null, HR, {
+           }, Kx, wx), (0, fs.h)(null, null, Rj, {
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2276` → after: `L2276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L2276) · [Before (L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L2276)

```diff
-           }, JW, qW), (0, WI.k)(null, null, pR, {
+           }, Lx, Vx), (0, fs.h)(null, null, Sj, {
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2289` → after: `L2289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L2289) · [Before (L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L2289)

```diff
-           }, XW, wW), (0, WI.k)(null, null, vR, {
+           }, Fx, ix), (0, fs.h)(null, null, bj, {
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2302` → after: `L2302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L2302) · [Before (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L2302)

```diff
-           }, EW, kW), (0, WI.k)(null, null, KR, {
+           }, Ox, px), (0, fs.h)(null, null, Wj, {
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2315` → after: `L2315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L2315) · [Before (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L2315)

```diff
-           }, bW, xW), (0, WI.k)(null, null, rR, {
+           }, ux, gx), (0, fs.h)(null, null, cj, {
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L2328` → after: `L2328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR2328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/323.js#L2328) · [Before (L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/323.js#L2328)

```diff
-           }, SW, HW), (0, WI.k)(null, null, jR, {
+           }, ex, Rx), (0, fs.h)(null, null, vj, {
```
