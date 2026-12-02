# Changed — Bundle Modifications Report (Part 022 / 079)

- **Updated at**: `2026-12-03T00:40 JST`
- **Part**: `22 / 79` (**291** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 021](part-021.md) · [Part 023 →](part-023.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (31brog.767ccb17 → rnibpp.06cc369f · continued)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 7. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L444-L488` → after: `L571-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L571-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L571-L578) · [Before (L444-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L444-L488)

```diff
-           },
-           metadata: Sr
-         }, qr, ar), Sr && Object.defineProperty(rr, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: Sr
-         })
-       })(), rr
-     })();
-     var er;
-     ! function(rr) {
-       rr[rr.MoveRelative = 0] = "MoveRelative", rr[rr.RotateRelative = 1] = "RotateRelative", rr[rr.MoveScene = 2] = "MoveScene"
-     }(er || (er = {}));
-     let Zr = (() => {
-       var rr;
- ... (29 more removed lines; see GitHub link above)
+             yU(RU)
+           };
+         qU();
+         const RU = new ResizeObserver(qU);
+         RU.observe(UU);
+         for (const UU of oU) RU.observe(UU);
+         return window.addEventListener("resize", qU), () => {
+           RU.disconnect(), window.removeEventListener("resize", qU)
```

#### 8. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L490-L491` → after: `L580-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L580-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L580-L594) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L490-L491)

```diff
-         get wheelXRotateRelative() {
-           return this._wheelXAction !== er.RotateRelative ? null : this._wheelXActionCoordinate
+       }), [UU]), oU
+     }
+     const NU = {
+         victory: "snowballFortsHud:victory",
+         defeat: "snowballFortsHud:defeat",
+         draw: "snowballFortsHud:draw"
+       },
+       zU = {
+         freezer: {
+           title: "snowballFortsHud:topFreezer",
+           count: "snowballFortsHud:freezes"
+         },
+         thawer: {
+           title: "snowballFortsHud:bestFriend",
+           count: "snowballFortsHud:thaws"
```

#### 9. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L493-L546` → after: `L596-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L596-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L596-L614) · [Before (L493-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L493-L546)

```diff
-         set wheelYRotateRelative(rr) {
-           null === rr && this._wheelYAction !== er.RotateRelative || (this._wheelYAction = er.RotateRelative, this._wheelYActionCoordinate = rr)
-         }
-         get wheelYRotateRelative() {
-           return this._wheelYAction !== er.RotateRelative ? null : this._wheelYActionCoordinate
-         }
-         set wheelZRotateRelative(rr) {
-           null === rr && this._wheelZAction !== er.RotateRelative || (this._wheelZAction = er.RotateRelative, this._wheelZActionCoordinate = rr)
-         }
-         get wheelZRotateRelative() {
-           return this._wheelZAction !== er.RotateRelative ? null : this._wheelZActionCoordinate
-         }
-         set wheelXMoveScene(rr) {
-           null === rr && this._wheelXAction !== er.MoveScene || (this._wheelXAction = er.MoveScene, this._wheelXActionCoordinate = rr)
-         }
-         get wheelXMoveScene() {
- ... (38 more removed lines; see GitHub link above)
+       };
+ 
+     function vU(UU) {
+       let {
+         toast: oU,
+         team: yU
+       } = UU;
+       const {
+         t: qU
+       } = (0, TU.J)(), RU = function(UU) {
+         const [, oU] = (0, VU.useState)(0);
+         return (0, VU.useEffect)((() => {
+           const yU = UU ? UU.until - performance.now() : 0;
+           if (yU <= 0) return;
+           const qU = window.setTimeout((() => {
+             oU((UU => UU + 1))
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L548-L556` → after: `L616-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L616-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L616-L935) · [Before (L548-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L548-L556)

```diff
-           switch (tr) {
-             case 0:
-               pr.set(rr, 0, 0);
-               break;
-             case 1:
-               pr.set(0, rr, 0);
-               break;
-             case 2:
-               pr.set(0, 0, rr)
+         }), [UU]), null !== UU && UU.until > performance.now()
+       }(oU), [DU, kU] = (0, VU.useState)(null), MU = xU(DU), nU = Boolean(RU && oU);
+       return PU("FortsStateIntro", nU), nU && oU ? (0, OU.jsxs)("div", {
+         ref: kU,
+         className: ZU()("FortsIntro", `Team-${yU}`),
+         style: null === MU ? void 0 : {
+           top: MU
+         },
+         children: [oU.wire[1] && (0, OU.jsx)("div", {
+           className: "FortsIntroMap",
+           children: oU.wire[1]
+         }), (0, OU.jsx)("div", {
+           className: "FortsIntroLead",
+           children: qU("snowballFortsHud:youreOn")
+         }), (0, OU.jsxs)("div", {
+           className: "FortsIntroTeam",
+ ... (304 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L558-L569` → after: `L937-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L937-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L937-L959) · [Before (L558-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L558-L569)

```diff
-         }
-       }, (() => {
-         const Kr = "function" === typeof Symbol && Symbol.metadata ? Object.create(qr[Symbol.metadata] ?? null) : void 0;
-         Lr = [(0, sr.T)()], tr = [(0, sr.T)()], Cr = [(0, sr.T)()], br = [(0, sr.T)()], kr = [(0, sr.T)()], Sr = [(0, sr.T)()], Rr = [(0, sr.T)()], Nr = [(0, sr.T)()], yr = [(0, sr.T)()], (0, pr.h)(rr, null, Lr, {
-           kind: "setter",
-           name: "wheelXMoveRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: rr => "wheelXMoveRelative" in rr,
-             set: (rr, Lr) => {
-               rr.wheelXMoveRelative = Lr
+         }), [RU, kU, MU, yU]), "round" !== oU.wire[0]) return null;
+       const [, nU, hU, PU, , pU] = oU.wire, mU = hU / PU * 100;
+       return (0, OU.jsxs)("div", {
+         ref: DU,
+         className: ZU()("FortsTopBar", `You-${nU}`, `Phase-${pU}`),
+         style: null === kU ? void 0 : {
+           top: kU
+         },
+         children: [(0, OU.jsxs)("div", {
+           className: "FortsCrest Ice",
+           children: [(0, OU.jsx)(JU, {
+             className: "FortsCrestIcon"
+           }), (0, OU.jsx)("span", {
+             children: qU("snowballFortsHud:ice")
+           }), "Ice" === nU && (0, OU.jsx)("em", {
+             children: qU("snowballFortsHud:you")
+ ... (7 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L571-L581` → after: `L961-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L961-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L961-L964) · [Before (L571-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L571-L581)

```diff
-           },
-           metadata: Kr
-         }, null, Br), (0, pr.h)(rr, null, tr, {
-           kind: "setter",
-           name: "wheelYMoveRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: rr => "wheelYMoveRelative" in rr,
-             set: (rr, Lr) => {
-               rr.wheelYMoveRelative = Lr
+           }), (0, OU.jsx)("div", {
+             className: "FortsTrackLine",
+             style: {
+               left: `${mU}%`
```

#### 13. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L583-L593` → after: `L966-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L966-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L966-L1024) · [Before (L583-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L583-L593)

```diff
-           },
-           metadata: Kr
-         }, null, Br), (0, pr.h)(rr, null, Cr, {
-           kind: "setter",
-           name: "wheelZMoveRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: rr => "wheelZMoveRelative" in rr,
-             set: (rr, Lr) => {
-               rr.wheelZMoveRelative = Lr
+           }, hU)]
+         }), (0, OU.jsxs)("div", {
+           className: "FortsCrest Snow",
+           children: [(0, OU.jsx)(GU, {
+             className: "FortsCrestIcon"
+           }), (0, OU.jsx)("span", {
+             children: qU("snowballFortsHud:snow")
+           }), "Snow" === nU && (0, OU.jsx)("em", {
+             children: qU("snowballFortsHud:you")
+           })]
+         }), (0, OU.jsx)(WU, {
+           round: oU
+         })]
+       })
+     }));
+ 
+ ... (43 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L595-L717` → after: `L1026-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1026-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L1026-L1055) · [Before (L595-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L595-L717)

```diff
-           },
-           metadata: Kr
-         }, null, Br), (0, pr.h)(rr, null, br, {
-           kind: "setter",
-           name: "wheelXRotateRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: rr => "wheelXRotateRelative" in rr,
-             set: (rr, Lr) => {
-               rr.wheelXRotateRelative = Lr
-             }
-           },
-           metadata: Kr
-         }, null, Br), (0, pr.h)(rr, null, kr, {
-           kind: "setter",
- ... (107 more removed lines; see GitHub link above)
+           }), (0, OU.jsx)("circle", {
+             className: "FortsReticleDot",
+             r: "2.6"
+           }), (0, OU.jsx)("path", {
+             className: "FortsReticleTicks",
+             d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
+           })]
+         }), (0, OU.jsx)(JU, {
+           className: "FortsReticleHit"
+         }), (0, OU.jsx)("div", {
+           className: "FortsReticleFrost",
+           ref: oU.bindFrost
+         })]
+       })
+     }));
+ 
+ ... (14 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L719-L726` → after: `L1057-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1057-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L1057-L1240) · [Before (L719-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L719-L726)

```diff
-         }
-         detachControl() {
-           if (this._pointerInput) {
-             if (this._observer && (this.camera.rM()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
-               const rr = this.camera.zB().getInputElement();
-               rr && rr.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
-             }
-             this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
+         }), (0, OU.jsx)("div", {
+           className: ZU()("FortsFrostBar", {
+             Danger: yU >= qU - 1
+           }),
+           children: Array.from({
+             length: qU
+           }, ((UU, oU) => (0, OU.jsx)("span", {
+             className: ZU()({
+               Filled: oU < yU
+             })
+           }, oU)))
+         })]
+       })
+     }
+ 
+     function fU(UU) {
+ ... (168 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L728-L740` → after: `L1242-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1242-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L1242-L1365) · [Before (L728-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L728-L740)

```diff
-         }
-         checkInputs() {
-           if (null === this._offsetX || null === this._offsetY) return;
-           if (0 === this._offsetX && 0 === this._offsetY) return;
-           const rr = this.camera,
-             Lr = rr.movement.input,
-             tr = Lr.getEntry("touch", "rotate"),
-             pr = Lr.getEntry("touch", "translate"),
-             sr = rr._calculateHandednessMultiplier(),
-             Cr = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
-           if (tr) {
-             const Lr = tr.sensitivity ?? 1 / this.touchAngularSensibility;
-             rr.cameraRotation.y = this._offsetX * sr * Lr, Cr && (rr.cameraRotation.x = -this._offsetY * sr * Lr)
+         }), [UU]);
+         const yU = performance.now();
+         if (!UU || yU >= UU.until + oo) return "hidden";
+         return yU >= UU.until ? "leaving" : "shown"
+       }(oU);
+       if ("hidden" === qU || !oU) return null;
+       const [, RU, DU, kU, , MU] = oU.wire, nU = (0, OU.jsxs)("div", {
+         className: ZU()(yU, `Tone-${kU}`, {
+           Leaving: "leaving" === qU,
+           HasIcon: !!MU
+         }),
+         children: [(0, OU.jsx)(HU, {
+           icon: MU,
+           className: `${yU}Badge`
+         }), (0, OU.jsxs)("div", {
+           className: `${yU}Text`,
+ ... (108 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L742-L746` → after: `L1367-L1372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1367-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L1367-L1372) · [Before (L742-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L742-L746)

```diff
-           if (!Cr && pr) {
-             const Lr = rr._computeLocalCameraSpeed(),
-               tr = pr.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
-               sr = Kr.k.ra[0];
-             sr.jtr(0, 0, Lr * this._offsetY * tr), Kr.c.RotationYawPitchRollToRef(rr.rotation.y, rr.rotation.x, 0, rr._cameraRotationMatrix), Kr.r.TransformCoordinatesToRef(sr, rr._cameraRotationMatrix, sr), rr.cameraDirection.addInPlace(sr)
+           FU || this.spreadOnScreen(KU);
+           const eU = !FU && Math.hypot((KU.x - 50) / 100 * this.viewport.width, (KU.y - 50) / 100 * this.viewport.height) < MU;
+           if (this.showFlags(nU, mU.marker, FU, eU), (0, qo.c)(mU.marker, Math.round(100 * KU.x) / 100, Math.round(100 * KU.y) / 100), "frozenFriend" === oU) {
+             const oU = RU && !VU ? Math.hypot(RU[0] - ZU, RU[2] - hU) : 1 / 0,
+               yU = this.runThaw(nU, mU, oU <= qU, PU, pU, DU);
+             oU <= qU && (kU = Math.max(kU, yU)), this.drawRing(nU, UU, ZU, TU, hU, oU)
```

#### 18. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L749-L750` → after: `L1375-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1375-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L1375-L1408) · [Before (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L749-L750)

```diff
-         getClassName() {
-           return "FreeCameraTouchInput"
+         this.showBar(kU), this.turnArrow(UU.cameraHeading)
+       }
+       dispose() {
+         window.removeEventListener("resize", this.mF), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this … [truncated]
+       }
+       runThaw(UU, oU, yU, qU, DU, VU) {
+         let kU = this.thaw.get(UU);
+         kU || (kU = {
+           shownPct: 0,
+           enteredAt: 0,
+           inRange: !1,
+           seconds: ""
+         }, this.thaw.set(UU, kU)), yU && !kU.inRange && (kU.enteredAt = VU);
+         let MU = 0;
+         var ZU;
+         (DU && (MU = qU + (VU - this.store.markersAt) / RU * 100), yU && (MU = Math.max(MU, (VU - kU.enteredAt) / RU * 100)), MU = yU || DU ? Math.min(100, Math.max(MU, kU.shownPct)) : 0, yU !== kU.inRange && (kU.inRange = yU, oU.marker.classList.toggle("InRange", yU)), Math.roun … [truncated]
+ ... (18 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L752-L753` → after: `L1410-L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1410-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L1410-L1422) · [Before (L752-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L752-L753)

```diff
-         getSimpleName() {
-           return "touch"
+         this.screenPlaced.push({
+           x: UU.x,
+           y: UU.y
+         })
+       }
+       spreadOnEdge(UU) {
+         const {
+           width: oU,
+           height: yU
+         } = this.viewport, qU = Math.abs(UU.x - 50) / 100 >= Math.abs(UU.y - 50) / 100 - .001 && (UU.x < 10 || UU.x > 90);
+         for (let RU = 0; RU < 6; RU++) {
+           if (!this.edgePlaced.some((qU => Math.hypot((qU.x - UU.x) / 100 * oU, (qU.y - UU.y) / 100 * yU) < 48))) break;
+           qU ? UU.y = Math.min(90, UU.y + 48 / yU * 100) : UU.x = Math.min(90, UU.x + 48 / oU * 100)
```

#### 20. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L755-L787` → after: `L1424-L1426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1424-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L1424-L1426) · [Before (L755-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L755-L787)

```diff
-       }, (() => {
-         const Kr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Lr = [(0, sr.T)()], tr = [(0, sr.T)()], (0, pr.h)(null, null, Lr, {
-           kind: "field",
-           name: "touchAngularSensibility",
-           static: !1,
-           private: !1,
-           access: {
-             has: rr => "touchAngularSensibility" in rr,
-             get: rr => rr.touchAngularSensibility,
-             set: (rr, Lr) => {
-               rr.touchAngularSensibility = Lr
-             }
-           },
-           metadata: Kr
-         }, Cr, br), (0, pr.h)(null, null, tr, {
- ... (17 more removed lines; see GitHub link above)
+         this.edgePlaced.push({
+           x: UU.x,
+           y: UU.y
```

#### 21. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L797-L798` → after: `L1429-L1479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1429-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L1429-L1479) · [Before (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L797-L798)

```diff
-       addKeyboard() {
-         return this.add(new Rr), this
+       showBar(UU) {
+         var oU;
+         if (!this.bar) return;
+         const yU = Math.round(UU);
+         if (yU === this.barShownPct) return;
+         const qU = yU >= 0;
+         if (qU !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", qU), this.barShownPct = yU, yU < 0) return;
+         null === (oU = this.bar.fill) || void 0 === oU || oU.style.setProperty("transform", `scaleX(${yU/100})`);
+         const RU = Mo(UU);
+         this.bar.seconds && RU !== this.barSeconds && (this.barSeconds = RU, this.bar.seconds.textContent = RU)
+       }
+       keepThawFor(UU) {
+         UU !== this.shownCount && (this.shownCount = UU, this.thaw.clear())
+       }
+       drawRing(UU, oU, yU, RU, DU, VU) {
+         var kU;
+ ... (35 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L800-L802` → after: `L1481-L1495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1481-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L1481-L1495) · [Before (L800-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L800-L802)

```diff
-       addMouse() {
-         let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         return this._mouseInput || (this._mouseInput = new qr(rr), this.add(this._mouseInput)), this
+       frame() {
+         const UU = this.element;
+         if (!UU) return;
+         const oU = performance.now(),
+           {
+             reloadEndsAt: yU,
+             reloadMs: qU,
+             frozenEndsAt: RU
+           } = this.store.self,
+           DU = RU > oU,
+           VU = Math.max(0, yU - oU),
+           kU = Math.round(48 * (1 - Math.min(1, VU / qU))) / 48;
+         kU !== this.shownFill && (this.shownFill = kU, UU.style.setProperty("--fortsReload", String(kU)));
+         const MU = 0 === VU;
+         MU !== this.shownReady && (MU && !1 === this.shownReady && !DU && this.api.playSound(this.localPlayerId, "pickUp", .45, 1.6), this.shownReady = MU, UU.classList.toggle("Ready", MU)), DU !== this.shownFrozen && (this.shownFrozen = DU, UU.classList.toggle("Frozen", DU))
```

#### 23. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L804-L805` → after: `L1497-L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1497-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L1497-L1500) · [Before (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L804-L805)

```diff
-       removeMouse() {
-         return this._mouseInput && this.remove(this._mouseInput), this
+       hit(UU) {
+         let [, oU, yU, qU] = UU;
+         if (this.flash("Chip", 250), oU) return this.flash("Hit", 450), void this.showTargetFrost(qU, qU);
+         this.api.playSound(this.localPlayerId, "exp_collect", .7, .9 + .3 * yU), this.showTargetFrost(yU, qU)
```

#### 24. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L807-L808` → after: `L1502-L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1502-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L1502-L1509) · [Before (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L807-L808)

```diff
-       addMouseWheel() {
-         return this._mouseWheelInput || (this._mouseWheelInput = new Zr, this.add(this._mouseWheelInput)), this
+       showTargetFrost(UU, oU) {
+         const yU = this.frostElement;
+         yU && (yU.replaceChildren(...Array.from({
+           length: oU
+         }, ((oU, yU) => {
+           const qU = document.createElement("span");
+           return qU.className = yU < UU ? "Filled" : "", qU
+         }))), yU.classList.toggle("Full", UU >= oU), this.flash("ShowFrost", 1200))
```

#### 25. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L810-L811` → after: `L1511-L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1511-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L1511-L1516) · [Before (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L810-L811)

```diff
-       removeMouseWheel() {
-         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
+       tapped() {
+         const {
+           reloadEndsAt: UU,
+           frozenEndsAt: oU
+         } = this.store.self, yU = performance.now();
+         UU <= yU || oU > yU || "round" !== this.store.round.wire[0] || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
```

#### 26. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L813-L814` → after: `L1518-L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1518-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L1518-L1520) · [Before (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L813-L814)

```diff
-       addTouch() {
-         return this.add(new vr), this
+       dispose() {
+         for (const UU of this.timers.values()) window.clearTimeout(UU);
+         document.body.classList.remove(Zo), this.element = null
```

#### 27. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L816-L817` → after: `L1522-L1526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1522-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L1522-L1526) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L816-L817)

```diff
-       clear() {
-         super.clear(), this._mouseInput = null
+       flash(UU, oU) {
+         const yU = this.element;
+         yU && (yU.classList.remove(UU), yU.offsetWidth, yU.classList.add(UU), window.clearTimeout(this.timers.get(UU)), this.timers.set(UU, window.setTimeout((() => {
+           yU.classList.remove(UU)
+         }), oU)))
```

#### 28. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L819-L822` → after: `L1528-L1547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1528-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L1528-L1547) · [Before (L819-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L819-L822)

```diff
-     }(wr = cr.prototype).addDeviceOrientation ?? (wr.addDeviceOrientation = (0, gr.h)("FreeCameraInputsManager", "addDeviceOrientation")), (xr = cr.prototype).addVirtualJoystick ?? (xr.addVirtualJoystick = (0, gr.h)("FreeCameraInputsManager", "addVirtualJoystick")), (jr = cr.prot … [truncated]
-     var lr = tr(42680),
-       fr = tr(39332);
-     let ur = (() => {
+     }
+     var To = yU(3363),
+       ho = yU(99);
+     const Po = [22, 7, 22],
+       po = [6, 8],
+       mo = .35,
+       Co = 1 / .6,
+       wo = {
+         light: 30,
+         heavy: 120
+       },
+       Ko = {
+         light: 12,
+         heavy: 50
+       };
+     class Fo {
+ ... (4 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L824-L968` → after: `L1549-L1702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1549-L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L1549-L1702) · [Before (L824-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L824-L968)

```diff
-         let Lr, tr, br, kr, Rr = Cr.e,
-           Nr = [],
-           yr = [],
-           qr = [],
-           Br = [],
-           ar = [],
-           er = [],
-           Zr = [],
-           vr = [];
-         return rr = class extends Rr {
-           get angularSensibility() {
-             const rr = this.inputs.attached.mouse;
-             return rr ? rr.angularSensibility : 0
-           }
-           set angularSensibility(rr) {
-             const Lr = this.inputs.attached.mouse;
- ... (129 more removed lines; see GitHub link above)
+         const qU = performance.now(),
+           RU = 0 === this.lastMs ? 0 : Math.min(qU - this.lastMs, 250) / 1e3;
+         this.lastMs = qU;
+         const DU = this.perS();
+         if (DU <= 0 || !UU.particlesEnabled()) return void(this.budget = 0);
+         this.budget = Math.min(this.budget + DU * RU, DU / 4);
+         const VU = Math.floor(this.budget);
+         if (VU < 1) return;
+         this.budget -= VU, this.at[0] = oU[0], this.at[1] = oU[1] + 10, this.at[2] = oU[2];
+         const kU = null !== (yU = this.system) && void 0 !== yU ? yU : this.create(UU);
+         kU.moveTo(this.at, Po), kU.emit(VU)
+       }
+       dispose() {
+         var UU;
+         null === (UU = this.system) || void 0 === UU || UU.dispose(), this.system = null
+       }
+ ... (138 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L970-L1033` → after: `L1704-L1706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1704-L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/307.js#L1704-L1706) · [Before (L970-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/307.js#L970-L1033)

```diff
-         }, (() => {
-           const Kr = "function" === typeof Symbol && Symbol.metadata ? Object.create(Rr[Symbol.metadata] ?? null) : void 0;
-           Lr = [(0, sr.P)()], tr = [(0, sr.P)()], br = [(0, sr.T)()], kr = [(0, sr.T)()], (0, pr.h)(null, null, Lr, {
-             kind: "field",
-             name: "ellipsoid",
-             static: !1,
-             private: !1,
-             access: {
-               has: rr => "ellipsoid" in rr,
-               get: rr => rr.ellipsoid,
-               set: (rr, Lr) => {
-                 rr.ellipsoid = Lr
-               }
-             },
-             metadata: Kr
-           }, Nr, yr), (0, pr.h)(null, null, tr, {
- ... (48 more removed lines; see GitHub link above)
+         }
+       }
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 1. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/308.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/308.js#L4)

```diff
-   43042: (rr, Lr, tr) => {
+   42911: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/308.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/308.js#L6)

```diff
-       e: () => yr
+       c: () => ZU
```

#### 3. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L8-L109` → after: `L8-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L8-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/308.js#L8-L29) · [Before (L8-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/308.js#L8-L109)

```diff
-     var pr = tr(42778),
-       sr = tr(42784),
-       Kr = tr(39282),
-       Cr = tr(39406),
-       br = tr(42988),
-       kr = tr(42901),
-       Sr = tr(39332),
-       Rr = tr(42961),
-       Nr = tr(42797);
-     let yr = (() => {
-       var rr, Lr;
-       let tr, yr, qr, Br, ar, er, Zr, vr, wr, xr, jr, gr, cr, lr = br.d,
-         fr = [],
-         ur = [],
-         Hr = [],
-         Er = [],
- ... (86 more removed lines; see GitHub link above)
+     var qU = yU(6109);
+     const RU = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];
+ 
+     function DU(UU) {
+       return new Promise(((oU, yU) => {
+         UU.onsuccess = () => {
+           oU(UU.result)
+         }, UU.onerror = () => {
+           yU(UU.error)
+         }
+       }))
+     }
+ 
+     function VU(UU) {
+       return new Promise(((oU, yU) => {
+         UU.oncomplete = () => {
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L111-L112` → after: `L31-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L31-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/308.js#L31-L52) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/308.js#L111-L112)

```diff
-         transferTexturesToEffect(rr, Lr) {
-           return this
+       }))
+     }
+ 
+     function kU(UU) {
+       return IDBKeyRange.bound([UU], [UU, []])
+     }
+ 
+     function MU(UU, oU) {
+       return IDBKeyRange.bound([UU, oU], [UU, oU, []])
+     }
+     class ZU {
+       constructor() {
+         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
+       }
+       get working() {
+         return !this.failed
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L114-L125` → after: `L54-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L54-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/308.js#L54-L83) · [Before (L114-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/308.js#L114-L125)

```diff
-         _bindLight(rr, Lr, tr, pr) {
-           let sr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-           const Kr = rr.toString();
-           let br = !1;
-           if (this._uniformBuffer.bindToEffect(tr, "Light" + Kr), this._renderId !== Lr.getRenderId() || this._lastUseSpecular !== pr || !this._uniformBuffer.useUbo) {
-             this._renderId = Lr.getRenderId(), this._lastUseSpecular = pr;
-             const rr = this.getScaledIntensity();
-             this.transferToEffect(tr, Kr), this.diffuse.scaleToRef(rr, Cr.k.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", Cr.k.Color3[0], this.range, Kr), pr && (this.specular.scaleToRef(rr, Cr.k.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", Cr.k. … [truncated]
-           }
-           if (this.transferTexturesToEffect(tr, Kr), Lr.shadowsEnabled && this.shadowEnabled && sr) {
-             const rr = this.getShadowGenerator(Lr.activeCamera) ?? this.getShadowGenerator();
-             rr && (rr.bindShadowLight(Kr, tr), br = !0)
+       }
+       putRecording(UU) {
+         this.write(["recordings"], (oU => {
+           oU.objectStore("recordings").put(UU)
+         }))
+       }
+       putVideoSequence(UU, oU, yU) {
+         this.write(["recordings", "videoSequences"], (qU => {
+           qU.objectStore("recordings").put(UU), qU.objectStore("videoSequences").put({
+             recordingId: UU.recordingId,
+             segmentId: oU,
+             sequence: yU
+           })
+         }))
+       }
+       appendVideo(UU, oU) {
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L127-L162` → after: `L85-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L85-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/308.js#L85-L156) · [Before (L127-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/308.js#L127-L162)

```diff
-           br ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
-         }
-         getClassName() {
-           return "Light"
-         }
-         toString(rr) {
-           let Lr = "Name: " + this.name;
-           if (Lr += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
-             for (let tr = 0; tr < this.animations.length; tr++) Lr += ", animation[0]: " + this.animations[tr].toString(rr);
-           return Lr
-         }
-         _syncParentEnabledState() {
-           super._syncParentEnabledState(), this.fn() || this._resyncMeshes()
-         }
-         UH(rr) {
-           super.UH(rr), this._resyncMeshes()
- ... (20 more removed lines; see GitHub link above)
+         }))
+       }
+       removeVideoChunks(UU, oU) {
+         this.write(["videoChunks"], (yU => {
+           yU.objectStore("videoChunks").delete(MU(UU, oU))
+         }))
+       }
+       removeVideo(UU, oU) {
+         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (yU => {
+           yU.objectStore("videoHeaders").delete([UU, oU]), yU.objectStore("videoChunks").delete(MU(UU, oU)), yU.objectStore("videoSequences").delete([UU, oU]), yU.objectStore("videoProgress").delete([UU, oU])
+         }))
+       }
+       putTelemetry(UU) {
+         this.write(["telemetry"], (oU => {
+           oU.objectStore("telemetry").put(UU)
+         }))
+ ... (56 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L164-L200` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/308.js#L158) · [Before (L164-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/308.js#L164-L200)

```diff
-             this._shadowGenerators = null
-           }
-           if (this.rM().stopAnimation(this), this._parentContainer) {
-             const rr = this._parentContainer.lights.indexOf(this);
-             rr > -1 && this._parentContainer.lights.splice(rr, 1), this._parentContainer = null
-           }
-           for (const tr of this.rM().meshes) tr._removeLightSource(this, !0);
-           this._uniformBuffer.dispose(), this.rM().removeLight(this), super.dispose(rr, Lr)
-         }
-         getTypeID() {
-           return 0
-         }
-         getScaledIntensity() {
-           return this._photometricScale * this.intensity
-         }
-         clone(Lr) {
- ... (21 more removed lines; see GitHub link above)
+           }))
```

#### 8. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L202-L213` → after: `L160-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L160-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/308.js#L160-L190) · [Before (L202-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/308.js#L202-L213)

```diff
-         static Parse(Lr, tr) {
-           let pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
-           const sr = rr.GetConstructorFromName(Lr.type, Lr.name, tr);
-           if (!sr) return null;
-           const Kr = Nr.e.Parse(sr, Lr, tr, pr);
-           if (Lr.excludedMeshesIds && (Kr._excludedMeshesIds = Lr.excludedMeshesIds), Lr.includedOnlyMeshesIds && (Kr._includedOnlyMeshesIds = Lr.includedOnlyMeshesIds), void 0 !== Lr.parentId && (Kr._waitingParentId = Lr.parentId), void 0 !== Lr.parentInstanceIndex && (Kr._waiti … [truncated]
-             for (let rr = 0; rr < Lr.animations.length; rr++) {
-               const tr = Lr.animations[rr],
-                 pr = (0, Sr.d)("BABYLON.Animation");
-               pr && Kr.animations.push(pr.Parse(tr))
-             }
-             br.d.ParseAnimationRanges(Kr, Lr, tr)
+       }
+       async deleteRecording(UU) {
+         const oU = (await this.open()).transaction([...RU], "readwrite");
+         oU.objectStore("recordings").delete(UU);
+         for (const yU of RU.slice(1)) oU.objectStore(yU).delete(kU(UU));
+         await VU(oU)
+       }
+       async forgetSent(UU, oU) {
+         const yU = (await this.open()).transaction([...RU], "readwrite"),
+           {
+             recordingId: qU
+           } = UU;
+         yU.objectStore("recordings").put(UU);
+         for (const RU of oU.videoSegmentIds) yU.objectStore("videoHeaders").delete([qU, RU]), yU.objectStore("videoChunks").delete(MU(qU, RU)), yU.objectStore("videoSequences").delete([qU, RU]), yU.objectStore("videoProgress").delete([qU, RU]);
+         for (const RU of oU.telemetrySequences) yU.objectStore("telemetry").delete([qU, RU]);
+         for (const RU of oU.domSequences) yU.objectStore("dom").delete([qU, RU]);
+ ... (15 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L215-L234` → after: `L192-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L192-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/308.js#L192-L210) · [Before (L215-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/308.js#L215-L234)

```diff
-           return Lr.autoAnimate && tr.beginAnimation(Kr, Lr.autoAnimateFrom, Lr.autoAnimateTo, Lr.autoAnimateLoop, Lr.autoAnimateSpeed || 1), void 0 !== Lr.isEnabled && Kr.UH(Lr.isEnabled), Kr._onParsed(Lr, tr, pr), Kr
-         }
-         _onParsed(rr, Lr) {}
-         _hookArrayForExcluded(rr) {
-           var Lr = this;
-           const tr = rr.push;
-           rr.push = function() {
-             for (var pr = arguments.length, sr = new Array(pr), Kr = 0; Kr < pr; Kr++) sr[Kr] = arguments[Kr];
-             const Cr = tr.apply(rr, sr);
-             if (Lr._clusteredContainer) return Cr;
-             for (const rr of sr) rr._resyncLightSource(Lr);
-             return Cr
-           };
-           const pr = rr.splice;
-           rr.splice = (Lr, tr) => {
-             const sr = pr.call(rr, Lr, tr ?? rr.length);
- ... (4 more removed lines; see GitHub link above)
+         };
+         null === this.db ? this.open().then(qU, (UU => {
+           this.fail(UU)
+         })) : qU(this.db)
+       }
+       fail(UU) {
+         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", UU), this.dropTails())
+       }
+       dropTails() {
+         if (null === this.db || 0 === this.tailRecordings.size) return;
+         const UU = UU => {
+           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", UU)
+         };
+         try {
+           const oU = this.db.transaction(["domTail"], "readwrite");
+           for (const UU of this.tailRecordings) oU.objectStore("domTail").delete(kU(UU));
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L236-L242` → after: `L212-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L212-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/308.js#L212-L234) · [Before (L236-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/308.js#L236-L242)

```diff
-         _hookArrayForIncludedOnly(rr) {
-           var Lr = this;
-           const tr = rr.push;
-           rr.push = function() {
-             for (var pr = arguments.length, sr = new Array(pr), Kr = 0; Kr < pr; Kr++) sr[Kr] = arguments[Kr];
-             const Cr = tr.apply(rr, sr);
-             return Lr._resyncMeshes(), Cr
+       }
+       open() {
+         return this.opening ??= new Promise(((UU, oU) => {
+           const yU = indexedDB.open(qU.i, 4);
+           yU.onupgradeneeded = UU => {
+             const oU = yU.result;
+             UU.oldVersion < 1 && (oU.createObjectStore("recordings", {
+               keyPath: "recordingId"
+             }), oU.createObjectStore("videoHeaders", {
+               keyPath: ["recordingId", "segmentId"]
+             }), oU.createObjectStore("videoChunks", {
+               keyPath: ["recordingId", "segmentId", "index"]
+             }), oU.createObjectStore("videoSequences", {
+               keyPath: ["recordingId", "segmentId"]
+             }), oU.createObjectStore("telemetry", {
+               keyPath: ["recordingId", "sequence"]
+ ... (7 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L244-L293` → after: `L236-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L236-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/308.js#L236-L245) · [Before (L244-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/308.js#L244-L293)

```diff
-           const pr = rr.splice;
-           rr.splice = (Lr, tr) => {
-             const sr = pr.call(rr, Lr, tr ?? rr.length);
-             return this._resyncMeshes(), sr
-           }, this._resyncMeshes()
-         }
-         _resyncMeshes() {
-           if (!this._clusteredContainer)
-             for (const rr of this.rM().meshes) rr._resyncLightSource(this)
-         }
-         _markMeshesAsLightDirty() {
-           for (const rr of this.rM().meshes) - 1 !== rr.lightSources.indexOf(this) && rr._markSubMeshesAsLightDirty()
-         }
-         _computePhotometricScale() {
-           this._photometricScale = this._getPhotometricScale(), this.rM().resetCachedMaterial()
-         }
- ... (34 more removed lines; see GitHub link above)
+           let RU = !1;
+           yU.onblocked = () => {
+             RU = !0, oU(new Error("An older tab holds the upload journal at an earlier version"))
+           }, yU.onsuccess = () => {
+             RU ? yU.result.close() : (this.db = yU.result, this.db.onversionchange = () => {
+               var UU;
+               this.dropTails(), null === (UU = this.db) || void 0 === UU || UU.close(), this.db = null, this.opening = null
+             }, UU(yU.result))
+           }, yU.onerror = () => {
+             oU(yU.error)
```

#### 12. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L295-L476` → after: `L247-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L247-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/308.js#L247-L249) · [Before (L295-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/308.js#L295-L476)

```diff
-           return Lr
-         }
-         _reorderLightsInScene() {
-           const rr = this.rM();
-           0 != this._renderPriority && (rr.requireLightSorting = !0), this.rM().sortLightsByPriority()
-         }
-         areLightTexturesReady() {
-           return !0
-         }
-         _isReady() {
-           return !0
-         }
-       }, Lr = new WeakMap, (() => {
-         const Lr = "function" === typeof Symbol && Symbol.metadata ? Object.create(lr[Symbol.metadata] ?? null) : void 0;
-         tr = [(0, sr.o)()], yr = [(0, sr.o)()], qr = [(0, sr.T)()], Br = [(0, sr.T)()], ar = [(0, sr.T)()], er = [(0, sr.T)()], Zr = [(0, sr.T)()], vr = [(0, sr.T)()], wr = [(0, sr.h)("_reorderLightsInScene")], xr = [(0, sr.T)("shadowEnabled")], jr = [(0, sr.T)("excludeWithLayerM … [truncated]
-           kind: "getter",
- ... (166 more removed lines; see GitHub link above)
+         })), this.opening
+       }
+     }
```

#### 13. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L478` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/308.js#L251) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/308.js#L478)

```diff
-   42988: (rr, Lr, tr) => {
+   42888: (UU, oU, yU) => {
```

#### 14. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L480` → after: `L253-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L253-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/308.js#L253-L255) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/308.js#L480)

```diff
-       d: () => Nr
+       d: () => MU,
+       h: () => DU,
+       j: () => kU
```

#### 15. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L482-L488` → after: `L257-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L257-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/308.js#L257-L312) · [Before (L482-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/308.js#L482-L488)

```diff
-     var pr = tr(42778),
-       sr = tr(39282),
-       Kr = tr(42784),
-       Cr = tr(39312),
-       br = tr(39303),
-       kr = tr(42666),
-       Sr = tr(42797);
+     var qU = yU(42875);
+     const RU = new TextEncoder;
+ 
+     function DU(UU, oU) {
+       return new Blob([RU.encode(`${JSON.stringify(UU)}\n`), oU], {
+         type: "text/plain"
+       })
+     }
+     class VU {
+       constructor(UU, oU) {
+         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
+         this.token = UU, this.relay = oU, this.nowMs = yU, this.refused = !1, this.skipUntilMs = 0
+       }
+       async send(UU, oU, yU, RU, VU) {
+         if (this.goesDirect(oU, yU)) return null;
+         const kU = DU({
+ ... (40 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L491` → after: `L315-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L315-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/308.js#L315-L319) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/308.js#L491)

```diff
-         this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new Cr.c, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedO … [truncated]
+         this.relays = new Map
+       }
+       for (UU) {
+         let oU = this.relays.get(UU.recordingId);
+         return void 0 === oU && (oU = kU(UU.partJoiner), this.relays.set(UU.recordingId, oU)), oU
```

#### 17. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L494-L575` → after: `L322-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L322-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/308.js#L322-L446) · [Before (L494-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/308.js#L494-L575)

```diff
-     let Nr = (() => {
-       var rr;
-       let Lr, tr, Nr, yr, qr, Br = [],
-         ar = [],
-         er = [],
-         Zr = [],
-         vr = [],
-         wr = [],
-         xr = [],
-         jr = [],
-         gr = [],
-         cr = [];
-       return rr = class {
-         static AddNodeConstructor(rr, Lr) {
-           this._NodeConstructors[rr] = Lr
-         }
- ... (66 more removed lines; see GitHub link above)
+   },
+   42899: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => pU,
+       e: () => PU,
+       i: () => MU
+     });
+     var qU = yU(42875),
+       RU = yU(1460),
+       DU = yU(42894);
+     const VU = 1024;
+ 
+     function kU(UU) {
+       return 6e4 + Math.ceil(UU / 16384 * 1e3)
+     }
+ 
+ ... (109 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L577-L578` → after: `L448-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L448-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/308.js#L448-L457) · [Before (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/308.js#L577-L578)

```diff
-         get onEnabledStateChangedObservable() {
-           return this._nodeDataStorage._onEnabledStateChangedObservable
+       }
+       async requestPostTargets(UU) {
+         return {
+           targets: Array.from({
+             length: UU.parts.count
+           }, (() => ({
+             url: "",
+             fields: {}
+           }))),
+           expiresInSecs: 900
```

#### 19. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L580` → after: `L459-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L459-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/308.js#L459-L484) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/308.js#L580)

```diff
-         get onEffectiveEnabledStateChangedObservable() {
+       }
+       put() {
+         return Promise.resolve()
+       }
+       post() {
+         return Promise.resolve()
+       }
+     }
+   },
+   42853: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU
+     });
+     var qU = yU(38577),
+       RU = yU.n(qU);
+ 
+ ... (10 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L582-L801` → after: `L486-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L486-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/308.js#L486-L546) · [Before (L582-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/308.js#L582-L801)

```diff
-           return (rr = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (rr._onEffectiveEnabledStateChangedObservable = new Cr.c)
-         }
-         get onClonedObservable() {
-           return this._nodeDataStorage._onClonedObservable
-         }
-         constructor(rr) {
-           let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-             tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-           this._isDirty = !1, this._nodeDataStorage = new Rr, this.name = (0, pr.j)(this, Br, void 0), this.id = ((0, pr.j)(this, ar), (0, pr.j)(this, er, void 0)), this.uniqueId = ((0, pr.j)(this, Zr), (0, pr.j)(this, vr, void 0)), this.state = ((0, pr.j)(this, wr), (0, pr.j)(th … [truncated]
-         }
-         rM() {
-           return this._scene
-         }
-         zB() {
-           return this._scene.zB()
-         }
- ... (204 more removed lines; see GitHub link above)
+           const RU = null !== (qU = this.worker) && void 0 !== qU ? qU : this.start();
+           if (null === RU) return void yU(this.failure);
+           const DU = this.nextId++;
+           this.waiting.set(DU, {
+             resolve: oU,
+             reject: yU
+           });
+           const VU = {
+             id: DU,
+             text: UU
+           };
+           RU.postMessage(VU), this.watchdog ??= this.startWatchdog()
+         }))
+       }
+       forgetWaiting() {
+         this.waiting.clear(), this.stopWatchdog()
+ ... (45 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L804-L868` → after: `L626-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L626-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/308.js#L626-L665) · [Before (L804-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/308.js#L804-L868)

```diff
-       }, (() => {
-         const sr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Lr = [(0, Kr.T)()], tr = [(0, Kr.T)()], Nr = [(0, Kr.T)()], yr = [(0, Kr.T)()], qr = [(0, Kr.T)()], (0, pr.h)(null, null, Lr, {
-           kind: "field",
-           name: "name",
-           static: !1,
-           private: !1,
-           access: {
-             has: rr => "name" in rr,
-             get: rr => rr.name,
-             set: (rr, Lr) => {
-               rr.name = Lr
-             }
-           },
-           metadata: sr
-         }, Br, ar), (0, pr.h)(null, null, tr, {
- ... (49 more removed lines; see GitHub link above)
+         return RU(), DU
+       }
+       isInFlight(UU) {
+         var oU;
+         return (null !== (oU = this.inFlightLabels.get(UU)) && void 0 !== oU ? oU : 0) > 0
+       }
+       sendBeacon(UU, oU) {
+         const yU = RU(oU);
+         return !(this.inFlightBytes + yU > 57344) && this.beaconSent(navigator.sendBeacon(UU, new Blob([oU], {
+           type: "text/plain"
+         })), yU)
+       }
+       sendUploadBeacon(UU, oU, yU) {
+         return !(this.inFlightBytes + yU > 40960) && this.beaconSent(navigator.sendBeacon(UU, oU), yU)
+       }
+       countLabel(UU, oU) {
+ ... (24 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L870-L874` → after: `L667-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L667-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/308.js#L667-L737) · [Before (L870-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/308.js#L870-L874)

```diff
-           metadata: sr
-         }, gr, cr), sr && Object.defineProperty(rr, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
+           body: yU,
+           signal: (0, RU.y)(DU)
+         }, (0, qU.f)(yU));
+         return await async function(UU) {
+           if (!UU.ok) return 413 === UU.status ? "refused" : "retryLater";
+           const oU = await UU.json();
+           return "rejected" in oU ? (console.warn(`Session replay manifest refused: ${oU.reason}`), oU.retryable ? "retryLater" : "refused") : "uploaded"
+         }(oU)
+       } catch (VU) {
+         return console.warn("Session replay manifest upload failed.", VU), "retryLater"
+       }
+     }
+   },
+   42881: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => kU,
+ ... (55 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L876-L880` → after: `L739-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L739-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/308.js#L739-L785) · [Before (L876-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/308.js#L876-L880)

```diff
-         })
-       })(), rr._AnimationRangeFactory = (rr, Lr, tr) => {
-         throw (0, kr.k)("AnimationRange")
-       }, rr._NodeConstructors = {}, rr
-     })()
+         }))), ...UU.manifest.telemetrySegments.map((UU => ({
+           list: "telemetrySegments",
+           value: UU
+         }))), ...(null !== (oU = UU.manifest.domSegments) && void 0 !== oU ? oU : []).map((UU => ({
+           list: "domSegments",
+           value: UU
+         })))]
+       }(UU), oU).map((UU => {
+         let {
+           request: oU
+         } = UU;
+         return oU
+       }))
+     }
+   },
+   42894: (UU, oU, yU) => {
+ ... (31 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/309.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/309.js` (139 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868)

#### 1. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L4)

```diff
-   43684: (rr, Lr, tr) => {
+   42928: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L6)

```diff
-       b: () => Or
+       b: () => KZ,
+       d: () => XP
```

#### 3. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L8-L47` → after: `L9-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L9-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L9-L207) · [Before (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L8-L47)

```diff
-     var pr = tr(42778),
-       sr = tr(42784),
-       Kr = tr(39312),
-       Cr = tr(39282),
-       br = tr(39319),
-       kr = tr(42988),
-       Sr = tr(43186),
-       Rr = tr(42940),
-       Nr = tr(42683),
-       yr = tr(39287);
-     class qr {
-       constructor() {
-         this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / … [truncated]
-       }
-       get name() {
-         return "AutoRotation"
- ... (24 more removed lines; see GitHub link above)
+     const qU = "0.9.4",
+       RU = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: qU
+       };
+     var DU = RU;
+     const VU = "$early_access_features",
+       kU = "$active_feature_flags",
+       MU = "$feature_flag_details",
+       ZU = "$feature_flag_errors",
+       nU = "$feature_flag_evaluated_at",
+       TU = "$feature_flag_request_id",
+       hU = "$minimal_flag_called_events",
+       PU = "$enabled_feature_flags",
+ ... (183 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L49-L50` → after: `L209-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L209-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L209-L219) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L49-L50)

```diff
-       get rotationInProgress() {
-         return Math.abs(this._cameraRotationSpeed) > 0
+     }
+ 
+     function gy(UU) {
+       return "u" > typeof Event && Ly(UU, Event)
+     }
+ 
+     function Ly(UU, oU) {
+       try {
+         return UU instanceof oU
+       } catch (UU) {
+         return !1
```

#### 5. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L52-L53` → after: `L221-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L221-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L221-L231) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L52-L53)

```diff
-       get attachedNode() {
-         return this._attachedCamera
+     }
+     const Iy = [!0, "true", 1, "1", "yes"],
+       By = UU => py(Iy, UU),
+       jy = [!1, "false", 0, "0", "no"];
+ 
+     function Sy(UU, oU, yU, qU, RU, DU, VU) {
+       try {
+         var kU = UU[DU](VU),
+           MU = kU.value
+       } catch (UU) {
+         return void yU(UU)
```

#### 6. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L55-L68` → after: `L233-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L233-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L233-L250) · [Before (L55-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L55-L68)

```diff
-       init() {}
-       attach(rr) {
-         this._attachedCamera = rr;
-         const Lr = this._attachedCamera.rM();
-         this._onPrePointerObservableObserver = Lr.onPrePointerObservable.add((rr => {
-           rr.type !== Rr.e.POINTERDOWN ? rr.type === Rr.e.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
-         })), this._onAfterCheckInputsObserver = rr.onAfterCheckInputsObservable.add((() => {
-           if (this._reachTargetAlpha()) return;
-           const rr = Nr.b.Now;
-           let Lr = 0;
-           null != this._lastFrameTime && (Lr = rr - this._lastFrameTime), this._lastFrameTime = rr, this._applyUserInteraction();
-           const tr = rr - this._lastInteractionTime - this._idleRotationWaitTime,
-             pr = Math.max(Math.min(tr / this._idleRotationSpinupTime, 1), 0);
-           this._cameraRotationSpeed = this._idleRotationSpeed * pr, this._attachedCamera && (this._attachedCamera.alpha -= this._cameraRotationSpeed * (Lr / 1e3))
+       kU.done ? oU(MU) : Promise.resolve(MU).then(qU, RU)
+     }
+ 
+     function dy(UU) {
+       return function() {
+         var oU = this,
+           yU = arguments;
+         return new Promise((function(qU, RU) {
+           var DU = UU.apply(oU, yU);
+ 
+           function VU(UU) {
+             Sy(DU, qU, RU, VU, kU, "next", UU)
+           }
+ 
+           function kU(UU) {
+             Sy(DU, qU, RU, VU, kU, "throw", UU)
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L71-L74` → after: `L253-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L253-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L253-L279) · [Before (L71-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L71-L74)

```diff
-       detach() {
-         if (!this._attachedCamera) return;
-         const rr = this._attachedCamera.rM();
-         this._onPrePointerObservableObserver && rr.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._attachedCamera = null, this._lastFrameTime = null
+     }
+     const uy = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       Xy = new Map,
+       Ey = function(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!UU) return !1;
+         const yU = function(UU, oU) {
+             let yU = "";
+             for (let qU = 0; oU.length > qU; qU++) {
+               const UU = oU[qU];
+               yU += UU.length + ":" + UU
+             }
+             return UU.length + ":" + UU + "|" + oU.length + ":" + yU
+           }(UU, oU),
+           qU = Xy.get(yU);
+         if (void 0 !== qU) return qU;
+ ... (11 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L76-L77` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L281-L283) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L76-L77)

```diff
-       resetLastInteractionTime(rr) {
-         this._lastInteractionTime = rr ?? Nr.b.Now
+       _applyRefill(UU, oU) {
+         const yU = Math.floor((oU - UU.lastAccess) / this._refillInterval);
+         yU > 0 && (UU.tokens = Math.min(UU.tokens + yU * this._refillRate, this._bucketSize), UU.lastAccess = UU.lastAccess + yU * this._refillInterval)
```

#### 9. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L79-L80` → after: `L285-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L285-L293) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L79-L80)

```diff
-       _reachTargetAlpha() {
-         return !(!this._attachedCamera || null === this.targetAlpha) && Math.abs(this._attachedCamera.alpha - this.targetAlpha) < yr.b
+       consumeRateLimit(UU) {
+         var oU;
+         const yU = Date.now(),
+           qU = String(UU);
+         let RU = this._buckets[qU];
+         return RU ? this._applyRefill(RU, yU) : (RU = {
+           tokens: this._bucketSize,
+           lastAccess: yU
+         }, this._buckets[qU] = RU), 0 === RU.tokens || (RU.tokens--, 0 === RU.tokens && (null === (oU = this._onBucketRateLimited) || void 0 === oU || oU.call(this, UU)), 0 === RU.tokens)
```

#### 10. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L82-L83` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L295-L296) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L82-L83)

```diff
-       _userIsZooming() {
-         return !!this._attachedCamera && 0 !== this._attachedCamera.inertialRadiusOffset
+       stop() {
+         this._buckets = {}
```

#### 11. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L85-L88` → after: `L298-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L298-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L298-L484) · [Before (L85-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L85-L88)

```diff
-       _shouldAnimationStopForInteraction() {
-         if (!this._attachedCamera) return !1;
-         let rr = !1;
-         return this._lastFrameRadius === this._attachedCamera.radius && 0 !== this._attachedCamera.inertialRadiusOffset && (rr = !0), this._lastFrameRadius = this._attachedCamera.radius, this._zoomStopsAnimation ? rr : this._userIsZooming()
+     };
+     const iy = "Mobile",
+       fy = "Android",
+       Uq = "Tablet",
+       oq = "Android Tablet",
+       yq = "iPad",
+       qq = "Apple Watch",
+       Rq = "Safari",
+       Dq = "BlackBerry",
+       Vq = "Samsung Internet",
+       kq = "Chrome",
+       Mq = "Chrome iOS",
+       Zq = "Internet Explorer",
+       nq = "Internet Explorer Mobile",
+       Tq = "Opera",
+       hq = "Microsoft Edge",
+ ... (171 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L90-L91` → after: `L486-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L486-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L486-L495) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L90-L91)

```diff
-       _applyUserInteraction() {
-         this._userIsMoving() && !this._shouldAnimationStopForInteraction() && (this._lastInteractionTime = Nr.b.Now)
+       return oU
+     }
+ 
+     function VR(UU, oU) {
+       if (!oU) return UU;
+       let yU = [];
+       try {
+         yU = Object.keys(oU)
+       } catch (UU) {
+         yU = []
```

#### 13. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L93-L94` → after: `L497-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L497-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L497-L509) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L93-L94)

```diff
-       _userIsMoving() {
-         return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPannin … [truncated]
+       for (const qU of yU) {
+         let yU;
+         try {
+           yU = oU[qU]
+         } catch (UU) {
+           yU = RR
+         }
+         Object.defineProperty(UU, qU, {
+           value: yU,
+           enumerable: !0,
+           writable: !0,
+           configurable: !0
+         })
```

#### 14. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L97-L104` → after: `L513-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L513-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L513-L524) · [Before (L97-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L97-L104)

```diff
-     tr(43691);
-     class Br {
-       constructor() {
-         this._easingMode = Br.EASINGMODE_EASEIN
-       }
-       setEasingMode(rr) {
-         const Lr = Math.min(Math.max(rr, 0), 2);
-         this._easingMode = Lr
+     Date, Date;
+     const kR = 3e5;
+     var MR = class {
+       record(UU) {
+         if ("too-large" === UU.kind) return;
+         if ("retry-later" !== UU.kind) return void this.reset();
+         if (!UU.retryAfterMs) return;
+         const oU = this.isOpen(),
+           yU = Date.now(),
+           qU = Math.min(UU.retryAfterMs, kR);
+         if (!oU) return this._installedAt = yU, void(this._until = yU + qU);
+         this._until = Math.max(this._until, Math.min(yU + qU, this._installedAt + kR))
```

#### 15. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L106-L107` → after: `L526-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L526-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L526-L530) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L106-L107)

```diff
-       getEasingMode() {
-         return this._easingMode
+       remainingMs() {
+         const UU = Date.now();
+         if (this._installedAt - 5e3 > UU) return this.reset(), 0;
+         const oU = Math.min(kR, Math.max(0, this._until - UU));
+         return 0 === oU && this.reset(), oU
```

#### 16. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L109-L110` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L532-L533) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L109-L110)

```diff
-       easeInCore(rr) {
-         throw new Error("You must implement this method")
+       isOpen() {
+         return this.remainingMs() > 0
```

#### 17. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L112-L119` → after: `L535-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L535-L536) · [Before (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L112-L119)

```diff
-       ease(rr) {
-         switch (this._easingMode) {
-           case Br.EASINGMODE_EASEIN:
-             return this.easeInCore(rr);
-           case Br.EASINGMODE_EASEOUT:
-             return 1 - this.easeInCore(1 - rr)
-         }
-         return rr >= .5 ? .5 * (1 - this.easeInCore(2 * (1 - rr))) + .5 : .5 * this.easeInCore(2 * rr)
+       reset() {
+         this._until = 0, this._installedAt = 0
```

#### 18. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L126` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L539) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L126)

```diff
-         this.transitionDuration = 450, this.lowerRadiusTransitionRange = 2, this.upperRadiusTransitionRange = -2, this._autoTransitionRange = !1, this._attachedCamera = null, this._radiusIsAnimating = !1, this._radiusBounceTransition = null, this._animatables = new Array
+         this._until = 0, this._installedAt = 0
```

#### 19. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L128-L132` → after: `L541-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L541-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L541-L570) · [Before (L128-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L128-L132)

```diff
-       get name() {
-         return "Bouncing"
-       }
-       get autoTransitionRange() {
-         return this._autoTransitionRange
+     };
+     const ZR = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
+ 
+     function nR(UU, oU) {
+       return "string" == typeof(yU = UU) && ZR.test(yU) ? UU : oU();
+       var yU
+     }
+ 
+     function TR(UU, oU) {
+       const yU = new Error(oU);
+       try {
+         Object.defineProperty(yU, "name", {
+           value: UU,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+ ... (14 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L134-L141` → after: `L572-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L572-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L572-L618) · [Before (L134-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L134-L141)

```diff
-       set autoTransitionRange(rr) {
-         if (this._autoTransitionRange === rr) return;
-         this._autoTransitionRange = rr;
-         const Lr = this._attachedCamera;
-         Lr && (rr ? this._onMeshTargetChangedObserver = Lr.onMeshTargetChangedObservable.add((rr => {
-           if (rr && (rr.computeWorldMatrix(!0), rr.YG)) {
-             const Lr = rr.YG().diagonalLength;
-             this.lowerRadiusTransitionRange = .05 * Lr, this.upperRadiusTransitionRange = .05 * Lr
+     }
+ 
+     function pR(UU, oU) {
+       const yU = setTimeout(UU, oU);
+       return null != yU && yU.unref && (null == yU || yU.unref()), yU
+     }
+ 
+     function mR(UU, oU, yU) {
+       return CR.apply(this, arguments)
+     }
+ 
+     function CR() {
+       return (CR = dy((function*(UU, oU, yU) {
+         let qU;
+         try {
+           return yield Promise.race([UU, new Promise(((UU, RU) => {
+ ... (31 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L143-L146` → after: `L620-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L620-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L620-L637) · [Before (L143-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L143-L146)

```diff
-         })) : this._onMeshTargetChangedObserver && Lr.onMeshTargetChangedObservable.remove(this._onMeshTargetChangedObserver))
-       }
-       get attachedNode() {
-         return this._attachedCamera
+           return String(UU)
+         }(UU);
+         return "symbol" == wR(oU) ? oU : oU + ""
+       }(oU)) in UU ? Object.defineProperty(UU, oU, {
+         value: yU,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : UU[oU] = yU, UU
+     }
+ 
+     function FR(UU, oU) {
+       var yU = Object.keys(UU);
+       if (Object.getOwnPropertySymbols) {
+         var qU = Object.getOwnPropertySymbols(UU);
+         oU && (qU = qU.filter((function(oU) {
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L148-L151` → after: `L639-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L639-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L639-L648) · [Before (L148-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L148-L151)

```diff
-       init() {}
-       attach(rr) {
-         this._attachedCamera = rr, this._onAfterCheckInputsObserver = rr.onAfterCheckInputsObservable.add((() => {
-           this._attachedCamera && (this._isRadiusAtLimit(this._attachedCamera.lowerRadiusLimit) && this._applyBoundRadiusAnimation(this.lowerRadiusTransitionRange), this._isRadiusAtLimit(this._attachedCamera.upperRadiusLimit) && this._applyBoundRadiusAnimation(this.upperRadiusTra … [truncated]
+       return yU
+     }
+ 
+     function eR(UU) {
+       for (var oU = 1; arguments.length > oU; oU++) {
+         var yU = null != arguments[oU] ? arguments[oU] : {};
+         oU % 2 ? FR(Object(yU), !0).forEach((function(oU) {
+           KR(UU, oU, yU[oU])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(UU, Object.getOwnPropertyDescriptors(yU)) : FR(Object(yU)).forEach((function(oU) {
+           Object.defineProperty(UU, oU, Object.getOwnPropertyDescriptor(yU, oU))
```

#### 23. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L154-L171` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L651) · [Before (L154-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L154-L171)

```diff
-       detach() {
-         this._attachedCamera && (this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserver && this._attachedCamera.onMeshTargetChangedObservable.remove(this._onMeshTargetChange … [truncated]
-       }
-       _isRadiusAtLimit(rr) {
-         return !!this._attachedCamera && (this._attachedCamera.radius === rr && !this._radiusIsAnimating)
-       }
-       _applyBoundRadiusAnimation(rr) {
-         if (!this._attachedCamera) return;
-         this._radiusBounceTransition || (er.EasingFunction.setEasingMode(er.EasingMode), this._radiusBounceTransition = ar.c.CreateAnimation("radius", ar.c.ANIMATIONTYPE_FLOAT, 60, er.EasingFunction)), this._cachedWheelPrecision = this._attachedCamera.wheelPrecision, this._attach … [truncated]
-         const Lr = ar.c.TransitionTo("radius", this._attachedCamera.radius + rr, this._attachedCamera, this._attachedCamera.rM(), 60, this._radiusBounceTransition, this.transitionDuration, (() => this._clearAnimationLocks()));
-         Lr && this._animatables.push(Lr)
-       }
-       _clearAnimationLocks() {
-         this._radiusIsAnimating = !1, this._attachedCamera && (this._attachedCamera.wheelPrecision = this._cachedWheelPrecision)
-       }
-       stopAllAnimations() {
- ... (2 more removed lines; see GitHub link above)
+       return UU
```

#### 24. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L173-L180` → after: `L653-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L653-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L653-L693) · [Before (L173-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L173-L180)

```diff
-     er.EasingFunction = new class extends Br {
-       constructor() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
-         super(), this.amplitude = rr
-       }
-       easeInCore(rr) {
-         const Lr = Math.max(0, this.amplitude);
-         return Math.pow(rr, 3) - rr * Lr * Math.sin(3.141592653589793 * rr)
+     let lR, sR, rR, aR;
+ 
+     function OR(UU) {
+       var oU;
+       const yU = globalThis._posthogChunkIds,
+         qU = globalThis._debugIds;
+       if (!yU && !qU) return;
+       const RU = yU ? Object.keys(yU) : [],
+         DU = qU ? Object.keys(qU) : [];
+       if (aR && JR(yU, RU, sR) && JR(qU, DU, rR)) return aR;
+       sR = yU ? eR({}, yU) : void 0, rR = qU ? eR({}, qU) : void 0, aR = {}, null !== (oU = lR) && void 0 !== oU || (lR = {});
+       const VU = (oU, yU) => {
+         for (const RU of oU) {
+           const oU = yU[RU];
+           if (!oU) continue;
+           const DU = null == lR ? void 0 : lR[RU];
+ ... (25 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L182-L185` → after: `L695-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L695-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L695-L707) · [Before (L182-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L182-L185)

```diff
-     }(.3), er.EasingMode = Br.EASINGMODE_EASEOUT;
-     class Zr {
-       constructor() {
-         this.onTargetFramingAnimationEndObservable = new Kr.c, this._mode = Zr.FitFrustumSidesMode, this._radiusScale = 1, this._positionScale = .5, this._defaultElevation = .3, this._elevationReturnTime = 1500, this._elevationReturnWaitTime = 1e3, this._zoomStopsAnimation = !1,  … [truncated]
+       buildFromUnknown(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const yU = oU && oU.mechanism || {
+             handled: !0,
+             type: "generic"
+           },
+           qU = this.buildCoercingContext(yU, oU, 0).apply(UU),
+           RU = this.buildParsingContext(oU),
+           DU = this.parseStacktrace(qU, RU);
+         return {
+           $exception_list: this.convertToExceptionList(DU, yU),
+           $exception_level: "error"
+         }
```

#### 26. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L187-L188` → after: `L709-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L709-L714) · [Before (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L187-L188)

```diff
-       get name() {
-         return "Framing"
+       modifyFrames(UU) {
+         var oU = this;
+         return dy((function*() {
+           for (const yU of UU) yU.stacktrace && yU.stacktrace.frames && ly(yU.stacktrace.frames) && (yU.stacktrace.frames = yield oU.applyModifiers(yU.stacktrace.frames));
+           return UU
+         }))()
```

#### 27. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L190-L191` → after: `L716-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L716-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L716-L723) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L190-L191)

```diff
-       set mode(rr) {
-         this._mode = rr
+       coerceFallback(UU) {
+         var oU;
+         return {
+           type: "Error",
+           value: "Unknown error",
+           stack: null === (oU = UU.syntheticException) || void 0 === oU ? void 0 : oU.stack,
+           synthetic: !0
+         }
```

#### 28. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L193-L194` → after: `L725-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L725-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L725-L735) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L193-L194)

```diff
-       get mode() {
-         return this._mode
+       parseStacktrace(UU, oU) {
+         var yU;
+         let qU, RU;
+         if (null != UU.cause && (qU = this.parseStacktrace(UU.cause, oU)), "" != UU.stack && null != UU.stack) try {
+           RU = this.applyChunkIds(this.stackParser(UU.stack, UU.synthetic ? oU.skipFirstLines : 0), oU.chunkIdMap)
+         } catch (UU) {}
+         return eR(eR({}, UU), {}, {
+           cause: qU,
+           stack: RU,
+           errors: null === (yU = UU.errors) || void 0 === yU ? void 0 : yU.map((UU => this.parseStacktrace(UU, oU)))
+         })
```

#### 29. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L196-L197` → after: `L737-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L737-L738) · [Before (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L196-L197)

```diff
-       set radiusScale(rr) {
-         this._radiusScale = rr
+       applyChunkIds(UU, oU) {
+         return UU.map((UU => (UU.filename && oU && (UU.chunk_id = oU[UU.filename]), UU)))
```

#### 30. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L199-L200` → after: `L740-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L740-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L740-L743) · [Before (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L199-L200)

```diff
-       get radiusScale() {
-         return this._radiusScale
+       applyCoercers(UU, oU) {
+         for (const yU of this.coercers)
+           if (yU.match(UU)) return yU.coerce(UU, oU);
+         return this.coerceFallback(oU)
```

#### 31. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L202-L203` → after: `L745-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L745-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L745-L751) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L202-L203)

```diff
-       set positionScale(rr) {
-         this._positionScale = rr
+       applyModifiers(UU) {
+         var oU = this;
+         return dy((function*() {
+           let yU = UU;
+           for (const UU of oU.modifiers) yU = yield UU(yU);
+           return yU
+         }))()
```

#### 32. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L205-L206` → after: `L753-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L753-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L753-L785) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L205-L206)

```diff
-       get positionScale() {
-         return this._positionScale
+       convertToExceptionList(UU, oU) {
+         const yU = [],
+           qU = (UU, RU, DU) => {
+             var VU;
+             const kU = yU.length,
+               MU = void 0 === RU ? eR(eR({
+                 type: "string" == typeof oU.type && oU.type.length > 0 ? oU.type : "generic"
+               }, "boolean" == typeof oU.handled ? {
+                 handled: oU.handled
+               } : void 0 === oU.handled ? {
+                 handled: !0
+               } : {}), {}, {
+                 synthetic: "boolean" == typeof oU.synthetic ? oU.synthetic : UU.synthetic,
+                 exception_id: kU
+               }) : {
+                 type: "chained",
+ ... (17 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L208-L209` → after: `L787-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L787-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L787-L792) · [Before (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L208-L209)

```diff
-       set defaultElevation(rr) {
-         this._defaultElevation = rr
+       buildParsingContext(UU) {
+         var oU;
+         return {
+           chunkIdMap: OR(this.stackParser),
+           skipFirstLines: null !== (oU = UU.skipFirstLines) && void 0 !== oU ? oU : 1
+         }
```

#### 34. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L211-L212` → after: `L794-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L794-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L794-L808) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L211-L212)

```diff
-       get defaultElevation() {
-         return this._defaultElevation
+       getAggregateErrors(UU) {
+         try {
+           if (ty(UU)) {
+             let yU = Object.getPrototypeOf(UU);
+             for (let qU = 0; yU && 100 > qU; qU++) {
+               var oU;
+               const qU = null === (oU = Object.getOwnPropertyDescriptor(yU, "constructor")) || void 0 === oU ? void 0 : oU.value;
+               if ("function" == typeof qU && "AggregateError" === qU.name) {
+                 const oU = UU.errors;
+                 return ly(oU) ? oU : void 0
+               }
+               yU = Object.getPrototypeOf(yU)
+             }
+           }
+         } catch (UU) {}
```

#### 35. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L214-L215` → after: `L810-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L810-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L810-L885) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L214-L215)

```diff
-       set elevationReturnTime(rr) {
-         this._elevationReturnTime = rr
+       buildCoercingContext(UU, oU) {
+         var yU = this;
+         let qU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           RU = 0,
+           DU = 0,
+           VU = !1;
+         const kU = new Set,
+           MU = [],
+           ZU = {},
+           nU = function(UU, oU) {
+             let qU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+             const nU = TU(oU, qU),
+               hU = nU.apply;
+             if (nU.apply = oU => {
+                 MU.push(UU);
+                 try {
+ ... (60 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L217-L218` → after: `L887-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L887-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L887-L965) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L217-L218)

```diff
-       get elevationReturnTime() {
-         return this._elevationReturnTime
+     };
+     const YR = /^([a-z][a-z0-9.+-]+):/i,
+       QR = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];
+ 
+     function AR(UU) {
+       if (!UU || "<anonymous>" === UU) return !1;
+       const oU = YR.exec(UU);
+       return !oU || QR.includes(oU[1].toLowerCase())
+     }
+ 
+     function HR(UU, oU, yU, qU, RU) {
+       const DU = {
+         platform: UU,
+         filename: oU,
+         function: "<anonymous>" === yU ? "?" : yU,
+         in_app: AR(oU)
+ ... (63 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L220-L221` → after: `L967-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L967-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L967-L999) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L220-L221)

```diff
-       set elevationReturnWaitTime(rr) {
-         this._elevationReturnWaitTime = rr
+     }
+ 
+     function SR(UU, oU) {
+       const yU = oU.start + oU.length,
+         qU = uR(UU, oU);
+       qU && UU.splice(yU + qU === UU.length ? yU : oU.start, qU)
+     }
+ 
+     function dR(UU, oU) {
+       let yU = oU.start;
+       for (; yU > 0 && BR(UU[yU - 1], UU[yU - 1 + oU.length]);) yU--;
+       return oU.start - yU
+     }
+ 
+     function uR(UU, oU) {
+       const yU = oU.start + oU.length;
+ ... (17 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L223-L224` → after: `L1001-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1001-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1001-L1093) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L223-L224)

```diff
-       get elevationReturnWaitTime() {
-         return this._elevationReturnWaitTime
+       return !1
+     }
+     var WR = class {
+         match(UU) {
+           return this.isDOMException(UU) || this.isDOMError(UU)
+         }
+         coerce(UU, oU) {
+           const yU = Jy(UU.stack);
+           return {
+             type: this.getType(UU),
+             value: this.getValue(UU),
+             stack: yU ? UU.stack : void 0,
+             cause: UU.cause ? oU.next(UU.cause) : void 0,
+             synthetic: !1
+           }
+         }
+ ... (77 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L226-L227` → after: `L1095-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1095-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1095-L1103) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L226-L227)

```diff
-       set zoomStopsAnimation(rr) {
-         this._zoomStopsAnimation = rr
+       coerce(UU, oU) {
+         var yU;
+         const [qU, RU] = this.getInfos(UU);
+         return {
+           type: null != qU ? qU : "Error",
+           value: null != RU ? RU : UU,
+           stack: null === (yU = oU.syntheticException) || void 0 === yU ? void 0 : yU.stack,
+           synthetic: !0
+         }
```

#### 40. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L229-L230` → after: `L1105-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1105-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1105-L1109) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L229-L230)

```diff
-       get zoomStopsAnimation() {
-         return this._zoomStopsAnimation
+       getInfos(UU) {
+         let oU = "Error",
+           yU = UU;
+         const qU = UU.match(fR);
+         return qU && (oU = qU[1], yU = qU[2]), [oU, yU]
```

#### 41. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L232-L233` → after: `L1111-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1111-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1111-L1120) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L232-L233)

```diff
-       set framingTime(rr) {
-         this._framingTime = rr
+     };
+     const oD = ["fatal", "error", "warning", "log", "info", "debug"];
+ 
+     function yD(UU) {
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
+       const yU = Object.keys(UU);
+       if (yU.sort(), !yU.length) return "[object has no keys]";
+       for (let qU = yU.length; qU > 0; qU--) {
+         const UU = yU.slice(0, qU).join(", ");
+         if (oU >= UU.length) return qU === yU.length ? UU : UU.length > oU ? `${UU.slice(0,oU)}...` : UU
```

#### 42. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L235-L236` → after: `L1122-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1122-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1122-L1256) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L235-L236)

```diff
-       get framingTime() {
-         return this._framingTime
+       return ""
+     }
+     var qD = class {
+         match(UU) {
+           return "object" == typeof UU && null !== UU
+         }
+         coerce(UU, oU) {
+           var yU, qU;
+           const RU = this.getErrorPropertyFromObject(UU);
+           return RU ? oU.apply(RU) : {
+             type: this.getType(UU),
+             value: this.getValue(UU),
+             stack: null !== (yU = this.getStack(UU)) && void 0 !== yU ? yU : null === (qU = oU.syntheticException) || void 0 === qU ? void 0 : qU.stack,
+             level: this.isSeverityLevel(UU.level) ? UU.level : "error",
+             synthetic: !0
+           }
+ ... (119 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L238-L239` → after: `L1258-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1258-L1259) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L238-L239)

```diff
-       get attachedNode() {
-         return this._attachedCamera
+       setConfig(UU) {
+         this._config = TD(UU), this._trimToMaxBytes()
```

#### 44. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L241-L253` → after: `L1261-L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1261-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1261-L1296) · [Before (L241-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L241-L253)

```diff
-       init() {}
-       attach(rr) {
-         this._attachedCamera = rr;
-         const Lr = this._attachedCamera.rM();
-         Zr.EasingFunction.setEasingMode(Zr.EasingMode), this._onPrePointerObservableObserver = Lr.onPrePointerObservable.add((rr => {
-           rr.type !== Rr.e.POINTERDOWN ? rr.type === Rr.e.POINTERUP && (this._isPointerDown = !1) : this._isPointerDown = !0
-         })), this._onMeshTargetChangedObserver = rr.onMeshTargetChangedObservable.add((rr => {
-           rr && rr.YG && this.zoomOnMesh(rr, void 0, (() => {
-             this.onTargetFramingAnimationEndObservable.notifyObservers()
-           }))
-         })), this._onAfterCheckInputsObserver = rr.onAfterCheckInputsObservable.add((() => {
-           this._applyUserInteraction(), this._maintainCameraAboveGround()
-         }))
+       add(UU) {
+         const oU = function(UU) {
+           let oU;
+           try {
+             oU = wy(UU)
+           } catch (UU) {
+             return
+           }
+           try {
+             const UU = JSON.parse(oU);
+             if (!ry(UU)) return;
+             const yU = UU,
+               qU = yU[kD],
+               RU = yU[MD];
+             if (!Jy(qU) || 0 === qU.trim().length) return;
+             if (!Jy(RU) && !Ay(RU)) return;
+ ... (20 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L255-L258` → after: `L1298-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1298-L1299) · [Before (L255-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L255-L258)

```diff
-       detach() {
-         if (!this._attachedCamera) return;
-         const rr = this._attachedCamera.rM();
-         this._onPrePointerObservableObserver && rr.onPrePointerObservable.remove(this._onPrePointerObservableObserver), this._onAfterCheckInputsObserver && this._attachedCamera.onAfterCheckInputsObservable.remove(this._onAfterCheckInputsObserver), this._onMeshTargetChangedObserve … [truncated]
+       getAttachable() {
+         return this._entries.map((UU => UU.step))
```

#### 46. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L260-L265` → after: `L1301-L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1301-L1302) · [Before (L260-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L260-L265)

```diff
-       zoomOnMesh(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         rr.computeWorldMatrix(!0);
-         const pr = rr.YG().boundingBox;
-         this.zoomOnBoundingInfo(pr.minimumWorld, pr.maximumWorld, Lr, tr)
+       clear() {
+         this._entries = [], this._totalBytes = 0
```

#### 47. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L267-L272` → after: `L1304-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1304-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1304-L1305) · [Before (L267-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L267-L272)

```diff
-       zoomOnMeshHierarchy(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         rr.computeWorldMatrix(!0);
-         const pr = rr.getHierarchyBoundingVectors(!0);
-         this.zoomOnBoundingInfo(pr.min, pr.max, Lr, tr)
+       size() {
+         return this._entries.length
```

#### 48. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L274-L330` → after: `L1307-L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1307-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1307-L1310) · [Before (L274-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L274-L330)

```diff
-       zoomOnMeshesHierarchy(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         const pr = new Cr.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
-           sr = new Cr.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
-         for (let Kr = 0; Kr < rr.length; Kr++) {
-           const Lr = rr[Kr].getHierarchyBoundingVectors(!0);
-           Cr.r.CheckExtends(Lr.min, pr, sr), Cr.r.CheckExtends(Lr.max, pr, sr)
-         }
-         this.zoomOnBoundingInfo(pr, sr, Lr, tr)
-       }
-       zoomOnBoundingInfo(rr, Lr) {
-         let tr, pr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-         if (!this._attachedCamera) return !1;
-         const Kr = rr.y,
- ... (41 more removed lines; see GitHub link above)
+       _trimToMaxBytes() {
+         for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
+           const UU = this._entries.shift();
+           UU && (this._totalBytes -= UU.bytes)
```

#### 49. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L333-L340` → after: `L1313-L1325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1313-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1313-L1325) · [Before (L333-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L333-L340)

```diff
-       _clearAnimationLocks() {
-         this._betaIsAnimating = !1
-       }
-       _applyUserInteraction() {
-         this.isUserIsMoving && (this._lastInteractionTime = Nr.b.Now, this.stopAllAnimations(), this._clearAnimationLocks())
-       }
-       stopAllAnimations() {
-         for (this._attachedCamera && (this._attachedCamera.animations = []); this._animatables.length;) this._animatables[0] && (this._animatables[0].onAnimationEnd = null, this._animatables[0].stop()), this._animatables.shift()
+     };
+ 
+     function PD(UU, oU) {
+       if (!Ay(UU) || 1 / 0 === UU || -1 / 0 === UU) return oU;
+       const yU = Math.floor(UU);
+       return 0 > yU ? oU : yU
+     }
+     const pD = UU => {
+       if ("string" != typeof UU) return UU;
+       try {
+         return JSON.parse(UU)
+       } catch (RU) {
+         return UU
```

#### 50. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L342-L343` → after: `L1327-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1327-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1327-L1412) · [Before (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L342-L343)

```diff
-       get isUserIsMoving() {
-         return !!this._attachedCamera && (0 !== this._attachedCamera.inertialAlphaOffset || 0 !== this._attachedCamera.inertialBetaOffset || 0 !== this._attachedCamera.inertialRadiusOffset || 0 !== this._attachedCamera.inertialPanningX || 0 !== this._attachedCamera.inertialPannin … [truncated]
+     };
+ 
+     function mD(UU) {
+       return "string" == typeof UU || UU
+     }
+ 
+     function CD(UU) {
+       return "string" == typeof UU ? UU : void 0
+     }
+     const wD = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$proce … [truncated]
+       KD = "NativeGzipValidationError",
+       FD = UU => UU.length >= 2 && 31 === UU[0] && 139 === UU[1],
+       eD = (UU, oU) => UU === Ty.GZipJS || oU === Ty.GZipJS || "gzip" === oU,
+       lD = UU => !(!UU || "object" != typeof UU) && "NotReadableError" === ("name" in UU ? String(UU.name) : "");
+     let sD;
+     const rD = UU => {
+ ... (70 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L346-L754` → after: `L1416-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1416-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1416-L1502) · [Before (L346-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L346-L754)

```diff
-     Zr.EasingFunction = new class extends Br {
-       constructor() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
-         super(), this.exponent = rr
-       }
-       easeInCore(rr) {
-         return this.exponent <= 0 ? rr : (Math.exp(this.exponent * rr) - 1) / (Math.exp(this.exponent) - 1)
-       }
-     }, Zr.EasingMode = Br.EASINGMODE_EASEINOUT, Zr.IgnoreBoundsSizeMode = 0, Zr.FitFrustumSidesMode = 1;
-     var vr = tr(42982),
-       wr = tr(42973),
-       xr = tr(43019),
-       jr = tr(42866);
-     let gr = (() => {
-         var rr;
-         let Lr, tr = [],
- ... (393 more removed lines; see GitHub link above)
+     const YD = "[redacted]",
+       QD = /^[A-Za-z0-9+/\n\r]+=*$/,
+       AD = /^[A-Za-z0-9_-]+={0,2}$/,
+       HD = /[-_]/,
+       bD = /^data:[^,\s]*;base64,/i,
+       xD = /^[A-Za-z0-9+/_-]+={0,2}$/,
+       ND = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
+       zD = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
+       vD = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
+       tD = /[\s<>"]/,
+       gD = new RegExp(vD.source, "i"),
+       LD = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
+       ID = new RegExp(`^${LD.source}`, "i"),
+       BD = new RegExp(LD.source, "gi"),
+       jD = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
+       SD = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
+ ... (71 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L756-L822` → after: `L1504-L1513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1504-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1504-L1513) · [Before (L756-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L756-L822)

```diff
-       let Lr, tr, Kr, br, kr, Sr, Rr, Nr, yr, qr, Br, ar = [],
-         er = [],
-         Zr = [],
-         vr = [],
-         wr = [],
-         xr = [],
-         gr = [],
-         cr = [],
-         lr = [],
-         ur = [],
-         Hr = [],
-         Er = [],
-         Yr = [],
-         Fr = [],
-         ir = [],
-         nr = [],
- ... (51 more removed lines; see GitHub link above)
+       if (UU.length > 8192 && ID.test(UU)) return YD;
+       const {
+         address: qU,
+         suffix: RU
+       } = oU.stripPunctuation ? function(UU) {
+         let oU = UU.length;
+         for (; oU > 0 && ".,;:!?)]}'".includes(UU[oU - 1]);) oU--;
+         return {
+           address: UU.slice(0, oU),
+           suffix: UU.slice(oU)
```

#### 53. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L824-L1009` → after: `L1515-L1547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1515-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1515-L1547) · [Before (L824-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L824-L1009)

```diff
-         detachControl() {
-           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
-         }
-         checkInputs() {
-           if (this._onKeyboardObserver) {
-             const rr = this.camera,
-               Lr = rr.movement.input;
-             this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
-             const tr = this._rotateDirection.set(0, 0),
-               pr = this._panDirection.set(0, 0);
-             let sr = 0,
-               Kr = 0;
-             for (let Cr = 0; Cr < this._keys.length; Cr++) {
-               const br = this._keys[Cr];
-               if (this._keyboardConditions.key = br, -1 === this.keysReset.indexOf(br)) {
-                 const rr = Lr.resolveInteraction("keyboard", this._keyboardConditions);
- ... (170 more removed lines; see GitHub link above)
+       }(UU) : {
+         address: UU,
+         suffix: ""
+       };
+       let DU;
+       try {
+         DU = new URL(qU)
+       } catch (UU) {
+         return YD + RU
+       }
+       const VU = DU.search.slice(1),
+         kU = "" !== DU.hash,
+         MU = function(UU) {
+           const oU = UU.slice(1),
+             yU = oU.indexOf("?");
+           return 0 > yU ? {
+ ... (17 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1011-L1058` → after: `L1549-L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1549-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1549-L1572) · [Before (L1011-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1011-L1058)

```diff
-       let Lr, tr, Kr, kr = [],
-         Sr = [],
-         Nr = [],
-         qr = [],
-         Br = [],
-         ar = [];
-       return rr = class {
-         constructor() {
-           this.wheelPrecision = (0, pr.j)(this, kr, 3), this.zoomToMouseLocation = ((0, pr.j)(this, Sr), (0, pr.j)(this, Nr, !1)), this.wheelDeltaPercentage = ((0, pr.j)(this, qr), (0, pr.j)(this, Br, 0)), this.customComputeDeltaFromMouseWheel = ((0, pr.j)(this, ar), null), this. … [truncated]
-         }
-         _computeDeltaFromMouseWheelLegacyEvent(rr, Lr) {
-           let tr;
-           const pr = .01 * rr * this.wheelDeltaPercentage * Lr;
-           return tr = rr > 0 ? pr / (1 + this.wheelDeltaPercentage) : pr * (1 + this.wheelDeltaPercentage), tr
-         }
-         attachControl(rr) {
- ... (32 more removed lines; see GitHub link above)
+       const pU = null === hU ? TU.value : `${TU.value}?${hU.value}`;
+       pU !== DU.hash.slice(1) && (DU.hash = pU, ZU = !0);
+       const mU = kU ? null != hU ? hU : TU : nU;
+       return (ZU ? nV(DU.toString()) : qU) + (mU.lastFieldSensitive ? "" : RU)
+     }
+ 
+     function ZV(UU, oU) {
+       return UU.replace(vD, (yU => function(UU, oU) {
+         const yU = function(UU) {
+           if (!UU.includes("://")) return [];
+           const oU = [...UU.matchAll(BD)].map((UU => UU.index)),
+             yU = [],
+             qU = {
+               query: !1,
+               fragment: !1,
+               fragmentQuery: !1
+ ... (8 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1061-L1062` → after: `L1649-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1649-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1649-L1666) · [Before (L1061-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1061-L1062)

```diff
-         getClassName() {
-           return "ArcRotateCameraMouseWheelInput"
+       }(UU, oU);
+       if ("number" == typeof UU) {
+         if (!Number.isFinite(UU)) return {
+           stringValue: String(UU)
+         };
+         if (Number.isInteger(UU)) {
+           if (Number.isSafeInteger(UU)) return {
+             intValue: String(UU)
+           };
+           if (typeof BigInt > "u") return {
+             stringValue: String(UU)
+           };
+           const yU = BigInt(UU).toString();
+           return UU >= 0x8000000000000000 || -0x8000000000000000 > UU ? (null == oU || oU.debug(`Attribute ${yU} is outside the int64 range; encoding it as a string`), {
+             stringValue: yU
+           }) : {
+ ... (2 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1064-L1065` → after: `L1668-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1668-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1668-L1669) · [Before (L1064-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1064-L1065)

```diff
-         getSimpleName() {
-           return "mousewheel"
+         return {
+           doubleValue: UU
```

#### 57. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1067-L1070` → after: `L1671-L1693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1671-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1671-L1693) · [Before (L1067-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1067-L1070)

```diff
-         _updateHitPlane() {
-           const rr = this.camera,
-             Lr = rr.target.subtract(rr.position);
-           this._hitPlane = Hr.e.FromPositionAndNormal(rr.target, Lr)
+       }
+       if ("string" == typeof UU) return {
+         stringValue: DR(UU)
+       };
+       if ("function" == typeof UU) return {
+         stringValue: "[Function]"
+       };
+       if ("symbol" == typeof UU) return {
+         stringValue: String(UU)
+       };
+       if ("object" == typeof UU && null !== UU) {
+         if (yU.ancestors.has(UU)) return {
+           stringValue: "[Circular]"
+         };
+         if (qU >= 20) return {
+           stringValue: qR
+ ... (7 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1072-L1124` → after: `L1695-L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1695-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1695-L1703) · [Before (L1072-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1072-L1124)

```diff
-         _getPosition() {
-           const rr = this.camera,
-             Lr = rr.rM(),
-             tr = Lr.createPickingRay(Lr.pointerX, Lr.pointerY, Cr.c.Identity(), rr, !1);
-           0 === rr.targetScreenOffset.x && 0 === rr.targetScreenOffset.y || (this._viewOffset.set(rr.targetScreenOffset.x, rr.targetScreenOffset.y, 0), rr.getViewMatrix().invertToRef(rr._cameraTransformMatrix), this._globalOffset = Cr.r.TransformNormal(this._viewOffset, rr._camer … [truncated]
-           let pr = 0;
-           return this._hitPlane && (pr = tr.intersectsPlane(this._hitPlane) ?? 0), tr.origin.addInPlace(tr.direction.scaleInPlace(pr))
-         }
-         _zoomToMouse(rr) {
-           const Lr = this.camera,
-             tr = 1 - Lr.inertia,
-             pr = Lr.movement.getFrameIndependentInputScale(Lr.inertia);
-           if (Lr.lowerRadiusLimit) {
-             const sr = Lr.lowerRadiusLimit ?? 0;
-             Lr.radius - (this._zoomToMouseRadiusOffset + rr * pr) / tr < sr && (rr = ((Lr.radius - sr) * tr - this._zoomToMouseRadiusOffset) / pr)
-           }
- ... (37 more removed lines; see GitHub link above)
+         yU.ancestors.add(UU);
+         try {
+           try {
+             const RU = UU.toJSON;
+             if ("function" == typeof RU) return mV(RU.call(UU), oU, yU, qU + 1)
+           } catch (UU) {}
+           return ly(UU) ? {
+             arrayValue: {
+               values: CV(UU, oU, yU, qU + 1)
```

#### 59. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1126-L1137` → after: `L1705-L1707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1705-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1705-L1707) · [Before (L1126-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1126-L1137)

```diff
-           },
-           metadata: Cr
-         }, Nr, qr), (0, pr.h)(null, null, Kr, {
-           kind: "field",
-           name: "wheelDeltaPercentage",
-           static: !1,
-           private: !1,
-           access: {
-             has: rr => "wheelDeltaPercentage" in rr,
-             get: rr => rr.wheelDeltaPercentage,
-             set: (rr, Lr) => {
-               rr.wheelDeltaPercentage = Lr
+           } : {
+             kvlistValue: {
+               values: wV(UU, oU, yU, qU + 1)
```

#### 60. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1139-L1153` → after: `L1709-L1712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1709-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1709-L1712) · [Before (L1139-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1139-L1153)

```diff
-           },
-           metadata: Cr
-         }, Br, ar), Cr && Object.defineProperty(rr, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: Cr
-         })
-       })(), rr
-     })();
-     xr.d.ArcRotateCameraMouseWheelInput = Yr;
-     var Fr, ir, nr = tr(42666);
-     class Dr extends xr.g {
-       constructor(rr) {
-         super(rr)
+           }
+         } finally {
+           yU.ancestors.delete(UU)
+         }
```

#### 61. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1155-L1156` → after: `L1714-L1715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1714-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1714-L1715) · [Before (L1155-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1155-L1156)

```diff
-       addMouseWheel() {
-         return this.add(new Yr), this
+       return {
+         stringValue: DR(String(UU))
```

#### 62. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1158-L1159` → after: `L1717-L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1717-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1717-L1730) · [Before (L1158-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1158-L1159)

```diff
-       addPointers() {
-         return this.add(new lr), this
+     }
+ 
+     function CV(UU, oU, yU, qU) {
+       const RU = [],
+         DU = Math.min(UU.length, 1e3);
+       let VU = 0;
+       for (; DU > VU && yU.remainingNodes > 0; VU++) try {
+         const DU = VU in UU ? UU[VU] : void 0;
+         if (Qy(DU)) continue;
+         RU.push(mV(DU, oU, yU, qU))
+       } catch (UU) {
+         RU.push({
+           stringValue: RR
+         })
```

#### 63. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1161-L1162` → after: `L1732-L1833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1732-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1732-L1833) · [Before (L1161-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1161-L1162)

```diff
-       addKeyboard() {
-         return this.add(new ur), this
+       return UU.length > VU && RU.push({
+         stringValue: qR
+       }), RU
+     }
+ 
+     function wV(UU, oU, yU, qU) {
+       const RU = [];
+       for (const DU in UU)
+         if (PV.call(UU, DU)) {
+           if (!DU) {
+             null == oU || oU.debug("Dropping an attribute with an empty key");
+             continue
+           }
+           if (RU.length >= 1e3 || 0 >= yU.remainingNodes) {
+             null == oU || oU.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
+             break
+ ... (86 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1164-L1178` → after: `L1835-L1863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1835-L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1835-L1863) · [Before (L1164-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1164-L1178)

```diff
-     }(Fr = Dr.prototype).addVRDeviceOrientation ?? (Fr.addVRDeviceOrientation = (0, nr.h)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (ir = Dr.prototype).addGamepad ?? (ir.addGamepad = (0, nr.h)("ArcRotateCameraInputsManager", "addGamepad"));
-     var Tr = tr(39332),
-       Jr = tr(43002),
-       Wr = tr(43010);
-     class Pr extends Jr.e {
-       constructor(rr, Lr, tr) {
-         super(rr, Lr, tr), this.input = new Wr.e({
-           pan: (rr, Lr) => {
-             this.panAccumulatedPixels.x += rr, this.panAccumulatedPixels.y += Lr
-           },
-           rotate: (rr, Lr) => {
-             this.rotationAccumulatedPixels.x += rr, this.rotationAccumulatedPixels.y += Lr
-           },
-           zoom: rr => {
-             this.zoomAccumulatedPixels += rr
+     }
+ 
+     function OV(UU, oU, yU, qU) {
+       const RU = UU.level || "info",
+         {
+           text: DU,
+           number: VU
+         } = sV[RU] || rV,
+         kU = function() {
+           let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+           return String(UU) + "000000"
+         }(Ay(qU) ? qU : void 0),
+         MU = {};
+       oU.distinctId && (MU.posthogDistinctId = oU.distinctId), oU.sessionId && (MU.sessionId = oU.sessionId), oU.windowId && (MU["window.id"] = oU.windowId), Qy(oU.sessionStartTimestamp) || (MU.sessionStartTimestamp = String(oU.sessionStartTimestamp)), Qy(oU.lastActivityTimestamp … [truncated]
+       const ZU = eR({}, MU),
+         nU = UU.attributes;
+ ... (13 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1180` → after: `L1865-L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1865-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1865-L1871) · [Before (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1180)

```diff
-         }, (() => this._createDefaultInputMap()))
+           Object.defineProperty(ZU, yU, {
+             value: UU,
+             enumerable: !0,
+             writable: !0,
+             configurable: !0
+           })
+         }
```

#### 66. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1182-L1214` → after: `L1873-L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1873-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1873-L1894) · [Before (L1182-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1182-L1214)

```diff
-       _createDefaultInputMap() {
-         return [{
-           source: "pointer",
-           button: 0,
-           modifiers: {
-             ctrl: !0
-           },
-           interaction: "pan"
-         }, {
-           source: "pointer",
-           button: 0,
-           interaction: "rotate"
-         }, {
-           source: "pointer",
-           button: 2,
-           interaction: "pan"
- ... (17 more removed lines; see GitHub link above)
+       const TU = {
+         timeUnixNano: kU,
+         observedTimeUnixNano: kU,
+         severityNumber: VU,
+         severityText: DU,
+         body: {
+           stringValue: aV(UU.body)
+         },
+         attributes: pV(ZU, yU)
+       };
+       return UU.trace_id && (TU.traceId = UU.trace_id), UU.span_id && (TU.spanId = UU.span_id), Oy(UU.trace_flags) || (TU.flags = UU.trace_flags), TU
+     }
+ 
+     function JV(UU, oU, yU) {
+       return KV(UU, oU, yU)
+     }
+ ... (6 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1216-L1219` → after: `L1896-L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1896-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1896-L1902) · [Before (L1216-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1216-L1219)

```diff
-           interaction: "zoom"
-         }, {
-           source: "keyboard",
-           interaction: "rotate"
+           scopeLogs: [{
+             scope: {
+               name: yU,
+               version: qU
+             },
+             logRecords: UU
+           }]
```

#### 68. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1224-L1225` → after: `L1930-L1933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1930-L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1930-L1933) · [Before (L1224-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1224-L1225)

```diff
-     function or(rr, Lr) {
-       return isNaN(rr) ? Lr : rr
+     function AV(UU, oU, yU, qU) {
+       const RU = Math.min(Math.max(0, oU - 1), 6),
+         DU = UU * Math.pow(2, RU);
+       return Math.round((void 0 === qU ? DU : Math.min(DU, Math.max(qU, UU))) * yU)
```

#### 69. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1227` → after: `L1935-L1938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1935-L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1935-L1938) · [Before (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1227)

```diff
-     let Or = (() => {
+     var HV = class {
+       constructor(UU, oU, yU, qU, RU) {
+         let DU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
+           VU = arguments.length > 6 ? arguments[6] : void 0;
```

#### 70. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1229-L1275` → after: `L1940-L3718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R1940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L1940-L3718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L1940-L3718) · [Before (L1229-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1229-L1275)

```diff
-         let Lr, tr, kr, Rr, Nr, Br, ar, xr, gr, cr, lr, fr, ur, Hr, Er, Yr, Fr, ir, nr, Tr, Jr, Wr, Or, Ar, dr, Ir, Xr, Mr, hr = wr.e,
-           mr = [],
-           Gr = [],
-           Qr = [],
-           Vr = [],
-           zr = [],
-           Ur = [],
-           rL = [],
-           LL = [],
-           tL = [],
-           pL = [],
-           sL = [],
-           KL = [],
-           CL = [],
-           bL = [],
-           kL = [],
- ... (31 more removed lines; see GitHub link above)
+         this._instance = UU, this._config = oU, this._logger = yU, this._getContext = qU, this._onReady = RU, this._waitForStoragePersist = DU, this._scopeName = VU, this._flushTimer = new YV((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance … [truncated]
+       }
+       clearQueue() {
+         this._queueGeneration++, this._instance.setPersistedProperty(ny.LogsQueue, [])
+       }
+       reset() {
+         this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
+       }
+       onReconnect() {
+         this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
+       }
+       captureLog(UU, oU) {
+         var yU;
+         if (this._instance.isDisabled) return;
+         if (this._instance.optedOut) return;
+         if (!(null == UU ? void 0 : UU.body)) return;
+ ... (1763 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1277-L1279` → after: `L3720-L11512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R3720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L3720-L11512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L3720-L11512) · [Before (L1277-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1277-L1279)

```diff
-         return rr = class extends hr {
-           get target() {
-             return this.dN
+         for (let TU = 0; MU.length > TU; TU++) {
+           const UU = MU[TU].split("=");
+           ly(UU) && (oU.includes(UU[0]) ? ZU.push(UU[0] + "=" + yU) : ZU.push(MU[TU]))
+         }
+         let nU = kU;
+         return null != VU && (nU += "?" + ZU.join("&")), null != RU && (nU += "#" + RU), nU
+       },
+       jM = function(UU, oU) {
+         const yU = UU.match(new RegExp(oU + "=([^&]*)"));
+         return yU ? yU[1] : null
+       },
+       SM = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
+       dM = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...SM],
+       uM = "<masked>",
+       XM = ["li_fat_id"];
+ 
+ ... (7777 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1281-L1282` → after: `L11514-L11600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11514-L11600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11514-L11600) · [Before (L1281-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1281-L1282)

```diff
-           set target(rr) {
-             this.setTarget(rr)
+           addExceptionStep(UU, oU) {
+             if (this._exceptionStepsConfig.enabled) try {
+               if (!Jy(UU) || 0 === UU.trim().length) return void ih.warn("Ignoring exception step because message must be a non-empty string");
+               const {
+                 sanitizedProperties: yU,
+                 droppedKeys: qU
+               } = function(UU) {
+                 if (!UU) return {
+                   sanitizedProperties: {},
+                   droppedKeys: []
+                 };
+                 const oU = [];
+                 return {
+                   sanitizedProperties: Object.keys(UU).reduce(((yU, qU) => ZD.has(qU) ? (oU.push(qU), yU) : (yU[qU] = UU[qU], yU)), {}),
+                   droppedKeys: oU
+                 }
+ ... (71 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1284-L1285` → after: `L11602-L11604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11602-L11604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11602-L11604) · [Before (L1284-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1284-L1285)

```diff
-           get targetHost() {
-             return this._targetHost
+           _getExceptionStepsConfig() {
+             var UU, oU;
+             return null !== (UU = null === (oU = this._instance.config.error_tracking) || void 0 === oU ? void 0 : oU.exception_steps) && void 0 !== UU ? UU : {}
```

#### 74. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1287-L1288` → after: `L11606-L11631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11606-L11631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11606-L11631) · [Before (L1287-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1287-L1288)

```diff
-           set targetHost(rr) {
-             rr && this.setTarget(rr)
+           _matchesSuppressionRule(UU) {
+             if (0 === UU.length) return !1;
+             try {
+               const oU = UU.reduce(((UU, oU) => {
+                 let {
+                   type: yU,
+                   value: qU
+                 } = oU;
+                 return Jy(yU) && yU.length > 0 && UU.$exception_types.push(yU), Jy(qU) && qU.length > 0 && UU.$exception_values.push(qU), UU
+               }), {
+                 $exception_types: [],
+                 $exception_values: []
+               });
+               return this._suppressionRules.some((UU => {
+                 const yU = UU.values.map((UU => {
+                   const yU = kT[UU.operator],
+ ... (10 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1290-L1291` → after: `L11633-L11667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11633-L11667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11633-L11667) · [Before (L1290-L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1290-L1291)

```diff
-           getTarget() {
-             return this.target
+           _isExtensionException(UU) {
+             const oU = UU.flatMap((UU => {
+                 var oU, yU;
+                 return null !== (oU = null === (yU = UU.stacktrace) || void 0 === yU ? void 0 : yU.frames) && void 0 !== oU ? oU : []
+               })),
+               yU = oU.filter((UU => {
+                 let {
+                   filename: oU
+                 } = UU;
+                 return !!oU && oP.some((UU => oU.startsWith(UU)))
+               }));
+             return 0 !== yU.length && (!yU.every((UU => {
+               let {
+                 filename: oU
+               } = UU;
+               return !!oU && oU.startsWith(fh)
+ ... (19 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1293-L1294` → after: `L11669-L11675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11669-L11675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11669-L11675) · [Before (L1293-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1293-L1294)

```diff
-           get position() {
-             return this._position
+           _isInjectedBrowserScriptException(UU) {
+             return UU.some((UU => {
+               let {
+                 value: oU
+               } = UU;
+               return Jy(oU) && yP.some((UU => oU.includes(UU)))
+             }))
```

#### 77. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1296-L1297` → after: `L11677-L11684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11677-L11684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11677-L11684) · [Before (L1296-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1296-L1297)

```diff
-           set position(rr) {
-             this.setPosition(rr)
+           _isPostHogException(UU) {
+             if (UU.length > 0) {
+               var oU, yU, qU, RU;
+               const DU = null !== (oU = null === (yU = UU[0].stacktrace) || void 0 === yU ? void 0 : yU.frames) && void 0 !== oU ? oU : [],
+                 VU = DU[DU.length - 1];
+               return null !== (qU = null == VU || null === (RU = VU.filename) || void 0 === RU ? void 0 : RU.includes("posthog.com/static")) && void 0 !== qU && qU
+             }
+             return !1
```

#### 78. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1299-L1300` → after: `L11686-L11687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11686-L11687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11686-L11687) · [Before (L1299-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1299-L1300)

```diff
-           set upVector(rr) {
-             this._upToYMatrix || (this._yToUpMatrix = new Cr.c, this._upToYMatrix = new Cr.c, this._upVector = Cr.r.Zero()), rr.normalize(), this._upVector.gJ(rr), this.setMatUp()
+           _isExceptionList(UU) {
+             return !Qy(UU) && ly(UU)
```

#### 79. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1302-L1303` → after: `L11689-L11694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11689-L11694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11689-L11694) · [Before (L1302-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1302-L1303)

```diff
-           get upVector() {
-             return this._upVector
+         }
+       },
+       vP = eR({
+         productTours: class {
+           get _persistence() {
+             return this._instance.persistence
```

#### 80. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1305-L1306` → after: `L11696-L11697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11696-L11697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11696-L11697) · [Before (L1305-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1305-L1306)

```diff
-           setMatUp() {
-             Cr.c.RotationAlignToRef(Cr.r.UpReadOnly, this._upVector, this._yToUpMatrix), Cr.c.RotationAlignToRef(this._upVector, Cr.r.UpReadOnly, this._upToYMatrix)
+           constructor(UU) {
+             this._productTourManager = null, this._cachedTours = null, this._instance = UU
```

#### 81. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1308-L1312` → after: `L11699-L11700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11699-L11700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11699-L11700) · [Before (L1308-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1308-L1312)

```diff
-           get inertialAlphaOffset() {
-             if (0 !== this._inertialAlphaOffset) return this._inertialAlphaOffset;
-             if (0 !== this.movement.rotationAccumulatedPixels.x) return this.movement.rotationAccumulatedPixels.x;
-             const rr = this.movement.rotationDeltaCurrentFrame.x;
-             return Math.abs(rr) < this._rotationEpsilon ? 0 : rr
+           initialize() {
+             this.loadIfEnabled()
```

#### 82. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1314-L1315` → after: `L11702-L11711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11702-L11711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11702-L11711) · [Before (L1314-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1314-L1315)

```diff
-           set inertialAlphaOffset(rr) {
-             this._inertialAlphaOffset = rr, 0 === rr && this.movement.resetRotationVelocity()
+           onRemoteConfig(UU) {
+             if (!UU.ok) return;
+             const oU = UU.config;
+             if ("productTours" in oU) {
+               var yU, qU;
+               if (this._persistence && this._persistence.register({
+                   [IU]: !!oU.productTours
+                 }), !lh(this._instance)) return !this._productTourManager && Qy(null === (yU = this._persistence) || void 0 === yU ? void 0 : yU.props.ph_product_tours) || eh.info("product tours disabled; stopping and clearing cached tours"), null === (qU = this._productTourManag … [truncated]
+               this.loadIfEnabled()
+             }
```

#### 83. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1317-L1321` → after: `L11713-L11714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11713-L11714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11713-L11714) · [Before (L1317-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1317-L1321)

```diff
-           get inertialBetaOffset() {
-             if (0 !== this._inertialBetaOffset) return this._inertialBetaOffset;
-             if (0 !== this.movement.rotationAccumulatedPixels.y) return this.movement.rotationAccumulatedPixels.y;
-             const rr = this.movement.rotationDeltaCurrentFrame.y;
-             return Math.abs(rr) < this._rotationEpsilon ? 0 : rr
+           loadIfEnabled() {
+             !this._productTourManager && lh(this._instance) && this._loadScript((() => this._startProductTours()))
```

#### 84. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1323-L1324` → after: `L11716-L11720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11716-L11720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11716-L11720) · [Before (L1323-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1323-L1324)

```diff
-           set inertialBetaOffset(rr) {
-             this._inertialBetaOffset = rr, 0 === rr && this.movement.resetRotationVelocity()
+           _loadScript(UU) {
+             var oU, yU, qU;
+             (null === (oU = Zy.__PosthogExtensions__) || void 0 === oU ? void 0 : oU.generateProductTours) ? UU(): null === (yU = Zy.__PosthogExtensions__) || void 0 === yU || null === (qU = yU.loadExternalDependency) || void 0 === qU || qU.call(yU, this._instance, "product-tours … [truncated]
+               oU ? eh.error("Could not load product tours script", oU) : UU()
+             }))
```

#### 85. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1326-L1330` → after: `L11722-L11724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11722-L11724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11722-L11724) · [Before (L1326-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1326-L1330)

```diff
-           get inertialRadiusOffset() {
-             if (0 !== this._inertialRadiusOffset) return this._inertialRadiusOffset;
-             if (0 !== this.movement.zoomAccumulatedPixels) return this.movement.zoomAccumulatedPixels;
-             const rr = this.movement.zoomDeltaCurrentFrame;
-             return Math.abs(rr) < this._rotationEpsilon ? 0 : rr
+           _startProductTours() {
+             var UU;
+             !this._productTourManager && (null === (UU = Zy.__PosthogExtensions__) || void 0 === UU ? void 0 : UU.generateProductTours) && (this._productTourManager = Zy.__PosthogExtensions__.generateProductTours(this._instance, !0))
```

#### 86. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1332-L1333` → after: `L11726-L11761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11726-L11761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11726-L11761) · [Before (L1332-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1332-L1333)

```diff
-           set inertialRadiusOffset(rr) {
-             this._inertialRadiusOffset = rr, 0 === rr && this.movement.resetZoomVelocity()
+           getProductTours(UU) {
+             let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+             if (ly(this._cachedTours) && !oU) return void UU(this._cachedTours, {
+               isLoaded: !0
+             });
+             const yU = this._persistence;
+             if (yU) {
+               const qU = yU.props[To];
+               if (ly(qU) && !oU) return this._cachedTours = qU, void UU(qU, {
+                 isLoaded: !0
+               })
+             }
+             this._instance._send_request({
+               url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
+               method: "GET",
+               timestampMode: "query",
+ ... (20 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1335-L1336` → after: `L11763-L11767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11763-L11767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11763-L11767) · [Before (L1335-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1335-L1336)

```diff
-           get panningInertia() {
-             return this._panningInertia
+           getActiveProductTours(UU) {
+             Qy(this._productTourManager) ? UU([], {
+               isLoaded: !1,
+               error: "Product tours not loaded"
+             }) : this._productTourManager.getActiveProductTours(UU)
```

#### 88. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1338-L1339` → after: `L11769-L11771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11769-L11771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11769-L11771) · [Before (L1338-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1338-L1339)

```diff
-           set panningInertia(rr) {
-             this._panningInertia = rr, this.movement && (this.movement.panInertia = rr)
+           showProductTour(UU) {
+             var oU;
+             null === (oU = this._productTourManager) || void 0 === oU || oU.showTourById(UU)
```

#### 89. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1341-L1342` → after: `L11773-L11777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11773-L11777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11773-L11777) · [Before (L1341-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1341-L1342)

```diff
-           get inertia() {
-             return this._inertia
+           previewTour(UU) {
+             this._productTourManager ? this._productTourManager.previewTour(UU) : this._loadScript((() => {
+               var oU;
+               this._startProductTours(), null === (oU = this._productTourManager) || void 0 === oU || oU.previewTour(UU)
+             }))
```

#### 90. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1344-L1345` → after: `L11779-L11781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11779-L11781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11779-L11781) · [Before (L1344-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1344-L1345)

```diff
-           set inertia(rr) {
-             this._inertia = rr, this.movement && (this.movement.rotationInertia = rr, this.movement.zoomInertia = rr)
+           dismissProductTour() {
+             var UU;
+             null === (UU = this._productTourManager) || void 0 === UU || UU.dismissTour("user_clicked_skip")
```

#### 91. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1347-L1349` → after: `L11783-L11785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11783-L11785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11783-L11785) · [Before (L1347-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1347-L1349)

```diff
-           get angularSensibilityX() {
-             const rr = this.inputs.attached.pointers;
-             return rr ? rr.angularSensibilityX : 0
+           nextStep() {
+             var UU;
+             null === (UU = this._productTourManager) || void 0 === UU || UU.nextStep()
```

#### 92. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1351-L1353` → after: `L11787-L11789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11787-L11789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11787-L11789) · [Before (L1351-L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1351-L1353)

```diff
-           set angularSensibilityX(rr) {
-             const Lr = this.inputs.attached.pointers;
-             Lr && (Lr.angularSensibilityX = rr)
+           previousStep() {
+             var UU;
+             null === (UU = this._productTourManager) || void 0 === UU || UU.previousStep()
```

#### 93. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1355-L1357` → after: `L11791-L11793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11791-L11793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11791-L11793) · [Before (L1355-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1355-L1357)

```diff
-           get angularSensibilityY() {
-             const rr = this.inputs.attached.pointers;
-             return rr ? rr.angularSensibilityY : 0
+           clearCache() {
+             var UU;
+             this._cachedTours = null, null === (UU = this._persistence) || void 0 === UU || UU.unregister("ph_product_tours")
```

#### 94. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1359-L1361` → after: `L11795-L11797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11795-L11797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11795-L11797) · [Before (L1359-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1359-L1361)

```diff
-           set angularSensibilityY(rr) {
-             const Lr = this.inputs.attached.pointers;
-             Lr && (Lr.angularSensibilityY = rr)
+           resetTour(UU) {
+             var oU;
+             null === (oU = this._productTourManager) || void 0 === oU || oU.resetTour(UU)
```

#### 95. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1363-L1365` → after: `L11799-L11801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11799-L11801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11799-L11801) · [Before (L1363-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1363-L1365)

```diff
-           get pinchPrecision() {
-             const rr = this.inputs.attached.pointers;
-             return rr ? rr.pinchPrecision : 0
+           resetAllTours() {
+             var UU;
+             null === (UU = this._productTourManager) || void 0 === UU || UU.resetAllTours()
```

#### 96. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1367-L1369` → after: `L11803-L11805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11803-L11805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11803-L11805) · [Before (L1367-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1367-L1369)

```diff
-           set pinchPrecision(rr) {
-             const Lr = this.inputs.attached.pointers;
-             Lr && (Lr.pinchPrecision = rr)
+           cancelPendingTour(UU) {
+             var oU;
+             null === (oU = this._productTourManager) || void 0 === oU || oU.cancelPendingTour(UU)
```

#### 97. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1371-L1373` → after: `L11807-L11812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11807-L11812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11807-L11812) · [Before (L1371-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1371-L1373)

```diff
-           get pinchDeltaPercentage() {
-             const rr = this.inputs.attached.pointers;
-             return rr ? rr.pinchDeltaPercentage : 0
+         }
+       }, bP),
+       tP = {
+         siteApps: class {
+           constructor(UU) {
+             this._instance = UU, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
```

#### 98. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1375-L1377` → after: `L11814-L11815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11814-L11815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11814-L11815) · [Before (L1375-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1375-L1377)

```diff
-           set pinchDeltaPercentage(rr) {
-             const Lr = this.inputs.attached.pointers;
-             Lr && (Lr.pinchDeltaPercentage = rr)
+           get isEnabled() {
+             return !!this._instance.config.opt_in_site_apps
```

#### 99. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1379-L1381` → after: `L11817-L11820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11817-L11820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11817-L11820) · [Before (L1379-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1379-L1381)

```diff
-           get useNaturalPinchZoom() {
-             const rr = this.inputs.attached.pointers;
-             return !!rr && rr.useNaturalPinchZoom
+           _eventCollector(UU, oU) {
+             if (!oU) return;
+             const yU = this.globalsForEvent(oU);
+             this._bufferedInvocations.push(yU), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
```

#### 100. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1383-L1385` → after: `L11822-L11824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11822-L11824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11822-L11824) · [Before (L1383-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1383-L1385)

```diff
-           set useNaturalPinchZoom(rr) {
-             const Lr = this.inputs.attached.pointers;
-             Lr && (Lr.useNaturalPinchZoom = rr)
+           get siteAppLoaders() {
+             var UU;
+             return null === (UU = Zy._POSTHOG_REMOTE_CONFIG) || void 0 === UU || null === (UU = UU[this._instance.config.token]) || void 0 === UU ? void 0 : UU.siteApps
```

#### 101. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1387-L1389` → after: `L11826-L11832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11826-L11832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11826-L11832) · [Before (L1387-L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1387-L1389)

```diff
-           get panningSensibility() {
-             const rr = this.inputs.attached.pointers;
-             return rr ? rr.panningSensibility : 0
+           initialize() {
+             if (this.isEnabled) {
+               const UU = this._instance._addCaptureHook(this._eventCollector.bind(this));
+               this._stopBuffering = () => {
+                 UU(), this._bufferedInvocations = [], this._stopBuffering = void 0
+               }
+             }
```

#### 102. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1391-L1393` → after: `L11834-L11863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11834-L11863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11834-L11863) · [Before (L1391-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1391-L1393)

```diff
-           set panningSensibility(rr) {
-             const Lr = this.inputs.attached.pointers;
-             Lr && (Lr.panningSensibility = rr)
+           globalsForEvent(UU) {
+             var oU, yU, qU, RU, DU, VU, kU;
+             if (!UU) throw new Error("Event payload is required");
+             const MU = {},
+               ZU = this._instance.get_property("$groups") || [],
+               nU = this._instance.get_property("$stored_group_properties") || {};
+             for (const [PU, pU] of Object.entries(nU)) MU[PU] = {
+               id: ZU[PU],
+               type: PU,
+               properties: pU
+             };
+             const {
+               $set_once: TU,
+               $set: hU
+             } = UU;
+             return {
+ ... (14 more added lines; see GitHub link above)
```

#### 103. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1395-L1397` → after: `L11865-L11868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11865-L11868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11865-L11868) · [Before (L1395-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1395-L1397)

```diff
-           get keysUp() {
-             const rr = this.inputs.attached.keyboard;
-             return rr ? rr.keysUp : []
+           _prepareElementForSiteApp(UU) {
+             var oU;
+             const yU = null === (oU = UU.tagName) || void 0 === oU ? void 0 : oU.toLowerCase();
+             return "style" === yU && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(UU) || (rh.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === yU && this._instance.con … [truncated]
```

#### 104. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1399-L1401` → after: `L11870-L11927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11870-L11927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11870-L11927) · [Before (L1399-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1399-L1401)

```diff
-           set keysUp(rr) {
-             const Lr = this.inputs.attached.keyboard;
-             Lr && (Lr.keysUp = rr)
+           _patchSiteAppElementInsertionMethods() {
+             var UU, oU, yU, qU, RU, DU, VU, kU;
+             if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
+             const MU = null == oy ? void 0 : oy.defaultView,
+               ZU = null == MU || null === (UU = MU.Node) || void 0 === UU ? void 0 : UU.prototype;
+             if (!MU || !ZU) return () => {};
+             if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
+             const nU = [],
+               TU = this,
+               hU = new WeakSet,
+               PU = (UU, oU, yU) => {
+                 if (!(null == UU ? void 0 : UU[oU])) return;
+                 const qU = UU[oU];
+                 UU[oU] = yU(qU), nU.push((() => {
+                   UU[oU] = qU
+                 }))
+ ... (42 more added lines; see GitHub link above)
```

#### 105. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1403-L1405` → after: `L11929-L11934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11929-L11934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11929-L11934) · [Before (L1403-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1403-L1405)

```diff
-           get keysDown() {
-             const rr = this.inputs.attached.keyboard;
-             return rr ? rr.keysDown : []
+           _releaseSiteAppElementPatches() {
+             let UU = !1;
+             return () => {
+               var oU;
+               UU || (UU = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (oU = this._restoreSiteAppElementPatches) || void 0 === oU || oU.call(this)))
+             }
```

#### 106. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1407-L1409` → after: `L11936-L11944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11936-L11944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11936-L11944) · [Before (L1407-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1407-L1409)

```diff
-           set keysDown(rr) {
-             const Lr = this.inputs.attached.keyboard;
-             Lr && (Lr.keysDown = rr)
+           _runWithPreparedSiteAppElements(UU) {
+             let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+             const yU = this._patchSiteAppElementInsertionMethods();
+             try {
+               const qU = UU(yU);
+               return oU && yU(), qU
+             } catch (UU) {
+               throw yU(), UU
+             }
```

#### 107. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1411-L1413` → after: `L11946-L11976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11946-L11976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11946-L11976) · [Before (L1411-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1411-L1413)

```diff
-           get keysLeft() {
-             const rr = this.inputs.attached.keyboard;
-             return rr ? rr.keysLeft : []
+           setupSiteApp(UU) {
+             const oU = this.apps[UU.id],
+               yU = () => {
+                 var yU;
+                 !oU.errored && this._bufferedInvocations.length && (rh.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${UU.id}`), this._bufferedInvocations.forEach((UU => this._runWithPreparedSiteAppElements((() => {
+                   var yU;
+                   return null === (yU = oU.processEvent) || void 0 === yU ? void 0 : yU.call(oU, UU)
+                 })))), oU.processedBuffer = !0), Object.values(this.apps).every((UU => UU.processedBuffer || UU.errored)) && (null === (yU = this._stopBuffering) || void 0 === yU || yU.call(this))
+               };
+             let qU = !1;
+             const RU = RU => {
+               oU.errored = !RU, oU.loaded = !0, rh.info(`Site app with id ${UU.id} ${RU?"loaded":"errored"}`), qU && yU()
+             };
+             try {
+               const {
+                 processEvent: yU
+ ... (15 more added lines; see GitHub link above)
```

#### 108. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1415-L1417` → after: `L11978-L11986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11978-L11986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11978-L11986) · [Before (L1415-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1415-L1417)

```diff
-           set keysLeft(rr) {
-             const Lr = this.inputs.attached.keyboard;
-             Lr && (Lr.keysLeft = rr)
+           _setupSiteApps() {
+             const UU = this.siteAppLoaders || [];
+             for (const oU of UU) this.apps[oU.id] = {
+               id: oU.id,
+               loaded: !1,
+               errored: !1,
+               processedBuffer: !1
+             };
+             for (const oU of UU) this.setupSiteApp(oU)
```

#### 109. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1419-L1421` → after: `L11988-L11998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R11988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L11988-L11998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L11988-L11998) · [Before (L1419-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1419-L1421)

```diff
-           get keysRight() {
-             const rr = this.inputs.attached.keyboard;
-             return rr ? rr.keysRight : []
+           _onCapturedEvent(UU) {
+             if (0 === Object.keys(this.apps).length) return;
+             const oU = this.globalsForEvent(UU);
+             for (const yU of Object.values(this.apps)) try {
+               this._runWithPreparedSiteAppElements((() => {
+                 var UU;
+                 return null === (UU = yU.processEvent) || void 0 === UU ? void 0 : UU.call(yU, oU)
+               }))
+             } catch (oU) {
+               rh.error(`Error while processing event ${UU.event} for site app ${yU.id}`, oU)
+             }
```

#### 110. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1423-L1425` → after: `L12000-L12016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12000-L12016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12000-L12016) · [Before (L1423-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1423-L1425)

```diff
-           set keysRight(rr) {
-             const Lr = this.inputs.attached.keyboard;
-             Lr && (Lr.keysRight = rr)
+           onRemoteConfig(UU) {
+             var oU, yU, qU;
+             if (null === (oU = this.siteAppLoaders) || void 0 === oU ? void 0 : oU.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (UU => this._onCapturedEvent(UU)))) : void rh.error('PostHog site apps are disabled. Enable the "opt_ … [truncated]
+             if (null === (yU = this._stopBuffering) || void 0 === yU || yU.call(this), !UU.ok) return;
+             const RU = UU.config;
+             if (null === (qU = RU.siteApps) || void 0 === qU ? void 0 : qU.length)
+               if (this.isEnabled)
+                 for (const {
+                     id: kU,
+                     url: MU
+                   }
+                   of RU.siteApps) {
+                   var DU, VU;
+                   Zy[`__$$ph_site_app_${kU}`] = this._instance, null === (DU = Zy.__PosthogExtensions__) || void 0 === DU || null === (VU = DU.loadSiteApp) || void 0 === VU || VU.call(DU, this._instance, MU, (UU => {
+                     if (UU) return rh.error(ah + kU, UU)
+                   }))
+ ... (1 more added lines; see GitHub link above)
```

#### 111. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1427-L1429` → after: `L12018-L12027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12018-L12027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12018-L12027) · [Before (L1427-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1427-L1429)

```diff
-           get wheelPrecision() {
-             const rr = this.inputs.attached.mousewheel;
-             return rr ? rr.wheelPrecision : 0
+         }
+       },
+       gP = {
+         tracingHeaders: class {
+           constructor(UU) {
+             this._instance = UU, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
+               const UU = this._syncHostnamesForPatch();
+               var oU, yU;
+               UU ? (Oy(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (oU = Zy.__PosthogExtensions__) || void 0 === oU || null === (oU = oU.tracingHeadersPatchFns) || void 0 === oU ? void 0 : oU._patchXHR(UU, (() => this._instance.get_distinct_id()), this._instance.s … [truncated]
+             }
```

#### 112. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1431-L1433` → after: `L12029-L12030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12029-L12030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12029-L12030) · [Before (L1431-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1431-L1433)

```diff
-           set wheelPrecision(rr) {
-             const Lr = this.inputs.attached.mousewheel;
-             Lr && (Lr.wheelPrecision = rr)
+           initialize() {
+             this.startIfEnabledOrStop()
```

#### 113. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1435-L1437` → after: `L12032-L12037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12032-L12037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12032-L12037) · [Before (L1435-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1435-L1437)

```diff
-           get zoomToMouseLocation() {
-             const rr = this.inputs.attached.mousewheel;
-             return !!rr && rr.zoomToMouseLocation
+           _loadScript(UU) {
+             var oU, yU, qU;
+             (null === (oU = Zy.__PosthogExtensions__) || void 0 === oU ? void 0 : oU.tracingHeadersPatchFns) ? UU(): null === (yU = Zy.__PosthogExtensions__) || void 0 === yU || null === (qU = yU.loadExternalDependency) || void 0 === qU || qU.call(yU, this._instance, "tracing-hea … [truncated]
+               if (oU) return Mh.error("failed to load script", oU);
+               UU()
+             }))
```

#### 114. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1439-L1441` → after: `L12039-L12041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12039-L12041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12039-L12041) · [Before (L1439-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1439-L1441)

```diff
-           set zoomToMouseLocation(rr) {
-             const Lr = this.inputs.attached.mousewheel;
-             Lr && (Lr.zoomToMouseLocation = rr)
+           _getConfiguredHostnames() {
+             var UU, oU;
+             return null !== (UU = null !== (oU = this._instance.config.tracing_headers) && void 0 !== oU ? oU : this._instance.config.addTracingHeaders) && void 0 !== UU ? UU : this._instance.config.__add_tracing_headers
```

#### 115. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1443-L1445` → after: `L12043-L12045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12043-L12045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12043-L12045) · [Before (L1443-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1443-L1445)

```diff
-           get wheelDeltaPercentage() {
-             const rr = this.inputs.attached.mousewheel;
-             return rr ? rr.wheelDeltaPercentage : 0
+           _syncHostnamesForPatch() {
+             const UU = this._getConfiguredHostnames();
+             return ly(UU) ? (ly(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...UU) : this._hostnamesForPatch = [...UU], UU.length > 0 ? this._hostnamesForPatch : void 0) : (ly(this._hostnamesForPatch) && this._hostnamesForPatch.spl … [truncated]
```

#### 116. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1447-L1449` → after: `L12047-L12049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12047-L12049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12047-L12049) · [Before (L1447-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1447-L1449)

```diff
-           set wheelDeltaPercentage(rr) {
-             const Lr = this.inputs.attached.mousewheel;
-             Lr && (Lr.wheelDeltaPercentage = rr)
+           _stopCapturing() {
+             var UU, oU;
+             null === (UU = this._restoreXHRPatch) || void 0 === UU || UU.call(this), null === (oU = this._restoreFetchPatch) || void 0 === oU || oU.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
```

#### 117. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1451-L1452` → after: `L12051-L12052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12051-L12052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12051-L12052) · [Before (L1451-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1451-L1452)

```diff
-           get _useCtrlForPanning() {
-             return this._useCtrlForPanningInternal
+           startIfEnabledOrStop() {
+             this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
```

#### 118. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1454-L1478` → after: `L12054-L12062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12054-L12062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12054-L12062) · [Before (L1454-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1454-L1478)

```diff
-           set _useCtrlForPanning(rr) {
-             this._useCtrlForPanningInternal = rr;
-             const Lr = this.movement.input,
-               tr = Lr.getEntry("keyboard", "pan", {
-                 modifiers: {
-                   ctrl: !0
-                 }
-               });
-             !rr && tr ? Lr.inputMap.splice(Lr.inputMap.indexOf(tr), 1) : rr && !tr && Lr.addEntry({
-               source: "keyboard",
-               modifiers: {
-                 ctrl: !0
-               },
-               interaction: "pan"
-             });
-             const pr = Lr.getEntry("pointer", "pan", {
- ... (9 more removed lines; see GitHub link above)
+         }
+       },
+       LP = eR({
+         surveys: class extends Yh {
+           constructor(UU) {
+             var oU;
+             super(new Nh(UU), (oU = UU, {
+               get projectToken() {
+                 return oU.config.token
```

#### 119. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1480-L1481` → after: `L12064-L12065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12064-L12065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12064-L12065) · [Before (L1480-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1480-L1481)

```diff
-               interaction: "pan"
-             })
+               kv: new xh(oU)
+             })), this._instance = UU
```

#### 120. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1483-L1484` → after: `L12067-L12083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12067-L12083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12067-L12083) · [Before (L1483-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1483-L1484)

```diff
-           get _panningMouseButton() {
-             return this._panningMouseButtonInternal
+           _sendSurveysRequest(UU, oU) {
+             const yU = oU.query ? Gn(UU, oU.query) : UU;
+             return new Promise((UU => {
+               var qU;
+               this._instance._send_request({
+                 method: oU.method,
+                 url: this._instance.requestRouter.endpointFor(null !== (qU = oU.target) && void 0 !== qU ? qU : "api", yU),
+                 data: oU.body,
+                 headers: oU.headers,
+                 timeout: oU.timeoutMs,
+                 fireCallbackOnDrop: !0,
+                 transport: oU.transport,
+                 compression: oU.compression,
+                 timestampMode: oU.sentAt,
+                 callback: UU
+               })
+ ... (1 more added lines; see GitHub link above)
```

#### 121. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1486-L1491` → after: `L12085-L12097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12085-L12097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12085-L12097) · [Before (L1486-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1486-L1491)

```diff
-           set _panningMouseButton(rr) {
-             this._panningMouseButtonInternal = rr;
-             const Lr = this.movement.input.getEntry("pointer", "pan", {
-               modifiers: {}
-             });
-             Lr && (Lr.button = rr)
+         }
+       }, bP),
+       IP = {
+         toolbar: class {
+           constructor(UU) {
+             this.instance = UU
+           }
+           _setToolbarState(UU) {
+             Zy.ph_toolbar_state = UU
+           }
+           _getToolbarState() {
+             var UU;
+             return null !== (UU = Zy.ph_toolbar_state) && void 0 !== UU ? UU : 0
```

#### 122. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1493-L1494` → after: `L12099-L12100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12099-L12100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12099-L12100) · [Before (L1493-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1493-L1494)

```diff
-           get isInterpolating() {
-             return this._isInterpolating
+           initialize() {
+             return this.maybeLoadToolbar()
```

#### 123. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1496-L1605` → after: `L12102-L12115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12102-L12115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12102-L12115) · [Before (L1496-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1496-L1605)

```diff
-           get bouncingBehavior() {
-             return this._bouncingBehavior
-           }
-           get useBouncingBehavior() {
-             return null != this._bouncingBehavior
-           }
-           set useBouncingBehavior(rr) {
-             rr !== this.useBouncingBehavior && (rr ? (this._bouncingBehavior = new er, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
-           }
-           get framingBehavior() {
-             return this._framingBehavior
-           }
-           get useFramingBehavior() {
-             return null != this._framingBehavior
-           }
-           set useFramingBehavior(rr) {
- ... (94 more removed lines; see GitHub link above)
+           maybeLoadToolbar() {
+             let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
+               oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
+               yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
+             var qU, RU;
+             if (cV(this.instance.config)) return !1;
+             if (!io || !oy) return !1;
+             UU = null !== (qU = UU) && void 0 !== qU ? qU : io.location, yU = null !== (RU = yU) && void 0 !== RU ? RU : io.history;
+             try {
+               if (!oU) {
+                 try {
+                   io.localStorage.setItem("test", "test"), io.localStorage.removeItem("test")
+                 } catch (UU) {
+                   return !1
```

#### 124. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1607` → after: `L12117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12117) · [Before (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1607)

```diff
-                 this.dN.addInPlace(this._transformedDirection)
+                 oU = null == io ? void 0 : io.localStorage
```

#### 125. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1610-L1649` → after: `L12127-L12152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12127-L12152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12127-L12152) · [Before (L1610-L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1610-L1649)

```diff
-           _checkInputs() {
-             if (this._collisionTriggered) return;
-             this.inputs.checkInputs();
-             let rr = !1;
-             this.movement.computeCurrentFrameDeltas();
-             const Lr = this.movement.rotationDeltaCurrentFrame,
-               tr = this.movement.zoomDeltaCurrentFrame,
-               pr = this.movement.panDeltaCurrentFrame;
-             if (0 === Lr.x && 0 === Lr.y && 0 === tr && 0 === pr.x && 0 === pr.y || (rr = !0, 0 === Lr.x && 0 === Lr.y && 0 === tr || this._applyRotationAndZoomDelta(Lr.x, Lr.y, tr), 0 === pr.x && 0 === pr.y || this._applyPanDelta(pr.x, pr.y)), 0 === this._inertialAlphaOffset &&  … [truncated]
-               this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
-               const Lr = this._panningEpsilon;
-               Math.abs(this.inertialPanningX) < Lr && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < Lr && (this.inertialPanningY = 0), rr = !0
-             }
-             if (rr) this.stopInterpolation();
-             else if (this._isInterpolating) {
-               let rr = !1;
- ... (24 more removed lines; see GitHub link above)
+           _callLoadToolbar(UU) {
+             const oU = Zy.ph_load_toolbar || Zy.ph_load_editor;
+             !Qy(oU) && sy(oU) ? oU(UU, this.instance) : th.warn("No toolbar load function found")
+           }
+           loadToolbar(UU) {
+             const oU = !!(null == oy ? void 0 : oy.getElementById("__POSTHOG_TOOLBAR__"));
+             if (!io || oU) return !1;
+             const yU = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
+               qU = eR(eR({
+                 token: this.instance.config.token
+               }, UU), {}, {
+                 apiURL: this.instance.requestRouter.endpointFor("ui")
+               }, yU ? {
+                 instrument: !1
+               } : {});
+             if (io.localStorage.setItem(vh, JSON.stringify(eR(eR({}, qU), {}, {
+ ... (10 more added lines; see GitHub link above)
```

#### 126. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1651` → after: `L12154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12154) · [Before (L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1651)

```diff
-             this._checkLimits(), super._checkInputs()
+             return !0
```

#### 127. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1653-L1654` → after: `L12156-L12157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12156-L12157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12156-L12157) · [Before (L1653-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1653-L1654)

```diff
-           _checkLimits() {
-             null === this.lowerBetaLimit || void 0 === this.lowerBetaLimit ? this.allowUpsideDown && this.beta > Math.PI && (this.beta = this.beta - 2 * Math.PI) : this.beta < this.lowerBetaLimit && (this.beta = this.lowerBetaLimit), null === this.upperBetaLimit || void 0 === thi … [truncated]
+           _loadEditor(UU) {
+             return this.loadToolbar(UU)
```

#### 128. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1656-L1696` → after: `L12159-L12207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12159-L12207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12159-L12207) · [Before (L1656-L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1656-L1696)

```diff
-           rebuildAnglesAndRadius() {
-             this._position.subtractToRef(this._getTargetPosition(), this._computationVector), 0 === this._upVector.x && 1 === this._upVector.y && 0 === this._upVector.z || Cr.r.TransformCoordinatesToRef(this._computationVector, this._upToYMatrix, this._computationVector), this.ra … [truncated]
-             const rr = this.alpha;
-             var Lr, tr;
-             this.alpha = function(rr) {
-               let Lr = Math.PI / 2;
-               return 0 === rr.x && 0 === rr.z || (Lr = Math.acos(rr.x / Math.sqrt(Math.pow(rr.x, 2) + Math.pow(rr.z, 2)))), rr.z < 0 && (Lr = 2 * Math.PI - Lr), Lr
-             }(this._computationVector), this.beta = (Lr = this._computationVector.y, tr = this.radius, Math.acos(Lr / tr));
-             const pr = Math.round((rr - this.alpha) / (2 * Math.PI));
-             this.alpha += 2 * pr * Math.PI, this._checkLimits()
-           }
-           setPosition(rr) {
-             this._position.equals(rr) || (this._position.gJ(rr), this.rebuildAnglesAndRadius())
-           }
-           setTarget(rr) {
-             let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
- ... (25 more removed lines; see GitHub link above)
+           maybeLoadEditor() {
+             let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
+               oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
+               yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
+             return this.maybeLoadToolbar(UU, oU, yU)
+           }
+         }
+       },
+       BP = eR({
+         experiments: class UU {
+           get _config() {
+             return this._instance.config
+           }
+           constructor(oU) {
+             var yU = this;
+             this._instance = oU, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
+ ... (33 more added lines; see GitHub link above)
```

#### 129. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1700-L1767` → after: `L12210-L12218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12210-L12218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12210-L12218) · [Before (L1700-L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1700-L1767)

```diff
-           zoomOn(rr) {
-             let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-             rr = rr || this.rM().meshes;
-             const tr = Sr.c.MinMax(rr);
-             let pr = this._calculateLowerRadiusFromModelBoundingSphere(tr.min, tr.max);
-             if (pr = Math.max(Math.min(pr, this.upperRadiusLimit || Number.MAX_VALUE), this.lowerRadiusLimit || 0), this.radius = pr * this.zoomOnFactor, this.mode === vr.d.ORTHOGRAPHIC_CAMERA) {
-               const rr = this.rM().zB().getAspectRatio(this),
-                 Lr = pr * this.zoomOnFactor / 2;
-               this.orthoLeft = -Lr * rr, this.orthoRight = Lr * rr, this.orthoBottom = -Lr, this.orthoTop = Lr
-             }
-             this.focusOn({
-               min: tr.min,
-               max: tr.max,
-               distance: pr
-             }, Lr)
-           }
- ... (52 more removed lines; see GitHub link above)
+           previewWebExperiment() {
+             const oU = UU.getWindowLocation();
+             if (null == oU ? void 0 : oU.search) {
+               const yU = IM(null == oU ? void 0 : oU.search, "__experiment_id"),
+                 qU = IM(null == oU ? void 0 : oU.search, "__experiment_variant");
+               yU && qU && (UU._logInfo(`previewing web experiments ${yU} && ${qU}`), this.getWebExperiments((UU => {
+                 this._showPreviewWebExperiment(parseInt(yU), qU, UU)
+               }), !1, !0))
+             }
```

#### 130. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L1769-L2044` → after: `L12220-L12282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12220-L12282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12220-L12282) · [Before (L1769-L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L1769-L2044)

```diff
-           dispose() {
-             this.inputs.clear(), super.dispose()
-           }
-           getClassName() {
-             return "ArcRotateCamera"
-           }
-         }, (() => {
-           const Kr = "function" === typeof Symbol && Symbol.metadata ? Object.create(hr[Symbol.metadata] ?? null) : void 0;
-           Lr = [(0, sr.T)()], tr = [(0, sr.T)()], kr = [(0, sr.T)()], Rr = [(0, sr.T)()], Nr = [(0, sr.P)("target")], Br = [(0, sr.B)("targetHost")], ar = [(0, sr.T)()], xr = [(0, sr.T)()], gr = [(0, sr.T)()], cr = [(0, sr.T)()], lr = [(0, sr.T)()], fr = [(0, sr.T)()], ur = [(0,  … [truncated]
-             kind: "getter",
-             name: "inertialAlphaOffset",
-             static: !1,
-             private: !1,
-             access: {
-               has: rr => "inertialAlphaOffset" in rr,
-               get: rr => rr.inertialAlphaOffset
- ... (260 more removed lines; see GitHub link above)
+           loadIfEnabled() {
+             this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
+           }
+           getWebExperiments(UU, oU, yU) {
+             if (this._config.disable_web_experiments && !yU) return UU([]);
+             const qU = this._instance.get_property("$web_experiments");
+             if (qU && !oU) return UU(qU);
+             this._instance._send_request({
+               url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
+               method: "GET",
+               timestampMode: "query",
+               callback: oU => UU(200 === oU.statusCode && oU.json && oU.json.experiments || [])
+             })
+           }
+           _showPreviewWebExperiment(oU, yU, qU) {
+             const RU = qU.filter((UU => UU.id === oU));
+ ... (47 more added lines; see GitHub link above)
```

#### 131. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L2046-L2057` → after: `L12284-L12429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12284-L12429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12284-L12429) · [Before (L2046-L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L2046-L2057)

```diff
-             },
-             metadata: Kr
-           }, HL, EL), (0, pr.h)(null, null, Jr, {
-             kind: "field",
-             name: "panningOriginTarget",
-             static: !1,
-             private: !1,
-             access: {
-               has: rr => "panningOriginTarget" in rr,
-               get: rr => rr.panningOriginTarget,
-               set: (rr, Lr) => {
-                 rr.panningOriginTarget = Lr
+             })) : UU._logInfo("Control variants leave the page unmodified.")
+           }
+           _is_bot() {
+             return Uy && this._instance ? oT(Uy, this._config.custom_blocked_useragents) : void 0
+           }
+         }
+       }, bP),
+       jP = {
+         conversations: class {
+           constructor(UU) {
+             this._instance = UU, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
+           }
+           initialize() {
+             this.loadIfEnabled()
+           }
+           onRemoteConfig(UU) {
+ ... (130 more added lines; see GitHub link above)
```

#### 132. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L2059-L2070` → after: `L12431-L12441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12431-L12441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12431-L12441) · [Before (L2059-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L2059-L2070)

```diff
-             },
-             metadata: Kr
-           }, YL, FL), (0, pr.h)(null, null, Ar, {
-             kind: "field",
-             name: "zoomOnFactor",
-             static: !1,
-             private: !1,
-             access: {
-               has: rr => "zoomOnFactor" in rr,
-               get: rr => rr.zoomOnFactor,
-               set: (rr, Lr) => {
-                 rr.zoomOnFactor = Lr
+             }, (() => function(UU) {
+               var oU;
+               const yU = {};
+               if (yU.distinctId = UU.get_distinct_id(), UU.sessionManager) {
+                 const {
+                   sessionId: oU,
+                   windowId: qU,
+                   sessionStartTimestamp: RU,
+                   lastActivityTimestamp: DU
+                 } = UU.sessionManager.checkAndGetSessionAndWindowId(!0);
+                 yU.sessionId = oU, yU.windowId = qU, Qy(RU) || (yU.sessionStartTimestamp = RU), Qy(DU) || (yU.lastActivityTimestamp = DU)
```

#### 133. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L2072-L2083` → after: `L12443-L12445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12443-L12445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12443-L12445) · [Before (L2072-L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L2072-L2083)

```diff
-             },
-             metadata: Kr
-           }, iL, nL), (0, pr.h)(null, null, dr, {
-             kind: "field",
-             name: "targetScreenOffset",
-             static: !1,
-             private: !1,
-             access: {
-               has: rr => "targetScreenOffset" in rr,
-               get: rr => rr.targetScreenOffset,
-               set: (rr, Lr) => {
-                 rr.targetScreenOffset = Lr
+               if ((null == Zy || null === (oU = Zy.location) || void 0 === oU ? void 0 : oU.href) && (yU.currentUrl = UU.config.disable_capture_url_hashes ? hR(Zy.location.href) : Zy.location.href), UU.featureFlags) {
+                 const oU = UU.featureFlags.getFlags();
+                 oU && oU.length > 0 && (yU.activeFeatureFlags = oU)
```

#### 134. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L2085-L2096` → after: `L12447-L12496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12447-L12496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12447-L12496) · [Before (L2085-L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L2085-L2096)

```diff
-             },
-             metadata: Kr
-           }, DL, TL), (0, pr.h)(null, null, Ir, {
-             kind: "field",
-             name: "allowUpsideDown",
-             static: !1,
-             private: !1,
-             access: {
-               has: rr => "allowUpsideDown" in rr,
-               get: rr => rr.allowUpsideDown,
-               set: (rr, Lr) => {
-                 rr.allowUpsideDown = Lr
+               return yU
+             }(UU))), this._instance = UU, this.name = aT, this._listenForReconnect()
+           }
+           get _isRequestReady() {
+             return this._instance.__loaded
+           }
+           _getConsoleLoader() {
+             const UU = gV("[logs]"),
+               oU = null == Zy ? void 0 : Zy.__PosthogExtensions__;
+             if (!oU) return void UU.error("PostHog Extensions not found.");
+             const yU = oU.loadExternalDependency;
+             if (yU) return UU => {
+               yU(this._instance, "logs", (yU => {
+                 const qU = oU.logs;
+                 UU(yU, (null == qU ? void 0 : qU.initializeLogs) ? {
+                   initialize: UU => qU.initializeLogs(UU),
+ ... (34 more added lines; see GitHub link above)
```

#### 135. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L2098-L2109` → after: `L12498-L12514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12498-L12514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12498-L12514) · [Before (L2098-L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L2098-L2109)

```diff
-             },
-             metadata: Kr
-           }, JL, WL), (0, pr.h)(null, null, Xr, {
-             kind: "field",
-             name: "useInputToRestoreState",
-             static: !1,
-             private: !1,
-             access: {
-               has: rr => "useInputToRestoreState" in rr,
-               get: rr => rr.useInputToRestoreState,
-               set: (rr, Lr) => {
-                 rr.useInputToRestoreState = Lr
+             })(this._instance) : !oU && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
+           }
+           _getCore() {
+             var UU;
+             const oU = null === (UU = this._instance) || void 0 === UU || null === (UU = UU.config) || void 0 === UU ? void 0 : UU.metrics;
+             var yU;
+             return this._core && this._resolvedFrom === oU || (null === (yU = this._core) || void 0 === yU || yU.reset(), this._resolvedFrom = oU, this._core = new zV(this._createHost(), function(UU) {
+               var oU, yU, qU, RU, DU;
+               const VU = null == UU ? void 0 : UU.resourceAttributes;
+               return {
+                 serviceName: null !== (oU = null == VU ? void 0 : VU["service.name"]) && void 0 !== oU ? oU : null == UU ? void 0 : UU.serviceName,
+                 serviceVersion: null !== (yU = null == VU ? void 0 : VU["service.version"]) && void 0 !== yU ? yU : null == UU ? void 0 : UU.serviceVersion,
+                 environment: null !== (qU = null == VU ? void 0 : VU["deployment.environment"]) && void 0 !== qU ? qU : null == UU ? void 0 : UU.environment,
+                 resourceAttributes: VU,
+                 beforeSend: null == UU ? void 0 : UU.beforeSend,
+                 flushIntervalMs: null !== (RU = null == UU ? void 0 : UU.flushIntervalMs) && void 0 !== RU ? RU : 1e4,
+ ... (1 more added lines; see GitHub link above)
```

#### 136. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L2111-L2122` → after: `L12516-L12637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12516-L12637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12516-L12637) · [Before (L2111-L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L2111-L2122)

```diff
-             },
-             metadata: Kr
-           }, PL, oL), (0, pr.h)(null, null, Mr, {
-             kind: "field",
-             name: "restoreStateInterpolationFactor",
-             static: !1,
-             private: !1,
-             access: {
-               has: rr => "restoreStateInterpolationFactor" in rr,
-               get: rr => rr.restoreStateInterpolationFactor,
-               set: (rr, Lr) => {
-                 rr.restoreStateInterpolationFactor = Lr
+             }(oU), this._logger)), this._core
+           }
+           count(UU) {
+             let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+               yU = arguments.length > 2 ? arguments[2] : void 0;
+             this._getCore().count(UU, oU, yU)
+           }
+           gauge(UU, oU, yU) {
+             this._getCore().gauge(UU, oU, yU)
+           }
+           histogram(UU, oU, yU) {
+             this._getCore().histogram(UU, oU, yU)
+           }
+           flush(UU) {
+             if (!this._core) return Promise.resolve();
+             if (UU) {
+ ... (106 more added lines; see GitHub link above)
```

#### 137. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L2124-L2207` → after: `L12639-L12736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12639-L12736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12639-L12736) · [Before (L2124-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L2124-L2207)

```diff
-             },
-             metadata: Kr
-           }, OL, AL), Kr && Object.defineProperty(rr, Symbol.metadata, {
-             enumerable: !0,
-             configurable: !0,
-             writable: !0,
-             value: Kr
-           })
-         })(), rr
-       })(),
-       Ar = !1;
-     Ar || (Ar = !0, kr.d.AddNodeConstructor("ArcRotateCamera", ((rr, Lr) => () => new Or(rr, 0, 0, 1, Cr.r.Zero(), Lr))), (0, Tr.h)("BABYLON.ArcRotateCamera", Or))
-   },
-   43027: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => pr.c
- ... (68 more removed lines; see GitHub link above)
+             })), UU.registerTool !== qU && (aP.set(UU, yU), this._isPatched = !0)
+           }
+           _wrapTool(UU, oU) {
+             if (!UU || !sy(UU.execute)) return UU;
+             const yU = UU.execute,
+               qU = this,
+               {
+                 tool: RU,
+                 injected: DU
+               } = function(UU, oU) {
+                 const yU = {
+                     intent: !1,
+                     model: !1
+                   },
+                   qU = UU.inputSchema;
+                 if (! function(UU) {
+ ... (82 more added lines; see GitHub link above)
```

#### 138. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L2209-L2220` → after: `L12738-L12764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12738-L12764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12738-L12764) · [Before (L2209-L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L2209-L2220)

```diff
-             },
-             metadata: Kr
-           }, Sr, Rr), (0, pr.h)(null, null, tr, {
-             kind: "field",
-             name: "direction",
-             static: !1,
-             private: !1,
-             access: {
-               has: rr => "direction" in rr,
-               get: rr => rr.direction,
-               set: (rr, Lr) => {
-                 rr.direction = Lr
+             }), RU
+           }
+           _captureToolCall(UU, oU, yU, qU, RU) {
+             const DU = Date.now() - yU.getTime();
+             for (const VU of UU.instances) {
+               const kU = GP(VU.config.capture_webmcp);
+               if (kU) try {
+                 VU.capture("$mcp_tool_call", eR(eR({
+                   $mcp_source: "posthog_mcp_analytics",
+                   $mcp_interface: "webmcp",
+                   $mcp_tool_name: oU.name,
+                   $mcp_resource_name: oU.name,
+                   $mcp_tool_description: oU.description,
+                   $mcp_server_name: null == yy ? void 0 : yy.hostname,
+                   $mcp_duration_ms: DU,
+                   $mcp_is_error: qU
+ ... (11 more added lines; see GitHub link above)
```

#### 139. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L2222-L2236` → after: `L12766-L12783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R12766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L12766-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/309.js#L12766-L12783) · [Before (L2222-L2236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/309.js#L2222-L2236)

```diff
-             },
-             metadata: Kr
-           }, Nr, yr), Kr && Object.defineProperty(rr, Symbol.metadata, {
-             enumerable: !0,
-             configurable: !0,
-             writable: !0,
-             value: Kr
-           })
-         })(), rr
-       })(),
-       Nr = !1;
- 
-     function yr() {
-       Nr || (Nr = !0, kr.d.AddNodeConstructor("Light_Type_3", ((rr, Lr) => () => new Rr(rr, Kr.r.Zero(), Lr))), (0, Sr.h)("BABYLON.HemisphericLight", Rr))
-     }
+             }
+           }
+         }
+       };
+     WT.__defaultExtensionClasses = eR({}, eR(eR(eR(eR(eR(eR(eR(eR(eR(eR(eR(eR(eR(eR({}, bP), xP), NP), zP), vP), tP), LP), gP), IP), BP), jP), SP), dP), uP));
+     const XP = function() {
+       DU.SDK_DIST_CHANNEL = "npm";
+       const UU = YT[jT] = new WT;
+       return function() {
+         function UU() {
+           UU.done || (UU.done = !0, In = !1, IV(YT, (function(UU) {
+             UU._dom_loaded()
+           })))
+         }(null == oy ? void 0 : oy.addEventListener) ? "complete" === oy.readyState ? UU() : WV(oy, "DOMContentLoaded", UU, {
+           capture: !1
+         }): io && tV.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/310.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/310.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d)

#### 1. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/310.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/310.js#L4-L6)

```diff
-   43175: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => sr
+   43200: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       playDocsSound: () => MU
```

#### 2. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L8` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/310.js#L8-L12) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/310.js#L8)

```diff
-     var pr = tr(42787);
+     var qU = yU(6353),
+       RU = yU(39243),
+       DU = yU(1449),
+       VU = yU(39252);
+     const kU = new Map;
```

#### 3. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L10-L653` → after: `L14-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L14-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/310.js#L14-L48) · [Before (L10-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/310.js#L10-L653)

```diff
-     function sr(rr) {
-       return class extends rr {
-         constructor() {
-           super(...arguments);
-           const rr = new.target;
-           if (!rr[Symbol.metadata]) {
-             const Lr = Object.getPrototypeOf(rr)?.[Symbol.metadata];
-             rr[Symbol.metadata] = Lr ? Object.create(Lr) : {}
-           }
-           const Lr = (0, pr.d)(rr[Symbol.metadata]);
-           Lr._imageProcessingConfiguration || (Lr._imageProcessingConfiguration = {
-             type: 9,
-             sourceName: void 0
-           })
-         }
-         get imageProcessingConfiguration() {
- ... (628 more removed lines; see GitHub link above)
+     function MU(UU, oU, yU, MU, ZU) {
+       let nU, TU = 0;
+       if (oU) nU = new qU.Howl({
+         src: [`${DU.clientSideServerUrls.staticUrl}/sounds/music/${UU}.mp3`],
+         html5: !0,
+         volume: yU
+       });
+       else {
+         const oU = (0, RU.v)(UU);
+         TU = oU.ms / 1e3, nU = kU.get(UU), nU || (nU = new qU.Howl({
+           src: [...oU.src],
+           volume: 1
+         }), kU.set(UU, nU))
+       }
+       const hU = oU ? nU.play() : nU.play(VU.b);
+       nU.volume(yU, hU), MU > 0 && nU.seek(MU, hU);
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L655-L992` → after: `L50-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L50-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/310.js#L50-L71) · [Before (L655-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/310.js#L655-L992)

```diff
-         for (const pr of this._plugins) pr.collectDefines(tr), this._collectPointNames("vertex", pr.getCustomCode("vertex", this._material.shaderLanguage)), this._collectPointNames("fragment", pr.getCustomCode("fragment", this._material.shaderLanguage));
-         return this._defineNamesFromPlugins = tr, !0
-       }
-       _activatePlugin(rr) {
-         -1 === this._activePlugins.indexOf(rr) && (this._activePlugins.push(rr), this._activePlugins.sort(((rr, Lr) => rr.priority - Lr.priority)), this._material._callbackPluginEventIsReadyForSubMesh = this._handlePluginEventIsReadyForSubMesh.bind(this), this._material._callback … [truncated]
-       }
-       getPlugin(rr) {
-         for (let Lr = 0; Lr < this._plugins.length; ++Lr)
-           if (this._plugins[Lr].name === rr) return this._plugins[Lr];
-         return null
-       }
-       _handlePluginEventIsReadyForSubMesh(rr) {
-         let Lr = !0;
-         for (const tr of this._activePlugins) Lr = Lr && tr.isReadyForSubMesh(rr.defines, this._scene, this._engine, rr.subMesh);
-         rr.isReadyForSubMesh = Lr
-       }
- ... (322 more removed lines; see GitHub link above)
+       return nU.on("play", CU, hU), nU.once("end", wU, hU), nU.once("loaderror", FU), nU.once("playerror", KU, hU), {
+         pause: () => {
+           nU.pause(hU)
+         },
+         resume: () => {
+           nU.play(hU)
+         },
+         seek: UU => {
+           const oU = PU(),
+             yU = Math.max(UU, 0);
+           nU.seek(oU > 0 ? Math.min(yU, oU) : yU, hU)
+         },
+         SF: () => {
+           const UU = nU.seek(hU);
+           return "number" === typeof UU ? Math.max(0, UU) : 0
+         },
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/311.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/311.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab)

#### 1. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/311.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/311.js#L4-L6)

```diff
-   43086: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => pr
+   43212: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => XU
```

#### 2. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L8-L1766` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/311.js#L8-L33) · [Before (L8-L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/311.js#L8-L1766)

```diff
-     class pr {
-       constructor(rr, Lr, tr) {
-         this.bu = rr, this.bv = Lr, this.distance = tr, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
-       }
-     }
-   },
-   43100: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Cr
-     });
-     var pr = tr(39296),
-       sr = tr(39282),
-       Kr = tr(39287);
-     class Cr {
-       constructor(rr, Lr, tr) {
-         this.vectors = (0, pr.d)(8, sr.r.Zero), this.center = sr.r.Zero(), this.centerWorld = sr.r.Zero(), this.extendSize = sr.r.Zero(), this.extendSizeWorld = sr.r.Zero(), this.directions = (0, pr.d)(3, sr.r.Zero), this.vectorsWorld = (0, pr.d)(8, sr.r.Zero), this.minimumWorld  … [truncated]
- ... (1743 more removed lines; see GitHub link above)
+     yU(7922);
+     var qU = yU(68),
+       RU = yU(43215),
+       DU = yU(43468),
+       VU = yU(43575),
+       kU = yU(43623),
+       MU = yU(43636),
+       ZU = yU(40080),
+       nU = yU(39972),
+       TU = yU(43776),
+       hU = yU(43829),
+       PU = (yU(43862), yU(1477)),
+       pU = yU(224),
+       mU = yU(1440),
+       CU = yU(21),
+       wU = yU(4404),
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L1768-L1801` → after: `L35-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L35-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/311.js#L35-L66) · [Before (L1768-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/311.js#L1768-L1801)

```diff
-         NUM_MORPH_INFLUENCERS: 0,
-         NORMAL: !1,
-         TANGENT: !1,
-         UV: !1,
-         UV2: !1,
-         COLOR: !1
-       };
- 
-     function Nr(rr, Lr, tr) {
-       let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       tr && rr.fogEnabled && (!Lr || Lr.applyFog) && 0 !== rr.fogMode && (tr.setFloat4("vFogInfos", rr.fogMode, rr.fogStart, rr.fogEnd, rr.fogDensity), pr ? (rr.fogColor.toLinearSpaceToRef(Sr, rr.zB().useExactSrgbConversions), tr.setColor3("vFogColor", Sr)) : tr.setColor3("vFogCo … [truncated]
-     }
- 
-     function yr(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr) {
-       const Nr = rr.numMaxInfluencers || rr.numInfluencers;
-       return Nr <= 0 ? 0 : (Lr.push("#define MORPHTARGETS"), rr.hasPositions && Lr.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), rr.hasNormals && Lr.push("#define MORPHTARGETTEXTURE_HASNORMALS"), rr.hasTangents && Lr.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), rr.hasUVs && … [truncated]
- ... (18 more removed lines; see GitHub link above)
+         ArrowLeft: -1,
+         ArrowRight: 1
+       },
+       QU = "ArrowUp",
+       AU = new Set([...Object.keys(YU), QU, "ArrowDown"]),
+       HU = 32,
+       bU = 1,
+       xU = 10,
+       NU = "F4",
+       zU = "Period",
+       vU = Math.PI / 2 - .001,
+       tU = Math.PI / 6,
+       gU = Math.PI / 6,
+       LU = 1.08,
+       IU = [{
+         name: "X",
+ ... (16 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L1804-L1805` → after: `L69-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L69-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/311.js#L69-L447) · [Before (L1804-L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/311.js#L1804-L1805)

```diff
-       let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       rr.push("world0"), rr.push("world1"), rr.push("world2"), rr.push("world3"), Lr && (rr.push("previousWorld0"), rr.push("previousWorld1"), rr.push("previousWorld2"), rr.push("previousWorld3"))
+       let {
+         heatmap: oU,
+         scale: yU,
+         fullyOpaqueFrom: bU,
+         bounds: tU,
+         fitBounds: gU,
+         schematic: LU,
+         controls: IU,
+         onStepTime: BU,
+         onShowAllTime: jU,
+         onTogglePlaying: SU,
+         getReadout: uU = null
+       } = UU;
+       const {
+         t: XU
+       } = (0, mU.J)(), {
+ ... (363 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L1808-L1810` → after: `L450-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L450-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/311.js#L450-L556) · [Before (L1808-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/311.js#L1808-L1810)

```diff
-     function ar(rr, Lr) {
-       const tr = rr.morphTargetManager;
-       rr && tr && Lr.setFloatArray("morphTargetInfluences", tr.influences)
+     function EU(UU) {
+       let {
+         heading: oU,
+         pitch: yU,
+         onViewFrom: RU,
+         onTurn: DU,
+         onFlip: VU
+       } = UU;
+       const {
+         t: kU
+       } = (0, mU.J)(), MU = (0, qU.useRef)(null), ZU = Uo({
+         heading: oU,
+         pitch: yU
+       }), nU = oo(oU), TU = Zo(ZU, nU), hU = BU + jU + 2, PU = IU.flatMap((UU => [1, -1].map((oU => {
+         const yU = ko(UU.direction, oU);
+         return {
+ ... (91 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L1813-L1814` → after: `L559-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L559-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/311.js#L559-L582) · [Before (L1813-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/311.js#L1813-L1814)

```diff
-     function er(rr, Lr) {
-       Lr.bindToEffect(rr, "Scene")
+     function WU(UU) {
+       var oU, yU, qU;
+       const {
+         chunkGridOrigin: RU,
+         camera: DU
+       } = UU;
+       if (null === RU) return;
+       const VU = [DU.position.x, DU.position.y, DU.position.z],
+         kU = [0, 2].map((UU => Math.floor((VU[UU] + RU[UU]) / pU.f.rT))),
+         MU = UU.chunkGridCentre;
+       if (null !== MU && MU.every(((UU, oU) => UU === kU[oU]))) return;
+       const TU = null === (oU = null === (yU = UU.chunkGrid) || void 0 === yU ? void 0 : yU.isVisible) || void 0 === oU || oU;
+       null === (qU = UU.chunkGrid) || void 0 === qU || qU.dispose();
+       const [PU, mU] = [0, 2].map(((UU, oU) => {
+         const yU = [];
+         for (let qU = kU[oU] - xU; qU <= kU[oU] + xU + 1; qU++) yU.push(qU * pU.f.rT - RU[UU]);
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L1818-L1880` → after: `L586-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L586-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/311.js#L586-L590) · [Before (L1818-L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/311.js#L1818-L1880)

```diff
-       let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-         Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         Cr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         kr = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         Sr = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         Rr = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         Nr = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
-         yr = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
-       if (rr.texturesEnabled && sr && br.b.ReflectionTextureEnabled) {
-         if (tr.Ctr("reflectionMatrix", sr.getReflectionTextureMatrix()), tr.updateFloat2("vReflectionInfos", sr.level * rr.iblIntensity, yr), kr && sr.boundingBoxSize) {
-           const rr = sr;
-           tr.updateVector3("vReflectionPosition", rr.boundingBoxPosition), tr.updateVector3("vReflectionSize", rr.boundingBoxSize)
-         }
-         if (Kr) {
-           const rr = sr.getSize().width;
-           tr.updateFloat2("vReflectionFilteringInfo", rr, Math.log2(rr))
- ... (47 more removed lines; see GitHub link above)
+       UU.hqU("matrix", function(UU, oU) {
+         const yU = new Float32Array(16 * oU);
+         for (let qU = 0; qU < oU; qU++) {
+           const oU = 16 * qU;
+           yU[oU] = 1, yU[oU + 5] = 1, yU[oU + 10] = 1, yU[oU + 12] = UU[3 * qU], yU[oU + 13] = UU[3 * qU + 1], yU[oU + 14] = UU[3 * qU + 2], yU[oU + 15] = 1
```

#### 8. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L1882-L1901` → after: `L592-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/311.js#L592-L593) · [Before (L1882-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/311.js#L1882-L1901)

```diff
-       }
-     }
- 
-     function cr(rr, Lr, tr, pr, sr) {
-       let Kr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-       rr._bindLight(Lr, tr, pr, sr, Kr)
-     }
-     const lr = 4,
-       fr = new WeakMap;
- 
-     function ur(rr, Lr, tr, pr) {
-       let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
-       const Kr = Math.min(Lr.lightSources.length, sr);
-       for (let Cr = 0; Cr < Kr; Cr++) {
-         cr(Lr.lightSources[Cr], Cr, rr, tr, "boolean" === typeof pr ? pr : pr.SPECULARTERM, Lr.receiveShadows)
-       }
- ... (4 more removed lines; see GitHub link above)
+         return yU
+       }(oU, qU), 16, !0), UU.hqU("color", yU, 4, !0), UU.isVisible = qU > 0
```

#### 9. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L1904-L1905` → after: `L596-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L596-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/311.js#L596-L616) · [Before (L1904-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/311.js#L1904-L1905)

```diff
-     function Er(rr, Lr) {
-       (Lr.INSTANCES || Lr.THIN_INSTANCES) && Br(rr, !!Lr.PREPASS_VELOCITY), Lr.INSTANCESCOLOR && rr.push("instanceColor")
+     function iU(UU) {
+       const {
+         camera: oU,
+         translucent: yU
+       } = UU, qU = [oU.position.x, oU.position.y, oU.position.z], RU = UU.translucentSortedFrom;
+       if (null !== RU && Math.hypot(qU[0] - RU[0], qU[1] - RU[1], qU[2] - RU[2]) < bU) return;
+       UU.translucentSortedFrom = qU;
+       const DU = new Float64Array(yU.count),
+         VU = new Uint32Array(yU.count);
+       for (let ZU = 0; ZU < yU.count; ZU++) {
+         const UU = yU.eC[3 * ZU] - qU[0],
+           oU = yU.eC[3 * ZU + 1] - qU[1],
+           RU = yU.eC[3 * ZU + 2] - qU[2];
+         DU[ZU] = UU * UU + oU * oU + RU * RU, VU[ZU] = ZU
+       }
+       VU.sort(((UU, oU) => DU[oU] - DU[UU]));
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L1909-L1912` → after: `L620-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L620-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/311.js#L620-L623) · [Before (L1909-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/311.js#L1909-L1912)

```diff
-       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
-         pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-         sr = 0;
-       for (let Kr = 0; Kr < tr && rr["LIGHT" + Kr]; Kr++) Kr > 0 && (sr = pr + Kr, Lr.addFallback(sr, "LIGHT" + Kr)), rr.SHADOWS || (rr["SHADOW" + Kr] && Lr.addFallback(pr, "SHADOW" + Kr), rr["SHADOWPCF" + Kr] && Lr.addFallback(pr, "SHADOWPCF" + Kr), rr["SHADOWPCSS" + Kr] && Lr.a … [truncated]
+       const yU = (yU, qU, RU) => new nU.cp(0 === yU ? UU[0] : oU[0], 0 === qU ? UU[1] : oU[1], 0 === RU ? UU[2] : oU[2]),
+         qU = [];
+       for (const RU of [0, 1])
+         for (const UU of [0, 1]) qU.push([yU(0, RU, UU), yU(1, RU, UU)], [yU(RU, 0, UU), yU(RU, 1, UU)], [yU(RU, UU, 0), yU(RU, UU, 1)]);
```

#### 11. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L1916-L1938` → after: `L627-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/311.js#L627-L628) · [Before (L1916-L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/311.js#L1916-L1938)

```diff
-     function Fr(rr, Lr, tr, pr, sr, Kr, Cr) {
-       let br = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         kr = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         Sr = arguments.length > 9 ? arguments[9] : void 0,
-         Rr = arguments.length > 10 ? arguments[10] : void 0;
-       if (Cr._areMiscDirty) {
-         Cr.LOGARITHMICDEPTH = tr, Cr.POINTSIZE = pr, Cr.FOG = sr && function(rr, Lr) {
-           return Lr.fogEnabled && rr.applyFog && 0 !== Lr.fogMode
-         }(rr, Lr), Cr.NONUNIFORMSCALING = rr.nonUniformScaling, Cr.ALPHATEST = Kr, Cr.DECAL_AFTER_DETAIL = br, Cr.USE_VERTEX_PULLING = kr, Cr.RIGHT_HANDED = Lr.useRightHandedSystem;
-         const Nr = kr ? Sr?.geometry?.getIndexBuffer() : null,
-           yr = !!Sr && Sr.isUnIndexed;
-         Cr.VERTEX_PULLING_USE_INDEX_BUFFER = !!Nr && !yr, Cr.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!Nr || yr) && Nr.is32Bits, Cr.VERTEXOUTPUT_INVARIANT = !!Rr
-       }
-     }
- 
-     function ir(rr, Lr, tr) {
- ... (7 more removed lines; see GitHub link above)
+     function Uo(UU) {
+       return [Math.sin(UU.heading) * Math.cos(UU.pitch), -Math.sin(UU.pitch), Math.cos(UU.heading) * Math.cos(UU.pitch)]
```

#### 12. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L1941-L1973` → after: `L631-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/311.js#L631-L632) · [Before (L1941-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/311.js#L1941-L1973)

```diff
-     function nr(rr, Lr, tr, sr) {
-       let Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
-         Cr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       if (!tr._areLightsDirty) return tr._needNormals;
-       const br = Kr;
-       Kr = function(rr, Lr) {
-         const tr = rr.zB().getCaps().maxUniformBuffersPerShaderStage;
-         if (null == tr) return Lr;
-         const pr = Math.max(tr - lr, 1);
-         return Math.min(Lr, pr)
-       }(rr, Kr);
-       let kr = 0;
-       const Sr = {
-         needNormals: tr._needNormals,
-         needRebuild: !1,
-         lightmapMode: !1,
- ... (17 more removed lines; see GitHub link above)
+     function oo(UU) {
+       return [Math.cos(UU), 0, -Math.sin(UU)]
```

#### 13. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L1977-L2094` → after: `L636-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L636-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/311.js#L636-L652) · [Before (L1977-L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/311.js#L1977-L2094)

```diff
-       let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-         sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
-         Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       if (Lr && br.b.ReflectionTextureEnabled) {
-         if (!Lr.isReadyOrNotBlocking()) return !1;
-         tr._needNormals = !0, tr.REFLECTION = !0, tr.GAMMAREFLECTION = Lr.gammaSpace, tr.RGBDREFLECTION = Lr.isRGBD, tr.LODINREFLECTIONALPHA = Lr.lodLevelInAlpha, tr.LINEARSPECULARREFLECTION = Lr.linearSpecularLOD, tr.USEIRRADIANCEMAP = !1, tr.LODBASEDMICROSFURACE = rr.zB().getCa … [truncated]
-         const Cr = rr.zB();
-         switch (pr && sr > 0 ? (tr.NUM_SAMPLES = "" + sr, Cr._features.needTypeSuffixInShaderConstants && (tr.NUM_SAMPLES = tr.NUM_SAMPLES + "u"), tr.REALTIME_FILTERING = !0, rr.iblCdfGenerator && (tr.IBL_CDF_FILTERING = !0)) : tr.REALTIME_FILTERING = !1, tr.INVERTCUBICMAP = 6 == … [truncated]
-           case 0:
-             tr.REFLECTIONMAP_EXPLICIT = !0;
-             break;
-           case 2:
-             tr.REFLECTIONMAP_PLANAR = !0;
-             break;
-           case 4:
-             tr.REFLECTIONMAP_PROJECTION = !0;
- ... (102 more removed lines; see GitHub link above)
+       let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
+         heading: tU,
+         pitch: gU
+       };
+       const RU = [UU.max[0] - UU.min[0], UU.max[1] - UU.min[1], UU.max[2] - UU.min[2]],
+         DU = Uo(qU),
+         VU = oo(qU.heading),
+         kU = Zo(DU, VU),
+         MU = Math.tan(yU / 2),
+         ZU = MU * oU;
+       let nU = 1;
+       for (const TU of [-RU[0] / 2, RU[0] / 2])
+         for (const UU of [-RU[1] / 2, RU[1] / 2])
+           for (const oU of [-RU[2] / 2, RU[2] / 2]) {
+             const yU = [TU, UU, oU],
+               qU = Mo(yU, DU);
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L2096-L2109` → after: `L654-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L654-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/311.js#L654-L657) · [Before (L2096-L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/311.js#L2096-L2109)

```diff
-         } else Lr.NUM_BONE_INFLUENCERS = 0, Lr.BonesPerMesh = 0, void 0 !== Lr.BONETEXTURE && (Lr.BONETEXTURE = !1)
-       }(rr, Lr), Kr && function(rr, Lr) {
-         const tr = rr.morphTargetManager;
-         tr ? (Lr.MORPHTARGETS_UV = tr.supportsUVs && Lr.UV1, Lr.MORPHTARGETS_UV2 = tr.supportsUV2s && Lr.UV2, Lr.MORPHTARGETS_TANGENT = tr.supportsTangents && Lr.TANGENT, Lr.MORPHTARGETS_NORMAL = tr.supportsNormals && Lr.NORMAL, Lr.MORPHTARGETS_POSITION = tr.supportsPositions, Lr … [truncated]
-       }(rr, Lr), br && function(rr, Lr) {
-         const tr = rr.bakedVertexAnimationManager;
-         Lr.BAKED_VERTEX_ANIMATION_TEXTURE = !(!tr || !tr.isEnabled)
-       }(rr, Lr), !0
-     }
- 
-     function dr(rr, Lr) {
-       if (rr.activeCamera) {
-         const tr = Lr.MULTIVIEW;
-         Lr.MULTIVIEW = null !== rr.activeCamera.outputRenderTarget && rr.activeCamera.outputRenderTarget.getViewCount() > 1, Lr.MULTIVIEW != tr && Lr.markAsUnprocessed()
+       return {
+         position: Vo([UU.min[0] + RU[0] / 2, UU.min[1] + RU[1] / 2, UU.min[2] + RU[2] / 2], ko(DU, -nU * LU)),
+         heading: qU.heading,
+         pitch: qU.pitch
```

#### 15. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L2114-L2178` → after: `L662-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L662-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/311.js#L662-L669) · [Before (L2114-L2178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/311.js#L2114-L2178)

```diff
-       const pr = Lr.ORDER_INDEPENDENT_TRANSPARENCY,
-         sr = Lr.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
-       Lr.ORDER_INDEPENDENT_TRANSPARENCY = rr.useOrderIndependentTransparency && tr, Lr.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !rr.zB().getCaps().textureFloatLinearFiltering, pr === Lr.ORDER_INDEPENDENT_TRANSPARENCY && sr === Lr.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || Lr.markAsU … [truncated]
-     }
- 
-     function Xr(rr, Lr, tr) {
-       const pr = Lr.PREPASS;
-       if (!Lr._arePrePassDirty) return;
-       const sr = [{
-         type: 1,
-         define: "PREPASS_POSITION",
-         index: "PREPASS_POSITION_INDEX"
-       }, {
-         type: 9,
-         define: "PREPASS_LOCAL_POSITION",
-         index: "PREPASS_LOCAL_POSITION_INDEX"
- ... (49 more removed lines; see GitHub link above)
+       const qU = Do(UU),
+         RU = Do(yU),
+         DU = Vo(UU.position, ko(oU, -1)),
+         VU = [0, 1, 2].reduce(((UU, oU) => Vo(UU, ko(RU[oU], Mo(DU, qU[oU])))), [0, 0, 0]);
+       return {
+         position: Vo(oU, VU),
+         heading: yU.heading,
+         pitch: yU.pitch
```

#### 16. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L2199-L2207` → after: `L673-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L673-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/311.js#L673-L674) · [Before (L2199-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/311.js#L2199-L2207)

```diff
-     function mr(rr, Lr, tr) {
-       let pr, sr, Kr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
-         Cr = null;
-       if (rr.uniformsNames) {
-         const br = rr;
-         pr = br.uniformsNames, sr = br.uniformBuffersNames, Lr = br.samplers, tr = br.defines, Kr = br.maxSimultaneousLights || 0, Cr = br.shaderLanguage ?? null
-       } else pr = rr, Lr || (Lr = []);
-       for (let br = 0; br < Kr && tr["LIGHT" + br]; br++) Mr(br, pr, Lr, tr["PROJECTEDLIGHTTEXTURE" + br], sr, !1, tr["IESLIGHTTEXTURE" + br], tr["CLUSTLIGHT" + br], tr["RECTAREALIGHTEMISSIONTEXTURE" + br], 1 === Cr);
-       tr.NUM_MORPH_INFLUENCERS && (pr.push("morphTargetInfluences"), pr.push("morphTargetCount")), tr.BAKED_VERTEX_ANIMATION_TEXTURE && (pr.push("bakedVertexAnimationSettings"), pr.push("bakedVertexAnimationTextureSizeInverted"), pr.push("bakedVertexAnimationTime"), Lr.push("bake … [truncated]
+     function Ro(UU) {
+       return ko(Vo(UU.min, UU.max), .5)
```

#### 17. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L2211-L2260` → after: `L678-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L678-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/311.js#L678-L680) · [Before (L2211-L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/311.js#L2211-L2260)

```diff
-       let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-         tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-         sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-         Kr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       rr.addUniform("vReflectionInfos", 2), rr.addUniform("reflectionMatrix", 16), Lr && rr.addUniform("vReflectionMicrosurfaceInfos", 3), tr && (rr.addUniform("vReflectionPosition", 3), rr.addUniform("vReflectionSize", 3)), pr && (rr.addUniform("vReflectionFilteringInfo", 2), rr … [truncated]
-     }
-   },
-   43131: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => Kr
-     });
-     var pr = tr(39282),
-       sr = tr(43077);
-     class Kr extends sr.c {
-       constructor(rr, Lr) {
- ... (34 more removed lines; see GitHub link above)
+       const oU = Uo(UU),
+         yU = oo(UU.heading);
+       return [oU, yU, Zo(oU, yU)]
```

#### 18. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L2270-L2297` → after: `L683-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/311.js#L683-L684) · [Before (L2270-L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/311.js#L2270-L2297)

```diff
-     function sr(rr) {
-       const Lr = rr.getVertexBuffers();
-       if (!Lr) return null;
-       let tr = pr.get(rr);
-       if (tr) {
-         let rr = !1;
-         for (const pr in Lr)
-           if (!tr.has(pr)) {
-             rr = !0;
-             break
-           } if (!rr) return tr
-       } else tr = new Map, pr.set(rr, tr);
-       for (const pr in Lr) {
-         const rr = Lr[pr];
-         if (rr) {
-           const Lr = rr.byteOffset,
- ... (12 more removed lines; see GitHub link above)
+     function Vo(UU, oU) {
+       return [UU[0] + oU[0], UU[1] + oU[1], UU[2] + oU[2]]
```

#### 19. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L2301-L2304` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/311.js#L688) · [Before (L2301-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/311.js#L2301-L2304)

```diff
-       Lr.forEach(((Lr, tr) => {
-         const pr = `vp_${tr}_info`;
-         rr.setFloat4(pr, Lr.offset, Lr.stride, Lr.type, Lr.normalized ? 1 : 0)
-       }))
+       return [UU[0] * oU, UU[1] * oU, UU[2] * oU]
```

#### 20. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L2371-L2378` → after: `L691-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/311.js#L691-L692) · [Before (L2371-L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/311.js#L2371-L2378)

```diff
-     function br(rr, Lr, tr, pr) {
-       let Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-       const br = new sr.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
-         kr = new sr.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
-       return Cr.extractMinAndMaxIndexed(rr, Lr, tr, pr, br, kr), Kr && (br.x -= br.x * Kr.x + Kr.y, br.y -= br.y * Kr.x + Kr.y, br.z -= br.z * Kr.x + Kr.y, kr.x += kr.x * Kr.x + Kr.y, kr.y += kr.y * Kr.x + Kr.y, kr.z += kr.z * Kr.x + Kr.y), {
-         minimum: br,
-         maximum: kr
-       }
+     function Mo(UU, oU) {
+       return UU[0] * oU[0] + UU[1] * oU[1] + UU[2] * oU[2]
```

#### 21. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L2381-L2389` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/311.js#L695-L696) · [Before (L2381-L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/311.js#L2381-L2389)

```diff
-     function kr(rr, Lr, tr) {
-       let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-         Kr = arguments.length > 4 ? arguments[4] : void 0;
-       const br = new sr.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
-         kr = new sr.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
-       return Kr || (Kr = 3), Cr.extractMinAndMax(rr, Lr, tr, Kr, br, kr), pr && (br.x -= br.x * pr.x + pr.y, br.y -= br.y * pr.x + pr.y, br.z -= br.z * pr.x + pr.y, kr.x += kr.x * pr.x + pr.y, kr.y += kr.y * pr.x + pr.y, kr.z += kr.z * pr.x + pr.y), {
-         minimum: br,
-         maximum: kr
-       }
+     function Zo(UU, oU) {
+       return [UU[1] * oU[2] - UU[2] * oU[1], UU[2] * oU[0] - UU[0] * oU[2], UU[0] * oU[1] - UU[1] * oU[0]]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/312.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/312.js` (81 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986)

#### 1. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L4)

```diff
-   54882: (rr, Lr, tr) => {
+   43587: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L6-L13` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L6-L7) · [Before (L6-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L6-L13)

```diff
-       d: () => pr
-     });
-     class pr {}
-     pr.AUTOSAMPLERSUFFIX = "Sampler", pr.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", pr.ALPHA_DISABLE = 0, pr.ALPHA_ADD = 1, pr.ALPHA_COMBINE = 2, pr.ALPHA_SUBTRACT = 3, pr.ALPHA_MULTIPLY = 4, pr.ALPHA_MAXIMIZED = 5, pr.ALPHA_ONEONE = 6, pr.ALPHA_PREMULTIPLIED = 7, pr.ALPH … [truncated]
-   },
-   54862: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => kr
+       d: () => CU,
+       g: () => FU
```

#### 3. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L15-L19` → after: `L9-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L9-L21) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L15-L19)

```diff
-     var pr = tr(42778),
-       sr = tr(42784),
-       Kr = tr(39282),
-       Cr = tr(43042),
-       br = tr(42997);
+     var qU = yU(43384),
+       RU = yU(43388),
+       DU = yU(43497),
+       VU = yU(40003),
+       kU = yU(39975),
+       MU = yU(43595),
+       ZU = yU(41680),
+       nU = yU(40021),
+       TU = yU(43262),
+       hU = yU(41034),
+       PU = yU(40653),
+       pU = yU(43345),
+       mU = yU(43411);
```

#### 4. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L22` → after: `L24-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L24-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L24-L48) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L22)

```diff
-       let Lr, tr, kr, Sr, Rr = Cr.e,
+       let oU, yU, nU, CU, wU, KU, FU, eU, lU, sU, rU, aU, OU, JU, GU, YU, QU, AU, HU = MU.b,
+         bU = [],
+         xU = [],
+         NU = [],
+         zU = [],
+         vU = [],
+         tU = [],
+         gU = [],
+         LU = [],
+         IU = [],
+         BU = [],
+         jU = [],
+         SU = [],
+         dU = [],
+         uU = [],
+         XU = [],
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L35` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L55) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L35)

```diff
-           this._setPosition(rr)
+           this._position = UU
```

#### 6. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L37-L38` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L57-L58) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L37-L38)

```diff
-         _setDirection(rr) {
-           this._direction = rr
+         set upVector(UU) {
+           this._upVector = UU
```

#### 7. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L40-L41` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L60-L61) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L40-L41)

```diff
-         get direction() {
-           return this._direction
+         get upVector() {
+           return this._upVector
```

#### 8. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L43-L44` → after: `L63-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L63-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L63-L71) · [Before (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L43-L44)

```diff
-         set direction(rr) {
-           this._setDirection(rr)
+         get screenArea() {
+           let oU, yU;
+           if (this.mode === UU.PERSPECTIVE_CAMERA) this.fovMode === UU.FOVMODE_VERTICAL_FIXED ? (yU = 2 * this.minZ * Math.tan(this.fov / 2), oU = this.Ep().getAspectRatio(this) * yU) : (oU = 2 * this.minZ * Math.tan(this.fov / 2), yU = oU / this.Ep().getAspectRatio(this));
+           else {
+             const UU = this.Ep().getRenderWidth() / 2,
+               qU = this.Ep().getRenderHeight() / 2;
+             oU = (this.orthoRight ?? UU) - (this.orthoLeft ?? -UU), yU = (this.orthoTop ?? qU) - (this.orthoBottom ?? -qU)
+           }
+           return oU * yU
```

#### 9. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L46-L47` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L73-L75) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L46-L47)

```diff
-         get shadowMinZ() {
-           return this._shadowMinZ
+         set orthoLeft(UU) {
+           this._orthoLeft = UU;
+           for (const oU of this._rigCameras) oU.orthoLeft = UU
```

#### 10. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L49-L50` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L77-L78) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L49-L50)

```diff
-         set shadowMinZ(rr) {
-           this._shadowMinZ = rr, this.forceProjectionMatrixCompute()
+         get orthoLeft() {
+           return this._orthoLeft
```

#### 11. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L52-L53` → after: `L80-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L80-L82) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L52-L53)

```diff
-         get shadowMaxZ() {
-           return this._shadowMaxZ
+         set orthoRight(UU) {
+           this._orthoRight = UU;
+           for (const oU of this._rigCameras) oU.orthoRight = UU
```

#### 12. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L55-L56` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L84-L85) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L55-L56)

```diff
-         set shadowMaxZ(rr) {
-           this._shadowMaxZ = rr, this.forceProjectionMatrixCompute()
+         get orthoRight() {
+           return this._orthoRight
```

#### 13. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L58-L59` → after: `L87-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L87-L89) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L58-L59)

```diff
-         computeTransformedInformation() {
-           return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = Kr.r.Zero()), Kr.r.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDire … [truncated]
+         set orthoBottom(UU) {
+           this._orthoBottom = UU;
+           for (const oU of this._rigCameras) oU.orthoBottom = UU
```

#### 14. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L61-L62` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L91-L92) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L61-L62)

```diff
-         getDepthScale() {
-           return 50
+         get orthoBottom() {
+           return this._orthoBottom
```

#### 15. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L64-L65` → after: `L94-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L94-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L94-L96) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L64-L65)

```diff
-         getShadowDirection(rr) {
-           return this.transformedDirection ? this.transformedDirection : this.direction
+         set orthoTop(UU) {
+           this._orthoTop = UU;
+           for (const oU of this._rigCameras) oU.orthoTop = UU
```

#### 16. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L67-L68` → after: `L98-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L98-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L98-L113) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L67-L68)

```diff
-         getAbsolutePosition() {
-           return this.transformedPosition ? this.transformedPosition : this.position
+         get orthoTop() {
+           return this._orthoTop
+         }
+         setFocalLength(UU) {
+           let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 36;
+           this.fov = 2 * Math.atan(oU / (2 * UU))
+         }
+         get inertia() {
+           return this._baseInertia
+         }
+         set inertia(UU) {
+           this._baseInertia = UU
+         }
+         set mode(UU) {
+           this._mode = UU;
+           for (const oU of this._rigCameras) oU.mode = UU
```

#### 17. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L70-L71` → after: `L115-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L115-L116) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L70-L71)

```diff
-         setDirectionToTarget(rr) {
-           return this.direction = Kr.r.Normalize(rr.subtract(this.position)), this.direction
+         get mode() {
+           return this._mode
```

#### 18. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L73-L77` → after: `L118-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L118-L119) · [Before (L73-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L73-L77)

```diff
-         getRotation() {
-           this.direction.normalize();
-           const rr = Kr.r.Cross(this.direction, br.d.Y),
-             Lr = Kr.r.Cross(rr, this.direction);
-           return Kr.r.RotationFromAxis(rr, Lr, this.direction)
+         get hasMoved() {
+           return this._hasMoved
```

#### 19. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L79-L80` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L121-L123) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L79-L80)

```diff
-         needCube() {
-           return !1
+         constructor(oU, yU, RU) {
+           let MU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+           (0, pU.b)(), super(oU, RU, !1), this.inputs = (0, qU.j)(this, bU), this._position = (0, qU.j)(this, xU, kU.q.Zero()), this._upVector = ((0, qU.j)(this, NU), (0, qU.j)(this, zU, kU.q.Up())), this.oblique = ((0, qU.j)(this, vU), null), this._orthoLeft = null, this._orthoR … [truncated]
```

#### 20. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L82-L83` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L125-L126) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L82-L83)

```diff
-         needProjectionMatrixCompute() {
-           return this._needProjectionMatrixCompute
+         storeState() {
+           return this._stateStored = !0, this._storedFov = this.fov, this
```

#### 21. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L85-L86` → after: `L128-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L128-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L128-L164) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L85-L86)

```diff
-         forceProjectionMatrixCompute() {
-           this._needProjectionMatrixCompute = !0
+         hasStateStored() {
+           return !!this._stateStored
+         }
+         _restoreStateValues() {
+           return !!this._stateStored && (this.fov = this._storedFov, !0)
+         }
+         restoreState() {
+           return !!this._restoreStateValues() && (this.onRestoreStateObservable.notifyObservers(this), !0)
+         }
+         getClassName() {
+           return "mw"
+         }
+         toString(UU) {
+           let oU = "Name: " + this.name;
+           if (oU += ", type: " + this.getClassName(), this.animations)
+             for (let yU = 0; yU < this.animations.length; yU++) oU += ", animation[0]: " + this.animations[yU].toString(UU);
+ ... (21 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L89` → after: `L167-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L167-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L167-L170) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L89)

```diff
-           super._initCache(), this._cache.position = Kr.r.Zero()
+           super._initCache(), this._cache.position = new kU.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new kU.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = voi … [truncated]
+         }
+         _updateCache(UU) {
+           UU || super._updateCache(), this._cache.position.Av(this.position), this._cache.upVector.Av(this.upVector)
```

#### 23. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L92` → after: `L173-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L173-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L173-L197) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L92)

```diff
-           return !!this._cache.position.equals(this.position)
+           return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
+         }
+         _isSynchronizedViewMatrix() {
+           return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
+         }
+         _isSynchronizedProjectionMatrix() {
+           const oU = this.ignoreCameraMaxZ ? 0 : this.maxZ;
+           let yU = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === oU;
+           if (!yU) return !1;
+           const qU = this.Ep();
+           return this.mode === UU.PERSPECTIVE_CAMERA ? yU = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === qU.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (yU = this._cache.orthoLeft == … [truncated]
+         }
+         attachControl(UU, oU) {}
+         detachControl(UU) {}
+         update() {
+           this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== UU.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
+ ... (9 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L94-L95` → after: `L199-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L199-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L199-L202) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L94-L95)

```diff
-         computeWorldMatrix(rr) {
-           return !rr && this.isSynchronized() ? (this._currentRenderId = this.rM().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.gJ(this.position), this._worldMatrix || (this._worldMatrix = Kr.c.Identity()), Kr.c.TranslationToRef(this.position.x,  … [truncated]
+         _getFirstPostProcess() {
+           for (let UU = 0; UU < this._postProcesses.length; UU++)
+             if (null !== this._postProcesses[UU]) return this._postProcesses[UU];
+           return null
```

#### 25. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L97-L98` → after: `L204-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L204-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L204-L213) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L97-L98)

```diff
-         getDepthMinZ(rr) {
-           return void 0 !== this.shadowMinZ ? this.shadowMinZ : rr?.minZ || 0
+         _cascadePostProcessesToRigCams() {
+           const UU = this._getFirstPostProcess();
+           UU && UU.markTextureDirty();
+           for (let oU = 0, yU = this._rigCameras.length; oU < yU; oU++) {
+             const UU = this._rigCameras[oU],
+               yU = UU._rigPostProcess;
+             if (yU) {
+               "pass" === yU.getEffectName() && (UU.isIntermediate = 0 === this._postProcesses.length), UU._postProcesses = this._postProcesses.slice(0).concat(yU), yU.markTextureDirty()
+             } else UU._postProcesses = this._postProcesses.slice(0)
+           }
```

#### 26. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L100-L101` → after: `L215-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L215-L217) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L100-L101)

```diff
-         getDepthMaxZ(rr) {
-           return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : rr?.maxZ || 1e4
+         attachPostProcess(UU) {
+           let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           return !UU.isReusable() && this._postProcesses.indexOf(UU) > -1 ? (ZU.d.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == oU || oU < 0 ? this._postProcesses.push(UU) : null === this._postProcesses[oU] ? this._postProcesses[oU] = UU : … [truncated]
```

#### 27. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L103-L104` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L219-L220) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L103-L104)

```diff
-         setShadowProjectionMatrix(rr, Lr, tr) {
-           return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(Lr, tr, rr) : this._setDefaultShadowProjectionMatrix(rr, Lr, tr), this
+         detachPostProcess(UU) {
+           const oU = this._postProcesses.indexOf(UU); - 1 !== oU && (this._postProcesses[oU] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.VDU(), this._cascadePostProcessesToRigCams()
```

#### 28. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L106-L107` → after: `L222-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L222-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L222-L226) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L106-L107)

```diff
-         _syncParentEnabledState() {
-           super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
+         getWorldMatrix() {
+           return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
+         }
+         _getViewMatrix() {
+           return kU.e.Identity()
```

#### 29. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L110-L114` → after: `L229-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L229-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L229-L314) · [Before (L110-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L110-L114)

```diff
-           const Lr = Kr.k.ra[0];
-           let tr = this.position;
-           this.computeTransformedInformation() && (tr = this.transformedPosition), Kr.r.NormalizeToRef(this.getShadowDirection(rr), Lr), 1 === Math.abs(Kr.r.Dot(Lr, Kr.r.Up())) && (Lr.z = 1e-13);
-           const pr = Kr.k.ra[1];
-           return tr.addToRef(Lr, pr), Kr.c.LookAtLHToRef(tr, pr, Kr.r.Up(), this._viewMatrix), this._viewMatrix
+           return !UU && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.iW().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams & … [truncated]
+         }
+         freezeProjectionMatrix(UU) {
+           this._doNotComputeProjectionMatrix = !0, void 0 !== UU && (this._projectionMatrix = UU)
+         }
+         unfreezeProjectionMatrix() {
+           this._doNotComputeProjectionMatrix = !1
+         }
+         getProjectionMatrix(oU) {
+           if (this._doNotComputeProjectionMatrix || !oU && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
+           const yU = this.ignoreCameraMaxZ ? 0 : this.maxZ;
+           this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = yU, this._refreshFrustumPlanes = !0;
+           const qU = this.Ep(),
+             RU = this.iW(),
+             DU = qU.tVU;
+           if (this.mode === UU.PERSPECTIVE_CAMERA) {
+ ... (70 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L116-L117` → after: `L316-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L316-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L316-L385) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L116-L117)

```diff
-         getProjectionMatrix(rr, Lr) {
-           return this.setShadowProjectionMatrix(this._projectionMatrix, rr ?? this._viewMatrix, Lr ?? []), this._projectionMatrix
+         getLeftTarget() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0].getTarget()
+         }
+         getRightTarget() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1].getTarget()
+         }
+         setCameraRigMode(oU, yU) {
+           if (this.cameraRigMode !== oU) {
+             for (; this._rigCameras.length > 0;) {
+               const UU = this._rigCameras.pop();
+               UU && UU.dispose()
+             }
+             if (this.cameraRigMode = oU, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = yU.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== UU.RI … [truncated]
+               const UU = this.createRigCamera(this.name + "_L", 0);
+               UU && (UU._isLeftCamera = !0);
+               const oU = this.createRigCamera(this.name + "_R", 1);
+ ... (54 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L121` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L389) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L121)

```diff
-         Lr = [(0, sr.P)()], tr = [(0, sr.P)()], kr = [(0, sr.T)()], Sr = [(0, sr.T)()], (0, pr.h)(rr, null, Lr, {
+         oU = [(0, RU.J)("position")], yU = [(0, RU.J)("upVector")], nU = [(0, RU.L)()], CU = [(0, RU.L)()], wU = [(0, RU.L)()], KU = [(0, RU.L)()], FU = [(0, RU.L)()], eU = [(0, RU.L)()], lU = [(0, RU.L)()], sU = [(0, RU.L)()], rU = [(0, RU.L)()], aU = [(0, RU.L)()], OU = [(0, RU … [truncated]
```

#### 32. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L123` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L391) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L123)

```diff
-           name: "position",
+           name: "orthoLeft",
```

#### 33. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L127-L128` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L395-L396) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L127-L128)

```diff
-             has: rr => "position" in rr,
-             get: rr => rr.position
+             has: UU => "orthoLeft" in UU,
+             get: UU => UU.orthoLeft
```

#### 34. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L131` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L399) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L131)

```diff
-         }, null, Nr), (0, pr.h)(rr, null, tr, {
+         }, null, bU), (0, qU.g)(UU, null, CU, {
```

#### 35. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L133` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L401) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L133)

```diff
-           name: "direction",
+           name: "orthoRight",
```

#### 36. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L137-L138` → after: `L405-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L405-L406) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L137-L138)

```diff
-             has: rr => "direction" in rr,
-             get: rr => rr.direction
+             has: UU => "orthoRight" in UU,
+             get: UU => UU.orthoRight
```

#### 37. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L141` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L409) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L141)

```diff
-         }, null, Nr), (0, pr.h)(rr, null, kr, {
+         }, null, bU), (0, qU.g)(UU, null, wU, {
```

#### 38. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L143` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L411) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L143)

```diff
-           name: "shadowMinZ",
+           name: "orthoBottom",
```

#### 39. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L147-L148` → after: `L415-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L415-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L415-L416) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L147-L148)

```diff
-             has: rr => "shadowMinZ" in rr,
-             get: rr => rr.shadowMinZ
+             has: UU => "orthoBottom" in UU,
+             get: UU => UU.orthoBottom
```

#### 40. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L151` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L419) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L151)

```diff
-         }, null, Nr), (0, pr.h)(rr, null, Sr, {
+         }, null, bU), (0, qU.g)(UU, null, KU, {
```

#### 41. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L153` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L421) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L153)

```diff
-           name: "shadowMaxZ",
+           name: "orthoTop",
```

#### 42. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L157-L158` → after: `L425-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L425-L426) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L157-L158)

```diff
-             has: rr => "shadowMaxZ" in rr,
-             get: rr => rr.shadowMaxZ
+             has: UU => "orthoTop" in UU,
+             get: UU => UU.orthoTop
```

#### 43. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L161` → after: `L429-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L429-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L429-L605) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L161)

```diff
-         }, null, Nr), Kr && Object.defineProperty(rr, Symbol.metadata, {
+         }, null, bU), (0, qU.g)(UU, null, rU, {
+           kind: "getter",
+           name: "inertia",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "inertia" in UU,
+             get: UU => UU.inertia
+           },
+           metadata: DU
+         }, null, bU), (0, qU.g)(UU, null, aU, {
+           kind: "getter",
+           name: "mode",
+           static: !1,
+           private: !1,
+           access: {
+ ... (161 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L167-L168` → after: `L611-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L611-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L611-L640) · [Before (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L167-L168)

```diff
-       })(), rr
-     })()
+       })(), UU._CreateDefaultParsedCamera = (UU, oU) => {
+         throw (0, TU.k)("UniversalCamera")
+       }, UU.PERSPECTIVE_CAMERA = 0, UU.ORTHOGRAPHIC_CAMERA = 1, UU.FOVMODE_VERTICAL_FIXED = 0, UU.FOVMODE_HORIZONTAL_FIXED = 1, UU.RIG_MODE_NONE = 0, UU.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, UU.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, UU.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CRO … [truncated]
+     })();
+ 
+     function wU(UU, oU) {
+       const yU = UU.type,
+         qU = CU.GetConstructorFromName(yU, UU.name, oU, UU.interaxial_distance, UU.isStereoscopicSideBySide),
+         RU = mU.c.Parse(qU, UU, oU);
+       if (void 0 !== UU.parentId && (RU._waitingParentId = UU.parentId), void 0 !== UU.parentInstanceIndex && (RU._waitingParentInstanceIndex = UU.parentInstanceIndex), RU.inputs && (RU.inputs.parse(UU), RU._setupInputs()), UU.upVector && (RU.upVector = kU.q.FromArray(UU.upVector … [truncated]
+         const oU = UU.interaxial_distance ? {
+           interaxialDistance: UU.interaxial_distance
+         } : {};
+         RU.setCameraRigMode(UU.cameraRigMode, oU)
+       }
+       if (UU.animations) {
+ ... (14 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L170` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L642) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L170)

```diff
-   54880: (rr, Lr, tr) => {
+   43608: (UU, oU, yU) => {
```

#### 46. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L174-L185` → after: `L646-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L646-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L646-L649) · [Before (L174-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L174-L185)

```diff
-     var pr = tr(43254);
-     class sr extends pr.f {
-       constructor(rr, Lr, tr, sr, Kr) {
-         let Cr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           br = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           kr = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
-           Sr = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
-           Rr = arguments.length > 9 ? arguments[9] : void 0,
-           Nr = arguments.length > 10 ? arguments[10] : void 0,
-           yr = arguments.length > 11 ? arguments[11] : void 0,
-           qr = arguments.length > 12 ? arguments[12] : void 0;
-         super(null, Kr, !Cr, br, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, Rr), this.format = sr, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== Sr || (kr = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== Sr || (kr = … [truncated]
+     var qU = yU(39975);
+     class RU {
+       constructor(UU, oU, yU) {
+         this._cameraPosition = oU, this._behavior = yU, this.activeInput = !1, this.speed = 1, this.EUU = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia =  … [truncated]
```

#### 47. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L187-L188` → after: `L651-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L651-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L651-L656) · [Before (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L187-L188)

```diff
-       update(rr) {
-         this.updateMipLevel(rr, 0)
+       computeCurrentFrameDeltas() {
+         const UU = this._scene.Ep().getDeltaTime(),
+           oU = this._getEffectiveDeltaMs(UU);
+         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
+         this.panDeltaCurrentFrame.jyU(0), this.rotationDeltaCurrentFrame.jyU(0), this.zoomDeltaCurrentFrame = 0;
+         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.KqU(this._calculateCurrentVelocity(this._p … [truncated]
```

#### 48. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L190-L191` → after: `L658-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L658-L659) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L190-L191)

```diff
-       updateMipLevel(rr, Lr) {
-         this._getEngine().updateRawTexture(this._texture, rr, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, Lr), this._waitingForData = !1
+       resetRotationVelocity() {
+         this._rotationVelocity.jyU(0), this.rotationAccumulatedPixels.jyU(0)
```

#### 49. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L193-L196` → after: `L661-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L661-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L661-L662) · [Before (L193-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L193-L196)

```diff
-       clone() {
-         if (!this._texture) return super.clone();
-         const rr = new sr(null, this.getSize().width, this.getSize().height, this.format, this.rM(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
-         return rr._texture = this._texture, this._texture.incrementReferences(), rr
+       resetPanVelocity() {
+         this._panVelocity.jyU(0), this.panAccumulatedPixels.jyU(0)
```

#### 50. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L198-L199` → after: `L664-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L664-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L664-L759) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L198-L199)

```diff
-       isReady() {
-         return super.isReady() && !this._waitingForData
+       resetZoomVelocity() {
+         this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
+       }
+       get isInterpolating() {
+         return !!this._behavior?.isInterpolating
+       }
+       getFrameIndependentDecay(UU) {
+         const oU = this._scene.Ep().getDeltaTime(),
+           yU = this._getEffectiveDeltaMs(oU),
+           qU = 1e3 / this.referenceFrameRate;
+         return Math.pow(UU, yU / qU)
+       }
+       getFrameIndependentInputScale(UU) {
+         const oU = 1 - UU;
+         if (oU <= 0) return 1;
+         return (1 - this.getFrameIndependentDecay(UU)) / oU
+ ... (80 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L201-L202` → after: `L761-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L761-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L761-L768) · [Before (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L201-L202)

```diff
-       static CreateLuminanceTexture(rr, Lr, tr, pr) {
-         return new sr(rr, Lr, tr, 1, pr, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
+       setInteractions(UU, oU, yU) {
+         let qU = 0;
+         const RU = this.inputMap;
+         for (let DU = 0; DU < RU.length; DU++) {
+           const VU = RU[DU];
+           VU.source === UU && this._entryMatches(VU, oU) && (VU.interaction = yU, qU++)
+         }
+         return qU
```

#### 52. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L204-L205` → after: `L770-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L770-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L770-L780) · [Before (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L204-L205)

```diff
-       static CreateLuminanceAlphaTexture(rr, Lr, tr, pr) {
-         return new sr(rr, Lr, tr, 2, pr, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
+       _entryMatches(UU, oU) {
+         switch (UU.source) {
+           case "pointer":
+             return (void 0 === UU.button || UU.button === oU?.button) && this._matchModifiers(UU.modifiers, oU?.modifiers);
+           case "wheel":
+             return this._matchModifiers(UU.modifiers, oU?.modifiers);
+           case "touch":
+             return void 0 === UU.touchCount || UU.touchCount === oU?.touchCount;
+           case "keyboard":
+             return (void 0 === UU.key || (Array.isArray(UU.key) ? -1 !== UU.key.indexOf(oU?.key ?? -1) : UU.key === oU?.key)) && this._matchModifiers(UU.modifiers, oU?.modifiers)
+         }
```

#### 53. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L207-L208` → after: `L782-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L782-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L782-L797) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L207-L208)

```diff
-       static CreateAlphaTexture(rr, Lr, tr, pr) {
-         return new sr(rr, Lr, tr, 0, pr, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
+       _entryConditionsMatch(UU, oU) {
+         if (!oU) return !0;
+         switch (UU.source) {
+           case "pointer":
+             return (!("button" in oU) || UU.button === oU.button) && (!("modifiers" in oU) || this._entryModifiersMatch(UU.modifiers, oU.modifiers));
+           case "wheel":
+             return !("modifiers" in oU) || this._entryModifiersMatch(UU.modifiers, oU.modifiers);
+           case "touch":
+             return !("touchCount" in oU) || UU.touchCount === oU.touchCount;
+           case "keyboard":
+             if ("key" in oU) {
+               if (void 0 === UU.key) return void 0 === oU.key;
+               if (void 0 === oU.key || (Array.isArray(UU.key) ? -1 === UU.key.indexOf(oU.key) : UU.key !== oU.key)) return !1
+             }
+             return !("modifiers" in oU) || this._entryModifiersMatch(UU.modifiers, oU.modifiers)
+         }
```

#### 54. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L210-L211` → after: `L799-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L799-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L799-L801) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L210-L211)

```diff
-       static CreateRGBTexture(rr, Lr, tr, pr) {
-         return new sr(rr, Lr, tr, 4, pr, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
+       _entrySpecificity(UU) {
+         let oU = 0;
+         return "button" in UU && void 0 !== UU.button && oU++, "key" in UU && void 0 !== UU.key && oU++, "touchCount" in UU && void 0 !== UU.touchCount && oU++, "modifiers" in UU && UU.modifiers && oU++, oU
```

#### 55. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L213-L214` → after: `L803-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L803-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L803-L804) · [Before (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L213-L214)

```diff
-       static CreateRGBATexture(rr, Lr, tr, pr) {
-         return new sr(rr, Lr, tr, 5, pr, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
+       _matchModifiers(UU, oU) {
+         return !UU || (void 0 === UU.ctrl || UU.ctrl === (oU?.ctrl ?? !1)) && ((void 0 === UU.shift || UU.shift === (oU?.shift ?? !1)) && (void 0 === UU.alt || UU.alt === (oU?.alt ?? !1)))
```

#### 56. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L216-L217` → after: `L806-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L806-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L806-L808) · [Before (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L216-L217)

```diff
-       static CreateRGBAStorageTexture(rr, Lr, tr, pr) {
-         return new sr(rr, Lr, tr, 5, pr, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
+       _entryModifiersMatch(UU, oU) {
+         if (!oU) return !UU;
+         return void 0 !== oU.ctrl || void 0 !== oU.shift || void 0 !== oU.alt ? (void 0 === oU.ctrl || UU?.ctrl === oU.ctrl) && ((void 0 === oU.shift || UU?.shift === oU.shift) && (void 0 === oU.alt || UU?.alt === oU.alt)) : !UU || void 0 === UU.ctrl && void 0 === UU.shift && voi … [truncated]
```

#### 57. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L219-L223` → after: `L810-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L810-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L810-L835) · [Before (L219-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L219-L223)

```diff
-       static CreateRTexture(rr, Lr, tr, Kr) {
-         let Cr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-           br = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           kr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : pr.f.TRILINEAR_SAMPLINGMODE;
-         return new sr(rr, Lr, tr, 6, Kr, Cr, br, kr, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
+     }
+   },
+   43584: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => wU,
+       f: () => mU
+     });
+     var qU = yU(43384),
+       RU = yU(43388),
+       DU = yU(43587),
+       VU = yU(39975),
+       kU = yU(39979),
+       MU = yU(43603),
+       ZU = yU(43595),
+       nU = yU(43608),
+       TU = yU(43613);
+ ... (10 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L225-L229` → after: `L837-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L837-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L837-L853) · [Before (L225-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L225-L229)

```diff
-       static CreateRStorageTexture(rr, Lr, tr, Kr) {
-         let Cr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-           br = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           kr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : pr.f.TRILINEAR_SAMPLINGMODE;
-         return new sr(rr, Lr, tr, 6, Kr, Cr, br, kr, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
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
+           source: "touch",
+           interaction: "rotate"
+         }, {
+           source: "touch",
+           interaction: "translate"
+ ... (1 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L233` → after: `L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L1074) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L233)

```diff
-   54913: (rr, Lr, tr) => {
+   43342: (UU, oU, yU) => {
```

#### 60. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L235` → after: `L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L1076) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L235)

```diff
-       b: () => pr.b
+       c: () => DU
```

#### 61. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L237-L238` → after: `L1078-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1078-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L1078-L1114) · [Before (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L237-L238)

```diff
-     var pr = tr(43219);
-     (0, pr.c)()
+     var qU = yU(43281);
+     let RU = !1;
+ 
+     function DU() {
+       RU || (RU = !0, qU.d.prototype.getInputElement = function() {
+         return this._renderingCanvas
+       }, qU.d.prototype.getRenderingCanvasClientRect = function() {
+         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
+       }, qU.d.prototype.getInputElementClientRect = function() {
+         return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
+       }, qU.d.prototype.getAspectRatio = function(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const yU = UU.viewport;
+         return this.getRenderWidth(oU) * yU.width / (this.getRenderHeight(oU) * yU.height)
+       }, qU.d.prototype.getScreenAspectRatio = function() {
+         return this.getRenderWidth(!0) / this.getRenderHeight(!0)
+ ... (21 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L240` → after: `L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L1116) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L240)

```diff
-   54865: (rr, Lr, tr) => {
+   43345: (UU, oU, yU) => {
```

#### 63. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L242` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L1118) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L242)

```diff
-       b: () => pr.b
+       b: () => DU
```

#### 64. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L244-L245` → after: `L1120-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1120-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L1120-L1151) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L244-L245)

```diff
-     var pr = tr(43239);
-     (0, pr.f)()
+     var qU = yU(43281);
+     let RU = !1;
+ 
+     function DU() {
+       RU || (RU = !0, qU.d.prototype.getRenderPassNames = function() {
+         return this._renderPassNames
+       }, qU.d.prototype.getCurrentRenderPassName = function() {
+         return this._renderPassNames[this.currentRenderPassId]
+       }, qU.d.prototype.createRenderPassId = function(UU) {
+         const oU = ++qU.d._RenderPassIdCounter;
+         return this._renderPassNames[oU] = UU ?? "NONAME", oU
+       }, qU.d.prototype.releaseRenderPassId = function(UU) {
+         this._renderPassNames[UU] = void 0;
+         for (let oU = 0; oU < this.scenes.length; ++oU) {
+           const yU = this.scenes[oU];
+           for (let oU = 0; oU < yU.meshes.length; ++oU) {
+ ... (16 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L247` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L1153) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L247)

```diff
-   43239: (rr, Lr, tr) => {
+   43351: (UU, oU, yU) => {
```

#### 66. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L249-L250` → after: `L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L1155) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L249-L250)

```diff
-       b: () => yr,
-       f: () => ar
+       c: () => DU
```

#### 67. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L252-L283` → after: `L1157-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1157-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L1157-L1191) · [Before (L252-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L252-L283)

```diff
-     var pr, sr, Kr = tr(39406),
-       Cr = tr(42911),
-       br = tr(43186),
-       kr = tr(43242),
-       Sr = tr(43077),
-       Rr = tr(43248),
-       Nr = tr(42666);
-     class yr extends br.c {
-       _isShaderMaterial(rr) {
-         return !!rr && "ShaderMaterial" === rr.getClassName()
-       }
-       constructor(rr) {
-         let Lr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           pr = arguments.length > 5 ? arguments[5] : void 0,
-           sr = arguments.length > 6 ? arguments[6] : void 0,
-           br = arguments.length > 7 ? arguments[7] : void 0;
- ... (16 more removed lines; see GitHub link above)
+     var qU = yU(43237);
+     let RU = !1;
+ 
+     function DU() {
+       RU || (RU = !0, qU.ThinEngine.prototype.setAlphaMode = function(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         if (this._alphaMode[yU] === UU) {
+           if (!oU) {
+             const oU = 0 === UU;
+             this.depthCullingState.depthMask !== oU && (this.depthCullingState.depthMask = oU)
+           }
+           return
+         }
+         const qU = 0 === UU;
+         this._alphaState.setAlphaBlend(!qU, yU), this._alphaState.setAlphaMode(UU, yU), oU || (this.depthCullingState.depthMask = qU), this._alphaMode[yU] = UU
+ ... (19 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L286-L296` → after: `L1194-L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1194-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L1194-L1195) · [Before (L286-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L286-L296)

```diff
-       getClassName() {
-         return "LinesMesh"
-       }
-       get material() {
-         return this._internalAbstractMeshDataInfo._material
-       }
-       set material(rr) {
-         const Lr = this.material;
-         if (Lr === rr) return;
-         const tr = Lr && this._ownsMaterial;
-         this._ownsMaterial = !1, this._setInternalMaterial(rr), tr && Lr?.dispose()
+       constructor(UU, oU, yU, qU, RU) {
+         super(UU, oU, yU, qU), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = RU
```

#### 69. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L298-L299` → after: `L1197-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1197-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L1197-L1199) · [Before (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L298-L299)

```diff
-       _setInternalMaterial(rr) {
-         this._setMaterial(rr), this.material && (this.material.fillMode = Sr.c.LineListDrawMode, this.material.disableLighting = !0)
+       _cloneRenderTargetWrapper() {
+         let UU;
+         return this._colorTextureArray && this._depthStencilTextureArray ? (UU = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), UU.texture.isReady = !0) : UU = super._cloneRenderTargetWrapper(), UU
```

#### 70. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L301-L302` → after: `L1201-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1201-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L1201-L1202) · [Before (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L301-L302)

```diff
-       get checkCollisions() {
-         return !1
+       _swapRenderTargetWrapper(UU) {
+         super._swapRenderTargetWrapper(UU), UU._framebuffer = this._framebuffer, UU._depthStencilBuffer = this._depthStencilBuffer, UU._MSAAFramebuffer = this._MSAAFramebuffer, UU._colorTextureArray = this._colorTextureArray, UU._depthStencilTextureArray = this._depthStencilTextu … [truncated]
```

#### 71. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L304-L314` → after: `L1204-L1215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1204-L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L1204-L1215) · [Before (L304-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L304-L314)

```diff
-       set checkCollisions(rr) {}
-       _bind(rr, Lr) {
-         if (!this._geometry) return this;
-         const tr = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
-         if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(Lr, tr) : this._geometry._bind(Lr, tr, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMate … [truncated]
-           const {
-             r: rr,
-             g: Lr,
-             b: tr
-           } = this.color;
-           this._color4.set(rr, Lr, tr, this.alpha), this.material.setColor4("color", this._color4)
+       createDepthStencilTexture() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+           RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
+           DU = arguments.length > 5 ? arguments[5] : void 0;
+         if (this._depthStencilBuffer) {
+           const UU = this._engine,
+             oU = UU._currentFramebuffer,
+             yU = this._context;
+           UU._bindUnboundFramebuffer(this._framebuffer), yU.framebufferRenderbuffer(yU.FRAMEBUFFER, yU.DEPTH_STENCIL_ATTACHMENT, yU.RENDERBUFFER, null), yU.framebufferRenderbuffer(yU.FRAMEBUFFER, yU.DEPTH_ATTACHMENT, yU.RENDERBUFFER, null), yU.framebufferRenderbuffer(yU.FRAMEBUFF … [truncated]
```

#### 72. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L316-L321` → after: `L1217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L1217) · [Before (L316-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L316-L321)

```diff
-         return this
-       }
-       _draw(rr, Lr, tr) {
-         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
-         const pr = this.rM().zB();
-         return this._unIndexed ? pr.drawArraysType(Sr.c.LineListDrawMode, rr.verticesStart, rr.verticesCount, tr) : pr.drawElementsType(Sr.c.LineListDrawMode, rr.indexStart, rr.indexCount, tr), this
+         return super.createDepthStencilTexture(UU, oU, yU, qU, RU, DU)
```

#### 73. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L323-L325` → after: `L1219-L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1219-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L1219-L1227) · [Before (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L323-L325)

```diff
-       dispose(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || Lr) && this.material?.dispose(!1, !1, !0), super.dispose(rr)
+       shareDepth(UU) {
+         super.shareDepth(UU);
+         const oU = this._context,
+           yU = this._depthStencilBuffer,
+           qU = UU._MSAAFramebuffer || UU._framebuffer,
+           RU = this._engine;
+         UU._depthStencilBuffer && UU._depthStencilBuffer !== yU && oU.deleteRenderbuffer(UU._depthStencilBuffer), UU._depthStencilBuffer = yU;
+         const DU = UU._generateStencilBuffer ? oU.DEPTH_STENCIL_ATTACHMENT : oU.DEPTH_ATTACHMENT;
+         RU._bindUnboundFramebuffer(qU), oU.framebufferRenderbuffer(oU.FRAMEBUFFER, DU, oU.RENDERBUFFER, yU), RU._bindUnboundFramebuffer(null)
```

#### 74. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L327-L332` → after: `L1229-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1229-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L1229-L1246) · [Before (L327-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L327-L332)

```diff
-       clone(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           tr = arguments.length > 2 ? arguments[2] : void 0;
-         if (Lr && void 0 === Lr._addToSceneRootNodes) {
-           const tr = Lr;
-           return tr.source = this, new yr(rr, this.rM(), tr.parent, tr.source, tr.doNotCloneChildren)
+       _bindTextureRenderTarget(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           yU = arguments.length > 2 ? arguments[2] : void 0,
+           qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         const RU = UU._hardwareTexture;
+         if (!RU) return;
+         const DU = this._framebuffer,
+           VU = this._engine,
+           kU = VU._currentFramebuffer;
+         let MU;
+         if (VU._bindUnboundFramebuffer(DU), VU.Om > 1) {
+           const DU = this._context;
+           MU = DU["COLOR_ATTACHMENT" + oU], UU.is2DArray || UU.is3D ? (yU = yU ?? this.layerIndices?.[oU] ?? 0, DU.framebufferTextureLayer(DU.FRAMEBUFFER, MU, RU.underlyingResource, qU, yU)) : UU.isCube ? (yU = yU ?? this.faceIndices?.[oU] ?? 0, DU.framebufferTexture2D(DU.FRAMEBU … [truncated]
+         } else {
+           const UU = this._context;
+           MU = UU["COLOR_ATTACHMENT" + oU + "_WEBGL"];
+ ... (2 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L334-L340` → after: `L1248-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1248-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L1248-L1250) · [Before (L334-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L334-L340)

```diff
-         return new yr(rr, this.rM(), Lr, this, tr)
-       }
-       createInstance(rr) {
-         const Lr = new qr(rr, this);
-         if (this.xG) {
-           Lr.xG = {};
-           for (const rr in this.xG) Lr.xG[rr] = this.xG[rr]
+         if (UU._autoMSAAManagement && this._MSAAFramebuffer) {
+           const UU = this._context;
+           VU._bindUnboundFramebuffer(this._MSAAFramebuffer), UU.framebufferRenderbuffer(UU.FRAMEBUFFER, MU, UU.RENDERBUFFER, RU.getMSAARenderBuffer())
```

#### 76. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L342` → after: `L1252-L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1252-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L1252-L1257) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L342)

```diff
-         return Lr
+         VU._bindUnboundFramebuffer(kU)
+       }
+       setTexture(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           yU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         super.setTexture(UU, oU, yU), this._bindTextureRenderTarget(UU, oU)
```

#### 77. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L344-L345` → after: `L1259-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1259-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L1259-L1265) · [Before (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L344-L345)

```diff
-       serialize(rr) {
-         super.serialize(rr), rr.color = this.color.VKr(), rr.alpha = this.alpha
+       setLayerAndFaceIndices(UU, oU) {
+         if (super.setLayerAndFaceIndices(UU, oU), !this.textures || !this.layerIndices || !this.faceIndices) return;
+         const yU = this._attachments?.length ?? this.textures.length;
+         for (let qU = 0; qU < yU; qU++) {
+           const UU = this.textures[qU];
+           UU && (UU.is2DArray || UU.is3D ? this._bindTextureRenderTarget(UU, qU, this.layerIndices[qU]) : UU.isCube ? this._bindTextureRenderTarget(UU, qU, this.faceIndices[qU]) : this._bindTextureRenderTarget(UU, qU))
+         }
```

#### 78. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L347-L349` → after: `L1267-L1273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1267-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L1267-L1273) · [Before (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L347-L349)

```diff
-       static Parse(rr, Lr) {
-         const tr = new yr(rr.name, Lr);
-         return tr.color = Kr.d.FromArray(rr.color), tr.alpha = rr.alpha, tr
+       setLayerAndFaceIndex() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           oU = arguments.length > 1 ? arguments[1] : void 0,
+           yU = arguments.length > 2 ? arguments[2] : void 0;
+         if (super.setLayerAndFaceIndex(UU, oU, yU), !this.textures || !this.layerIndices || !this.faceIndices) return;
+         const qU = this.textures[UU];
+         qU.is2DArray || qU.is3D ? this._bindTextureRenderTarget(this.textures[UU], UU, this.layerIndices[UU]) : qU.isCube && this._bindTextureRenderTarget(this.textures[UU], UU, this.faceIndices[UU])
```

#### 79. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L351-L355` → after: `L1275-L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1275-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L1275-L1278) · [Before (L351-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L351-L355)

```diff
-     }
-     yr.ForceGLSL = !1;
-     class qr extends kr.c {
-       constructor(rr, Lr) {
-         super(rr, Lr), this.intersectionThreshold = Lr.intersectionThreshold
+       resolveMSAATextures() {
+         const UU = this._engine,
+           oU = UU._currentFramebuffer;
+         UU._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), UU._bindUnboundFramebuffer(oU)
```

#### 80. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L357-L358` → after: `L1280-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1280-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/312.js#L1280-L1283) · [Before (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/312.js#L357-L358)

```diff
-       getClassName() {
-         return "InstancedLinesMesh"
+       dispose() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
+         const oU = this._context;
+         UU || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebu … [truncated]
```
