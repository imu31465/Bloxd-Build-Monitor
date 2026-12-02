# Changed — Bundle Modifications Report (Part 017 / 079)

- **Updated at**: `2026-12-03T00:40 JST`
- **Part**: `17 / 79` (**273** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 016](part-016.md) · [Part 018 →](part-018.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/288.js` (31brog.767ccb17 → rnibpp.06cc369f · continued)

- **File**: `bundles/bloxd.io/chunks/js/288.js` (406 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1)

#### 66. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5371-L5430` → after: `L6792-L6793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6792-L6793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L6792-L6793) · [Before (L5371-L5430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L5371-L5430)

```diff
-         return null
-       }(rr, tr);
-       if (!sr) return {
-         key: `${Yk}lookLaserNoCollider`
-       };
-       const {
-         entry: Kr,
-         dir: Cr
-       } = sr;
-       return Kr.open[Cr] ? Kr.live[Cr] ? {
-         key: Kr.on ? `${Yk}lookLaserFiring` : `${Yk}lookLaserReady`
-       } : {
-         key: `${Yk}lookLaserBlocked`
-       } : {
-         key: `${Yk}lookLaserClosed`
-       }
- ... (44 more removed lines; see GitHub link above)
+         resetRefreshCounter() {
+           this._currentRefreshId = -1
```

#### 67. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5432-L5461` → after: `L6795-L6796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6795-L6796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L6795-L6796) · [Before (L5432-L5461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L5432-L5461)

```diff
-       }))
-     }
- 
-     function Ok(rr) {
-       var Lr;
-       return "noPower" === rr.baf2ColState && rr.baf2ColRxState ? qk({
-         baf2RxState: rr.baf2ColRxState,
-         baf2RxFlags: 0,
-         baf2RxHeat: null !== (Lr = rr.baf2ColRxHeat) && void 0 !== Lr ? Lr : 0
-       }) : null
-     }
- 
-     function Ak(rr) {
-       const Lr = Ks(rr.baf2ColSpots).filter(Boolean).length,
-         tr = Ks(rr.baf2ColLive);
-       let pr = 0,
- ... (14 more removed lines; see GitHub link above)
+         setFragment(UU) {
+           this._fragment = UU
```

#### 68. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5463-L5466` → after: `L6798-L6799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6798-L6799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L6798-L6799) · [Before (L5463-L5466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L5463-L5466)

```diff
-       } : {
-         key: `${Yk}colSub`,
-         params: {
-           lasers: String(pr)
+         get refreshRate() {
+           return this._refreshRate
```

#### 69. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5468-L5479` → after: `L6801-L6802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6801-L6802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L6801-L6802) · [Before (L5468-L5479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L5468-L5479)

```diff
-       }
-     }
- 
-     function dk(rr) {
-       const Lr = Ok(rr);
-       if ("idle" === rr.baf2ColRxState && Lr) return {
-         key: `${Yk}colState_noPowerIdle`
-       };
-       if (Lr) return {
-         key: `${Yk}colState_noPowerReactor`,
-         keys: {
-           state: Lr.label
+         set refreshRate(UU) {
+           this._refreshRate = UU, this.resetRefreshCounter()
```

#### 70. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5481-L5501` → after: `L6804-L6805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6804-L6805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L6804-L6805) · [Before (L5481-L5501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L5481-L5501)

```diff
-       };
-       if ("noInput" !== rr.baf2ColState) return {
-         key: `${Yk}colState_${rr.baf2ColState}`
-       };
-       const tr = String(Math.max(0, bp.NOVA_SA - rr.baf2ColSa)),
-         pr = String(Math.max(0, bp.NOVA_GD - rr.baf2ColGd));
-       return "0" !== tr && "0" !== pr ? {
-         key: `${Yk}colState_noInput`,
-         params: {
-           sa: tr,
-           gd: pr
-         }
-       } : "0" !== tr ? {
-         key: `${Yk}colState_noStarAlloy`,
-         params: {
-           sa: tr
- ... (5 more removed lines; see GitHub link above)
+         _shouldRender() {
+           return this.isEnabled && this.isReady() && this._texture ? !this._fallbackTextureUsed && (-1 === this._currentRefreshId || this.refreshRate === this._currentRefreshId ? (this._currentRefreshId = 1, this._frameId++, !0) : (this._currentRefreshId++, !1)) : (this._texture  … [truncated]
```

#### 71. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5503-L5545` → after: `L6807-L6808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6807-L6808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L6807-L6808) · [Before (L5503-L5545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L5503-L5545)

```diff
-       } : {
-         key: `${Yk}colState_running`
-       }
-     }
- 
-     function Ik(rr) {
-       return rr.baf2ColP < 0 ? `${Yk}colNext` : function(rr) {
-         const Lr = rr.baf2ColState;
-         return rr.baf2ColP >= 0 && ("blocked" === Lr || "noLasers" === Lr || "noPower" === Lr)
-       }(rr) ? `${Yk}colStalled` : null === Xk(rr) ? `${Yk}colMaking` : `${Yk}colNovaIn`
-     }
- 
-     function Xk(rr) {
-       if (rr.baf2ColP < 0 || rr.baf2ColWant <= 0) return null;
-       const Lr = rr.baf2ColFocusPerS * Math.min(1, rr.baf2ColDraw / rr.baf2ColWant);
-       return Lr > 0 ? Math.max(0, bp.NOVA_FOCUS - rr.baf2ColP) / Lr : null
- ... (27 more removed lines; see GitHub link above)
+         getRenderSize() {
+           return this._size
```

#### 72. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5547-L5578` → after: `L6810-L6815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6810-L6815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L6810-L6815) · [Before (L5547-L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L5547-L5578)

```diff
-         tr.supports.push(...Mk(Kr, Lr)), 0 === Cr.length ? tr.free.push(Kr) : (tr.blocked.push(Kr), tr.gaps.push(...Cr))
-       }
-       return tr
-     }
-     const mk = bp.LASER_D - .25,
-       Gk = 4,
-       Qk = 2,
-       Vk = 16;
-     const zk = {
-         colours: [
-           [90, 255, 60],
-           [30, 200, 40]
-         ],
-         alpha: .9,
-         size: [.07, .14],
-         life: [.8, 1.4],
- ... (16 more removed lines; see GitHub link above)
+         resize(UU, oU) {
+           if (this._fallbackTextureUsed || !this._rtWrapper || !this._texture) return;
+           const yU = this._texture.isCube;
+           this._rtWrapper.dispose();
+           const qU = this._createRtWrapper(yU, UU, oU, this._textureType);
+           this._texture = qU.texture, this._size = UU, this._generateMipMaps = oU
```

#### 73. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5580-L5671` → after: `L6817-L6818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6817-L6818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L6817-L6818) · [Before (L5580-L5671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L5580-L5671)

```diff
-       };
- 
-     function rS(rr, Lr) {
-       const tr = {
-         ...Lr.params
-       };
-       for (const [sr, Kr] of Object.entries(null !== (pr = Lr.keys) && void 0 !== pr ? pr : {})) {
-         var pr;
-         tr[sr] = rr(Kr)
-       }
-       return tr
-     }
-     const LS = "buildAFactory2Game:",
-       tS = 2 * bp.LASER_D + 1,
-       pS = bp.LASER_D;
- 
- ... (76 more removed lines; see GitHub link above)
+         _checkUniform(UU) {
+           -1 === this._uniforms.indexOf(UU) && this._uniforms.push(UU)
```

#### 74. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5673-L5745` → after: `L6820-L6862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6820-L6862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L6820-L6862) · [Before (L5673-L5745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L5673-L5745)

```diff
-       }
-       for (const [qr, , Br] of null !== (Rr = null === tr || void 0 === tr ? void 0 : tr.blockers) && void 0 !== Rr ? Rr : []) {
-         var Rr, Nr, yr;
-         const rr = qr - (null !== (Nr = null === tr || void 0 === tr ? void 0 : tr.focus[0]) && void 0 !== Nr ? Nr : 0),
-           Lr = Br - (null !== (yr = null === tr || void 0 === tr ? void 0 : tr.focus[2]) && void 0 !== yr ? yr : 0);
-         kr.push((0, jK.jsx)("i", {
-           className: "Baf2ColDiagramBlocker",
-           style: bS(rr, Lr)
-         }, `block${rr},${Lr}`))
-       }
-       return (0, jK.jsxs)("div", {
-         className: "Baf2ColDiagram",
-         "aria-hidden": "true",
-         children: [kr, (0, jK.jsx)("i", {
-           className: "Baf2ColDiagramFocus"
-         })]
- ... (57 more removed lines; see GitHub link above)
+         setTexture(UU, oU) {
+           return -1 === this._samplers.indexOf(UU) && this._samplers.push(UU), this._textures[UU] = oU, this
+         }
+         setFloat(UU, oU) {
+           return this._checkUniform(UU), this._floats[UU] = oU, this
+         }
+         setInt(UU, oU) {
+           return this._checkUniform(UU), this._ints[UU] = oU, this
+         }
+         setFloats(UU, oU) {
+           return this._checkUniform(UU), this._floatsArrays[UU] = oU, this
+         }
+         setColor3(UU, oU) {
+           return this._checkUniform(UU), this._colors3[UU] = oU, this
+         }
+         setColor4(UU, oU) {
+ ... (27 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5747-L5834` → after: `L6864-L6882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6864-L6882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L6864-L6882) · [Before (L5747-L5834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L5747-L5834)

```diff
-           })
-         }), tr > pr && (0, jK.jsx)("span", {
-           className: "Baf2ColTileSoft",
-           children: Kr(`${LS}colIntakeHeld`, {
-             amount: String(tr),
-             cap: String(sr)
-           })
-         })]
-       })
-     }
- 
-     function NS(rr) {
-       let {
-         item: Lr
-       } = rr;
-       const {
- ... (72 more removed lines; see GitHub link above)
+             for (const UU in this._vectors2) this._drawWrapper.effect.setVector2(UU, this._vectors2[UU]);
+             for (const UU in this._vectors3) this._drawWrapper.effect.setVector3(UU, this._vectors3[UU]);
+             for (const UU in this._vectors4) this._drawWrapper.effect.setVector4(UU, this._vectors4[UU]);
+             for (const UU in this._matrices) this._drawWrapper.effect.setMatrix(UU, this._matrices[UU])
+           }
+           if (!this._texture || !this._rtWrapper) return;
+           yU._enableGPUDebugMarkers && yU._debugPushGroup?.(`procedural texture generation for ${this.name}`);
+           const qU = yU.currentViewport;
+           if (this.isCube)
+             for (let RU = 0; RU < 6; RU++) yU.bindFramebuffer(this._rtWrapper, RU, void 0, void 0, !0), yU.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._drawWrapper.effect.setFloat("face", RU), this.autoClear && yU.clear(oU.clearColor, !0, ! … [truncated]
+           else {
+             let UU = 1;
+             this._rtWrapper.is3D ? UU = this._rtWrapper.depth : this._rtWrapper.is2DArray && (UU = this._rtWrapper.layers);
+             for (let qU = 0; qU < UU; qU++) {
+               if (yU.bindFramebuffer(this._rtWrapper, 0, void 0, void 0, !0, 0, qU), yU.bindBuffers(this._vertexBuffers, this._indexBuffer, this._drawWrapper.effect), this._rtWrapper.is3D || this._rtWrapper.is2DArray) {
+                 this._drawWrapper.effect?.setFloat("layer", 1 !== UU ? qU / (UU - 1) : 0), this._drawWrapper.effect?.setInt("layerNum", qU);
+ ... (3 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L5837-L6029` → after: `L6885-L6968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6885-L6968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L6885-L6968) · [Before (L5837-L6029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L5837-L6029)

```diff
-           return "running" === rr.baf2ColState && Lr && Lr.draw > 0 ? {
-             ...Lr,
-             beamsOn: !0
-           } : {
-             focus: 0,
-             draw: 0,
-             beamsOn: !1
-           }
-         }(Sr, er.current);
-       er.current = xr.draw > 0 ? xr : null;
-       const jr = "slowed" === Sr.baf2ColState || "noPower" === Sr.baf2ColState,
-         gr = Xk(Sr),
-         cr = null !== Nr && void 0 !== Nr ? Nr : Sr.baf2ColHold,
-         lr = function(rr) {
-           var Lr, tr;
-           return "idle" === rr.baf2ColRxState ? null : null !== (Lr = null === (tr = Ok(rr)) || void 0 === tr ? void 0 : tr.fix) && void 0 !== Lr ? Lr : null
- ... (177 more removed lines; see GitHub link above)
+           qU && yU.setViewport(qU), this.isCube && yU.generateMipMapsForCubemap(this._texture, !0), yU._enableGPUDebugMarkers && yU._debugPopGroup?.(), this.onGenerated && this.onGenerated(), this.onGeneratedObservable.notifyObservers(this)
+         }
+         clone() {
+           const oU = this.getSize(),
+             yU = new UU(this.name, oU.width, this._fragment, this.iW(), this._fallbackTexture, this._generateMipMaps);
+           return yU.hasAlpha = this.hasAlpha, yU.level = this.level, yU.coordinatesMode = this.coordinatesMode, yU
+         }
+         dispose() {
+           const UU = this.iW();
+           if (!UU) return;
+           const oU = UU.proceduralTextures.indexOf(this);
+           oU >= 0 && UU.proceduralTextures.splice(oU, 1);
+           const yU = this._vertexBuffers[gU.n.PositionKind];
+           yU && (yU.dispose(), this._vertexBuffers[gU.n.PositionKind] = null), this._indexBuffer && this._fullEngine._releaseBuffer(this._indexBuffer) && (this._indexBuffer = null), this.onGeneratedObservable.clear(), this.onBeforeGenerationObservable.clear(), super.dispose()
+         }
+       }, (() => {
+ ... (68 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6031-L6039` → after: `L6970-L6971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6970-L6971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L6970-L6971) · [Before (L6031-L6039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6031-L6039)

```diff
-       })
-     }
-     const BS = "buildAFactory2Game:",
-       aS = 36e5,
-       eS = 864e5;
- 
-     function ZS(rr, Lr, tr) {
-       return Math.max(0, Math.ceil((rr + Lr - Math.max(tr, rr)) / 1e3))
-     }
+       })(), UU
+     })();
```

#### 78. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6042` → after: `L6974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L6974) · [Before (L6042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6042)

```diff
-       return rr.trim().replace(/\s+/g, " ").slice(0, 24).trim()
+       return "texture" in UU
```

#### 79. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6046` → after: `L6978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L6978) · [Before (L6046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6046)

```diff
-       return "Homestead" === rr
+       return "value" in UU
```

#### 80. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6048-L6050` → after: `L6980-L6998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6980-L6998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L6980-L6998) · [Before (L6048-L6050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6048-L6050)

```diff
- 
-     function xS(rr) {
-       return function(rr) {
+     async function My(UU, oU, qU) {
+       const RU = [oU.red, oU.green, oU.blue, oU.alpha],
+         DU = [],
+         VU = [];
+       for (let yU = 0; yU < 4; yU++) {
+         const UU = RU[yU];
+         if (UU)
+           if (Vy(UU)) {
+             if (UU.sourceChannel < 0 || UU.sourceChannel > 3) throw new Error("Source channel must be between 0 and 3 (R, G, B, A)");
+             let oU = DU.indexOf(UU.texture); - 1 === oU && (oU = DU.length, DU.push(UU.texture)), VU[yU] = oU
+           } else {
+             if (!ky(UU)) throw new Error("Invalid channel input configuration");
+             if (UU.value < 0 || UU.value > 1) throw new Error("Constant value must be between 0.0 and 1.0");
+             VU[yU] = -1
+           }
+         else VU[yU] = -1
+ ... (3 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6053-L6054` → after: `L7001-L7045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7001-L7045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L7001-L7045) · [Before (L6053-L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6053-L6054)

```diff
-           const rr = /^Island ([1-9]\d{0,5})$/.exec(tr);
-           rr && (Lr = Math.max(Lr, Number(rr[1])))
+           const yU = oU.getSize(),
+             qU = Math.max(yU.width, yU.height);
+           qU > UU && (UU = qU, kU = yU.width === yU.height ? UU : yU)
+         }
+       }
+       kU = kU || 512;
+       const MU = [],
+         ZU = new Set;
+       for (let yU = 0; yU < 4; yU++) {
+         const UU = RU[yU],
+           oU = ["RED", "GREEN", "BLUE", "ALPHA"][yU];
+         if (UU && Vy(UU)) {
+           MU.push(`${oU}_FROM_TEXTURE`);
+           const UU = VU[yU];
+           ZU.add(UU)
+         }
+ ... (29 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6056-L6057` → after: `L7047-L7056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7047-L7056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L7047-L7056) · [Before (L6056-L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6056-L6057)

```diff
-         return `Island ${Lr+1}`
-       }(rr.map((rr => rr.baf2IslandName)))
+       }
+       return await new Promise(((UU, oU) => {
+         TU.executeWhenReady((() => {
+           try {
+             TU.render(), UU(TU)
+           } catch (yU) {
+             oU(yU instanceof Error ? yU : new Error(String(yU)))
+           }
+         }))
+       }))
```

#### 83. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6061-L6070` → after: `L7060-L7063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7060-L7063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L7060-L7063) · [Before (L6061-L6070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6061-L6070)

```diff
-       return function(rr) {
-         return `${BS}islandsBlocked${rr[0].toUpperCase()}${rr.slice(1)}`
-       }("degraded" === rr && 0 === Lr ? "stuck" : rr)
-     }
- 
-     function gS(rr) {
-       return rr.filter((rr => {
-         var Lr;
-         return !rr.baf2IslandActive && void 0 === rr.baf2IslandUnreadable && void 0 === (null === (Lr = rr.baf2IslandCoop) || void 0 === Lr ? void 0 : Lr.baf2CoopState)
-       })).length
+       return {
+         texture: UU,
+         sourceChannel: oU
+       }
```

#### 84. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6074` → after: `L7067-L7069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7067-L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L7067-L7069) · [Before (L6074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6074)

```diff
-       return "coopMoving" === rr || "coopUnreachable" === rr
+       return {
+         value: UU
+       }
```

#### 85. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6077-L6078` → after: `L7072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L7072) · [Before (L6077-L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6077-L6078)

```diff
-     function lS(rr, Lr) {
-       const tr = Lr > 0;
+     function Ty(UU, oU, yU, qU) {
```

#### 86. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6080-L6082` → after: `L7074-L7077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7074-L7077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L7074-L7077) · [Before (L6080-L6082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6080-L6082)

```diff
-         change: null === rr && !tr,
-         switch: (null === rr || "degraded" === rr || cS(rr)) && !tr,
-         rename: "loading" !== rr && "degraded" !== rr && "stuck" !== rr
+         red: UU,
+         green: oU,
+         blue: yU,
+         alpha: qU
```

#### 87. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6085-L6087` → after: `L7080-L7088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7080-L7088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L7080-L7088) · [Before (L6085-L6087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6085-L6087)

```diff
- 
-     function fS(rr, Lr) {
-       return void 0 === rr || "corrupt" === rr && Lr
+     var hy = yU(43219),
+       Py = yU(43312),
+       py = yU(39994),
+       my = yU(43366),
+       Cy = yU(43297);
+     class wy {
+       constructor() {
+         this.renderWidth = 512, this.renderHeight = 256, this.textureSize = 512, this.deterministicLockstep = !1, this.lockstepMaxSteps = 4
+       }
```

#### 88. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6089-L6094` → after: `L7090-L7236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7090-L7236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L7090-L7236) · [Before (L6089-L6094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6089-L6094)

```diff
-     const uS = YC;
- 
-     function HS(rr, Lr, tr) {
-       if (null !== rr && void 0 !== rr && rr.untilGone) {
-         var pr;
-         return !("dismiss" === rr.untilGone && void 0 === (null === (pr = Lr.baf2IslandCoop) || void 0 === pr ? void 0 : pr.baf2CoopState)) && tr - rr.atMs < 32500
+     class Ky extends hy.e {
+       isDeterministicLockStep() {
+         return this._options.deterministicLockstep
+       }
+       getLockstepMaxSteps() {
+         return this._options.lockstepMaxSteps
+       }
+       getHardwareScalingLevel() {
+         return 1
+       }
+       get supportsUniformBuffers() {
+         return !!this._options?.enableMultiview || this.Om > 1 && !this.disableUniformBuffers
+       }
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new wy;
+         super(null), void 0 === UU.deterministicLockstep && (UU.deterministicLockstep = !1), void 0 !== UU.timeStep && (this._timeStep = UU.timeStep), void 0 === UU.lockstepMaxSteps && (UU.lockstepMaxSteps = 4), this._options = UU, py.d.SetMatrixPrecision(!!UU.useHighPrecisionMat … [truncated]
+ ... (131 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6096` → after: `L7238-L7450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7238-L7450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L7238-L7450) · [Before (L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6096)

```diff
-       return void 0 !== rr && tr - rr.atMs < uS && Lr.baf2IslandName === rr.from
+       enableEffect(UU) {
+         UU = null !== UU && (0, Cy.b)(UU) ? UU.effect : UU, this._currentEffect = UU, UU && (UU.onBind && UU.onBind(UU), UU._onBindObservable && UU._onBindObservable.notifyObservers(UU))
+       }
+       setStateCullFaceType(UU, oU) {}
+       setState(UU) {}
+       setIntArray(UU, oU) {
+         return !0
+       }
+       setIntArray2(UU, oU) {
+         return !0
+       }
+       setIntArray3(UU, oU) {
+         return !0
+       }
+       setIntArray4(UU, oU) {
+         return !0
+ ... (197 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6098` → after: `L7452-L7456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7452-L7456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L7452-L7456) · [Before (L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6098)

```diff
-     const ES = YC;
+     const ey = 1e-6,
+       ly = new CU.Color3(.04, .04, .04),
+       sy = 1024,
+       ry = CU.Color3.White(),
+       ay = CU.Color3.BlackReadOnly;
```

#### 91. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6101` → after: `L7459-L7476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7459-L7476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L7459-L7476) · [Before (L6101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6101)

```diff
-       return "core" === (null === rr || void 0 === rr ? void 0 : rr.kind) ? rr.core : "islands" === (null === rr || void 0 === rr ? void 0 : rr.kind) ? rr.backToCore : void 0
+       switch (UU) {
+         case "image/jpeg":
+         case "image/png":
+         case "image/webp":
+         case "image/avif":
+         case "image/ktx2":
+           return !0;
+         default:
+           return !1
+       }
+     }
+ 
+     function Jy(UU, oU, yU) {
+       if (oU < ly.r) return 0;
+       const qU = ly.r,
+         RU = UU * yU / (1 - ly.r) + oU - 2 * ly.r,
+ ... (2 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6105` → after: `L7480-L7495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7480-L7495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L7480-L7495) · [Before (L6105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6105)

```diff
-       return `\0${rr}\0`
+       const oU = UU.diffuseColor.toLinearSpace(UU.iW().Ep().useExactSrgbConversions).scale(.5),
+         yU = UU.alpha,
+         qU = function(UU) {
+           let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new tU.p(0, 1),
+             yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new tU.p(0, .1),
+             qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new tU.p(0, .1),
+             RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new tU.p(1300, .1);
+           return function(UU, oU, yU, qU, RU) {
+             return (1 - UU) * (1 - UU) * (1 - UU) * oU + 3 * (1 - UU) * (1 - UU) * UU * yU + 3 * (1 - UU) * UU * UU * qU + UU * UU * UU * RU
+           }(Math.pow(UU / RU.x, .333333), oU.y, yU.y, qU.y, RU.y)
+         }(FU.Clamp(UU.specularPower, 0, sy));
+       return {
+         baseColorFactor: [oU.r, oU.g, oU.b, yU],
+         metallicFactor: 0,
+         roughnessFactor: qU
+       }
```

#### 93. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6109-L6116` → after: `L7499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L7499) · [Before (L6109-L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6109-L6116)

```diff
-       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const pr = {
-         ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
-       };
-       for (const Kr of Object.keys(tr)) pr[Kr] = FS(Kr);
-       let sr = Object.keys(pr).length > 0 ? rr(Lr, pr) : rr(Lr);
-       for (const [Kr, Cr] of Object.entries(tr)) sr = sr.split(FS(Kr)).join(Cr);
-       return sr
+       oU.needAlphaBlending() ? UU.alphaMode = "BLEND" : oU.needAlphaTesting() && (UU.alphaMode = "MASK", UU.alphaCutoff = oU.alphaCutOff)
```

#### 94. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6119-L6120` → after: `L7502-L7505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7502-L7505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L7502-L7505) · [Before (L6119-L6120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6119-L6120)

```diff
-     function nS(rr, Lr) {
-       return rr ? Lr ? "enabled" : "disabled" : "hidden"
+     function Qy(UU, oU, yU) {
+       const qU = new Uint8Array(UU * oU * 4);
+       for (let RU = 0; RU < qU.length; RU += 4) qU[RU] = qU[RU + 1] = qU[RU + 2] = qU[RU + 3] = 255;
+       return sU.b.CreateRGBATexture(qU, UU, oU, yU)
```

#### 95. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6130-L6131` → after: `L7509-L7516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7509-L7516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L7509-L7516) · [Before (L6130-L6131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6130-L6131)

```diff
-       var Lr;
-       return "member" !== (null === (Lr = rr.baf2IslandCoop) || void 0 === Lr ? void 0 : Lr.baf2CoopRole) && "newer" !== rr.baf2IslandUnreadable
+       if (UU instanceof Uint8Array) {
+         const oU = UU.length,
+           yU = new Float32Array(UU.length);
+         for (let qU = 0; qU < oU; ++qU) yU[qU] = UU[qU] / 255;
+         return yU
+       }
+       if (UU instanceof Float32Array) return UU;
+       throw new Error("Unsupported pixel format!")
```

#### 96. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6133-L6200` → after: `L7518-L7646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7518-L7646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L7518-L7646) · [Before (L6133-L6200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6133-L6200)

```diff
- 
-     function JS(rr, Lr, tr, pr, sr, Kr) {
-       const Cr = rr.baf2IslandActive,
-         br = rr.baf2IslandUnreadable,
-         kr = rr.baf2IslandCoop,
-         Sr = function(rr, Lr, tr) {
-           return {
-             switch: rr.switch && void 0 === Lr,
-             delete: rr.change && fS(Lr, tr)
-           }
-         }(Lr, br, pr),
-         Rr = Cr && void 0 !== kr && void 0 === kr.baf2CoopState && "coopUnreachable" === Kr,
-         Nr = {
-           switch: nS((!Cr || Rr) && void 0 === br, Rr || Sr.switch),
-           switchLabel: Rr ? "tryAgain" : "switch",
-           rename: nS(!0, Lr.rename),
- ... (52 more removed lines; see GitHub link above)
+     class Hy {
+       constructor(UU) {
+         this._exporter = UU, this._textureMap = new Map, this._internalTextureToImage = {}
+       }
+       getTextureInfo(UU) {
+         return UU ? this._textureMap.get(UU.uniqueId) ?? null : null
+       }
+       async exportStandardMaterialAsync(UU, oU) {
+         const yU = Gy(UU),
+           qU = {
+             name: UU.name
+           };
+         if (null == UU.backFaceCulling || UU.backFaceCulling || (UU.twoSidedLighting || RU.Tools.Warn(UU.name + ": Back-face culling disabled and two-sided lighting disabled is not supported in glTF."), qU.doubleSided = !0), oU) {
+           const oU = [],
+             RU = UU.diffuseTexture;
+           RU && oU.push(this.exportTextureAsync(RU).then((UU => {
+ ... (113 more added lines; see GitHub link above)
```

#### 97. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6203-L6230` → after: `L7649-L7650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7649-L7650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L7649-L7650) · [Before (L6203-L6230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6203-L6230)

```diff
-       if ("member" === kr.baf2CoopRole) return {
-         ...Nr,
-         rename: "hidden",
-         delete: "hidden",
-         deleteWaits: !1,
-         people: "hidden",
-         leave: nS(!0, Cr ? Lr.switch : Lr.rename)
-       };
-       const er = kr.baf2CoopManageHere;
-       let Zr = null;
-       var vr;
-       er || Cr ? yr && Br ? Zr = {
-         key: `${BS}islandsCoopDeleteMembers`
-       } : yr && tr && (Zr = {
-         key: `${BS}islandsCoopKeepOwn`
-       }) : Zr = {
- ... (12 more removed lines; see GitHub link above)
+       _getPerceivedBrightness(UU) {
+         return Math.sqrt(.299 * UU.r * UU.r + .587 * UU.g * UU.g + .114 * UU.b * UU.b)
```

#### 98. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6232-L6242` → after: `L7652-L7653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7652-L7653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L7652-L7653) · [Before (L6232-L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6232-L6242)

```diff
-     }
- 
-     function WS(rr) {
-       var Lr;
-       const tr = rr.baf2IslandCoop;
-       if ("owner" !== (null === tr || void 0 === tr ? void 0 : tr.baf2CoopRole) || void 0 !== tr.baf2CoopState || null === (Lr = tr.baf2CoopLeft) || void 0 === Lr || !Lr.length) return null;
-       const pr = rr.baf2IslandActive && tr.baf2CoopManageHere;
-       return {
-         left: tr.baf2CoopLeft,
-         claim: pr,
-         goThere: !pr && tr.baf2CoopManageHere
+       _getMaxComponent(UU) {
+         return Math.max(UU.r, Math.max(UU.g, UU.b))
```

#### 99. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6244-L6258` → after: `L7655-L7737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7655-L7737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L7655-L7737) · [Before (L6244-L6258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6244-L6258)

```diff
-     }
- 
-     function PS(rr) {
-       return rr.baf2CoopMembers.length >= rr.baf2CoopMax
-     }
- 
-     function oS(rr, Lr, tr) {
-       return void 0 !== rr && Lr < rr.answer && tr - rr.atMs < uS
-     }
-     const OS = "buildAFactory2Game:";
- 
-     function AS(rr, Lr) {
-       return {
-         onKeyDown: tr => {
-           tr.stopPropagation(), tr.nativeEvent.isComposing || 229 === tr.nativeEvent.keyCode || ("Enter" === tr.key ? (tr.preventDefault(), rr()) : "Escape" === tr.key && (tr.preventDefault(), Lr()))
+       async _convertMetalRoughFactorsToMetallicRoughnessAsync(UU, oU, yU, qU, RU, DU, VU, kU, MU) {
+         const ZU = [],
+           nU = {
+             baseColor: UU,
+             metallic: oU,
+             roughness: yU
+           };
+         if (MU)
+           if (VU instanceof Uy) {
+             if (VU.geometryOpacityTexture) {
+               const UU = qU && qU.getInternalTexture() ? qU.getInternalTexture().uniqueId : 0,
+                 oU = VU.geometryOpacityTexture && VU.geometryOpacityTexture.getInternalTexture() ? VU.geometryOpacityTexture.getInternalTexture().uniqueId : 0,
+                 yU = Number(`${UU}${oU}`),
+                 RU = this._textureMap.get(yU);
+               RU ? kU.baseColorTexture = RU : ZU.push(My("baseColorOpacityTexture", Ty(qU ? Zy(qU, 0) : ny(1), qU ? Zy(qU, 1) : ny(1), qU ? Zy(qU, 2) : ny(1), Zy(VU.geometryOpacityTexture, 0)), VU.iW()).then((async UU => {
+                 const oU = await this.exportTextureAsync(UU, yU);
+ ... (67 more added lines; see GitHub link above)
```

#### 100. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6261-L6266` → after: `L7741-L7750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7741-L7750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L7741-L7750) · [Before (L6261-L6266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6261-L6266)

```diff
-     }
- 
-     function dS(rr) {
-       return {
-         onKeyDown: Lr => {
-           "Escape" !== Lr.key || Lr.nativeEvent.isComposing || (Lr.preventDefault(), Lr.stopPropagation(), rr())
+       _getGLTFTextureWrapMode(UU) {
+         switch (UU) {
+           case lU.c.WRAP_ADDRESSMODE:
+             return 10497;
+           case lU.c.CLAMP_ADDRESSMODE:
+             return 33071;
+           case lU.c.MIRROR_ADDRESSMODE:
+             return 33648;
+           default:
+             return RU.Tools.Error(`Unsupported Texture Wrap Mode ${UU}!`), 10497
```

#### 101. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6269-L6300` → after: `L7753-L7895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7753-L7895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L7753-L7895) · [Before (L6269-L6300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6269-L6300)

```diff
-     }
- 
-     function IS(rr) {
-       rr.currentTarget.select()
-     }
- 
-     function XS(rr, Lr) {
-       (0, pr.useEffect)((() => {
-         var tr;
-         rr && (null === (tr = Lr.current) || void 0 === tr || tr.scrollIntoView({
-           block: "nearest"
-         }))
-       }), [rr, Lr])
-     }
- 
-     function MS(rr) {
- ... (16 more removed lines; see GitHub link above)
+       async _convertSpecGlossFactorsToMetallicRoughnessAsync(UU, oU, yU) {
+         const qU = {
+             diffuseColor: UU._albedoColor,
+             specularColor: UU._reflectivityColor,
+             glossiness: UU._microSurface
+           },
+           RU = UU._albedoTexture,
+           DU = UU._reflectivityTexture,
+           VU = UU._useMicroSurfaceFromReflectivityMapAlpha;
+         if (DU && !VU) return await Promise.reject("_ConvertPBRMaterial: Glossiness values not included in the reflectivity texture are currently not supported");
+         if ((RU || DU) && yU) {
+           this._exporter._materialNeedsUVsSet.add(UU);
+           const yU = this._exportTextureSampler(RU || DU),
+             VU = await this._convertSpecularGlossinessTexturesToMetallicRoughnessAsync(RU, DU, qU),
+             kU = this._exporter._textures;
+           if (VU.baseColorTextureData) {
+ ... (127 more added lines; see GitHub link above)
```

#### 102. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6302-L6303` → after: `L7897-L7913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7897-L7913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L7897-L7913) · [Before (L6302-L6303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6302-L6303)

```diff
-             }(rr, sr, window.innerHeight, Cr);
-           tr((rr => (null === rr || void 0 === rr ? void 0 : rr.marginTop) === (null === br || void 0 === br ? void 0 : br.marginTop) && (null === rr || void 0 === rr ? void 0 : rr.maxHeight) === (null === br || void 0 === br ? void 0 : br.maxHeight) ? rr : br))
+             }(oU.type);
+           let kU = DU + VU;
+           yU.some((UU => UU.uri === kU)) && (kU = `${DU}_${RU.Tools.RandomId()}${VU}`), qU = {
+             name: UU,
+             uri: kU
+           }, this._exporter._imageData[kU] = oU
+         }
+         return yU.push(qU), yU.length - 1
+       }
+       _exportTextureInfo(UU, oU, yU) {
+         const qU = this._exporter._textures;
+         let RU = qU.findIndex((yU => yU.sampler == oU && yU.source === UU)); - 1 === RU && (RU = qU.length, qU.push({
+           source: UU,
+           sampler: oU
+         }));
+         const DU = {
+ ... (1 more added lines; see GitHub link above)
```

#### 103. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6305-L6310` → after: `L7915-L7922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7915-L7922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L7915-L7922) · [Before (L6305-L6310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6305-L6310)

```diff
-         sr();
-         const Kr = new ResizeObserver(sr);
-         return Kr.observe(Lr), window.addEventListener("resize", sr), () => {
-           Kr.disconnect(), window.removeEventListener("resize", sr)
-         }
-       }), [rr]), Lr
+         return yU && (DU.texCoord = yU), DU
+       }
+       _exportTextureSampler(UU) {
+         const oU = this._getTextureSampler(UU),
+           yU = this._exporter._samplers,
+           qU = yU.findIndex((UU => UU.minFilter === oU.minFilter && UU.magFilter === oU.magFilter && UU.wrapS === oU.wrapS && UU.wrapT === oU.wrapT));
+         return -1 !== qU ? qU : (yU.push(oU), yU.length - 1)
+       }
```

#### 104. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6313-L6316` → after: `L7930-L7937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7930-L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L7930-L7937) · [Before (L6313-L6316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6313-L6316)

```diff
-     function hS() {
-       (0, pr.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
-         document.documentElement.classList.remove("Baf2IslandsOverlayShown")
-       })), [])
+     function vy(UU, oU) {
+       if (!(UU instanceof TU.d)) return !1;
+       if (oU) {
+         if (!UU.getWorldMatrix().equalsWithEpsilon(qU.Matrix.IdentityReadOnly, Ny.b)) return !1
+       } else {
+         if (!UU.getWorldMatrix().multiplyToRef(zy, qU.TmpVectors.Matrix[0]).equalsWithEpsilon(qU.Matrix.IdentityReadOnly, Ny.b)) return !1
+       }
+       return !(UU instanceof hU.b && UU.geometry)
```

#### 105. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6319-L6323` → after: `L7944-L7960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7944-L7960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L7944-L7960) · [Before (L6319-L6323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6319-L6323)

```diff
-     function mS(rr) {
-       (0, pr.useEffect)((() => {
-         var Lr;
-         null === (Lr = rr.current) || void 0 === Lr || Lr.focus()
-       }), [rr])
+     function By(UU, oU) {
+       const {
+         byteOffset: yU,
+         byteStride: qU,
+         type: RU,
+         normalized: DU
+       } = UU, VU = UU.getSize(), kU = oU.reduce(((UU, oU) => oU.getTotalVertices() > UU ? oU.getTotalVertices() : UU), -Number.MAX_VALUE);
+       return {
+         byteOffset: yU,
+         byteStride: qU,
+         componentCount: VU,
+         type: RU,
+         count: kU * VU,
+         normalized: DU,
+         totalVertices: kU,
+         kind: UU.getKind()
+ ... (1 more added lines; see GitHub link above)
```

#### 106. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6327-L6335` → after: `L7964-L7978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7964-L7978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L7964-L7978) · [Before (L6327-L6335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6327-L6335)

```diff
-       const [Lr, tr] = (0, pr.useState)(Date.now);
-       return (0, pr.useEffect)((() => {
-         const Lr = window.setInterval((() => {
-           tr(Date.now())
-         }), rr);
-         return () => {
-           window.clearInterval(Lr)
-         }
-       }), [rr]), Lr
+       switch (UU) {
+         case "MAT2":
+         case "VEC4":
+           return 4;
+         case "MAT3":
+           return 9;
+         case "MAT4":
+           return 16;
+         case "SCALAR":
+           return 1;
+         case "VEC2":
+           return 2;
+         case "VEC3":
+           return 3
+       }
```

#### 107. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6339-L6359` → after: `L7982-L7999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R7982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L7982-L7999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L7982-L7999) · [Before (L6339-L6359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6339-L6359)

```diff
-       let {
-         tier: Lr,
-         t: tr
-       } = rr;
-       const {
-         kind: pr,
-         short: sr
-       } = er(Lr), Kr = qr(Lr, Br), Cr = tr(`${OS}${Kr.key}`, {
-         ...Kr.params,
-         name: tr(`${OS}${Zr(Lr).nameKey}`)
-       });
-       return (0, jK.jsxs)("span", {
-         className: "Baf2IslandTier",
-         children: [(0, jK.jsx)("span", {
-           className: cs()("Baf2IslandTierPip", {
-             Stage: "tier" !== pr
- ... (5 more removed lines; see GitHub link above)
+       switch (UU) {
+         case nU.d.PositionKind:
+         case nU.d.NormalKind:
+         case nU.d.TangentKind:
+         case nU.d.ColorKind:
+         case nU.d.MatricesIndicesKind:
+         case nU.d.MatricesIndicesExtraKind:
+         case nU.d.MatricesWeightsKind:
+         case nU.d.MatricesWeightsExtraKind:
+         case nU.d.UVKind:
+         case nU.d.UV2Kind:
+         case nU.d.UV3Kind:
+         case nU.d.UV4Kind:
+         case nU.d.UV5Kind:
+         case nU.d.UV6Kind:
+           return !0
+ ... (2 more added lines; see GitHub link above)
```

#### 108. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6363-L6371` → after: `L8003-L8004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8003-L8004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L8003-L8004) · [Before (L6363-L6371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6363-L6371)

```diff
-       let {
-         note: Lr,
-         className: tr,
-         t: pr
-       } = rr;
-       return (0, jK.jsx)("p", {
-         className: cs()("Baf2IslandNote", tr),
-         children: iS(pr, Lr.key, Lr.names, Lr.params)
-       })
+       const oU = Math.sqrt(UU.x * UU.x + UU.y * UU.y + UU.z * UU.z);
+       oU > 0 && (UU.x /= oU, UU.y /= oU, UU.z /= oU)
```

#### 109. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6376-L6466` → after: `L8008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L8008) · [Before (L6376-L6466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6376-L6466)

```diff
-       let {
-         message: Lr,
-         arrivedAtMs: tr,
-         close: sr,
-         leave: Kr
-       } = rr;
-       const Cr = WC(),
-         {
-           t: br
-         } = (0, Hs.z)(),
-         kr = GS(1e3),
-         Sr = (0, pr.useRef)(null);
-       hS(), (0, pr.useEffect)((() => {
-         var rr;
-         null === (rr = Sr.current) || void 0 === rr || rr.focus()
-       }), []);
- ... (75 more removed lines; see GitHub link above)
+       return UU.x *= -1, UU
```

#### 110. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6470-L6479` → after: `L8012-L8031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8012-L8031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L8012-L8031) · [Before (L6470-L6479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6470-L6479)

```diff
-       const Lr = {};
-       for (const [tr, pr] of Object.entries(null !== rr && void 0 !== rr ? rr : {})) Lr[tr] = pr < 0 ? vK(pr) : pr.toLocaleString("en-US");
-       return Lr
-     }
- 
-     function kR(rr, Lr) {
-       const tr = Lr ? "touch" : "mouse";
-       return {
-         use: rr(`${sR}lookUse_${tr}`),
-         Use: rr(`${sR}lookUseStart_${tr}`)
+       if (UU.x * UU.x + UU.y * UU.y > .5) {
+         const oU = Math.abs(UU.x),
+           yU = Math.abs(UU.y);
+         if (oU > yU) {
+           const yU = Math.sign(UU.x);
+           UU.x = oU, UU.y *= -yU, UU.z *= -yU, UU.w *= yU
+         } else {
+           const oU = Math.sign(UU.y);
+           UU.x *= -oU, UU.y = yU, UU.z *= oU, UU.w *= -oU
+         }
+       } else {
+         const oU = Math.abs(UU.z),
+           yU = Math.abs(UU.w);
+         if (oU > yU) {
+           const yU = Math.sign(UU.z);
+           UU.x *= -yU, UU.y *= yU, UU.z = oU, UU.w *= -yU
+ ... (4 more added lines; see GitHub link above)
```

#### 111. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6497-L6521` → after: `L8037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L8037) · [Before (L6497-L6521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6497-L6521)

```diff
-       let {
-         label: Lr,
-         percent: tr,
-         progress: pr
-       } = rr;
-       return (0, jK.jsxs)("span", {
-         className: "Baf2QuestStepBar",
-         children: [(0, jK.jsx)("span", {
-           className: "Baf2QuestProgressBar",
-           role: "progressbar",
-           "aria-label": `${Lr}: ${pr}`,
-           "aria-valuemin": 0,
-           "aria-valuemax": 100,
-           "aria-valuenow": tr,
-           children: (0, jK.jsx)("span", {
-             className: "Baf2QuestProgressBarFill",
- ... (9 more removed lines; see GitHub link above)
+       UU.KqU(-UU.z, UU.w, UU.x, -UU.y)
```

#### 112. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6524-L6545` → after: `L8040-L8047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8040-L8047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L8040-L8047) · [Before (L6524-L6545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6524-L6545)

```diff
-     function NR(rr) {
-       let {
-         chips: Lr
-       } = rr;
-       return (0, jK.jsx)("span", {
-         className: "Baf2QuestChips",
-         children: Lr.map((rr => {
-           let [Lr, tr, pr] = rr;
-           const sr = tr >= pr;
-           return (0, jK.jsxs)("span", {
-             className: cs()("Baf2QuestChip", {
-               Met: sr
-             }),
-             children: [(0, jK.jsx)(SR, {
-               item: Lr
-             }), (0, jK.jsx)("span", {
- ... (6 more removed lines; see GitHub link above)
+     function Wy(UU, oU) {
+       const yU = qU.cp.FromArrayToRef(oU.translation || [0, 0, 0], 0, qU.TmpVectors.cp[0]),
+         RU = qU.Quaternion.FromArrayToRef(oU.rotation || [0, 0, 0, 1], 0, qU.TmpVectors.Quaternion[0]),
+         DU = qU.Matrix.ComposeToRef(Ly, RU, yU, qU.TmpVectors.Matrix[0]),
+         VU = qU.cp.FromArrayToRef(UU.translation || [0, 0, 0], 0, qU.TmpVectors.cp[2]),
+         kU = qU.Quaternion.FromArrayToRef(UU.rotation || [0, 0, 0, 1], 0, qU.TmpVectors.Quaternion[1]),
+         MU = qU.Matrix.ComposeToRef(Ly, kU, VU, qU.TmpVectors.Matrix[1]);
+       DU.multiplyToRef(MU, MU), MU.decompose(void 0, RU, yU), yU.equalsWithEpsilon(ty, Ny.b) ? delete oU.translation : oU.translation = yU.LVU(), RU.equalsWithEpsilon(gy, Ny.b) ? delete oU.rotation : oU.rotation = RU.LVU(), oU.scale && delete oU.scale
```

#### 113. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6549-L6560` → after: `L8051-L8055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8051-L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L8051-L8055) · [Before (L6549-L6560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6549-L6560)

```diff
-       const {
-         key: tr,
-         params: pr
-       } = qr(Lr, {
-         tier: "questChapter",
-         stage: "questChapterStage",
-         atomic: "questChapterAtomic"
-       });
-       return rr(`${sR}${tr}`, {
-         ...pr,
-         name: rr(`${sR}${Zr(Lr).nameKey}`)
-       })
+       if (!(oU instanceof TU.d)) return !1;
+       if (!(1 === oU.getChildren().length && 0 === UU.getChildren().length && UU.parent === oU)) return !1;
+       const yU = UU.iW(),
+         qU = UU instanceof xy.f && !yU.useRightHandedSystem ? Iy : Ly;
+       return !!oU.AT.equalsWithEpsilon(qU, Ny.b) || (GU.d.Warn(`Cannot collapse node ${UU.name} into parent node ${oU.name} with modified scaling.`), !1)
```

#### 114. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6564-L6593` → after: `L8059-L8063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8059-L8063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L8059-L8063) · [Before (L6564-L6593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6564-L6593)

```diff
-       let {
-         core: Lr,
-         t: tr
-       } = rr;
-       const [pr, sr] = Lr, Kr = sr > 0 ? Math.floor(100 * pr / sr) : 100;
-       return (0, jK.jsxs)("span", {
-         className: "Baf2QuestCore",
-         role: "progressbar",
-         "aria-label": tr(`${sR}questCoreLabel`, {
-           have: String(pr),
-           need: String(sr)
-         }),
-         "aria-valuemin": 0,
-         "aria-valuemax": 100,
-         "aria-valuenow": Kr,
-         children: [(0, jK.jsx)("span", {
- ... (14 more removed lines; see GitHub link above)
+       if (UU instanceof Array) {
+         const oU = new Float32Array(UU);
+         return new Uint8Array(oU.buffer, oU.byteOffset, oU.byteLength)
+       }
+       return ArrayBuffer.isView(UU) ? new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength) : new Uint8Array(UU)
```

#### 115. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6596-L6618` → after: `L8066-L8071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8066-L8071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L8066-L8071) · [Before (L6596-L6618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6596-L6618)

```diff
-     function BR(rr) {
-       let {
-         rows: Lr,
-         t: tr
-       } = rr;
-       const pr = Lr.filter((rr => rr.done)).length;
-       return (0, jK.jsx)("span", {
-         className: "Baf2QuestSegments",
-         role: "progressbar",
-         "aria-label": tr(`${sR}questStepsProgress`, {
-           done: String(pr),
-           total: String(Lr.length)
-         }),
-         "aria-valuemin": 0,
-         "aria-valuemax": Lr.length,
-         "aria-valuenow": pr,
- ... (7 more removed lines; see GitHub link above)
+     function fy(UU, oU) {
+       for (const [yU, qU] of Object.entries(UU)) {
+         const RU = oU[yU];
+         (Array.isArray(qU) && Array.isArray(RU) && Uq(qU, RU) || qU === RU) && delete UU[yU]
+       }
+       return UU
```

#### 116. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6623-L6624` → after: `L8075-L8133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8075-L8133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L8075-L8133) · [Before (L6623-L6624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6623-L6624)

```diff
-       const tr = tr => rr.view.itemNames[tr] === Lr.view.itemNames[tr];
-       return rr.t === Lr.t && rr.extra === Lr.extra && (null === rr.row.item || tr(rr.row.item)) && rr.row.madeFor.every(tr) && rr.row.also.every(tr) && tR()(rr.row, Lr.row)
+       return UU.length === oU.length && UU.every(((UU, yU) => UU === oU[yU]))
+     }
+     const oq = new Map([
+       [Int8Array, (UU, oU, yU) => UU.setInt8(oU, yU)],
+       [Uint8Array, (UU, oU, yU) => UU.setUint8(oU, yU)],
+       [Uint8ClampedArray, (UU, oU, yU) => UU.setUint8(oU, yU)],
+       [Int16Array, (UU, oU, yU) => UU.setInt16(oU, yU, !0)],
+       [Uint16Array, (UU, oU, yU) => UU.setUint16(oU, yU, !0)],
+       [Int32Array, (UU, oU, yU) => UU.setInt32(oU, yU, !0)],
+       [Uint32Array, (UU, oU, yU) => UU.setUint32(oU, yU, !0)],
+       [Float32Array, (UU, oU, yU) => UU.setFloat32(oU, yU, !0)],
+       [Float64Array, (UU, oU, yU) => UU.setFloat64(oU, yU, !0)]
+     ]);
+     class yq {
+       writeTypedArray(UU) {
+         this._checkGrowBuffer(UU.byteLength);
+ ... (43 more added lines; see GitHub link above)
```

#### 117. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6628-L6685` → after: `L8137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L8137) · [Before (L6628-L6685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6628-L6685)

```diff
-       let {
-         row: Lr,
-         view: tr,
-         t: pr,
-         extra: sr
-       } = rr;
-       const {
-         isTouchScreen: Kr
-       } = (0, ws.q)(["isTouchScreen"]), Cr = Lr.item ? function(rr, Lr, tr) {
-         return 1 !== tr && pR.has(rr) ? us(Lr) : null
-       }(Lr.key, Lr.item, Lr.total) : null, br = Cr ? pr(Cr) : Lr.item ? CR(pr, tr.itemNames[Lr.item], Lr.item) : "", kr = Lr.also.map((rr => CR(pr, tr.itemNames[rr], rr))), Sr = kr.join(", "), Rr = function(rr, Lr) {
-         var tr;
-         return Lr.length < 2 ? null !== (tr = Lr[0]) && void 0 !== tr ? tr : "" : rr(`${sR}listAnd`, {
-           rest: Lr.slice(0, -1).join(rr(`${sR}listComma`)),
-           last: Lr[Lr.length - 1]
-         })
- ... (42 more removed lines; see GitHub link above)
+       return UU % 4 === 0 ? 4 : UU % 2 === 0 ? 2 : 1
```

#### 118. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6704-L6705` → after: `L8140-L8141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8140-L8141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L8140-L8141) · [Before (L6704-L6705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6704-L6705)

```diff
-       constructor(rr, Lr, tr) {
-         this.commands = rr, this.quests = Lr, this.toasts = tr
+       constructor() {
+         this._bufferViewToData = new Map, this._bufferViewToProperties = new Map, this._accessorToBufferView = new Map
```

#### 119. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6707-L6718` → after: `L8143-L8204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8143-L8204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L8143-L8204) · [Before (L6707-L6718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6707-L6718)

```diff
-       next() {
-         const rr = function(rr) {
-             return ir[(ir.indexOf(rr) + 1) % ir.length]
-           }(this.quests.get().tutorial),
-           Lr = this.quests.setTutorial(rr);
-         this.commands.send(`baf2tutorial ${rr} ${Lr}`), this.toasts.show({
-           baf2ToastText: [(0, Dr.ze)({
-             translationKey: jR[rr]
-           }, Dr.P.whiteUiText)],
-           baf2ToastMs: 3e3,
-           baf2ToastStyle: "baf2ToastInfo"
-         })
+       generateBinary(UU) {
+         let oU = 0;
+         this._bufferViewToData.forEach((UU => {
+           oU += UU.byteLength
+         }));
+         const yU = new yq(oU),
+           qU = Array.from(this._bufferViewToData.keys()).sort(((UU, oU) => qq(oU.byteLength) - qq(UU.byteLength)));
+         for (const RU of qU) {
+           RU.byteOffset = yU.byteOffset, UU.push(RU);
+           const oU = UU.length - 1,
+             qU = this.getPropertiesWithBufferView(RU);
+           for (const UU of qU) UU.bufferView = oU;
+           yU.writeTypedArray(this._bufferViewToData.get(RU)), this._bufferViewToData.delete(RU)
+         }
+         return yU.getOutputData()
+       }
+ ... (46 more added lines; see GitHub link above)
```

#### 120. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6721-L6724` → after: `L8207-L8738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8207-L8738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L8207-L8738) · [Before (L6721-L6724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6721-L6724)

```diff
- 
-     function cR(rr, Lr) {
-       let [tr, pr] = Lr;
-       return rr(`${sR}${tr}`, bR(pr))
+     var Dq = yU(43587);
+     (0, Dq.g)();
+     var Vq = yU(43821);
+     (0, Vq.d)();
+     var kq = yU(43636),
+       Mq = yU(44460);
+     (0, Mq.h)();
+     let Zq = (() => {
+       var UU;
+       let oU, yU, qU = [],
+         RU = [],
+         DU = [],
+         VU = [];
+       return UU = class {
+         get influence() {
+           return this._influence
+ ... (516 more added lines; see GitHub link above)
```

#### 121. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6727-L6729` → after: `L8741-L8828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8741-L8828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L8741-L8828) · [Before (L6727-L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6727-L6729)

```diff
-     function lR(rr) {
-       let [Lr, tr] = rr;
-       return Lr + JSON.stringify(tr)
+     function pq(UU, oU, yU, DU, VU, kU) {
+       const MU = {
+           attributes: {},
+           influence: UU.influence,
+           name: UU.name
+         },
+         ZU = oU.geometry;
+       if (!ZU) return RU.Tools.Warn("Attempted to export morph target data from a mesh without geometry. This should not happen."), MU;
+       const TU = kU ? -1 : 1,
+         hU = qU.cp.Zero();
+       let PU, pU;
+       if (UU.hasPositions) {
+         const DU = UU.getPositions(),
+           kU = ZU.getVerticesData(nU.d.PositionKind);
+         if (kU) {
+           const UU = new Float32Array(kU.length),
+ ... (72 more added lines; see GitHub link above)
```

#### 122. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6731-L6740` → after: `L8830-L8863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8830-L8863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L8830-L8863) · [Before (L6731-L6740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6731-L6740)

```diff
- 
-     function fR(rr) {
-       let {
-         goal: Lr,
-         t: tr
-       } = rr;
-       return Lr ? (0, jK.jsx)("span", {
-         className: "Baf2BookGoal",
-         children: tr(`${sR}${Lr}`)
-       }) : null
+     var mq = yU(56015);
+     class Cq {}
+     Cq.DEFAULT_COLOR = dU.d.White(), Cq.DEFAULT_WIDTH_ATTENUATED = 1, Cq.DEFAULT_WIDTH = .1;
+     var wq = yU(44455);
+     class Kq {
+       constructor(UU) {
+         this._paths = [], this._tempPaths = [], this._holes = [], this._resolution = UU
+       }
+       moveTo(UU, oU) {
+         this._currentPath = new wq.g(UU, oU), this._tempPaths.push(this._currentPath)
+       }
+       lineTo(UU, oU) {
+         this._currentPath.addLineTo(UU, oU)
+       }
+       quadraticCurveTo(UU, oU, yU, qU) {
+         this._currentPath.addQuadraticCurveTo(UU, oU, yU, qU, this._resolution)
+ ... (18 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6743-L6777` → after: `L8866-L8910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8866-L8910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L8866-L8910) · [Before (L6743-L6777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6743-L6777)

```diff
-     function uR(rr) {
-       let {
-         view: Lr,
-         t: tr
-       } = rr;
-       if (!Lr.name) return null;
-       const pr = Xs(Lr.rows);
-       return (0, jK.jsxs)("li", {
-         className: "Baf2BookQuest Current",
-         children: [(0, jK.jsx)("span", {
-           className: "Baf2BookEyebrow",
-           children: tr(`${sR}currentQuest`)
-         }), (0, jK.jsx)("strong", {
-           className: "Baf2BookTitle",
-           children: cR(tr, Lr.name)
-         }), (0, jK.jsx)(fR, {
- ... (19 more removed lines; see GitHub link above)
+     function Fq(UU, oU, yU, qU, RU, DU) {
+       const VU = DU.glyphs[UU] || DU.glyphs["?"];
+       if (!VU) return null;
+       const kU = new Kq(RU);
+       if (VU.o) {
+         const UU = VU.o.split(" ");
+         for (let RU = 0, DU = UU.length; RU < DU;) {
+           switch (UU[RU++]) {
+             case "m": {
+               const DU = parseInt(UU[RU++]) * oU + yU,
+                 VU = parseInt(UU[RU++]) * oU + qU;
+               kU.moveTo(DU, VU);
+               break
+             }
+             case "l": {
+               const DU = parseInt(UU[RU++]) * oU + yU,
+ ... (29 more added lines; see GitHub link above)
```

#### 124. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6780-L6805` → after: `L8913-L8928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8913-L8928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L8913-L8928) · [Before (L6780-L6805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6780-L6805)

```diff
-     function HR(rr) {
-       let {
-         quest: Lr,
-         upcoming: tr,
-         t: pr
-       } = rr;
-       return (0, jK.jsxs)("li", {
-         className: cs()("Baf2BookQuest", {
-           Done: Lr[3],
-           Upcoming: tr
-         }),
-         children: [(0, jK.jsx)("span", {
-           className: "Baf2BookMark",
-           "aria-hidden": "true",
-           children: Lr[3] ? "\u2713" : "\u25cb"
-         }), (0, jK.jsxs)("span", {
- ... (10 more removed lines; see GitHub link above)
+     function eq(UU, oU, yU, qU) {
+       const RU = Array.from(UU),
+         DU = oU / qU.resolution,
+         VU = (qU.boundingBox.yMax - qU.boundingBox.yMin + qU.underlineThickness) * DU,
+         kU = [];
+       let MU = 0,
+         ZU = 0;
+       for (let nU = 0; nU < RU.length; nU++) {
+         const UU = RU[nU];
+         if ("\n" === UU) MU = 0, ZU -= VU;
+         else {
+           const oU = Fq(UU, DU, MU, ZU, yU, qU);
+           oU && (MU += oU.offsetX, kU.push(oU.shapePath))
+         }
+       }
+       return kU
```

#### 125. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6807-L6831` → after: `L8930-L9000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8930-L9000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L8930-L9000) · [Before (L6807-L6831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6807-L6831)

```diff
- 
-     function ER(rr) {
-       let {
-         done: Lr,
-         total: tr,
-         t: pr
-       } = rr;
-       const sr = tr > 0 ? Math.round(100 * Lr / tr) : 0,
-         Kr = pr(`${sR}questBookChapterProgress`, {
-           done: String(Lr),
-           total: String(tr)
-         });
-       return (0, jK.jsxs)("span", {
-         className: "Baf2BookProgress",
-         children: [(0, jK.jsx)("span", {
-           className: "Baf2BookProgressBar",
- ... (9 more removed lines; see GitHub link above)
+     class lq {
+       static ConvertPoints(UU, oU) {
+         if (UU.length && Array.isArray(UU) && "number" === typeof UU[0]) return [UU];
+         if (UU.length && Array.isArray(UU[0]) && "number" === typeof UU[0][0]) return UU;
+         if (UU.length && !Array.isArray(UU[0]) && UU[0] instanceof tU.q) {
+           const oU = [];
+           for (let yU = 0; yU < UU.length; yU++) {
+             const qU = UU[yU];
+             oU.push(qU.x, qU.y, qU.z)
+           }
+           return [oU]
+         }
+         if (UU.length > 0 && Array.isArray(UU[0]) && UU[0].length > 0 && UU[0][0] instanceof tU.q) {
+           const oU = [],
+             yU = UU;
+           for (const UU of yU) oU.push(UU.flatMap((UU => [UU.x, UU.y, UU.z])));
+ ... (55 more added lines; see GitHub link above)
```

#### 126. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6834-L6838` → after: `L9095-L9190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9095-L9190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L9095-L9190) · [Before (L6834-L6838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6834-L6838)

```diff
-         }), (0, jK.jsx)("span", {
-           className: "Baf2BookProgressText",
-           children: Kr
-         })]
-       })
+         }
+         return oU
+       }
+       static GetMinMaxSegmentLength(UU) {
+         const oU = lq.GetLineSegments(UU).sort((UU => UU.length));
+         return {
+           min: oU[0].length,
+           max: oU[oU.length - 1].length
+         }
+       }
+       static GetPositionOnLineByVisibility(UU, oU, yU) {
+         let qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         const RU = oU * yU;
+         let DU = 0,
+           VU = 0;
+         const kU = UU.length;
+ ... (80 more added lines; see GitHub link above)
```

#### 127. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6840-L6913` → after: `L9192-L9195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9192-L9195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L9192-L9195) · [Before (L6840-L6913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6840-L6913)

```diff
- 
-     function YR(rr) {
-       let {
-         view: Lr,
-         tier: tr,
-         quests: pr,
-         t: sr
-       } = rr;
-       const Kr = tr === Lr.tier,
-         Cr = (null !== pr && void 0 !== pr ? pr : []).filter((rr => !rr[4])),
-         br = (null !== pr && void 0 !== pr ? pr : []).filter((rr => rr[4])),
-         kr = Cr.filter((rr => rr[3])).length,
-         Sr = Kr && Lr.name ? lR(Lr.name) : null,
-         Rr = Cr.findIndex((rr => !rr[3] && lR(rr) === Sr));
-       return (0, jK.jsxs)("div", {
-         className: "Baf2BookChapter",
- ... (58 more removed lines; see GitHub link above)
+     class sq extends LU.d {
+       constructor() {
+         super(...arguments), this.GREASED_LINE_HAS_COLOR = !1, this.GREASED_LINE_SIZE_ATTENUATION = !1, this.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = !1, this.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = !1, this.GREASED_LINE_CAMERA_FACING = !0, this.GREASED_LINE_USE_OFFSETS  … [truncated]
+       }
```

#### 128. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6915-L7017` → after: `L9197-L9395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9197-L9395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L9197-L9395) · [Before (L6915-L7017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L6915-L7017)

```diff
- 
-     function FR(rr) {
-       var Lr, tr, Kr;
-       let {
-         store: Cr,
-         tutorial: br,
-         close: kr
-       } = rr;
-       const {
-         t: Sr
-       } = (0, Hs.z)(), Nr = (0, rR.g)(Ws, Cr.get()), yr = null !== (Lr = Nr.tier) && void 0 !== Lr ? Lr : 1, [qr, Br] = (0, pr.useState)(null), Zr = (null === qr || void 0 === qr ? void 0 : qr.at) === yr ? qr.tier : yr, vr = (0, pr.useRef)(null), wr = null !== Nr.chapters;
-       (0, pr.useEffect)((() => {
-         var rr;
-         vr.current && (vr.current.scrollTop = 0);
-         const Lr = null === (rr = vr.current) || void 0 === rr ? void 0 : rr.querySelector(".Baf2BookQuest.Current");
-         if (vr.current && Lr) {
- ... (87 more removed lines; see GitHub link above)
+     class rq extends IU.c {
+       isCompatible(UU) {
+         return !0
+       }
+       constructor(UU, oU, yU) {
+         yU = yU || {
+           color: Cq.DEFAULT_COLOR
+         };
+         const qU = new sq;
+         qU.GREASED_LINE_HAS_COLOR = !!yU.color && !yU.useColors, qU.GREASED_LINE_SIZE_ATTENUATION = yU.sizeAttenuation ?? !1, qU.GREASED_LINE_COLOR_DISTRIBUTION_TYPE_LINE = 1 === yU.colorDistributionType, qU.GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM = (oU ?? UU.iW()).useRightHa … [truncated]
+           lq.DisposeEmptyColorsTexture()
+         }))
+       }
+       getAttributes(UU) {
+         UU.push("grl_offsets"), UU.push("grl_widths"), UU.push("grl_colorPointers"), UU.push("grl_counters"), this._cameraFacing ? (UU.push("grl_previousAndSide"), UU.push("grl_nextAndCounters")) : UU.push("grl_slopes")
+       }
+ ... (183 more added lines; see GitHub link above)
```

#### 129. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7019-L7054` → after: `L9397-L9422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9397-L9422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L9397-L9422) · [Before (L7019-L7054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L7019-L7054)

```diff
-     const iR = "buildAFactory2Game:";
- 
-     function nR(rr) {
-       let {
-         tiers: Lr,
-         from: tr,
-         tier: pr,
-         shown: sr,
-         iq: Kr
-       } = rr;
-       const {
-         t: Cr
-       } = (0, Hs.z)(), br = Lr.map(((rr, Lr) => {
-         const br = tr + Lr,
-           {
-             kind: kr,
- ... (20 more removed lines; see GitHub link above)
+     rq.GREASED_LINE_MATERIAL_NAME = "GreasedLinePluginMaterial", rq.ForceGLSL = !1;
+     var aq = yU(43778),
+       Oq = yU(43790),
+       Jq = yU(41678),
+       Gq = yU(43849),
+       Yq = yU(43228);
+     class Qq extends Gq.x {
+       constructor(UU, oU, qU) {
+         const RU = oU.Ep(),
+           DU = RU.isWebGPU && !(qU.forceGLSL || Qq.ForceGLSL),
+           VU = ["COLOR_DISTRIBUTION_TYPE_LINE 1.", "COLOR_DISTRIBUTION_TYPE_SEGMENT 0.", "COLOR_MODE_SET 0.", "COLOR_MODE_ADD 1.", "COLOR_MODE_MULTIPLY 2."];
+         oU.useRightHandedSystem && VU.push("GREASED_LINE_RIGHT_HANDED_COORDINATE_SYSTEM");
+         const kU = ["position", "grl_widths", "grl_offsets", "grl_colorPointers"];
+         qU.cameraFacing ? (VU.push("GREASED_LINE_CAMERA_FACING"), kU.push("grl_previousAndSide", "grl_nextAndCounters")) : (kU.push("grl_slopes"), kU.push("grl_counters"));
+         const MU = ["grlColorsWidth", "grlUseColors", "grlWidth", "grlColor", "grl_colorModeAndColorDistributionType", "grlResolution", "grlAspect", "grlAizeAttenuation", "grlDashArray", "grlDashOffset", "grlDashRatio", "grlUseDash", "grlVisibility", "grlColors"];
+         if (DU || MU.push("world", "viewProjection", "view", "projection"), super(UU, oU, {
+ ... (10 more added lines; see GitHub link above)
```

#### 130. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7056-L7142` → after: `L9424-L9663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9424-L9663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L9424-L9663) · [Before (L7056-L7142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L7056-L7142)

```diff
-             children: Rr ? "?" : Sr
-           })
-         }, rr.nameKey)
-       }));
-       return (0, jK.jsx)(jK.Fragment, {
-         children: br
-       })
-     }
- 
-     function DR(rr) {
-       let {
-         id: Lr,
-         label: tr,
-         tiers: pr,
-         from: sr,
-         ...Kr
- ... (71 more removed lines; see GitHub link above)
+             shaderLanguage: DU ? 1 : 0
+           }), this._color = dU.d.White(), this._colorsDistributionType = 0, this._colorsTexture = null, qU = qU || {
+             color: Cq.DEFAULT_COLOR
+           }, this.visibility = qU.visibility ?? 1, this.useDash = qU.useDash ?? !1, this.dashRatio = qU.dashRatio ?? .5, this.dashOffset = qU.dashOffset ?? 0, this.dashCount = qU.dashCount ?? 1, this.width = qU.width ? qU.width : qU.sizeAttenuation && qU.cameraFacing ? Cq.DEFAULT … [truncated]
+           const UU = new Yq.e;
+           UU.setParameters(), UU.samplingMode = this.colorsSampling, this.setTextureSampler("grlColorsSampler", UU)
+         }
+         RU.fW.add((() => {
+           lq.DisposeEmptyColorsTexture()
+         }))
+       }
+       dispose() {
+         this._colorsTexture && this._colorsTexture !== Cq.EmptyColorsTexture && this._colorsTexture.dispose(), super.dispose()
+       }
+       _setColorModeAndColorDistributionType() {
+         this.setVector2("grl_colorModeAndColorDistributionType", new tU.p(this._colorMode, this._colorsDistributionType))
+ ... (224 more added lines; see GitHub link above)
```

#### 131. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7148-L7308` → after: `L9666-L9677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9666-L9677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L9666-L9677) · [Before (L7148-L7308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L7148-L7308)

```diff
-       return [...Lr]
-     }
- 
-     function oR(rr) {
-       let {
-         value: Lr,
-         label: tr,
-         more: pr
-       } = rr;
-       return (0, jK.jsxs)("li", {
-         children: [(0, jK.jsx)("strong", {
-           children: Lr
-         }), (0, jK.jsx)("span", {
-           children: tr
-         }), pr > 0 && (0, jK.jsxs)("em", {
-           children: ["+", pr]
- ... (145 more removed lines; see GitHub link above)
+       serialize(UU) {
+         super.serialize(UU), UU.type = this.getClassName(), UU.lineOptions = this._createLineOptions()
+       }
+       _createVertexBuffers() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const oU = new Oq.e;
+         return oU.positions = this._vertexPositions, oU.indices = this._indices, oU.uvs = this._uvs, UU && (oU.normals = [], Oq.e.ComputeNormals(this._vertexPositions, this._indices, oU.normals)), oU.applyToMesh(this, this._options.updatable), oU
+       }
+       _createOffsetsBuffer(UU) {
+         const oU = this._scene.Ep(),
+           yU = new gU.e(oU, UU, this._updatable, 3);
+         this.setVerticesBuffer(yU.createVertexBuffer("grl_offsets", 0, 3)), this._offsetsBuffer = yU
```

#### 132. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7311-L7318` → after: `L9680-L9742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9680-L9742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L9680-L9742) · [Before (L7311-L7318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L7311-L7318)

```diff
- 
-     function MR(rr, Lr) {
-       const tr = Lr.filter((Lr => {
-         var tr;
-         return !1 !== (null === (tr = rr.get(Lr)) || void 0 === tr ? void 0 : tr.value)
-       }));
-       for (const [pr, sr] of rr) sr.value && !Lr.includes(pr) && tr.push(pr);
-       return tr
+     class Nq {
+       constructor(UU, oU) {
+         this._indicesAccessorMap = new Map, this._vertexBufferViewMap = new Map, this._vertexAccessorMap = new Map, this._remappedBufferView = new Map, this._meshMorphTargetMap = new Map, this._vertexMapColorAlpha = new Map, this._exportedNodes = new Set, this._meshMap = new Map, … [truncated]
+       }
+       getIndicesAccessor(UU, oU, yU, qU, RU) {
+         return this._indicesAccessorMap.get(UU)?.get(oU)?.get(yU)?.get(qU)?.get(RU)
+       }
+       setIndicesAccessor(UU, oU, yU, qU, RU, DU) {
+         let VU = this._indicesAccessorMap.get(UU);
+         VU || (VU = new Map, this._indicesAccessorMap.set(UU, VU));
+         let kU = VU.get(oU);
+         kU || (kU = new Map, VU.set(oU, kU));
+         let MU = kU.get(yU);
+         MU || (MU = new Map, kU.set(yU, MU));
+         let ZU = MU.get(qU);
+         ZU || (ZU = new Map, MU.set(qU, ZU)), ZU.set(RU, DU)
+ ... (47 more added lines; see GitHub link above)
```

#### 133. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7320-L7329` → after: `L9744-L9767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9744-L9767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L9744-L9767) · [Before (L7320-L7329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L7320-L7329)

```diff
- 
-     function hR(rr, Lr, tr, sr) {
-       const [Kr, Cr] = (0, pr.useState)((() => new Map)), br = () => {
-         Cr((Lr => function(rr, Lr, tr, pr) {
-           var sr;
-           let Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Object.is,
-             Cr = null;
-           for (const [br, kr] of rr) {
-             const sr = XR(kr, Lr(br), tr, pr, Kr);
-             sr !== kr && (Cr ??= new Map(rr), null === sr ? Cr.delete(br) : Cr.set(br, sr))
+     class zq {
+       _ApplyExtension(UU, oU, yU, qU) {
+         if (yU >= oU.length) return Promise.resolve(UU);
+         const RU = qU(oU[yU], UU);
+         return RU ? RU.then((async UU => UU ? await this._ApplyExtension(UU, oU, yU + 1, qU) : null)) : this._ApplyExtension(UU, oU, yU + 1, qU)
+       }
+       _ApplyExtensions(UU, oU) {
+         const yU = [];
+         for (const qU of zq._ExtensionNames) yU.push(this._extensions[qU]);
+         return this._ApplyExtension(UU, yU, 0, oU)
+       }
+       _extensionsPostExportNodeAsync(UU, oU, yU, qU, RU) {
+         return this._ApplyExtensions(oU, ((oU, DU) => oU.postExportNodeAsync && oU.postExportNodeAsync(UU, DU, yU, qU, RU, this._bufferManager)))
+       }
+       _extensionsPostExportMaterialAsync(UU, oU, yU) {
+         return this._ApplyExtensions(oU, ((oU, qU) => oU.postExportMaterialAsync && oU.postExportMaterialAsync(UU, qU, yU)))
+ ... (8 more added lines; see GitHub link above)
```

#### 134. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7331-L7353` → after: `L9769-L9798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9769-L9798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L9769-L9798) · [Before (L7331-L7353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L7331-L7353)

```diff
-           return null !== (sr = Cr) && void 0 !== sr ? sr : rr
-         }(Lr, rr, Date.now(), tr, sr)))
-       };
-       (0, pr.useEffect)((() => {
-         br()
-       }), [Lr, tr]), (0, pr.useEffect)((() => {
-         if (0 === Kr.size) return;
-         const rr = Math.min(...[...Kr.values()].map((rr => rr.atMs))),
-           Lr = setTimeout(br, Math.max(0, rr + tr - Date.now()) + 1);
-         return () => {
-           clearTimeout(Lr)
-         }
-       }), [Kr, Lr, tr]);
-       return [Kr, (Lr, tr) => {
-         Cr((pr => {
-           const Kr = new Map(pr);
- ... (7 more removed lines; see GitHub link above)
+         }))), qU
+       }
+       _extensionsPostExportTextures(UU, oU, yU) {
+         for (const qU of zq._ExtensionNames) {
+           const RU = this._extensions[qU];
+           RU.postExportTexture && RU.postExportTexture(UU, oU, yU)
+         }
+       }
+       _extensionsPostExportMeshPrimitive(UU) {
+         for (const oU of zq._ExtensionNames) {
+           const yU = this._extensions[oU];
+           yU.postExportMeshPrimitive && yU.postExportMeshPrimitive(UU, this._bufferManager, this._accessors)
+         }
+       }
+       async _extensionsPreGenerateBinaryAsync() {
+         for (const UU of zq._ExtensionNames) {
+ ... (14 more added lines; see GitHub link above)
```

#### 135. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7355-L7537` → after: `L9800-L9813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9800-L9813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L9800-L9813) · [Before (L7355-L7537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L7355-L7537)

```diff
-       }]
-     }
-     const mR = "buildAFactory2Game:";
- 
-     function GR(rr) {
-       let {
-         message: Lr,
-         itemNames: tr
-       } = rr;
-       const sr = WC(),
-         {
-           t: Kr
-         } = (0, Hs.z)(),
-         [Cr, br] = (0, pr.useState)(!1),
-         [kr, Sr] = function(rr) {
-           let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YC;
- ... (167 more removed lines; see GitHub link above)
+       }
+       _loadExtensions() {
+         for (const UU of zq._ExtensionNames) {
+           const oU = zq._ExtensionFactories[UU](this);
+           this._extensions[UU] = oU
+         }
+       }
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mU.c.LastCreatedScene,
+           oU = arguments.length > 1 ? arguments[1] : void 0;
+         if (this._glTF = {
+             asset: {
+               generator: `Babylon.js v${pU.b.Version}`,
+               version: "2.0"
```

#### 136. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7539-L7597` → after: `L9815-L9870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9815-L9870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L9815-L9870) · [Before (L7539-L7597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L7539-L7597)

```diff
-           })
-         }), (0, jK.jsxs)("ul", {
-           className: "Baf2CoreNeeds",
-           children: [Cr.map((rr => {
-             var Lr;
-             let [tr, sr, Cr] = rr;
-             const br = Cr >= .9 * sr;
-             return (0, jK.jsxs)("li", {
-               className: cs()({
-                 Done: br,
-                 Short: ar && !br
-               }),
-               children: [(0, jK.jsx)(zR, {
-                 item: tr
-               }), (0, jK.jsxs)("div", {
-                 className: "Baf2CoreNeedText",
- ... (43 more removed lines; see GitHub link above)
+           }, this._animations = [], this._accessors = [], this._bufferViews = [], this._cameras = [], this._images = [], this._materials = [], this._meshes = [], this._nodes = [], this._samplers = [], this._scenes = [], this._skins = [], this._textures = [], this._imageData = {}, … [truncated]
+         this._babylonScene = UU, this._options = {
+           shouldExportNode: () => !0,
+           shouldExportAnimation: () => !0,
+           metadataSelector: UU => UU?.yE?.extras,
+           animationSampleRate: 1 / 60,
+           exportWithoutWaitingForScene: !1,
+           exportUnusedUVs: !1,
+           removeNoopRootNodes: !0,
+           includeCoordinateSystemConversionNodes: !1,
+           meshCompressionMethod: "None",
+           khrInteractivity: void 0,
+           ...oU
+         }, this._loadExtensions()
+       }
+       dispose() {
+ ... (40 more added lines; see GitHub link above)
```

#### 137. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7599-L7945` → after: `L9872-L9906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9872-L9906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L9872-L9906) · [Before (L7599-L7945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L7599-L7945)

```diff
-           onClick: () => {
-             sr.send(gr), Br(!qr)
-           },
-           children: Kr(qr ? `${QR}coreChargeRestart` : `${QR}coreChargeStop`)
-         })]
-       })
-     }
- 
-     function LN(rr) {
-       let {
-         charge: Lr,
-         reached: tr,
-         itemNames: pr
-       } = rr;
-       const {
-         t: sr
- ... (331 more removed lines; see GitHub link above)
+           RU = UU + ".gltf",
+           DU = UU + ".bin",
+           VU = new ZU;
+         if (VU.files[RU] = yU, VU.files[DU] = qU, this._imageData)
+           for (const kU in this._imageData) VU.files[kU] = this._imageData[kU];
+         return VU
+       }
+       async _generateBinaryAsync() {
+         return await this._exportSceneAsync(), await this._extensionsPreGenerateBinaryAsync(), this._bufferManager.generateBinary(this._bufferViews)
+       }
+       _getPadding(UU) {
+         const oU = UU % 4;
+         return 0 === oU ? oU : 4 - oU
+       }
+       async generateGLBAsync(UU) {
+         this._shouldUseGlb = !0;
+ ... (19 more added lines; see GitHub link above)
```

#### 138. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L7947-L8039` → after: `L9908-L9996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9908-L9996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L9908-L9996) · [Before (L7947-L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L7947-L8039)

```diff
-       }), [Cr]);
-       const {
-         message: kr,
-         itemNames: Sr
-       } = Lr, Rr = kr.baf2CoreTier, Nr = Zr(Rr), yr = vr(Rr, cr(kr)), [ar, er] = kr.baf2CoreMachines, [wr, xr] = kr.baf2CoreBelts, jr = kr.baf2CoreStorage, gr = kr.baf2CoreReady, [lr, fr] = (0, pr.useState)(null), ur = (null === lr || void 0 === lr ? void 0 : lr.at) === Rr && lr. … [truncated]
-       let Hr = "coreTierLocked";
-       ur <= Rr ? Hr = "coreTierReached" : ur === Rr + 1 && (Hr = "coreTierNext");
-       const Er = Kr(`${SN}${Zr(ur).nameKey}`),
-         Yr = ur === Rr + 1 ? yr : null,
-         Fr = qr(ur, {
-           tier: Hr,
-           stage: RN[Hr],
-           atomic: NN[Hr]
-         }),
-         ir = Kr(`${SN}${Fr.key}`, {
-           ...Fr.params,
- ... (77 more removed lines; see GitHub link above)
+         for (let ZU = 0; ZU < VU; ++ZU) nU.writeUInt8(32);
+         nU.writeUInt32(oU.byteLength + kU), nU.writeUInt32(5130562), nU.writeTypedArray(oU);
+         for (let ZU = 0; ZU < kU; ++ZU) nU.writeUInt8(0);
+         const TU = new ZU;
+         return TU.files[qU] = new Blob([nU.getOutputData()], {
+           type: "application/octet-stream"
+         }), TU
+       }
+       _setNodeTransformation(UU, oU, yU) {
+         if (oU.getPivotPoint().equalsWithEpsilon(ty, Ny.b) || RU.Tools.Warn("Pivot points are not supported in the glTF serializer"), !oU.position.equalsWithEpsilon(ty, Ny.b)) {
+           const RU = qU.TmpVectors.cp[0].Av(oU.position);
+           yU && uy(RU), UU.translation = RU.LVU()
+         }
+         oU.AT.equalsWithEpsilon(Ly, Ny.b) || (UU.scale = oU.AT.LVU());
+         const DU = oU.rotationQuaternion?.clone() || qU.Quaternion.FromEulerAngles(oU.rotation.x, oU.rotation.y, oU.rotation.z);
+         DU.equalsWithEpsilon(gy, Ny.b) || (yU && Xy(DU), UU.rotation = DU.normalize().LVU())
+ ... (73 more added lines; see GitHub link above)
```

#### 139. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8041-L8136` → after: `L9998-L10018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9998-L10018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L9998-L10018) · [Before (L8041-L8136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L8041-L8136)

```diff
-           }), (0, jK.jsxs)("p", {
-             className: "Baf2CoreLadderCaption",
-             children: [ir, ur > Rr + 1 && (0, jK.jsx)("span", {
-               className: "Baf2CoreLockedHint",
-               children: kN(Kr, ur)
-             })]
-           }), 6 === ur && ur > Rr && (0, jK.jsx)("p", {
-             className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
-             children: Kr(`${SN}coreStagesNote`)
-           }), 11 === ur && ur > Rr && (0, jK.jsx)("p", {
-             className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
-             children: Kr(`${SN}coreAtomicNote`)
-           }), Yr && (0, jK.jsx)(CN, {
-             message: kr,
-             itemNames: Sr,
-             next: Yr
- ... (80 more removed lines; see GitHub link above)
+             DU.joints.push(nU);
+             const TU = kU.getAbsoluteInverseBindMatrix().clone();
+             UU.has(ZU) && (oU = TU, zy.invertToRef(qU.TmpVectors.Matrix[0]).multiplyToRef(oU, oU).multiplyToRef(zy, oU)), MU.push(TU)
+           }
+           const ZU = this._nodesSkinMap.get(DU);
+           if (DU.joints.length > 0 && void 0 !== ZU) {
+             const UU = new Float32Array(16 * MU.length);
+             MU.forEach(((oU, yU) => {
+               UU.set(oU.m, 16 * yU)
+             }));
+             const oU = this._bufferManager.createBufferView(UU);
+             this._accessors.push(this._bufferManager.createAccessor(oU, "MAT4", 5126, MU.length)), DU.inverseBindMatrices = this._accessors.length - 1, this._skins.push(DU);
+             const yU = this._skins.length - 1;
+             for (const qU of ZU) qU.skin = yU
+           }
+         }
+ ... (5 more added lines; see GitHub link above)
```

#### 140. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8138-L8145` → after: `L10020-L10100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10020-L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10020-L10100) · [Before (L8138-L8145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L8138-L8145)

```diff
-       let jr = br("buildAFactory2Game:dropRuinNone");
-       if (null !== ar) {
-         let rr = Lr.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
-         Lr.baf2DropRuinOldWorks && (rr = "dropRuinOldWorks");
-         const tr = void 0 === Lr.baf2DropRuinCluster ? br("buildAFactory2Game:dropRuinOpen") : br("buildAFactory2Game:dropRuinCluster", {
-           count: String(Lr.baf2DropRuinCluster)
-         });
-         jr = `${br(`buildAFactory2Game:${rr}`,{distance:String(ar)})} ${tr}`
+         if (this._babylonScene.metadata) {
+           const oU = this._options.metadataSelector(this._babylonScene.metadata);
+           oU && (UU.extras = oU)
+         }
+         const oU = new Array,
+           yU = new Array,
+           qU = new Array,
+           RU = this._options.removeNoopRootNodes && !this._options.khrInteractivity;
+         let DU;
+         if (RU && !this._options.includeCoordinateSystemConversionNodes)
+           for (const ZU of this._babylonScene.animationGroups)
+             for (const UU of ZU.targetedAnimations) {
+               const oU = UU.target;
+               oU instanceof TU.d && !oU.parent && (DU ?? (DU = new Set)).add(oU)
+             }
+         for (const ZU of this._babylonScene.rootNodes) {
+ ... (65 more added lines; see GitHub link above)
```

#### 141. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8147-L8162` → after: `L10102-L10129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10102-L10129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10102-L10129) · [Before (L8147-L8162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L8147-L8162)

```diff
-       let gr = br("buildAFactory2Game:dropBelowDescription");
-       void 0 !== Lr.baf2DropBelowLook && (gr = br("buildAFactory2Game:dropBelowLook", {
-         look: br(Lr.baf2DropBelowLook)
-       }));
-       const cr = "buildAFactory2Game:wildsRegion_survivorGrove" === Lr.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
-         lr = wK(br, 60 * function(rr) {
-           const [Lr, tr] = (0, pr.useState)((() => Date.now())), [sr, Kr] = (0, pr.useState)(Lr);
-           return (0, pr.useEffect)((() => {
-             const rr = Date.now();
-             tr(rr), Kr(rr)
-           }), [rr]), (0, pr.useEffect)((() => {
-             const rr = window.setInterval((() => {
-               Kr(Date.now())
-             }), 1e4);
-             return () => {
-               window.clearInterval(rr)
+       _setNodeExtension(UU, oU, yU) {
+         const qU = this._nodes[UU];
+         if (!qU) throw new Error(`Cannot write ${oU}: glTF node ${UU} does not exist.`);
+         qU.extensions || (qU.extensions = {}), qU.extensions[oU] = yU
+       }
+       _shouldExportNode(UU) {
+         let oU = this._shouldExportNodeMap.get(UU);
+         return void 0 === oU && (oU = this._options.shouldExportNode(UU), this._shouldExportNodeMap.set(UU, oU)), oU
+       }
+       async _exportNodesAsync(UU, oU) {
+         const yU = new Array;
+         this._exportBuffers(UU, oU);
+         for (const qU of UU) await this._exportNodeAsync(qU, yU, oU);
+         return yU
+       }
+       _collectBuffers(UU, oU, yU, qU, RU) {
+ ... (12 more added lines; see GitHub link above)
```

#### 142. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8164-L8574` → after: `L10131-L10191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10131-L10191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10131-L10191) · [Before (L8164-L8574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L8164-L8574)

```diff
-           }), []), Math.max(1, rr.baf2DropRenewMinutes - Math.floor((sr - Lr) / 6e4))
-         }(Lr)),
-         fr = function(rr, Lr, tr) {
-           return "ruin" === rr && !tr || "owed" === rr && !Lr.baf2DropOwedComet ? null : rr
-         }(Sr, Lr, null !== ar),
-         ur = function(rr) {
-           for (var Lr = arguments.length, tr = new Array(Lr > 1 ? Lr - 1 : 0), pr = 1; pr < Lr; pr++) tr[pr - 1] = arguments[pr];
-           return cs()("Baf2DropTile", ...tr, {
-             Wanted: fr === rr
-           })
-         };
-       return (0, jK.jsx)(ZC.d, {
-         close: sr,
-         togglePointerLock: !1,
-         className: "Baf2PanelOverlay",
-         children: (0, jK.jsxs)("section", {
- ... (395 more removed lines; see GitHub link above)
+           const VU = UU.morphTargetManager;
+           if (VU)
+             for (let oU = 0; oU < VU.numTargets; oU++) {
+               const yU = VU.getTarget(oU),
+                 RU = qU.get(yU) || [];
+               qU.set(yU, RU), -1 === RU.indexOf(UU) && RU.push(UU)
+             }
+         }
+         for (const DU of UU.getChildren()) this._collectBuffers(DU, oU, yU, qU, RU)
+       }
+       _exportBuffers(UU, oU) {
+         const yU = new Map,
+           qU = new Map,
+           RU = new Map;
+         for (const kU of UU) this._collectBuffers(kU, yU, qU, RU, oU);
+         const DU = Array.from(yU.keys());
+ ... (45 more added lines; see GitHub link above)
```

#### 143. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8585-L9035` → after: `L10194-L10212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10194-L10212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10194-L10212) · [Before (L8585-L9035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L8585-L9035)

```diff
-         }(Lr, sr),
-         lr = () => {
-           var rr;
-           Zr(null), null === (rr = vr.current) || void 0 === rr || rr.focus()
-         };
-       return (0, jK.jsxs)("div", {
-         ref: vr,
-         tabIndex: -1,
-         className: "Baf2IslandForm Baf2IslandPeople",
-         ...dS(null === jr ? kr : lr),
-         children: [xr && (0, jK.jsxs)(jK.Fragment, {
-           children: [(0, jK.jsx)("p", {
-             className: "Baf2IslandFormTitle",
-             children: Rr(`${ZN}islandsPlayersTitle`, {
-               count: String(xr.baf2CoopMembers.length),
-               max: String(xr.baf2CoopMax)
- ... (435 more removed lines; see GitHub link above)
+           if (oU.convertToRightHanded) {
+             for (const UU of RU) {
+               const oU = qU.get(UU),
+                 {
+                   byteOffset: yU,
+                   byteStride: RU,
+                   componentCount: DU,
+                   type: kU,
+                   count: MU,
+                   normalized: ZU,
+                   kind: TU
+                 } = By(UU, oU);
+               switch (TU) {
+                 case nU.d.PositionKind:
+                 case nU.d.NormalKind:
+                 case nU.d.TangentKind:
+ ... (3 more added lines; see GitHub link above)
```

#### 144. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9038-L9041` → after: `L10215-L10232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10215-L10232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10215-L10232) · [Before (L9038-L9041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L9038-L9041)

```diff
-           } : rr.baf2InvitePlayers >= sr ? {
-             join: !1,
-             note: {
-               key: `${BS}islandsJoinFull`
+             oU.convertedToRightHandedBuffers.set(kU, VU)
+           }
+           const MU = this._bufferManager.createBufferView(VU, DU);
+           oU.setVertexBufferView(kU, MU);
+           const ZU = new Map;
+           for (const oU of RU) {
+             const UU = qU.get(oU),
+               {
+                 kind: yU,
+                 totalVertices: RU
+               } = By(oU, UU);
+             switch (yU) {
+               case nU.d.MatricesIndicesKind:
+               case nU.d.MatricesIndicesExtraKind:
+                 if (oU.type == nU.d.FLOAT) {
+                   const UU = oU.getFloatData(RU);
+ ... (2 more added lines; see GitHub link above)
```

#### 145. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9047-L9099` → after: `L10235-L10264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10235-L10264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10235-L10264) · [Before (L9047-L9099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L9047-L9099)

```diff
-         }(Lr, tr, sr, Kr, 10),
-         er = Lr.baf2InviteIsland,
-         Zr = Lr.baf2InvitePlayers,
-         vr = () => {
-           var rr;
-           qr(!1), null === (rr = Br.current) || void 0 === rr || rr.focus()
-         },
-         wr = Cr > 0 && null === ar.note ? Nr(`${EN}islandsJoinIn`, {
-           time: wK(Nr, Cr)
-         }) : Nr(`${EN}islandsJoin`);
-       return (0, jK.jsxs)("li", {
-         ref: Br,
-         tabIndex: -1,
-         className: "Baf2IslandCard Invite",
-         ...yr ? dS(vr) : {},
-         children: [(0, jK.jsx)("div", {
- ... (37 more removed lines; see GitHub link above)
+           0 !== ZU.size && GU.d.Warn("Joint indices conversion needed: some joint indices are stored as floats in Babylon but GLTF requires UNSIGNED BYTES. We will perform the conversion but this might lead to unused data in the buffer.");
+           const TU = Array.from(ZU.keys());
+           for (const yU of TU) {
+             const UU = ZU.get(yU);
+             if (!UU) continue;
+             const qU = UU.some((UU => UU >= 256)),
+               RU = new(qU ? Uint16Array : Uint8Array)(UU.length);
+             for (let oU = 0; oU < UU.length; oU++) RU[oU] = UU[oU];
+             const DU = this._bufferManager.createBufferView(RU, 4 * (qU ? 2 : 1));
+             oU.setRemappedBufferView(kU, yU, DU)
+           }
+         }
+         const VU = Array.from(RU.keys());
+         for (const kU of VU) {
+           const UU = RU.get(kU);
+           if (!UU) continue;
+ ... (14 more added lines; see GitHub link above)
```

#### 146. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9101-L9159` → after: `L10266-L10268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10266-L10268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10266-L10268) · [Before (L9101-L9159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L9101-L9159)

```diff
-             children: wr
-           }), (0, jK.jsx)(vC.d, {
-             onClick: Rr,
-             children: Nr(`${EN}islandsDecline`)
-           })]
-         }), yr && (0, jK.jsxs)("div", {
-           className: "Baf2IslandButtons Stacked",
-           children: [(0, jK.jsx)(vC.n, {
-             disabled: !ar.join,
-             onClick: Sr,
-             children: Nr(`${EN}islandsJoinYes`)
-           }), (0, jK.jsx)(vC.d, {
-             onClick: vr,
-             children: Nr(`${EN}islandsCancel`)
-           })]
-         })]
- ... (43 more removed lines; see GitHub link above)
+             VU = [];
+           this._babylonScene.animationGroups.length || (Pq._CreateMorphTargetAnimationFromMorphTargetAnimations(UU, DU, VU, this._nodeMap, this._nodes, this._bufferManager, this._bufferViews, this._accessors, this._animationSampleRate, yU.convertToRightHanded, this._options.shoul … [truncated]
+             UU.channels.length && UU.samplers.length && this._animations.push(UU)
```

#### 147. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9161-L9317` → after: `L10270-L10299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10270-L10299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10270-L10299) · [Before (L9161-L9317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L9161-L9317)

```diff
-         })]
-       })
-     }
-     const iN = "buildAFactory2Game:";
- 
-     function nN(rr) {
-       let {
-         cards: Lr,
-         activeName: tr,
-         canStart: sr,
-         waitSeconds: Kr,
-         leave: Cr,
-         t: br
-       } = rr;
-       const kr = WC(),
-         [Sr, Rr] = (0, pr.useState)(!1),
- ... (141 more removed lines; see GitHub link above)
+         }
+         const DU = RU ? [] : oU;
+         for (const VU of UU.getChildren()) await this._exportNodeAsync(VU, DU, yU);
+         RU && DU.length && (RU.children = DU)
+       }
+       async _createNodeAsync(UU, oU) {
+         if (!this._shouldExportNode(UU)) return null;
+         const yU = {};
+         if (UU.name && (yU.name = UU.name), UU.metadata) {
+           const oU = this._options.metadataSelector(UU.metadata);
+           oU && (yU.extras = oU)
+         }
+         if (UU instanceof TU.d && (this._setNodeTransformation(yU, UU, oU.convertToRightHanded), UU instanceof hU.b)) {
+           const qU = UU instanceof PU.d ? UU.knU : UU;
+           if (qU.ZY && qU.ZY.length > 0 && (yU.mesh = await this._exportMeshAsync(qU, oU)), UU.skeleton) {
+             const oU = this._skinMap.get(UU.skeleton);
+ ... (14 more added lines; see GitHub link above)
```

#### 148. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9319-L9533` → after: `L10301-L10454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10301-L10454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10301-L10454) · [Before (L9319-L9533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L9319-L9533)

```diff
-           } : {
-             key: Lr ? `${BS}islandsKeepOwn` : `${BS}islandsKeepOwnSolo`
-           }
-         }(vr, nr),
-         [Tr, Jr] = (0, pr.useState)(null);
-       (0, pr.useEffect)((() => {
-         void 0 !== sr.baf2IslandsFocusInvite && Jr(sr.baf2IslandsFocusInvite)
-       }), [sr]);
-       const Wr = (0, pr.useCallback)((() => {
-           Jr(null)
-         }), []),
-         Pr = yr ? vr.find((rr => rr.baf2IslandId === yr.id)) : void 0,
-         or = yr && Pr && "hidden" !== JS(Pr, fr, ir, Hr, nr, lr)[yr.mode] ? yr : null;
-       return (0, jK.jsx)(ZC.d, {
-         close: Cr,
-         togglePointerLock: !1,
- ... (199 more removed lines; see GitHub link above)
+             this._nodesCameraMap.get(qU)?.push(yU)
+           }
+         }
+         return await this._extensionsPostExportNodeAsync("exportNodeAsync", yU, UU, this._nodeMap, oU.convertToRightHanded) ? yU : (GU.d.Warn(`Not exporting node ${UU.name}`), null)
+       }
+       _exportIndices(UU, oU, yU, qU, RU, VU, kU, MU, ZU) {
+         let nU = null;
+         ZU.mode = function(UU) {
+           switch (UU) {
+             case DU.d.TriangleFillMode:
+               return 4;
+             case DU.d.TriangleStripDrawMode:
+               return 5;
+             case DU.d.TriangleFanDrawMode:
+               return 6;
+             case DU.d.PointListDrawMode:
+ ... (138 more added lines; see GitHub link above)
```

#### 149. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9535-L9613` → after: `L10456-L10476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10456-L10476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10456-L10476) · [Before (L9535-L9613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L9535-L9613)

```diff
-         }), []), [rr, Lr, sr]
-       }(), gr = (0, pr.useMemo)((() => new Map), [Kr]), cr = rr => {
-         let Lr = gr.get(rr);
-         return void 0 === Lr && (Lr = function(rr, Lr) {
-           const tr = /^(.+) \((.+)\)$/.exec(rr);
-           return tr ? Lr(tr[2], tr[1]) : rr
-         }((0, tK.g)(Kr, rr), ((rr, Lr) => Kr("buildAFactory2Game:terminalTileKind", {
-           kind: rr,
-           base: Lr
-         }))), gr.set(rr, Lr)), Lr
-       }, lr = Lr.isReadOnly(), fr = Zr && !lr, ur = Lr.recent(), Hr = Lr.items(), Er = qr.trim().toLowerCase(), Yr = fr ? Lr.heldItems(ar) : ("recent" === br ? ur : Hr).filter((rr => {
-         const Lr = cr(rr);
-         return ("all" === br || "recent" === br || function(rr) {
-           return RK(rr) ? "farm" : oN.test(rr) ? "nuclear" : AN.test(rr) ? "bars" : dN.test(rr) ? "farm" : ON.test(rr) ? "ML" : PN.has(rr) ? "parts" : IN.test(rr) ? "farm" : "other"
-         }(rr) === br) && ("" === Er || Lr.toLowerCase().includes(Er)) && ("" === Nr || Lr.toUpperCase().startsWith(Nr))
-       })), Fr = new Set(Hr.map((rr => cr(rr).charAt(0).toUpperCase()))), ir = rr => fr ? Lr.heldAmount(rr) : Lr.amount(rr), nr = !fr && "recent" !== br && ur.length > 0, Dr = function(rr, Lr) {
- ... (63 more removed lines; see GitHub link above)
+           this._materialMap.set(UU, RU)
+         }
+         qU.material = RU
+       }
+       async _exportMeshAsync(UU, oU) {
+         let yU = oU.getMesh(UU);
+         if (void 0 !== yU) return yU;
+         const qU = {
+           primitives: []
+         };
+         yU = this._meshes.length, this._meshes.push(qU), oU.setMesh(UU, yU);
+         const RU = UU.isUnIndexed ? null : UU.IVU(),
+           VU = UU.geometry?.getVertexBuffers(),
+           kU = oU.getMorphTargetsFromMesh(UU),
+           MU = UU instanceof mq.b,
+           ZU = UU instanceof xq,
+ ... (5 more added lines; see GitHub link above)
```

#### 150. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9615-L9674` → after: `L10478-L10481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10478-L10481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10478-L10481) · [Before (L9615-L9674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L9615-L9674)

```diff
-               ariaLabel: Kr("buildAFactory2Game:terminalModes")
-             }), (0, jK.jsx)(vC.i, {
-               onClick: tr
-             })]
-           }), (0, jK.jsxs)("div", {
-             className: "Baf2TermBody",
-             children: [(0, jK.jsxs)("div", {
-               className: cs()("Baf2TermTools", {
-                 Hidden: fr
-               }),
-               children: [(0, jK.jsx)("div", {
-                 ref: wr,
-                 className: cs()("Baf2TermChips", {
-                   MoreRight: xr
-                 }),
-                 onScroll: jr,
- ... (44 more removed lines; see GitHub link above)
+               nU = TU.om() || this._babylonScene.defaultMaterial;
+             if (ZU) {
+               const oU = {
+                   name: nU.name
```

#### 151. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9676-L9685` → after: `L10483-L10492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10483-L10492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10483-L10492) · [Before (L9676-L9685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L9676-L9685)

```diff
-                 onKeyDown: rr => {
-                   rr.stopPropagation()
-                 }
-               }), (0, jK.jsx)("button", {
-                 type: "button",
-                 className: "Baf2TermResort",
-                 "aria-label": Kr("buildAFactory2Game:terminalResort"),
-                 title: Kr("buildAFactory2Game:terminalResort"),
-                 onClick: () => {
-                   Lr.resort()
+                 qU = UU,
+                 RU = CU.Color3.White(),
+                 DU = qU.material?.alpha ?? 1,
+                 VU = qU.greasedLineMaterial?.color ?? RU;
+               (!VU.equalsWithEpsilon(RU, Ny.b) || DU < 1) && (oU.pbrMetallicRoughness = {
+                 baseColorFactor: [...VU.LVU(), DU]
+               }), this._materials.push(oU), yU.material = this._materials.length - 1
+             } else if (MU) {
+               const oU = {
+                   name: nU.name
```

#### 152. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9687-L9747` → after: `L10494-L10514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10494-L10514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10494-L10514) · [Before (L9687-L9747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L9687-L9747)

```diff
-                 children: "\u21c5"
-               })]
-             }), nr && (0, jK.jsxs)("div", {
-               className: "Baf2TermRecents",
-               children: [(0, jK.jsx)("span", {
-                 children: Kr(JN.recent)
-               }), ur.map((rr => (0, jK.jsx)(XN, {
-                 item: rr,
-                 name: cr(rr),
-                 amount: Lr.amount(rr),
-                 selected: Dr === rr,
-                 small: !0,
-                 onPick: Wr
-               }, rr)))]
-             }), (0, jK.jsx)("div", {
-               className: "Baf2TermTiles",
- ... (45 more removed lines; see GitHub link above)
+                 qU = UU;
+               (!qU.color.equalsWithEpsilon(CU.Color3.White(), Ny.b) || qU.alpha < 1) && (oU.pbrMetallicRoughness = {
+                 baseColorFactor: [...qU.color.LVU(), qU.alpha]
+               }), this._materials.push(oU), yU.material = this._materials.length - 1
+             } else await this._exportMaterialAsync(nU, VU, TU, yU);
+             const hU = MU || ZU ? DU.d.LineListDrawMode : UU.overrideRenderingFillMode ?? nU.fillMode;
+             let PU = nU._getEffectiveOrientation(UU);
+             oU.wasAddedByNoopNode && !UU.iW().useRightHandedSystem && (PU = PU === DU.d.ClockWiseSideOrientation ? DU.d.CounterClockWiseSideOrientation : DU.d.ClockWiseSideOrientation), this._exportIndices(RU, RU ? (0, by.b)(RU, TU.indexCount, TU.indexStart, TU.verticesStart) : T … [truncated]
+             for (const UU of Object.values(VU)) this._exportVertexBuffer(UU, nU, TU.verticesStart, TU.verticesCount, oU, yU);
+             if (kU) {
+               yU.targets = [];
+               for (const UU of kU) yU.targets.push(UU.attributes)
+             }
+             qU.primitives.push(yU), this._extensionsPostExportMeshPrimitive(yU)
+           }
+         if (kU) {
+ ... (5 more added lines; see GitHub link above)
```

#### 153. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9749-L9790` → after: `L10516-L10529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10516-L10529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10516-L10529) · [Before (L9749-L9790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L9749-L9790)

```diff
- 
-     function hN(rr) {
-       let {
-         kind: Lr,
-         icon: tr,
-         label: pr,
-         number: sr,
-         preview: Kr,
-         note: Cr,
-         tone: br = null,
-         share: kr,
-         onExplain: Sr
-       } = rr;
-       return (0, jK.jsxs)("button", {
-         type: "button",
-         className: cs()("NxLane", Lr, {
- ... (26 more removed lines; see GitHub link above)
+     zq._ExtensionNames = new Array, zq._ExtensionFactories = {}, zq._ExtensionOrders = {};
+     class vq {
+       static async GLTFAsync(UU, oU, yU) {
+         yU && yU.exportWithoutWaitingForScene || await UU.whenReadyAsync();
+         const qU = new zq(UU, yU),
+           RU = await qU.generateGLTFAsync(oU.replace(/\.[^/.]+$/, ""));
+         return qU.dispose(), RU
+       }
+       static async GLBAsync(UU, oU, yU) {
+         yU && yU.exportWithoutWaitingForScene || await UU.whenReadyAsync();
+         const qU = new zq(UU, yU),
+           RU = await qU.generateGLBAsync(oU.replace(/\.[^/.]+$/, ""));
+         return qU.dispose(), RU
+       }
```

#### 154. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9793-L9806` → after: `L10533-L10536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10533-L10536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10533-L10536) · [Before (L9793-L9806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L9793-L9806)

```diff
-     function mN(rr) {
-       let {
-         kind: Lr,
-         step: tr,
-         short: pr,
-         planned: sr
-       } = rr;
-       return (0, jK.jsx)("i", {
-         className: cs()("NxPipe", Lr, `Step${tr}`, {
-           Short: pr,
-           Planned: sr
-         }),
-         "aria-hidden": "true"
-       })
+     function gq(UU, oU) {
+       const yU = new Float32Array(3 * oU);
+       for (let qU = 0; qU < oU; qU++) yU[3 * qU + 0] = UU[4 * qU + 0], yU[3 * qU + 1] = UU[4 * qU + 1], yU[3 * qU + 2] = UU[4 * qU + 2];
+       return yU
```

#### 155. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9808-L9827` → after: `L10538-L10564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10538-L10564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10538-L10564) · [Before (L9808-L9827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L9808-L9827)

```diff
- 
-     function GN(rr) {
-       let {
-         max: Lr,
-         bands: tr,
-         ticks: pr,
-         now: sr,
-         settle: Kr,
-         settleTone: Cr,
-         onExplain: br
-       } = rr;
-       const kr = rr => Math.max(0, Math.min(Lr, rr)) / Lr * 100 + "%";
-       let Sr = 0;
-       return (0, jK.jsxs)("button", {
-         type: "button",
-         className: "NxGauge",
- ... (4 more removed lines; see GitHub link above)
+     class Lq {
+       constructor(UU) {
+         this.name = tq, this.enabled = !0, this.required = !1, this._instanceColorWarned = !1, this._wasUsed = !1, this._exporter = UU
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+       async postExportNodeAsync(UU, oU, yU, qU, RU, DU) {
+         return await new Promise((UU => {
+           if (oU && yU instanceof aq.b && yU.hasThinInstances && this._exporter) {
+             this._wasUsed = !0;
+             const UU = tU.q.Zero(),
+               qU = tU.h.Identity(),
+               VU = tU.q.One(),
+               kU = yU.thinInstanceGetWorldMatrices(),
+ ... (11 more added lines; see GitHub link above)
```

#### 156. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9829-L9830` → after: `L10566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10566) · [Before (L9829-L9830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L9829-L9830)

```diff
-               bottom: kr(Sr),
-               height: `calc(${kr(rr.upTo)} - ${kr(Sr)})`
+               attributes: {}
```

#### 157. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9832-L9846` → after: `L10568-L10573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10568-L10573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10568-L10573) · [Before (L9832-L9846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L9832-L9846)

```diff
-             return Sr = rr.upTo, (0, jK.jsx)("i", {
-               className: cs()("NxGaugeBand", rr.kind),
-               style: Lr
-             }, rr.kind)
-           })), null !== sr && (0, jK.jsx)("i", {
-             className: "NxGaugeNow",
-             style: {
-               bottom: kr(sr)
-             }
-           }), void 0 !== Kr && null !== Kr && (0, jK.jsx)("i", {
-             className: cs()("NxGaugeSettle", {
-               Bad: "bad" === Cr
-             }),
-             style: {
-               bottom: kr(Kr)
+             TU && (KU.attributes.TRANSLATION = this._buildAccessor(pU, "VEC3", yU.cyU, DU)), hU && (KU.attributes.ROTATION = this._buildAccessor(mU, "VEC4", yU.cyU, DU)), PU && (KU.attributes.SCALE = this._buildAccessor(CU, "VEC3", yU.cyU, DU));
+             let FU = yU._userThinInstanceBuffersStorage?.data?.instanceColor;
+             if (FU) {
+               const UU = yU.cyU,
+                 oU = "VEC3";
+               yU.hasVertexAlpha && FU.length === 4 * UU ? (this._instanceColorWarned || (GU.d.Warn("EXT_mesh_gpu_instancing: Exporting instance colors as RGB, alpha channel of instance color is not exported"), this._instanceColorWarned = !0), FU = gq(FU, UU)) : FU.length === 4 *  … [truncated]
```

#### 158. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9848-L9887` → after: `L10575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10575) · [Before (L9848-L9887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L9848-L9887)

```diff
-           })]
-         }), (0, jK.jsx)("span", {
-           className: "NxGaugeTicks",
-           children: pr.map((rr => (0, jK.jsx)("small", {
-             style: {
-               bottom: kr(rr)
-             },
-             children: rr
-           }, rr)))
-         })]
-       })
-     }
- 
-     function QN(rr) {
-       const [Lr, tr] = (0, pr.useState)(null), [sr, Kr] = (0, pr.useState)((() => {
-         try {
- ... (24 more removed lines; see GitHub link above)
+             oU.extensions = oU.extensions || {}, oU.extensions[tq] = KU
```

#### 159. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9890-L9895` → after: `L10578-L10583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10578-L10583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10578-L10583) · [Before (L9890-L9895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L9890-L9895)

```diff
-         }), [br, rr]);
-       return {
-         explained: Lr,
-         hinting: sr,
-         explain: br,
-         explainOnce: kr
+         }))
+       }
+       _buildAccessor(UU, oU, yU, qU) {
+         const RU = qU.createBufferView(UU),
+           DU = qU.createAccessor(RU, oU, 5126, yU);
+         return this._exporter._accessors.push(DU), this._exporter._accessors.length - 1
```

#### 160. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9899-L9912` → after: `L10588-L10589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10588-L10589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10588-L10589) · [Before (L9899-L9912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L9899-L9912)

```diff
-     function VN(rr) {
-       let {
-         text: Lr,
-         tone: tr,
-         explained: pr
-       } = rr;
-       return (0, jK.jsxs)("p", {
-         className: cs()("NxStatus", null === pr ? tr : "Explain"),
-         "aria-live": "polite",
-         children: [null !== pr && (0, jK.jsx)("b", {
-           className: "NxStatusWhy",
-           children: "?"
-         }), null !== pr && void 0 !== pr ? pr : Lr]
-       })
+     function Bq() {
+       Iq || (Iq = !0, zq.RegisterExtension(tq, (UU => new Lq(UU))))
```

#### 161. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9914` → after: `L10591-L10593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10591-L10593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10591-L10593) · [Before (L9914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L9914)

```diff
-     const zN = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];
+     yU(43862);
+     Bq();
+     var jq = yU(56294);
```

#### 162. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9916-L9918` → after: `L10595-L10637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10595-L10637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10595-L10637) · [Before (L9916-L9918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L9916-L9918)

```diff
-     function UN(rr, Lr) {
-       const tr = Number(rr[Lr]);
-       return 1 === tr || 2 === tr || 3 === tr ? tr : 0
+     function Sq(UU, oU, yU, qU) {
+       const RU = UU;
+       let DU = null,
+         VU = null,
+         kU = null,
+         MU = null;
+       const ZU = {},
+         nU = oU.find((UU => "POSITION" === UU.dracoName));
+       if (!nU) throw new Error("Draco: Missing position attribute for encoding.");
+       if (!yU) {
+         const UU = nU.data.length / nU.size;
+         yU = new(UU > 65535 ? Uint32Array : Uint16Array)(UU);
+         for (let oU = 0; oU < UU; oU++) yU[oU] = oU
+       }
+       try {
+         DU = new RU.Encoder, VU = new RU.MeshBuilder, kU = new RU.Mesh, VU.AddFacesToMesh(kU, yU.length / 3, yU);
+ ... (27 more added lines; see GitHub link above)
```

#### 163. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9921-L9925` → after: `L10640-L10727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10640-L10727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10640-L10727) · [Before (L9921-L9925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L9921-L9925)

```diff
-     function ry(rr) {
-       return !!vk("reactor", rr.baf2RxNeed) || void 0 !== rr.baf2RxLayout && rr.baf2RxNeed.some((rr => {
-         let [Lr, tr] = rr;
-         return tr > 0 && zN.includes(Lr)
-       }))
+     function dq() {
+       let UU;
+       onmessage = oU => {
+         const yU = oU.data;
+         switch (yU.id) {
+           case "init": {
+             yU.url && importScripts(yU.url);
+             const oU = yU.wasmBinary ? {
+               wasmBinary: yU.wasmBinary
+             } : {};
+             UU = DracoEncoderModule(oU), postMessage({
+               id: "initDone"
+             });
+             break
+           }
+           case "encodeMesh":
+ ... (72 more added lines; see GitHub link above)
```

#### 164. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9929-L9948` → after: `L10730-L10741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10730-L10741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10730-L10741) · [Before (L9929-L9948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L9929-L9948)

```diff
-     function ty(rr) {
-       let {
-         status: Lr,
-         store: tr,
-         busy: pr
-       } = rr;
-       const {
-         t: sr
-       } = (0, Hs.z)();
-       return function(rr) {
-         return 0 !== (rr.baf2RxFlags & aL) && (!rr.baf2RxFormed || void 0 !== rr.baf2RxLayout)
-       }(Lr) ? (0, jK.jsx)(vC.j, {
-         disabled: !ry(Lr) || pr,
-         onClick: () => {
-           tr.tap("fill", (() => {
-             tr.send("fill")
- ... (4 more removed lines; see GitHub link above)
+     function Xq() {
+       const UU = UU => !!UU && "object" === typeof UU;
+       for (var oU = arguments.length, yU = new Array(oU), qU = 0; qU < oU; qU++) yU[qU] = arguments[qU];
+       return yU.reduce(((oU, yU) => {
+         const qU = Object.keys(yU);
+         for (const RU of qU) {
+           const qU = oU[RU],
+             DU = yU[RU];
+           Array.isArray(qU) && Array.isArray(DU) ? oU[RU] = qU.concat(DU) : UU(qU) && UU(DU) ? oU[RU] = Xq(qU, DU) : oU[RU] = DU
+         }
+         return oU
+       }), {})
```

#### 165. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9952-L9970` → after: `L10745-L10776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10745-L10776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10745-L10776) · [Before (L9952-L9970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L9952-L9970)

```diff
-       let {
-         status: Lr,
-         store: tr,
-         readOnly: sr,
-         bare: Kr = !1
-       } = rr;
-       const {
-         t: Cr
-       } = (0, Hs.z)(), br = Lr.baf2RxLayout, [kr, Sr, Rr] = Lr.baf2RxDims, Nr = (0, pr.useMemo)((() => {
-         if (void 0 === br) return 0;
-         const rr = Uint8Array.from(br, ((rr, Lr) => UN(br, Lr)));
-         return Qb([kr - 2, Sr - 2, Rr - 2], rr).max
-       }), [br, kr, Sr, Rr]);
-       return void 0 === br ? null : (0, jK.jsxs)("div", {
-         className: "Baf2RxRow",
-         children: [!Kr && (0, jK.jsx)("span", {
- ... (3 more removed lines; see GitHub link above)
+       return UU === gU.n.PositionKind ? "POSITION" : UU === gU.n.NormalKind ? "NORMAL" : UU === gU.n.ColorKind ? "COLOR" : UU.startsWith(gU.n.UVKind) ? "TEX_COORD" : "GENERIC"
+     }
+     const Wq = {
+       decodeSpeed: 5,
+       encodeSpeed: 5,
+       method: "MESH_EDGEBREAKER_ENCODING",
+       quantizationBits: {
+         POSITION: 14,
+         NORMAL: 10,
+         COLOR: 8,
+         TEX_COORD: 12,
+         GENERIC: 12
+       }
+     };
+     class cq extends uq {
+       static get DefaultAvailable() {
+ ... (16 more added lines; see GitHub link above)
```

#### 166. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9972-L9978` → after: `L10778-L10842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10778-L10842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10778-L10842) · [Before (L9972-L9978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L9972-L9978)

```diff
-         }), !sr && (0, jK.jsx)(vC.d, {
-           onClick: () => {
-             tr.send("layout", 0)
-           },
-           children: Cr(`${Ly}rxLayoutHide`)
-         })]
-       })
+         }
+       }
+       _getWorkerContent() {
+         return `${Sq}(${dq})()`
+       }
+       constructor() {
+         super(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cq.DefaultConfiguration)
+       }
+       async _encodeAsync(UU, oU, yU) {
+         const qU = yU ? Xq(Wq, yU) : Wq;
+         if (this._workerPoolPromise) {
+           const yU = await this._workerPoolPromise;
+           return await new Promise(((RU, DU) => {
+             yU.push(((yU, VU) => {
+               const kU = UU => {
+                   yU.removeEventListener("error", kU), yU.removeEventListener("message", MU), DU(UU), VU()
+ ... (49 more added lines; see GitHub link above)
```

#### 167. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9980-L10000` → after: `L10844-L10867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10844-L10867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10844-L10867) · [Before (L9980-L10000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L9980-L10000)

```diff
-     const sy = "buildAFactory2Game:",
-       Ky = {
-         off: {
-           colour: "#6b717c",
-           rows: ["........", "........", ".oo..oo.", "........", "........", "..oooo..", "........", "........"]
-         },
-         calm: {
-           colour: "#5aa9ff",
-           rows: ["........", ".oo..oo.", ".oo..oo.", "........", ".o....o.", "..oooo..", "........", "........"]
-         },
-         warm: {
-           colour: "#ffb020",
-           rows: ["........", ".oo..oo.", ".oo..oo.", "........", "........", ".oooooo.", "........", "........"]
-         },
-         hot: {
-           colour: "#ff7a2b",
- ... (5 more removed lines; see GitHub link above)
+     cq.DefaultConfiguration = {
+       wasmUrl: `${Oo.m._DefaultCdnUrl}/draco_encoder_wasm_wrapper.js`,
+       wasmBinaryUrl: `${Oo.m._DefaultCdnUrl}/draco_encoder.wasm`,
+       fallbackUrl: `${Oo.m._DefaultCdnUrl}/draco_encoder.js`
+     }, cq._Default = null;
+     const iq = "KHR_draco_mesh_compression";
+     class fq {
+       get wasUsed() {
+         return this._wasUsed
+       }
+       constructor(UU) {
+         this.name = iq, this.required = !0, this._bufferViewsUsed = new Set, this._accessorsUsed = new Set, this._encodePromises = [], this._wasUsed = !1, this.enabled = "Draco" === UU.options.meshCompressionMethod && cq.DefaultAvailable
+       }
+       dispose() {}
+       postExportMeshPrimitive(UU, oU, yU) {
+         if (!this.enabled) return;
+ ... (8 more added lines; see GitHub link above)
```

#### 168. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L10002-L10036` → after: `L10869-L10905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10869-L10905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10869-L10905) · [Before (L10002-L10036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L10002-L10036)

```diff
-       };
- 
-     function Cy(rr) {
-       let {
-         id: Lr,
-         title: tr,
-         body: pr,
-         bodyParams: sr,
-         yes: Kr,
-         cancel: Cr,
-         confirm: br
-       } = rr;
-       const {
-         t: kr
-       } = (0, Hs.z)();
-       return (0, jK.jsxs)("div", {
- ... (19 more removed lines; see GitHub link above)
+         const VU = [];
+         for (const [nU, TU] of Object.entries(UU.attributes)) {
+           const UU = yU[TU],
+             DU = oU.getBufferView(UU),
+             MU = jy(UU.type),
+             ZU = (0, by.p)(oU.getData(DU), MU, UU.componentType, UU.byteOffset || 0, DU.byteStride || (0, by.l)(UU.componentType) * MU, UU.count, !0);
+           VU.push({
+             kind: nU,
+             dracoName: (kU = nU, "POSITION" === kU ? "POSITION" : "NORMAL" === kU ? "NORMAL" : kU.startsWith("COLOR") ? "COLOR" : kU.startsWith("TEXCOORD") ? "TEX_COORD" : "GENERIC"),
+             size: jy(UU.type),
+             data: ZU
+           }), qU.push(DU), RU.push(UU)
+         }
+         var kU;
+         const MU = {
+             method: UU.targets ? "MESH_SEQUENTIAL_ENCODING" : "MESH_EDGEBREAKER_ENCODING"
+ ... (21 more added lines; see GitHub link above)
```

#### 169. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L10039-L10043` → after: `L10909-L10910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10909-L10910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10909-L10910) · [Before (L10039-L10043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L10039-L10043)

```diff
-     function by(rr) {
-       const [Lr, tr] = (0, pr.useState)((() => rr.get()));
-       return (0, pr.useEffect)((() => (tr(rr.get()), rr.subscribe((() => {
-         tr(rr.get())
-       })))), [rr]), Lr
+     function oR() {
+       UR || (UR = !0, zq.RegisterExtension(iq, (UU => new fq(UU))))
```

#### 170. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L10045-L10093` → after: `L10912-L10984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10912-L10984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10912-L10984) · [Before (L10045-L10093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L10045-L10093)

```diff
- 
-     function ky(rr) {
-       let {
-         kind: Lr,
-         cap: tr,
-         busy: sr = !1,
-         whyNot: Kr = null,
-         apart: Cr
-       } = rr;
-       const {
-         t: br
-       } = (0, Hs.z)(), [kr, Sr] = (0, pr.useState)(!1), Rr = null !== Kr, Nr = (0, pr.useRef)(null);
-       if ((0, pr.useEffect)((() => {
-           Rr && Sr(!1)
-         }), [Rr]), (0, pr.useLayoutEffect)((() => {
-           var rr;
- ... (33 more removed lines; see GitHub link above)
+     oR();
+     var yR = yU(56012);
+     const qR = "KHR_lights_punctual",
+       RR = {
+         name: "",
+         color: [1, 1, 1],
+         intensity: 1,
+         range: Number.MAX_VALUE
+       },
+       DR = {
+         innerConeAngle: 0,
+         outerConeAngle: Math.PI / 4
+       },
+       VR = tU.q.Backward();
+     class kR {
+       constructor(UU) {
+ ... (57 more added lines; see GitHub link above)
```

#### 171. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L10096-L10130` → after: `L10988-L11019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10988-L11019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L10988-L11019) · [Before (L10096-L10130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L10096-L10130)

```diff
-     function Sy(rr) {
-       let {
-         mood: Lr,
-         big: tr
-       } = rr;
-       const pr = Ky[Lr],
-         sr = [];
-       return pr.rows.forEach(((rr, Lr) => {
-         for (let tr = 0; tr < rr.length; tr++) "." !== rr[tr] && sr.push((0, jK.jsx)("rect", {
-           x: tr + 1,
-           y: Lr + 1,
-           width: 1,
-           height: 1,
-           fill: "w" === rr[tr] ? "#8fd3ff" : pr.colour
-         }, `${tr},${Lr}`))
-       })), (0, jK.jsxs)("svg", {
- ... (19 more removed lines; see GitHub link above)
+     function ZR() {
+       MR || (MR = !0, zq.RegisterExtension(qR, (UU => new kR(UU))))
+     }
+     ZR();
+     const nR = "KHR_interactivity";
+     class TR {
+       constructor(UU) {
+         this._exporter = UU, this.name = nR, this.enabled = !!UU.options.khrInteractivity, this.required = UU.options.khrInteractivity?.required ?? !1
+       }
+       dispose() {
+         this._exporter = null
+       }
+       get wasUsed() {
+         return this.enabled
+       }
+       onExporting() {
+ ... (16 more added lines; see GitHub link above)
```

#### 172. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L10133-L10134` → after: `L11023-L11091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11023-L11091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11023-L11091) · [Before (L10133-L10134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L10133-L10134)

```diff
-     function Ry(rr) {
-       return eK(rr, "+").replace("+", "")
+     function PR() {
+       hR || (hR = !0, zq.RegisterExtension(nR, (UU => new TR(UU)), 200))
+     }
+     PR();
+     const pR = "EXT_lights_area",
+       mR = {
+         name: "",
+         color: [1, 1, 1],
+         intensity: 1,
+         size: 1
+       },
+       CR = {
+         aspect: 1
+       },
+       wR = tU.q.Backward();
+     class KR {
+ ... (53 more added lines; see GitHub link above)
```

#### 173. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L10137-L10200` → after: `L11095-L11184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11095-L11184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11095-L11184) · [Before (L10137-L10200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L10137-L10200)

```diff
-     function Ny(rr) {
-       let {
-         kind: Lr,
-         dims: tr,
-         cap: pr,
-         disabled: sr,
-         compact: Kr,
-         resize: Cr
-       } = rr;
-       const {
-         t: br
-       } = (0, Hs.z)(), {
-         min: kr,
-         max: Sr
-       } = Ot(Lr), Rr = Math.min(pr, Sr), Nr = [`${sy}rxWide`, `${sy}rxTall`, `${sy}rxDeep`], yr = {
-         w: String(tr[0]),
- ... (48 more removed lines; see GitHub link above)
+     function eR() {
+       FR || (FR = !0, zq.RegisterExtension(pR, (UU => new KR(UU))))
+     }
+     eR();
+     const lR = "KHR_materials_anisotropy";
+     class sR {
+       constructor(UU) {
+         this.name = lR, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._anisoTexturesMap = {}, this._exporter = UU
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+       async postExportMaterialAdditionalTexturesAsync(UU, oU, yU) {
+         const qU = [];
+         if (yU instanceof ro) {
+ ... (74 more added lines; see GitHub link above)
```

#### 174. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L10203-L10227` → after: `L11188-L11189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11188-L11189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11188-L11189) · [Before (L10203-L10227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L10203-L10227)

```diff
-     function yy(rr) {
-       let {
-         on: Lr,
-         label: tr,
-         disabled: pr,
-         locked: sr,
-         pending: Kr,
-         toggle: Cr
-       } = rr;
-       return (0, jK.jsxs)("button", {
-         type: "button",
-         role: "switch",
-         "aria-checked": Lr,
-         disabled: pr,
-         "aria-disabled": sr || void 0,
-         className: cs()("Baf2RxSwitch", {
- ... (9 more removed lines; see GitHub link above)
+     function aR() {
+       rR || (rR = !0, zq.RegisterExtension(lR, (UU => new sR(UU))))
```

#### 175. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L10229-L10230` → after: `L11191-L11192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11191-L11192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11191-L11192) · [Before (L10229-L10230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L10229-L10230)

```diff
-     const qy = "buildAFactory2Game:",
-       By = .95;
+     aR();
+     const OR = "KHR_materials_clearcoat";
```

#### 176. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L10233-L10237` → after: `L11195-L11196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11195-L11196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11195-L11196) · [Before (L10233-L10237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L10233-L10237)

```diff
-       return 0 !== (rr.baf2RxFlags & Lr)
-     }
- 
-     function ey(rr) {
-       return "cryo" === rr ? zr.p : zr.s
+       const yU = new QU.f(oU.name, oU.iW());
+       return yU._texture = UU, yU.coordinatesIndex = oU.coordinatesIndex, oU instanceof QU.f && (yU.uOffset = oU.uOffset, yU.vOffset = oU.vOffset, yU.uScale = oU.uScale, yU.vScale = oU.vScale, yU.wAng = oU.wAng), yU.wrapU = oU.wrapU, yU.wrapV = oU.wrapV, yU
```

#### 177. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L10239-L10259` → after: `L11198-L11200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11198-L11200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11198-L11200) · [Before (L10239-L10259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L10239-L10259)

```diff
- 
-     function Zy(rr) {
-       var Lr, tr, pr, sr, Kr, Cr, br, kr, Sr;
-       return rr.baf2RxCryo ? {
-         oq: "cryo",
-         usePerS: null !== (sr = rr.baf2RxCryoUse) && void 0 !== sr ? sr : 0,
-         needPerS: null !== (Kr = rr.baf2RxCryoNeed) && void 0 !== Kr ? Kr : 0,
-         inPerS: null !== (Cr = rr.baf2RxCryoIn) && void 0 !== Cr ? Cr : 0,
-         stored: null !== (br = rr.baf2RxCryoStored) && void 0 !== br ? br : 0,
-         makersShort: null !== (kr = rr.baf2RxMixersShort) && void 0 !== kr ? kr : 0,
-         waterBeside: null !== (Sr = rr.baf2RxWaterUse) && void 0 !== Sr ? Sr : 0,
-         pct: rr.baf2RxWater
-       } : {
-         oq: "water",
-         usePerS: null !== (Lr = rr.baf2RxWaterUse) && void 0 !== Lr ? Lr : 0,
-         needPerS: null !== (tr = rr.baf2RxWaterNeed) && void 0 !== tr ? tr : 0,
- ... (5 more removed lines; see GitHub link above)
+     class GR {
+       constructor(UU) {
+         this.name = OR, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = UU
```

#### 178. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L10261-L10317` → after: `L11202-L11275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11202-L11275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11202-L11275) · [Before (L10261-L10317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L10261-L10317)

```diff
-     }
- 
-     function vy(rr) {
-       const Lr = "running" === rr.baf2RxState || "idle" === rr.baf2RxState;
-       return rr.baf2RxFormed && rr.baf2RxTarget !== rr.baf2RxThrottle && Lr ? wy(rr, rr.baf2RxTarget) : null
-     }
- 
-     function wy(rr, Lr) {
-       const [tr, pr, sr, , , , Kr, , Cr] = rr.baf2RxStats, br = ay(rr, qL), kr = Zy(rr), Sr = kr.pct / 100, {
-         gen: Rr,
-         out: Nr,
-         load: yr
-       } = function(rr, Lr, tr, pr) {
-         const sr = tr ? db : 1,
-           Kr = Math.min(rr.fuelHeat * sr * Math.max(0, Math.min(1, Lr)), rr.size * sr);
-         return {
- ... (41 more removed lines; see GitHub link above)
+       dispose() {
+         for (const UU of Object.keys(this._mergedTexturesMap)) {
+           this._mergedTexturesMap[UU].dispose()
+         }
+         this._mergedTexturesMap = {};
+         for (const UU of Object.keys(this._cachedInternalTexturesMap)) {
+           this._cachedInternalTexturesMap[UU].dispose()
+         }
+         this._cachedInternalTexturesMap = {}
+       }
+       get wasUsed() {
+         return this._wasUsed
+       }
+       async postExportMaterialAdditionalTexturesAsync(UU, oU, yU) {
+         const qU = [];
+         if (yU instanceof ro) {
+ ... (58 more added lines; see GitHub link above)
```

#### 179. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L10321-L10322` → after: `L11280-L11281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11280-L11281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11280-L11281) · [Before (L10321-L10322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L10321-L10322)

```diff
-     function xy(rr) {
-       return rr.baf2RxThrottle <= 0 && "running" !== rr.baf2RxState ? 0 : wy(rr, rr.baf2RxTarget).pelletsPerMin / 60
+     function QR() {
+       YR || (YR = !0, zq.RegisterExtension(OR, (UU => new GR(UU))))
```

#### 180. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L10325-L10328` → after: `L11286-L11289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11286-L11289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11286-L11289) · [Before (L10325-L10328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L10325-L10328)

```diff
-     function jy(rr, Lr) {
-       if (rr <= 0 || Lr <= 0) return 0;
-       const tr = rr / Lr;
-       return tr < .25 ? 1 : tr < .5 ? 2 : tr < .8 ? 3 : 4
+     function HR(UU) {
+       const oU = UU.coatRoughnessAnisotropyTexture,
+         yU = UU.geometryCoatTangentTexture;
+       return `${oU&&oU.getInternalTexture()?oU.getInternalTexture().uniqueId:"NoStrength"}_${yU&&yU.getInternalTexture()?yU.getInternalTexture().uniqueId:"NoTangent"}`
```

#### 181. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L10332-L10334` → after: `L11293-L11294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11293-L11294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11293-L11294) · [Before (L10332-L10334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L10332-L10334)

```diff
-       const tr = {};
-       for (const [pr, sr] of Object.entries(Lr.params)) tr[pr] = "time" === pr ? wK(rr, sr) : "amount" === pr ? fk(sr) : String(Math.round(sr));
-       return rr(Lr.key, tr)
+       const yU = new QU.f(oU.name, oU.iW());
+       return yU._texture = UU, yU.coordinatesIndex = oU.coordinatesIndex, oU instanceof QU.f && (yU.uOffset = oU.uOffset, yU.vOffset = oU.vOffset, yU.uScale = oU.uScale, yU.vScale = oU.vScale, yU.wAng = oU.wAng), yU.wrapU = oU.wrapU, yU.wrapV = oU.wrapV, yU
```

#### 182. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L10336-L10341` → after: `L11296-L11430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11296-L11430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11296-L11430) · [Before (L10336-L10341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L10336-L10341)

```diff
- 
-     function cy(rr, Lr) {
-       return {
-         key: `${qy}${rr}`,
-         params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         tone: Lr
+     class xR {
+       constructor(UU) {
+         this.name = AR, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = UU
+       }
+       dispose() {
+         for (const UU of Object.keys(this._mergedTexturesMap)) {
+           this._mergedTexturesMap[UU].dispose()
+         }
+         this._mergedTexturesMap = {};
+         for (const UU of Object.keys(this._cachedInternalTexturesMap)) {
+           this._cachedInternalTexturesMap[UU].dispose()
+         }
+         this._cachedInternalTexturesMap = {}
+       }
+       get wasUsed() {
+         return this._wasUsed
+ ... (119 more added lines; see GitHub link above)
```

#### 183. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L10345-L10405` → after: `L11435-L11670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11435-L11670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11435-L11670) · [Before (L10345-L10405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L10345-L10405)

```diff
-     function ly(rr) {
-       var Lr;
-       const tr = ay(rr, qL),
-         pr = "running" === rr.baf2RxState,
-         sr = qk(rr),
-         Kr = rr.baf2RxHeat;
-       var Cr;
-       if (pr && Kr > Ob) return {
-         key: null !== (Cr = sr.fix) && void 0 !== Cr ? Cr : `${qy}rxFix_tooHot`,
-         params: {},
-         tone: "bad"
-       };
-       const br = pr ? wy(rr, rr.baf2RxTarget).coolantSecs : null,
-         kr = "cryo" === Zy(rr).oq;
-       if (null !== br && br >= 1 && br <= 30) return cy(kr ? "rxWarnCryo" : "rxWarnWater", "bad");
-       const Sr = hb(Gb(...rr.baf2RxDims)).waste,
- ... (45 more removed lines; see GitHub link above)
+     function zR() {
+       NR || (NR = !0, zq.RegisterExtension(AR, (UU => new xR(UU))))
+     }
+     zR();
+     let vR = (() => {
+       var UU, oU, yU, qU, RU, VU, kU, MU, ZU, nU, TU, hU, PU, pU, mU, CU, wU, KU, FU, eU, lU, sU, rU, aU, GU, YU, QU, AU, HU, bU, NU, zU, vU, tU, gU, LU, IU, BU, jU, SU, uU, XU, EU, WU, cU, iU, fU, Uo, oo, yo, qo, Ro, Do, Vo, ko, Mo, Zo, no, To, ho, Po, po, mo, Co, wo, Ko, Fo;
+       let eo, so, Oo, Jo, Go, Yo, Qo, Ao, Ho, bo, xo, No, zo, vo, to, go, Lo, Io, Bo, jo, So, uo, Xo, Eo, Wo, co, io, fo, Uy, oy, yy, qy, Ry, Dy, Vy, ky, My, Zy, ny, Ty, hy, Py, py, my, Cy, wy, Ky, Fy, ey, ly, sy, ry, ay, Oy, Jy, Gy, Yy, Qy, Ay, Hy, by, xy, Ny, zy, vy, ty, gy, Ly … [truncated]
+         By = [],
+         jy = [],
+         Sy = [],
+         dy = [],
+         uy = [],
+         Xy = [],
+         Ey = [],
+         Wy = [],
+         cy = [],
+ ... (220 more added lines; see GitHub link above)
```

#### 184. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L10407-L10499` → after: `L11672-L11673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11672-L11673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11672-L11673) · [Before (L10407-L10499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L10407-L10499)

```diff
-         return cy(Zr ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
-           pct: Lr
-         })
-       }
-       const wr = function(rr) {
-         const [Lr, tr, pr] = rr.baf2RxStats, sr = Zy(rr), Kr = kk({
-           fuelHeat: Lr,
-           cooling: tr,
-           size: pr
-         }, "cryo" === sr.oq ? zr.g : 1, !0);
-         return Math.max(0, Kr * ey(sr.oq) - sr.inPerS)
-       }(rr);
-       if (tr && wr > 0) return cy("cryo" === yr.oq ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
-         rate: Math.ceil(wr)
-       });
-       if (Kr >= sk) return cy("rxHotLine", "warn");
- ... (77 more removed lines; see GitHub link above)
+         get metallic() {
+           return (0, OU.b)(this, KU, "f")
```

#### 185. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L10501-L10505` → after: `L11675-L11676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11675-L11676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11675-L11676) · [Before (L10501-L10505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L10501-L10505)

```diff
-       }
-       return rr === Ub ? {
-         key: `${qy}rxWhy_channel`,
-         params: {
-           amount: String(Tb)
+         set metallic(UU) {
+           (0, OU.c)(this, KU, UU, "f")
```

#### 186. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L10507-L10543` → after: `L11678-L11679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11678-L11679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11678-L11679) · [Before (L10507-L10543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L10507-L10543)

```diff
-       } : rr === rk ? {
-         key: `${qy}rxWhy_deadChannel`,
-         params: {}
-       } : rr === Lk ? {
-         key: `${qy}rxWhy_graphite`,
-         params: {}
-       } : {
-         key: `${qy}rxWhy_core`,
-         params: {}
-       }
-     }
-     const Ey = "buildAFactory2Game:";
- 
-     function Yy(rr, Lr) {
-       return 0 !== (rr.baf2RxFlags & Lr)
-     }
- ... (21 more removed lines; see GitHub link above)
+         get roughness() {
+           return (0, OU.b)(this, FU, "f")
```

#### 187. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L10545-L11074` → after: `L11681-L11682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11681-L11682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11681-L11682) · [Before (L10545-L11074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L10545-L11074)

```diff
-       }(pr), Rr = null === (Nr = wy(Lr, 100).hotAbove) ? {
-         amber: 100,
-         red: 100
-       } : {
-         amber: Math.max(0, Nr - 10),
-         red: Nr
-       };
-       var Nr;
-       return (0, jK.jsxs)("div", {
-         className: cs()("Baf2RxThrottle", {
-           Off: Cr
-         }),
-         onClick: () => {
-           Cr && sr(`${Ey}rxWhy_startFirst`)
-         },
-         children: [(0, jK.jsx)("span", {
- ... (514 more removed lines; see GitHub link above)
+         set roughness(UU) {
+           (0, OU.c)(this, FU, UU, "f")
```

#### 188. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L11076-L11349` → after: `L11684-L11685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11684-L11685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11684-L11685) · [Before (L11076-L11349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L11076-L11349)

```diff
-       return (0, jK.jsxs)("div", {
-         className: "Baf2RxMap",
-         children: [(0, jK.jsx)("svg", {
-           className: cs()("Baf2RxMapGrid", {
-             Melted: Cr
-           }),
-           viewBox: `0 0 ${Math.max(1,Sr)} ${Math.max(1,Nr)}`,
-           shapeRendering: "crispEdges",
-           role: "img",
-           "aria-label": kr(`${Py}rxWhy_core`),
-           onClick: () => {
-             br(`${Py}rxWhy_core`, {})
-           },
-           children: qr
-         }), Rr > 1 && (0, jK.jsxs)("div", {
-           className: "Baf2RxLayers",
- ... (258 more removed lines; see GitHub link above)
+         get metallicF0Factor() {
+           return (0, OU.b)(this, eU, "f")
```

#### 189. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L11351-L11761` → after: `L11687-L11838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11687-L11838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11687-L11838) · [Before (L11351-L11761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L11351-L11761)

```diff
-         return {
-           kind: sr ? "Cryo" : "Water",
-           label: Lr(sr ? `${dy}rxCryo` : `${dy}rxWater`),
-           number: `${Ry(pr.usePerS)}/s`,
-           preview: tr ? `${Ry(tr.coolPerS)}/s` : null,
-           note: Cr,
-           tone: "noWater" === rr.baf2RxState ? "danger" : br ? "warn" : (kr = pr.pct, Sr = Kr, kr < 100 ? "danger" : null === Sr ? null : Sr < 300 ? "danger" : "warn"),
-           share: pr.pct / 100,
-           why: sr ? `${dy}rxWhy_cryo` : `${dy}rxWhy_water`,
-           short: pr.pct < 100
-         };
-         var kr, Sr
-       }(Kr, sr, pr), yr = wk(Kr, Cr.waste, br), qr = my(Kr, sr), Br = wy(Kr, Kr.baf2RxTarget), ar = Sr && Math.abs(Br.settle - Kr.baf2RxHeat) >= 3, er = pr ? pr.pelletsPerMin / 60 : null;
-       return (0, jK.jsxs)("div", {
-         className: "Baf2RxFlow",
-         children: [(0, jK.jsxs)("div", {
- ... (395 more removed lines; see GitHub link above)
+         set metallicF0Factor(UU) {
+           (0, OU.c)(this, eU, UU, "f")
+         }
+         get metallicReflectanceColor() {
+           return (0, OU.b)(this, lU, "f")
+         }
+         set metallicReflectanceColor(UU) {
+           (0, OU.c)(this, lU, UU, "f")
+         }
+         get useOnlyMetallicFromMetallicReflectanceTexture() {
+           return (0, OU.b)(this, sU, "f")
+         }
+         set useOnlyMetallicFromMetallicReflectanceTexture(UU) {
+           (0, OU.c)(this, sU, UU, "f")
+         }
+         get metallicReflectanceTexture() {
+ ... (136 more added lines; see GitHub link above)
```

#### 190. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L11763-L11929` → after: `L11840-L11841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11840-L11841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11840-L11841) · [Before (L11763-L11929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L11763-L11929)

```diff
-       }
-     }
- 
-     function tq(rr) {
-       let {
-         commands: Lr,
-         store: tr,
-         power: sr,
-         water: Kr,
-         reactor: Cr,
-         battery: br,
-         collider: kr,
-         terminal: Sr,
-         quests: Rr,
-         tutorial: Nr,
-         close: yr,
- ... (151 more removed lines; see GitHub link above)
+         get useRoughnessFromMetallicTextureAlpha() {
+           return (0, OU.b)(this, XU, "f")
```

#### 191. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L11931-L11977` → after: `L11843-L11844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11843-L11844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11843-L11844) · [Before (L11931-L11977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L11931-L11977)

```diff
-         return this.stale && (this.stale = !1, this.measure()), this.list
-       }
-       dispose() {
-         for (let rr = 0; rr < this.watched.length; rr++) this.watch(rr, null);
-         this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
-       }
-       measure() {
-         const rr = this.list;
-         rr.length = 0;
-         for (const Lr of this.watched) {
-           if (!Lr || Lr.closest(".NoRoom")) continue;
-           const tr = Lr.getBoundingClientRect();
-           let pr = tr.top,
-             sr = tr.bottom;
-           if (Lr === this.watched[0] && this.hud) {
-             const rr = this.hud.getBoundingClientRect();
- ... (31 more removed lines; see GitHub link above)
+         set useRoughnessFromMetallicTextureAlpha(UU) {
+           (0, OU.c)(this, XU, UU, "f")
```

#### 192. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L11979-L11994` → after: `L11846-L11847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11846-L11847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11846-L11847) · [Before (L11979-L11994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L11979-L11994)

```diff
-         this.markers = Lr, this.keys = new Set(Lr.map((rr => {
-           let {
-             key: Lr
-           } = rr;
-           return Lr
-         }))), this.notify()
-       }
-       covers(rr) {
-         return this.keys.has(rr)
-       }
-       get() {
-         return this.markers
-       }
-       subscribe(rr) {
-         return this.listeners.add(rr), () => {
-           this.listeners.delete(rr)
+         get useRoughnessFromMetallicTextureGreen() {
+           return (0, OU.b)(this, EU, "f")
```

#### 193. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L11996-L12011` → after: `L11849-L11850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11849-L11850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11849-L11850) · [Before (L11996-L12011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L11996-L12011)

```diff
-       }
-       bind(rr) {
-         let Lr = this.refs.get(rr);
-         return Lr || (Lr = Lr => {
-           const tr = this.elements.get(rr);
-           var pr, sr;
-           tr && (null === (pr = this.onElement) || void 0 === pr || pr.call(this, tr, !1));
-           Lr ? (this.elements.set(rr, Lr), null === (sr = this.onElement) || void 0 === sr || sr.call(this, Lr, !0)) : (this.elements.delete(rr), this.refs.delete(rr))
-         }, this.refs.set(rr, Lr)), Lr
-       }
-       onAfterRender(rr, Lr, tr) {
-         for (const pr of this.markers) {
-           const sr = this.elements.get(pr.key);
-           if (!sr) continue;
-           const Kr = (0, Sq.d)(sr, rr, Lr, pr.pos, 1.05, 24);
-           Kr && tr.add(Kr, sr, .45, !0)
+         set useRoughnessFromMetallicTextureGreen(UU) {
+           (0, OU.c)(this, EU, UU, "f")
```

#### 194. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L12013-L12273` → after: `L11852-L11853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11852-L11853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11852-L11853) · [Before (L12013-L12273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L12013-L12273)

```diff
-       }
-       notify() {
-         for (const rr of this.listeners) rr()
-       }
-     }
-     const Nq = {
-       noFuel: "Coal",
-       outputFull: "Chest",
-       noDeposit: "Iron Deposit",
-       noPower: "Generator",
-       noTree: "Maple Log",
-       noSky: "Sky Tap",
-       noCrops: "Wheat Seeds",
-       noWater: "Fluid Tank",
-       noOutlet: "Fluid Pipe"
-     };
- ... (245 more removed lines; see GitHub link above)
+         get useMetallnessFromMetallicTextureBlue() {
+           return (0, OU.b)(this, WU, "f")
```

#### 195. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L12275-L12322` → after: `L11855-L11856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11855-L11856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11855-L11856) · [Before (L12275-L12322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L12275-L12322)

```diff
-         Lr.commit()
-       }
-       dispose() {
-         var rr;
-         window.removeEventListener("resize", this.vx), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (rr = this.pool) || void 0 === rr || rr.dispose(), this.pool = null
-       }
-       setView(rr, Lr) {
-         const {
-           cameraDir: tr,
-           lastDir: pr
-         } = this, sr = rr.cameraDirection;
-         for (let Rr = 0; Rr < 3; Rr++) pr[Rr] = tr[Rr], tr[Rr] = sr[Rr];
-         const Kr = tr[0] * pr[0] + tr[1] * pr[1] + tr[2] * pr[2],
-           Cr = Number.isNaN(Kr) ? 0 : Math.acos(Math.min(1, Math.max(-1, Kr))),
-           {
-             width: br,
- ... (32 more removed lines; see GitHub link above)
+         set useMetallnessFromMetallicTextureBlue(UU) {
+           (0, OU.c)(this, WU, UU, "f")
```

#### 196. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L12324-L13015` → after: `L11858-L11931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11858-L11931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11858-L11931) · [Before (L12324-L13015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L12324-L13015)

```diff
-         this.pendingHead === Lr.length ? (Lr.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > Lr.length && (Lr.splice(0, this.pendingHead), this.pendingHead = 0)
-       }
-       applyLines(rr, Lr) {
-         this.clearIsland(rr.baf2BeltIsland);
-         for (const tr of rr.baf2BeltLineList) this.lines.set(tr[0], lq(rr.baf2BeltIsland, tr, Lr));
-         this.shown = [...this.lines.values()]
-       }
-       applyMove(rr, Lr, tr) {
-         let {
-           name: pr,
-           pos: sr,
-           idx: Kr
-         } = Lr;
-         rr.changed = !0, rr.loop && (fq(rr, tr), (0, et.v)(rr.items, rr.length, tr, rr.cellsPerMs)), null !== pr && null !== sr ? (0, et.z)(rr.items, rr.length, gq(pr, tr), sr, tr, rr.cellsPerMs) : null !== pr ? rr.items.push(gq(pr, tr)) : rr.items.length > Kr && this.release((0, … [truncated]
-       }
-       clearIsland(rr) {
- ... (676 more removed lines; see GitHub link above)
+         get useAmbientOcclusionFromMetallicTextureRed() {
+           return (0, OU.b)(this, cU, "f")
+         }
+         set useAmbientOcclusionFromMetallicTextureRed(UU) {
+           (0, OU.c)(this, cU, UU, "f")
+         }
+         get useAmbientInGrayScale() {
+           return (0, OU.b)(this, iU, "f")
+         }
+         set useAmbientInGrayScale(UU) {
+           (0, OU.c)(this, iU, UU, "f")
+         }
+         get useAutoMicroSurfaceFromReflectivityMap() {
+           return (0, OU.b)(this, fU, "f")
+         }
+         set useAutoMicroSurfaceFromReflectivityMap(UU) {
+ ... (58 more added lines; see GitHub link above)
```

#### 197. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13017-L13110` → after: `L11933-L11934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11933-L11934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11933-L11934) · [Before (L13017-L13110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L13017-L13110)

```diff
-       }(tr, Lr);
-       return null === pr ? null : (0, jK.jsx)(Fq.g, {
-         children: (0, jK.jsx)("div", {
-           className: cs()("Baf2GearPill SmallTextBold", {
-             NoPower: "noPower" === Lr.gearChargeState || "outOfCharge" === Lr.gearChargeState
-           }),
-           role: "status",
-           children: pr
-         })
-       })
-     }
-     const pB = (() => {
-       const rr = rr => {
-         const Lr = rr * Math.PI / 180;
-         return `${(40*Math.cos(Lr)).toFixed(2)} ${(40*Math.sin(Lr)).toFixed(2)}`
-       };
- ... (78 more removed lines; see GitHub link above)
+         set maxSimultaneousLights(UU) {
+           (0, OU.c)(this, ko, UU, "f")
```

#### 198. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13112-L13216` → after: `L11936-L11937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11936-L11937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11936-L11937) · [Before (L13112-L13216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L13112-L13216)

```diff
-       }
-     }
-     const KB = (0, pr.memo)((function(rr) {
-         let {
-           item: Lr
-         } = rr;
-         return (0, jK.jsx)("div", {
-           className: "Baf2IslandLabelIcon",
-           children: (0, jK.jsx)(Ys.b, {
-             itemName: Lr,
-             amount: 0
-           })
-         })
-       })),
-       CB = (0, pr.memo)((function(rr) {
-         let {
- ... (89 more removed lines; see GitHub link above)
+         get invertNormalMapX() {
+           return (0, OU.b)(this, Mo, "f")
```

#### 199. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13218-L13258` → after: `L11939-L11940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11939-L11940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11939-L11940) · [Before (L13218-L13258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L13218-L13258)

```diff
-         this.changed()
-       }
-       all() {
-         return [...this.plans.keys()].map((rr => this.planByKey(rr)))
-       }
-       planAt(rr) {
-         return this.planByKey(SB(rr))
-       }
-       predictSize(rr, Lr) {
-         this.predicted.set(SB(rr), Lr), this.changed()
-       }
-       unpredict(rr) {
-         this.predicted.delete(SB(rr)) && this.changed()
-       }
-       lastFormed() {
-         return this.formed
- ... (25 more removed lines; see GitHub link above)
+         set invertNormalMapX(UU) {
+           (0, OU.c)(this, Mo, UU, "f")
```

#### 200. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13260-L13332` → after: `L11942-L11943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11942-L11943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11942-L11943) · [Before (L13260-L13332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L13260-L13332)

```diff
-       }
-       dispose() {
-         this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
-       }
-       planByKey(rr) {
-         const Lr = this.plans.get(rr);
-         if (!Lr) return null;
-         const tr = this.predicted.get(rr);
-         return tr ? {
-           ...Lr,
-           box: Mt(Lr.box, Lr.kind, tr[0], tr[1], tr[2])
-         } : Lr
-       }
-       changed() {
-         this.version++;
-         for (const rr of this.listeners) rr()
- ... (57 more removed lines; see GitHub link above)
+         get invertNormalMapY() {
+           return (0, OU.b)(this, Zo, "f")
```

#### 201. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13334-L13483` → after: `L11945-L11946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11945-L11946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11945-L11946) · [Before (L13334-L13483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L13334-L13483)

```diff
-         if (pr) return eB(rr.box, tp(rr.box, Lr))
-       }
-       if ("missing" !== kr) return null;
-       const Rr = Cp(rr.kind, br);
-       return null === Rr ? null : null !== (Kr = jk(Rr)) && void 0 !== Kr ? Kr : null
-     }
-     const wB = [
-       [1, 0, 0],
-       [-1, 0, 0],
-       [0, 1, 0],
-       [0, -1, 0],
-       [0, 0, 1],
-       [0, 0, -1]
-     ];
- 
-     function xB(rr, Lr, tr) {
- ... (134 more removed lines; see GitHub link above)
+         set invertNormalMapY(UU) {
+           (0, OU.c)(this, Zo, UU, "f")
```

#### 202. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13485-L13504` → after: `L11948-L12737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R11948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L11948-L12737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L11948-L12737) · [Before (L13485-L13504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L13485-L13504)

```diff
-         if (tr - this.lastCheckMs < 150) return;
-         this.lastCheckMs = tr;
-         const pr = this.plans.all().filter((rr => {
-             const [tr, pr, sr] = rr.box.ctrl;
-             return (!rr.formed || null !== this.plans.layoutOf(rr.box.ctrl)) && (tr - Lr[0]) ** 2 + (pr - Lr[1]) ** 2 + (sr - Lr[2]) ** 2 <= 2304
-           })),
-           sr = function(rr, Lr) {
-             const tr = yB.i.EN,
-               pr = new Map;
-             for (const Kr of Lr) {
-               const Lr = Ut(Kr.box, 0),
-                 Cr = Ut(Kr.box, Gt(Kr.box) - 1),
-                 br = [Math.min(Lr[0], Cr[0]), Math.min(Lr[1], Cr[1]), Math.min(Lr[2], Cr[2])].map((rr => Math.floor(rr / tr))),
-                 kr = [Math.max(Lr[0], Cr[0]), Math.max(Lr[1], Cr[1]), Math.max(Lr[2], Cr[2])].map((rr => Math.floor(rr / tr)));
-               for (let tr = br[0]; tr <= kr[0]; tr++)
-                 for (let Lr = br[1]; Lr <= kr[1]; Lr++)
- ... (4 more removed lines; see GitHub link above)
+         get twoSidedLighting() {
+           return (0, OU.b)(this, no, "f")
+         }
+         set twoSidedLighting(UU) {
+           (0, OU.c)(this, no, UU, "f")
+         }
+         get useAlphaFresnel() {
+           return (0, OU.b)(this, To, "f")
+         }
+         set useAlphaFresnel(UU) {
+           (0, OU.c)(this, To, UU, "f")
+         }
+         get useLinearAlphaFresnel() {
+           return (0, OU.b)(this, ho, "f")
+         }
+         set useLinearAlphaFresnel(UU) {
+ ... (774 more added lines; see GitHub link above)
```

#### 203. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13506-L13547` → after: `L12739-L12750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R12739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L12739-L12750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L12739-L12750) · [Before (L13506-L13547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L13506-L13547)

```diff
-             return pr
-           }(rr, pr);
-         this.plans.getVersion() === this.storeVersion && (function(rr, Lr) {
-           if (rr.size !== Lr.size) return !1;
-           for (const [tr, pr] of rr)
-             if (Lr.get(tr) !== pr) return !1;
-           return !0
-         }(sr, this.chunkVersions) || tr - this.lastRescanMs < 600) || (this.lastRescanMs = tr, this.storeVersion = this.plans.getVersion(), this.chunkVersions = sr, this.redraw(rr, pr))
-       }
-       dispose(rr) {
-         this.unwatch(), DB = null, this.clearMeshes(rr), this.chunkVersions.clear(), this.shownKey = ""
-       }
-       setGoal(rr, Lr) {
-         var tr;
-         (null === rr || void 0 === rr ? void 0 : rr.join()) === (null === (tr = this.goal) || void 0 === tr ? void 0 : tr.join()) && Lr === this.startsBattery || (this.goal = rr, this.startsBattery = Lr, this.storeVersion = -1)
-       }
- ... (26 more removed lines; see GitHub link above)
+           },
+           metadata: oU
+         }, jR, SR), (0, OU.g)(UU, null, Gy, {
+           kind: "accessor",
+           name: "maxSimultaneousLights",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "maxSimultaneousLights" in UU,
+             get: UU => UU.maxSimultaneousLights,
+             set: (UU, oU) => {
+               UU.maxSimultaneousLights = oU
```

#### 204. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13549-L13731` → after: `L12752-L12918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R12752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L12752-L12918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L12752-L12918) · [Before (L13549-L13731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L13549-L13731)

```diff
-           }
-         }
-         if (Kr && this.startsBattery && this.goal) {
-           const [rr, Lr, sr] = this.goal, Kr = [];
-           for (const [pr, Cr, br] of EB) {
-             const kr = [rr + pr, Lr + Cr, sr + br];
-             "Air" === tr(kr) && Kr.push(kr)
-           }
-           if (Kr.length > 0) {
-             var Cr;
-             const rr = null !== (Cr = pr.get("cell")) && void 0 !== Cr ? Cr : {
-               draw: {
-                 ghost: "cell",
-                 dim: !1
-               },
-               list: []
- ... (167 more removed lines; see GitHub link above)
+           },
+           metadata: oU
+         }, dR, uR), (0, OU.g)(UU, null, Yy, {
+           kind: "accessor",
+           name: "invertNormalMapX",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "invertNormalMapX" in UU,
+             get: UU => UU.invertNormalMapX,
+             set: (UU, oU) => {
+               UU.invertNormalMapX = oU
+             }
+           },
+           metadata: oU
+         }, XR, ER), (0, OU.g)(UU, null, Qy, {
+ ... (151 more added lines; see GitHub link above)
```

#### 205. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13734-L13774` → after: `L12921-L12923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R12921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L12921-L12923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L12921-L12923) · [Before (L13734-L13774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L13734-L13774)

```diff
-       return rr === Lr || null !== rr && null !== Lr && rr.key === Lr.key && rr.kindKey === Lr.kindKey && rr.w === Lr.w && rr.h === Lr.h && rr.d === Lr.d && rr.count === Lr.count && rr.why === Lr.why && rr.ctrl === Lr.ctrl
-     }
- 
-     function MB() {
-       return performance.now()
-     }
-     class hB {
-       constructor(rr, Lr, tr) {
-         let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : MB;
-         this.ticket = rr, this.sent = Lr, this.backstopMs = tr, this.now = pr, this.queuedAt = void 0, this.queuedAt = pr()
-       }
-       answered() {
-         const rr = this.now(),
-           Lr = this.sent.leftAt(this.ticket);
-         return null !== Lr && rr - Lr > 4e3 || rr - this.queuedAt > this.backstopMs
-       }
- ... (25 more removed lines; see GitHub link above)
+       const yU = oU.subSurface;
+       let qU = null;
+       return yU.translucencyIntensityTexture ? qU = yU.translucencyIntensityTexture : yU.thicknessTexture && yU.useMaskFromThicknessTexture && (qU = yU.thicknessTexture), qU && !yU.useGltfStyleTextures ? (GU.d.Warn(`${UU}: Translucency intensity texture is not supported when useG … [truncated]
```

#### 206. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13778-L13815` → after: `L12927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R12927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L12927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L12927) · [Before (L13778-L13815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L13778-L13815)

```diff
-         this.send = rr, this.value = null, this.sent = null, this.echoes = new mB, this.down = !1, this.timer = null
-       }
-       shown(rr) {
-         return null === this.value ? rr : this.down || this.value !== this.sent ? this.value : rr === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), rr) : this.value
-       }
-       pendingFor(rr) {
-         return null !== this.value && this.value === this.sent && rr !== this.value ? this.echoes.age() : null
-       }
-       assume(rr, Lr) {
-         this.disarm(), this.down = !1, this.value = rr, this.sent = rr, this.echoes.clear(), this.echoes.add(Lr)
-       }
-       press() {
-         this.down = !0
-       }
-       drag(rr) {
-         this.value = rr, this.arm(this.down ? 1e3 : 400)
- ... (22 more removed lines; see GitHub link above)
+         this.name = tR, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = UU
```

#### 207. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13817-L13836` → after: `L12929-L12931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R12929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L12929-L12931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L12929-L12931) · [Before (L13817-L13836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L13817-L13836)

```diff
-       set(rr, Lr, tr) {
-         var pr;
-         const sr = null !== (pr = this.pending.get(rr)) && void 0 !== pr ? pr : {
-           on: Lr,
-           echoes: new mB
-         };
-         sr.on = Lr, sr.echoes.add(tr), this.pending.set(rr, sr)
-       }
-       shown(rr) {
-         let Lr = rr;
-         for (const [tr, {
-             on: pr,
-             echoes: sr
-           }] of this.pending) 0 !== (rr & tr) === pr && sr.agreeCounts() || sr.answered() ? this.pending.delete(tr) : Lr = pr ? Lr | tr : Lr & ~tr;
-         return Lr
-       }
- ... (4 more removed lines; see GitHub link above)
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 208. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13838-L13847` → after: `L12933-L12937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R12933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L12933-L12937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L12933-L12937) · [Before (L13838-L13847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L13838-L13847)

```diff
-       pendingFor(rr) {
-         let Lr = null;
-         for (const [pr, {
-             on: sr,
-             echoes: Kr
-           }] of this.pending) {
-           if (void 0 !== rr && 0 !== (rr & pr) === sr) continue;
-           const Cr = Kr.age();
-           var tr;
-           if (null !== Cr) Lr = Math.max(null !== (tr = Lr) && void 0 !== tr ? tr : 0, Cr)
+       async postExportMaterialAdditionalTexturesAsync(UU, oU, yU) {
+         const qU = [];
+         if (yU instanceof vR && this._isExtensionEnabled(yU)) {
+           const oU = gR(UU, yU);
+           return oU && qU.push(oU), yU.subSurface.translucencyColorTexture && qU.push(yU.subSurface.translucencyColorTexture), qU
```

#### 209. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13851-L13874` → after: `L12941-L12965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R12941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L12941-L12965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L12941-L12965) · [Before (L13851-L13874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L13851-L13874)

```diff
-       clear() {
-         this.pending.clear()
-       }
-     }
-     class VB {
-       constructor() {
-         this.dims = null, this.echoes = new mB, this.unmet = null
-       }
-       shown(rr) {
-         var Lr;
-         return this.dims && (zB(this.dims, rr) && this.echoes.agreeCounts() || this.echoes.answered()) && (zB(this.dims, rr) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (Lr = this.dims) && void 0 !== Lr ? Lr : rr
-       }
-       takeUnmet() {
-         const rr = this.unmet;
-         return this.unmet = null, rr
-       }
- ... (8 more removed lines; see GitHub link above)
+       _isExtensionEnabled(UU) {
+         if (UU.unlit) return !1;
+         const oU = UU.subSurface;
+         return !!oU.isTranslucencyEnabled && (!UU.unlit && !oU.useAlbedoToTintTranslucency && oU.useGltfStyleTextures && 1 === oU.volumeIndexOfRefraction && 0 === oU.minimumThickness && 0 === oU.maximumThickness)
+       }
+       postExportMaterialAsync(UU, oU, yU) {
+         return new Promise((qU => {
+           if (yU instanceof vR && this._isExtensionEnabled(yU)) {
+             this._wasUsed = !0;
+             const qU = yU.subSurface,
+               RU = gR(UU, yU),
+               DU = 0 == qU.translucencyIntensity ? void 0 : qU.translucencyIntensity,
+               VU = this._exporter._materialExporter.getTextureInfo(RU) ?? void 0,
+               kU = !qU.translucencyColor || qU.translucencyColor.equalsFloats(1, 1, 1) ? void 0 : qU.translucencyColor.LVU(),
+               MU = this._exporter._materialExporter.getTextureInfo(qU.translucencyColorTexture) ?? void 0,
+               ZU = {
+ ... (9 more added lines; see GitHub link above)
```

#### 210. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13878-L13879` → after: `L12970-L12971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R12970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L12970-L12971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L12970-L12971) · [Before (L13878-L13879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L13878-L13879)

```diff
-     function zB(rr, Lr) {
-       return rr[0] === Lr[0] && rr[1] === Lr[1] && rr[2] === Lr[2]
+     function BR() {
+       IR || (IR = !0, zq.RegisterExtension(tR, (UU => new LR(UU))))
```

#### 211. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13883-L13897` → after: `L12977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R12977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L12977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L12977) · [Before (L13883-L13897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L13883-L13897)

```diff
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MB;
-         this.now = rr, this.taps = new Map
-       }
-       tap(rr, Lr, tr) {
-         return !this.busy(rr) && (this.taps.set(rr, {
-           at: this.now(),
-           done: Lr
-         }), tr(), !0)
-       }
-       settle(rr) {
-         for (const [Lr, tr] of [...this.taps]) tr.done(rr) && this.taps.delete(Lr)
-       }
-       busy(rr) {
-         const Lr = this.taps.get(rr);
-         return !!Lr && (!(this.now() - Lr.at >= 3e3) || (this.taps.delete(rr), !1))
+         this.name = jR, this.enabled = !0, this.required = !1, this._wasUsed = !1
```

#### 212. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13899-L13902` → after: `L12979-L12981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R12979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L12979-L12981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L12979-L12981) · [Before (L13899-L13902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L13899-L13902)

```diff
-       busyIds() {
-         const rr = new Set;
-         for (const Lr of [...this.taps.keys()]) this.busy(Lr) && rr.add(Lr);
-         return rr
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 213. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13904-L13905` → after: `L12983-L12986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R12983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L12983-L12986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L12983-L12986) · [Before (L13904-L13905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L13904-L13905)

```diff
-       clear() {
-         this.taps.clear()
+       _isExtensionEnabled(UU) {
+         if (UU.unlit) return !1;
+         const oU = UU.subSurface;
+         return !(!oU.isRefractionEnabled && !oU.isDispersionEnabled)
```

#### 214. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13907-L13918` → after: `L12988-L12998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R12988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L12988-L12998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L12988-L12998) · [Before (L13907-L13918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L13907-L13918)

```diff
-     }
- 
-     function ra(rr) {
-       return {
-         send: Lr => rr.track(Lr),
-         sendUrgent: (Lr, tr) => rr.track(Lr, {
-           urgent: !0,
-           supersedes: tr
-         }),
-         leftAt: Lr => rr.leftAt(Lr),
-         holdReserve: () => rr.holdUrgentReserve(),
-         answerMs: YC
+       postExportMaterialAsync(UU, oU, yU) {
+         return new Promise((UU => {
+           if (yU instanceof vR && this._isExtensionEnabled(yU)) {
+             this._wasUsed = !0;
+             const UU = {
+               dispersion: yU.subSurface.dispersion
+             };
+             oU.extensions = oU.extensions || {}, oU.extensions[jR] = UU
+           }
+           UU(oU)
+         }))
```

#### 215. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13923-L13961` → after: `L13004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13004) · [Before (L13923-L13961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L13923-L13961)

```diff
-       return performance.now()
-     }
- 
-     function ta(rr) {
-       const Lr = rr.baf2RxNeed.map((rr => {
-         let [Lr, tr] = rr;
-         return [Lr, tr]
-       }));
-       return JSON.stringify([rr.baf2RxFormed, Lr, rr.baf2RxBad, rr.baf2RxCells])
-     }
- 
-     function pa(rr, Lr) {
-       const tr = 0 !== (Lr & yL),
-         pr = 0 !== (rr.baf2RxFlags & yL);
-       return !tr || pr || "running" !== rr.baf2RxState && "idle" !== rr.baf2RxState ? !tr && pr && "scram" === rr.baf2RxState && rr.baf2RxFuel > 0 ? "idle" : rr.baf2RxState : "scram"
-     }
- ... (23 more removed lines; see GitHub link above)
+       dR || (dR = !0, zq.RegisterExtension(jR, (() => new SR)))
```

#### 216. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L13965-L14161` → after: `L13010-L13029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13010-L13029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13010-L13029) · [Before (L13965-L14161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L13965-L14161)

```diff
-         this.lastAt = -1 / 0, this.lastUntil = -1 / 0
-       }
-       heard(rr, Lr) {
-         this.lastAt = rr, this.lastUntil = rr + Lr
-       }
-       answered(rr) {
-         return this.lastAt >= rr || rr < this.lastUntil
-       }
-     }
-     class ka {
-       constructor(rr, Lr) {
-         this.link = rr, this.now = Lr, this.hold = new VB, this.picked = null, this.notTaken = null
-       }
-       shown(rr) {
-         const Lr = this.hold.shown(rr);
-         if (this.hold.takeUnmet() && this.picked) {
- ... (181 more removed lines; see GitHub link above)
+         this.name = XR, this.enabled = !0, this.required = !1, this._wasUsed = !1
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+       async postExportMaterialAsync(UU, oU, yU) {
+         return await new Promise((UU => {
+           if (!(yU instanceof vR)) return UU(oU);
+           const qU = yU.emissiveColor.scale(yU.emissiveIntensity),
+             RU = Math.max(...qU.LVU());
+           if (RU > 1) {
+             oU.emissiveFactor = qU.scale(1 / RU).LVU(), this._wasUsed = !0;
+             const UU = {
+               emissiveStrength: RU
+             };
+ ... (4 more added lines; see GitHub link above)
```

#### 217. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14163-L14164` → after: `L13031-L13041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13031-L13041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13031-L13041) · [Before (L14163-L14164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14163-L14164)

```diff
-       resize(rr) {
-         this.view && (this.size.iq(this.plans, this.view.status.baf2BatAt, rr), this.qN(this.view.status))
+     }
+     let WR = !1;
+ 
+     function cR() {
+       WR || (WR = !0, zq.RegisterExtension(XR, (() => new ER)))
+     }
+     cR();
+     const iR = "KHR_materials_ior";
+     class fR {
+       constructor() {
+         this.name = iR, this.enabled = !0, this.required = !1, this._wasUsed = !1
```

#### 218. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14166-L14167` → after: `L13043-L13045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13043-L13045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13043-L13045) · [Before (L14166-L14167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14166-L14167)

```diff
-       toggleGuide() {
-         this.plans.setGuide(!this.plans.guideOn()), this.view && this.qN(this.view.status)
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 219. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14169-L14170` → after: `L13047-L13048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13047-L13048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13047-L13048) · [Before (L14169-L14170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14169-L14170)

```diff
-       subscribe(rr) {
-         return this.listeners.subscribe(rr)
+       _isExtensionEnabled(UU) {
+         return !UU.unlit && (UU instanceof Uy ? 1.5 != UU.specularIor : UU instanceof vR && (void 0 != UU.indexOfRefraction && 1.5 != UU.indexOfRefraction))
```

#### 220. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14172-L14186` → after: `L13050-L13066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13050-L13066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13050-L13066) · [Before (L14172-L14186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14172-L14186)

```diff
-       dispose() {
-         this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
-       }
-       qN(rr) {
-         const Lr = this.size.shown(rr.baf2BatDims),
-           tr = this.oneShots.busyIds();
-         this.view = {
-           status: rr,
-           dims: Lr,
-           Ky: ek(Lr, rr.baf2BatDims) ? rr.baf2BatCapacity : Kk(...Lr),
-           guide: this.plans.guideOn(),
-           busy: tr
-         }, this.listeners.notify(), tr.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
-           this.redraw = null, this.view && this.qN(this.view.status)
-         }), 250))
+       postExportMaterialAsync(UU, oU, yU) {
+         return new Promise((UU => {
+           if (yU instanceof vR && this._isExtensionEnabled(yU)) {
+             this._wasUsed = !0;
+             const UU = {
+               ior: yU.indexOfRefraction
+             };
+             oU.extensions = oU.extensions || {}, oU.extensions[iR] = UU
+           } else if (yU instanceof Uy && this._isExtensionEnabled(yU)) {
+             this._wasUsed = !0;
+             const UU = {
+               ior: yU.specularIor
+             };
+             oU.extensions = oU.extensions || {}, oU.extensions[iR] = UU
+           }
+           UU(oU)
+ ... (1 more added lines; see GitHub link above)
```

#### 221. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14189` → after: `L13069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13069) · [Before (L14189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14189)

```diff
-     const Na = "buildAFactory2Game:";
+     let UD = !1;
```

#### 222. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14192-L14204` → after: `L13072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13072) · [Before (L14192-L14204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14192-L14204)

```diff
-       var rr;
-       const Lr = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
-       if (!Lr) return null;
-       const tr = Lr.querySelector(".ExitButton");
-       return function(rr, Lr) {
-         const tr = Lr ? Lr.left - 8 : rr.right;
-         return {
-           left: rr.left,
-           top: rr.top,
-           width: Math.max(0, tr - rr.left),
-           height: rr.height
-         }
-       }(Lr.getBoundingClientRect(), null !== (rr = null === tr || void 0 === tr ? void 0 : tr.getBoundingClientRect()) && void 0 !== rr ? rr : null)
+       UD || (UD = !0, zq.RegisterExtension(iR, (() => new fR)))
```

#### 223. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14206-L14262` → after: `L13074-L13075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13074-L13075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13074-L13075) · [Before (L14206-L14262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14206-L14262)

```diff
-     const qa = (0, pr.memo)((function(rr) {
-       let {
-         store: Lr
-       } = rr;
-       const {
-         t: tr
-       } = (0, Hs.z)(), [sr, Kr] = (0, pr.useState)((() => Lr.get())), [Cr, br] = (0, pr.useState)((() => performance.now()));
-       (0, pr.useEffect)((() => (Kr(Lr.get()), Lr.subscribe((() => {
-         Kr(Lr.get()), br(performance.now())
-       })))), [Lr]);
-       const {
-         alarm: kr,
-         boomAt: Sr
-       } = sr, Rr = null !== kr && null !== kr.secs, [Nr, yr] = (0, pr.useState)(null);
-       (0, pr.useEffect)((() => {
-         if (!Rr) return;
- ... (41 more removed lines; see GitHub link above)
+     oD();
+     const yD = "KHR_materials_iridescence";
```

#### 224. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14264-L14285` → after: `L13077-L13078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13077-L13078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13077-L13078) · [Before (L14264-L14285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14264-L14285)

```diff
-       constructor() {
-         this.byReactor = new Map, this.snapshot = {
-           alarm: null,
-           boomAt: -1 / 0
-         }, this.listeners = new Set
-       }
-       Ve(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         const tr = rr.baf2RxAlarmAt.join(",");
-         let pr = this.snapshot.boomAt;
-         if (rr.baf2RxAlarmBoom) this.byReactor.delete(tr), pr = Lr;
-         else if (rr.baf2RxAlarmDamage <= 0) this.byReactor.delete(tr);
-         else {
-           var sr;
-           this.byReactor.set(tr, {
-             damage: rr.baf2RxAlarmDamage,
- ... (6 more removed lines; see GitHub link above)
+       constructor(UU) {
+         this.name = yD, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = UU
```

#### 225. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14287-L14290` → after: `L13080-L13082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13080-L13082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13080-L13082) · [Before (L14287-L14290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14287-L14290)

```diff
-       retain(rr) {
-         let Lr = !1;
-         for (const tr of [...this.byReactor.keys()]) rr.has(tr) || (this.byReactor.delete(tr), Lr = !0);
-         Lr && this.qN(this.snapshot.boomAt)
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 226. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14292-L14293` → after: `L13084-L13123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13084-L13123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13084-L13123) · [Before (L14292-L14293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14292-L14293)

```diff
-       has(rr) {
-         return this.byReactor.has(rr)
+       async postExportMaterialAdditionalTexturesAsync(UU, oU, yU) {
+         const qU = [];
+         if (yU instanceof ro) {
+           if (yU.iridescence.isEnabled) return yU.iridescence.texture && qU.push(yU.iridescence.texture), yU.iridescence.thicknessTexture && yU.iridescence.thicknessTexture !== yU.iridescence.texture && qU.push(yU.iridescence.thicknessTexture), qU
+         } else if (yU instanceof Uy && yU.thinFilmWeight > 0) return yU.thinFilmWeightTexture && qU.push(yU.thinFilmWeightTexture), yU.thinFilmThicknessTexture && yU.thinFilmThicknessTexture !== yU.thinFilmWeightTexture && qU.push(yU.thinFilmThicknessTexture), qU;
+         return []
+       }
+       postExportMaterialAsync(UU, oU, yU) {
+         return new Promise((UU => {
+           if (yU instanceof ro) {
+             if (!yU.iridescence.isEnabled) return void UU(oU);
+             this._wasUsed = !0, oU.extensions = oU.extensions || {};
+             const qU = this._exporter._materialExporter.getTextureInfo(yU.iridescence.texture),
+               RU = this._exporter._materialExporter.getTextureInfo(yU.iridescence.thicknessTexture),
+               DU = {
+                 iridescenceFactor: yU.iridescence.intensity,
+ ... (24 more added lines; see GitHub link above)
```

#### 227. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14295-L14296` → after: `L13125-L13135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13125-L13135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13125-L13135) · [Before (L14295-L14296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14295-L14296)

```diff
-       get() {
-         return this.snapshot
+     }
+     let RD = !1;
+ 
+     function DD() {
+       RD || (RD = !0, zq.RegisterExtension(yD, (UU => new qD(UU))))
+     }
+     DD();
+     const VD = "KHR_materials_sheen";
+     class kD {
+       constructor(UU) {
+         this.name = VD, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = UU
```

#### 228. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14298-L14301` → after: `L13137-L13139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13137-L13139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13137-L13139) · [Before (L14298-L14301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14298-L14301)

```diff
-       subscribe(rr) {
-         return this.listeners.add(rr), () => {
-           this.listeners.delete(rr)
-         }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 229. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14303-L14304` → after: `L13141-L13142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13141-L13142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13141-L13142) · [Before (L14303-L14304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14303-L14304)

```diff
-       dispose() {
-         this.listeners.clear(), this.byReactor.clear()
+       async postExportMaterialAdditionalTexturesAsync(UU, oU, yU) {
+         return yU instanceof vR && yU.sheen.isEnabled && yU.sheen.texture ? [yU.sheen.texture] : []
```

#### 230. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14306-L14313` → after: `L13144-L13156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13144-L13156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13144-L13156) · [Before (L14306-L14313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14306-L14313)

```diff
-       qN(rr) {
-         let Lr = null;
-         for (const tr of this.byReactor.values())(!Lr || tr.damage > Lr.damage) && (Lr = tr);
-         this.snapshot = {
-           alarm: Lr,
-           boomAt: rr
-         };
-         for (const tr of this.listeners) tr()
+       async postExportMaterialAsync(UU, oU, yU) {
+         return await new Promise((UU => {
+           if (yU instanceof vR) {
+             if (!yU.sheen.isEnabled) return void UU(oU);
+             this._wasUsed = !0, null == oU.extensions && (oU.extensions = {});
+             const qU = {
+               sheenColorFactor: yU.sheen.color.LVU(),
+               sheenRoughnessFactor: yU.sheen.roughness ?? 0
+             };
+             null === qU.sheenColorTexture && null === qU.sheenRoughnessTexture || this._exporter._materialNeedsUVsSet.add(yU), yU.sheen.texture && (qU.sheenColorTexture = this._exporter._materialExporter.getTextureInfo(yU.sheen.texture) ?? void 0), yU.sheen.textureRoughness && !y … [truncated]
+           }
+           UU(oU)
+         }))
```

#### 231. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14316-L14327` → after: `L13159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13159) · [Before (L14316-L14327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14316-L14327)

```diff
-     const aa = {
-       formed: {
-         colour: [1, 1, .85],
-         ms: 1200,
-         thick: .18
-       },
-       on: {
-         colour: [.45, 1, .35],
-         ms: 900,
-         thick: .14
-       }
-     };
+     let MD = !1;
```

#### 232. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14329-L14330` → after: `L13161-L13162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13161-L13162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13161-L13162) · [Before (L14329-L14330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14329-L14330)

```diff
-     function ea(rr) {
-       return [rr[0], rr[1], rr[2]]
+     function ZD() {
+       MD || (MD = !0, zq.RegisterExtension(VD, (UU => new kD(UU))))
```

#### 233. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14333-L14334` → after: `L13167-L13169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13167-L13169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13167-L13169) · [Before (L14333-L14334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14333-L14334)

```diff
-     function Za(rr) {
-       return `${rr[0]},${rr[1]},${rr[2]}`
+     function TD(UU, oU) {
+       const yU = new QU.f(oU.name, oU.iW());
+       return yU._texture = UU, yU.coordinatesIndex = oU.coordinatesIndex, oU instanceof QU.f && (yU.uOffset = oU.uOffset, yU.vOffset = oU.vOffset, yU.uScale = oU.uScale, yU.vScale = oU.vScale, yU.wAng = oU.wAng), yU.wrapU = oU.wrapU, yU.wrapV = oU.wrapV, yU
```

#### 234. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14338-L14351` → after: `L13173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13173) · [Before (L14338-L14351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14338-L14351)

```diff
-         if (this.plans = rr, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
-             var rr;
-             return {
-               active: this.glows.flatMap((rr => {
-                 let {
-                   record: Lr
-                 } = rr;
-                 return Lr ? [Lr] : []
-               })),
-               log: [...null !== (rr = this.devLog) && void 0 !== rr ? rr : []]
-             }
-           }, this.devLog && "undefined" !== typeof window) {
-           window.baf2Glows = this.devAccessor
-         }
+         this.name = nD, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._mergedTexturesMap = {}, this._cachedInternalTexturesMap = {}, this._exporter = UU
```

#### 235. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14353-L14366` → after: `L13175-L13210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13175-L13210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13175-L13210) · [Before (L14353-L14366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14353-L14366)

```diff
-       glowLog() {
-         var rr;
-         return null !== (rr = this.devLog) && void 0 !== rr ? rr : []
-       }
-       check(rr, Lr, tr) {
-         const pr = new Set(Lr.map((rr => Za(rr.box.ctrl))));
-         for (const Cr of function(rr, Lr) {
-             const tr = [],
-               pr = new Map(rr);
-             rr.clear();
-             for (const sr of Lr) {
-               const Lr = SB(sr.box.ctrl),
-                 Kr = sr.formed ? sr.level : 0;
-               rr.set(Lr, Kr), Kr > 0 && 0 === pr.get(Lr) && tr.push(sr)
+       dispose() {
+         for (const UU of Object.keys(this._mergedTexturesMap)) {
+           this._mergedTexturesMap[UU].dispose()
+         }
+         this._mergedTexturesMap = {};
+         for (const UU of Object.keys(this._cachedInternalTexturesMap)) {
+           this._cachedInternalTexturesMap[UU].dispose()
+         }
+         this._cachedInternalTexturesMap = {}
+       }
+       get wasUsed() {
+         return this._wasUsed
+       }
+       async postExportMaterialAdditionalTexturesAsync(UU, oU, yU) {
+         if (yU instanceof Uy) {
+           const UU = [];
+ ... (20 more added lines; see GitHub link above)
```

#### 236. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14398-L14430` → after: `L13213-L13215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13213-L13215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13213-L13215) · [Before (L14398-L14430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14398-L14430)

```diff
-           of this.glows) rr.disposeGameMesh(tr);
-         this.glows = [], this.levels.clear();
-         const Lr = "undefined" !== typeof window ? window : null;
-         (null === Lr || void 0 === Lr ? void 0 : Lr.baf2Glows) === this.devAccessor && delete Lr.baf2Glows
-       }
-       show(rr, Lr, tr, pr) {
-         const {
-           lo: sr,
-           hi: Kr
-         } = Hk(Lr.box);
-         let Cr = null;
-         this.devLog && (Cr = {
-           glow: tr,
-           ctrl: ea(Lr.box.ctrl),
-           lo: ea(sr),
-           hi: ea(Kr),
- ... (17 more removed lines; see GitHub link above)
+           return UU
+         }
+         return []
```

#### 237. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14432-L14466` → after: `L13217-L13231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13217-L13231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13217-L13231) · [Before (L14432-L14466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14432-L14466)

```diff
-     }
-     const wa = 1 / .6,
-       xa = {
-         colours: [
-           [150, 150, 156],
-           [104, 104, 110]
-         ],
-         alpha: .55,
-         size: [.16, .3],
-         life: [1.2, 2],
-         power: [.3, .6],
-         lift: .15,
-         spread: .15,
-         count: 1,
-         blendMode: Fb.f.Standard,
-         soft: !0
- ... (19 more removed lines; see GitHub link above)
+       async postExportMaterialAsync(UU, oU, yU) {
+         return await new Promise((UU => {
+           if (yU instanceof Uy) {
+             if (0 == yU.fuzzWeight) return void UU(oU);
+             this._wasUsed = !0, null == oU.extensions && (oU.extensions = {});
+             const qU = {
+               fuzzFactor: yU.fuzzWeight,
+               fuzzColorFactor: yU.fuzzColor.LVU(),
+               fuzzRoughnessFactor: yU.fuzzRoughness
+             };
+             let RU, DU;
+             yU.fuzzWeightTexture && (qU.fuzzTexture = this._exporter._materialExporter.getTextureInfo(yU.fuzzWeightTexture) ?? void 0), yU.fuzzColorTexture && (RU = this._mergedTexturesMap[yU.fuzzColorTexture.uniqueId] ? this._mergedTexturesMap[yU.fuzzColorTexture.uniqueId] : yU. … [truncated]
+           }
+           UU(oU)
+         }))
```

#### 238. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14469-L14480` → after: `L13234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13234) · [Before (L14469-L14480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14469-L14480)

```diff
-     const ca = ga([150, 225, 255]),
-       la = ga([185, 145, 255]),
-       fa = ["Deep Drill", "Shatter Mill", "Sky Tap"];
- 
-     function ua(rr) {
-       const Lr = DL[rr];
-       return null === Lr.fuelSlot || st(Lr) ? fa.includes(rr) ? la : ca : xa
-     }
-     const Ha = {
-         kind: "smokePuff"
-       },
-       Ea = [.2, .025, .2];
+     let PD = !1;
```

#### 239. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14482-L14510` → after: `L13236-L13237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13236-L13237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13236-L13237) · [Before (L14482-L14510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14482-L14510)

```diff
-     function Ya(rr, Lr) {
-       const [
-         [tr, pr, sr],
-         [Kr, Cr, br]
-       ] = rr.colours;
-       return {
-         texture: rr.soft ? Ha : "square_particle",
-         Ky: Lr,
-         minLifeTime: rr.life[0] / wa,
-         maxLifeTime: rr.life[1] / wa,
-         minEmitPower: rr.power[0] * wa,
-         maxEmitPower: rr.power[1] * wa,
-         minSize: rr.size[0],
-         maxSize: rr.size[1],
-         emitRate: 0,
-         gravity: [0, rr.lift * wa * wa, 0],
- ... (13 more removed lines; see GitHub link above)
+     function pD() {
+       PD || (PD = !0, zq.RegisterExtension(nD, (UU => new hD(UU))))
```

#### 240. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14514` → after: `L13243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13243) · [Before (L14514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14514)

```diff
-         this.fixed = rr, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
+         this.name = mD, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = UU
```

#### 241. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14516-L14529` → after: `L13245-L13247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13245-L13247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13245-L13247) · [Before (L14516-L14529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14516-L14529)

```diff
-       puff(rr, Lr, tr) {
-         var pr;
-         if (tr === this.lastFrame) return !1;
-         this.lastFrame = tr;
-         const sr = this.at;
-         sr[0] = Lr[0] + .5, sr[1] = Lr[1] + 1.025, sr[2] = Lr[2] + .5;
-         const Kr = null !== (pr = this.fixed) && void 0 !== pr ? pr : br() ? ja : xa;
-         let Cr = this.particles.get(Kr);
-         return Cr || (Cr = rr.createParticles(function(rr) {
-           return Ya(rr, Math.ceil(12 * rr.count * rr.life[1]) + rr.count)
-         }(Kr), {
-           pos: sr,
-           half: Ea
-         }), this.particles.set(Kr, Cr)), Cr.moveTo(sr), Cr.emit(Kr.count), !0
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 242. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14531-L14533` → after: `L13249-L13254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13249-L13254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13249-L13254) · [Before (L14531-L14533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14531-L14533)

```diff
-       dispose() {
-         for (const rr of this.particles.values()) rr.stop();
-         this.particles.clear()
+       async postExportMaterialAdditionalTexturesAsync(UU, oU, yU) {
+         const qU = [];
+         return yU instanceof vR && this._isExtensionEnabled(yU) ? (yU.metallicReflectanceTexture && qU.push(yU.metallicReflectanceTexture), yU.reflectanceTexture && qU.push(yU.reflectanceTexture), qU) : qU
+       }
+       _isExtensionEnabled(UU) {
+         return !UU.unlit && (void 0 != UU.metallicF0Factor && 1 != UU.metallicF0Factor || void 0 != UU.metallicReflectanceColor && !UU.metallicReflectanceColor.equalsFloats(1, 1, 1) || this._hasTexturesExtension(UU))
```

#### 243. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14537-L14538` → after: `L13305-L13306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13305-L13306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13305-L13306) · [Before (L14537-L14538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14537-L14538)

```diff
-       constructor() {
-         this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this … [truncated]
+       constructor(UU) {
+         this.name = FD, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = UU
```

#### 244. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14540-L14550` → after: `L13308-L13310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13308-L13310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13308-L13310) · [Before (L14540-L14550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14540-L14550)

```diff
-       index(rr) {
-         this.indexed = !0;
-         for (const Lr of HL) {
-           const tr = ua(Lr);
-           for (let pr = 1; pr <= 4; pr++) {
-             const sr = rr.blockNameToBlockId(`${Lr}|meta|rot${pr}|Running`, !0);
-             if (null === sr) continue;
-             let Kr = this.pufferIndexByStyle.get(tr);
-             void 0 === Kr && (Kr = this.pufferList.push(new Fa(tr === xa ? null : tr)) - 1, this.pufferIndexByStyle.set(tr, Kr)), this.pufferIndexById[sr] = Kr + 1
-           }
-         }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 245. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14552-L14556` → after: `L13312-L13317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13312-L13317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13312-L13317) · [Before (L14552-L14556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14552-L14556)

```diff
-       onAfterRender(rr, Lr) {
-         this.indexed || this.index(rr);
-         const tr = performance.now(),
-           pr = 0 === this.lastMs ? 0 : Math.min(tr - this.lastMs, 250) / 1e3;
-         this.lastMs = tr, this.frame++, rr.particlesEnabled() ? (this.scan(rr, Lr), this.puff(rr, pr)) : this.sources = []
+       async postExportMaterialAdditionalTexturesAsync(UU, oU, yU) {
+         const qU = [];
+         if (yU instanceof vR) {
+           if (this._isExtensionEnabled(yU)) return yU.subSurface.refractionIntensityTexture && yU.subSurface.useGltfStyleTextures && qU.push(yU.subSurface.refractionIntensityTexture), qU
+         } else yU instanceof Uy && (yU.transmissionWeight > 0 && yU.transmissionWeightTexture && (qU.push(yU.transmissionWeightTexture), yU.transmissionColorTexture && qU.push(yU.transmissionColorTexture)), yU.subsurfaceWeight > 0 && yU.subsurfaceWeightTexture && qU.push(yU.subsu … [truncated]
+         return qU
```

#### 246. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14558-L14579` → after: `L13319-L13323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13319-L13323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13319-L13323) · [Before (L14558-L14579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14558-L14579)

```diff
-       dispose() {
-         for (const rr of this.pufferList) rr.dispose();
-         this.sources = [], this.found = []
-       }
-       scan(rr, Lr) {
-         0 === this.scanRow && (this.origin = [Math.floor(Lr[0]) - 12, Math.floor(Lr[1]) - 6, Math.floor(Lr[2]) - 12]);
-         const tr = Math.min(this.scanRow + 16, 325),
-           [pr, sr, Kr] = this.origin,
-           Cr = this.hits;
-         Cr.length = 0;
-         for (let br = this.scanRow; br < tr; br++) {
-           const Lr = pr + br % 25,
-             tr = sr + Math.floor(br / 25);
-           rr.scanBlocks(Lr, tr, Kr, Lr + 1, tr + 1, Kr + 25, this.pufferIndexById, Cr)
-         }
-         for (let br = 0; br < Cr.length; br += 4) {
- ... (6 more removed lines; see GitHub link above)
+       _isExtensionEnabled(UU) {
+         if (UU instanceof Uy && !UU.unlit) return UU.transmissionWeight > 0 || UU.subsurfaceWeight > 0;
+         if (UU instanceof vR && !UU.unlit) {
+           const oU = UU.subSurface;
+           return oU.isRefractionEnabled && void 0 != oU.refractionIntensity && 0 != oU.refractionIntensity || null != oU.refractionIntensityTexture && oU.useGltfStyleTextures
```

#### 247. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14581` → after: `L13325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13325) · [Before (L14581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14581)

```diff
-         this.scanRow = tr, 325 === tr && (this.sources = this.found, this.found = [], this.scanRow = 0)
+         return !1
```

#### 248. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14583-L14589` → after: `L13327-L13354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13327-L13354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13327-L13354) · [Before (L14583-L14589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14583-L14589)

```diff
-       puff(rr, Lr) {
-         const tr = this.sources.length;
-         if (0 !== tr) {
-           this.budget = Math.min(this.budget + Math.min(tr / 1.2, 12) * Lr, 2);
-           for (let Lr = 0; Lr < tr && this.budget >= 1; Lr++) {
-             const Lr = this.sources[this.cursor % tr];
-             this.cursor = (this.cursor + 1) % tr, rr.getBlockId(Lr.pos[0], Lr.pos[1], Lr.pos[2]) === Lr.Jb && (Lr.puffer.puff(rr, Lr.pos, this.frame) && this.budget--)
+       async postExportMaterialAsync(UU, oU, yU) {
+         if (!this._isExtensionEnabled(yU)) return oU;
+         if (yU instanceof vR) {
+           this._wasUsed = !0;
+           const qU = yU.subSurface,
+             RU = {
+               transmissionFactor: 0 === qU.refractionIntensity ? void 0 : qU.refractionIntensity
+             };
+           if (qU.refractionIntensityTexture)
+             if (qU.useGltfStyleTextures) {
+               this._exporter._materialNeedsUVsSet.add(yU);
+               const UU = this._exporter._materialExporter.getTextureInfo(qU.refractionIntensityTexture);
+               UU && (RU.transmissionTexture = UU)
+             } else GU.d.Warn(`${UU}: Exporting a subsurface refraction intensity texture without \`useGltfStyleTextures\` is not supported`);
+           oU.extensions || (oU.extensions = {}), oU.extensions[FD] = RU
+         } else if (yU instanceof Uy) {
+ ... (12 more added lines; see GitHub link above)
```

#### 249. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14591` → after: `L13356-L13362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13356-L13362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13356-L13362) · [Before (L14591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14591)

```diff
-         } else this.budget = 0
+           if (0 == yU.transmissionDepth && (!yU.transmissionColor.equals(dU.d.White()) || yU.transmissionColorTexture) && oU.pbrMetallicRoughness && (oU.pbrMetallicRoughness.baseColorFactor || (oU.pbrMetallicRoughness.baseColorFactor = [1, 1, 1, 1]), oU.pbrMetallicRoughness.baseC … [truncated]
+             const UU = this._exporter._materialExporter.getTextureInfo(yU.transmissionColorTexture);
+             UU && (oU.pbrMetallicRoughness.baseColorTexture = UU, this._exporter._materialNeedsUVsSet.add(yU))
+           }
+           oU.extensions || (oU.extensions = {}), oU.extensions[FD] = UU
+         }
+         return oU
```

#### 250. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14594-L14608` → after: `L13365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13365) · [Before (L14594-L14608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14594-L14608)

```diff
-     const na = {
-         ...ga([190, 255, 150]),
-         size: [.16, .26],
-         life: [.6, 1],
-         power: [1, 1.8],
-         count: 5
-       },
-       Da = [
-         [1, 0, 0],
-         [-1, 0, 0],
-         [0, 1, 0],
-         [0, -1, 0],
-         [0, 0, 1],
-         [0, 0, -1]
-       ];
+     let lD = !1;
```

#### 251. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14610-L14611` → after: `L13367-L13368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13367-L13368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13367-L13368) · [Before (L14610-L14611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14610-L14611)

```diff
-     function Ta(rr) {
-       return 0 === rr.spots.length ? 0 : Math.min(1 * rr.level, 4)
+     function sD() {
+       lD || (lD = !0, zq.RegisterExtension(FD, (UU => new eD(UU))))
```

#### 252. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14613-L14615` → after: `L13370-L13386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13370-L13386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13370-L13386) · [Before (L14613-L14615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14613-L14615)

```diff
- 
-     function Ja(rr) {
-       return 0 === rr.glass.length ? 0 : Math.min(.75 * rr.level, 3)
+     sD();
+     var rD = yU(43640);
+     const aD = "KHR_materials_unlit";
+     class OD {
+       constructor() {
+         this.name = aD, this.enabled = !0, this.required = !1, this._wasUsed = !1
+       }
+       get wasUsed() {
+         return this._wasUsed
+       }
+       dispose() {}
+       postExportMaterialAsync(UU, oU, yU) {
+         return new Promise((UU => {
+           let qU = !1;
+           yU instanceof vR ? qU = yU.unlit : yU instanceof rD.f && (qU = yU.disableLighting), qU && (this._wasUsed = !0, null == oU.extensions && (oU.extensions = {}), oU.extensions[aD] = {}), UU(oU)
+         }))
+ ... (1 more added lines; see GitHub link above)
```

#### 253. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14618-L14619` → after: `L13390-L13391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13390-L13391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13390-L13391) · [Before (L14618-L14619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14618-L14619)

```diff
-     function Wa(rr) {
-       return `${rr.ctrl.join(",")}:${rr.rot}:${rr.cu},${rr.cv}:${rr.w},${rr.h},${rr.d}`
+     function GD() {
+       JD || (JD = !0, zq.RegisterExtension(aD, (() => new OD)))
```

#### 254. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14621-L14637` → after: `L13393-L13471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13393-L13471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13393-L13471) · [Before (L14621-L14637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14621-L14637)

```diff
- 
-     function Pa(rr, Lr) {
-       const tr = Lr.w - 2,
-         pr = Lr.h - 2,
-         sr = Lr.d - 2,
-         Kr = [];
-       for (let Cr = 0; Cr < tr * pr * sr; Cr++) {
-         const br = Cr % tr,
-           kr = Math.floor(Cr / tr) % sr,
-           Sr = Math.floor(Cr / (tr * sr));
-         if (br > 0 && br < tr - 1 && kr > 0 && kr < sr - 1 && Sr > 0 && Sr < pr - 1) continue;
-         const Rr = Ut(Lr, pp(Lr, Cr)),
-           Nr = nB(rr, Rr);
-         if (null !== Nr && "Fuel Rod" === it(Nr))
-           for (const Lr of Da) {
-             const tr = [Rr[0] + Lr[0], Rr[1] + Lr[1], Rr[2] + Lr[2]];
- ... (1 more removed lines; see GitHub link above)
+     GD();
+     const YD = "KHR_materials_volume";
+     class QD {
+       constructor(UU) {
+         this.name = YD, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = UU
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+       async postExportMaterialAdditionalTexturesAsync(UU, oU, yU) {
+         const qU = [];
+         if (yU instanceof vR) {
+           if (this._isExtensionEnabled(yU)) return yU.subSurface.thicknessTexture && qU.push(yU.subSurface.thicknessTexture), qU
+         } else yU instanceof Uy && (yU.transmissionWeight > 0 || yU.subsurfaceWeight > 0) && yU.geometryThicknessTexture && qU.push(yU.geometryThicknessTexture);
+         return qU
+ ... (63 more added lines; see GitHub link above)
```

#### 255. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14643-L14658` → after: `L13479-L13480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13479-L13480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13479-L13480) · [Before (L14643-L14658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14643-L14658)

```diff
-     function oa(rr, Lr) {
-       const {
-         lo: tr,
-         hi: pr
-       } = Hk(Lr), sr = [];
-       for (let Kr = tr[0]; Kr < pr[0]; Kr++)
-         for (let Lr = tr[1]; Lr < pr[1]; Lr++) {
-           const Cr = Kr === tr[0] || Kr === pr[0] - 1 || Lr === tr[1] || Lr === pr[1] - 1 ? 1 : Math.max(1, pr[2] - 1 - tr[2]);
-           for (let br = tr[2]; br < pr[2]; br += Cr) {
-             const Cr = [Kr, Lr, br];
-             if (!Oa(rr, Cr)) continue;
-             const kr = Kr === tr[0] ? Da[1] : Kr === pr[0] - 1 ? Da[0] : br === tr[2] ? Da[5] : br === pr[2] - 1 ? Da[4] : Lr === tr[1] ? Da[3] : Da[2];
-             sr.push(Aa(Cr, kr))
-           }
-         }
-       return sr
+     function HD() {
+       AD || (AD = !0, zq.RegisterExtension(YD, (UU => new QD(UU))))
```

#### 256. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14660-L14663` → after: `L13482-L13543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13482-L13543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13482-L13543) · [Before (L14660-L14663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14660-L14663)

```diff
- 
-     function Oa(rr, Lr) {
-       const tr = nB(rr, Lr);
-       return null !== tr && "Reactor Glass" === it(tr)
+     HD();
+     const bD = "KHR_materials_volume_scatter";
+     class xD {
+       constructor(UU) {
+         this.name = bD, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = UU
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+       async postExportMaterialAdditionalTexturesAsync(UU, oU, yU) {
+         const qU = [];
+         return yU instanceof Uy && (yU.transmissionWeight > 0 && yU.transmissionScatterTexture && qU.push(yU.transmissionScatterTexture), yU.subsurfaceWeight > 0 && yU.subsurfaceColorTexture && qU.push(yU.subsurfaceColorTexture)), qU
+       }
+       _isExtensionEnabled(UU) {
+         if (UU.unlit) return !1;
+ ... (46 more added lines; see GitHub link above)
```

#### 257. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14666-L14670` → after: `L13547-L13548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13547-L13548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13547-L13548) · [Before (L14666-L14670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14666-L14670)

```diff
-     function Aa(rr, Lr) {
-       return [
-         [rr[0] + .5 + .55 * Lr[0], rr[1] + .5 + .55 * Lr[1], rr[2] + .5 + .55 * Lr[2]],
-         [0 === Lr[0] ? .4 : .02, 0 === Lr[1] ? .4 : .02, 0 === Lr[2] ? .4 : .02]
-       ]
+     function zD() {
+       ND || (ND = !0, zq.RegisterExtension(bD, (UU => new xD(UU)), 101))
```

#### 258. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14673-L14725` → after: `L13553-L13554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13553-L13554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13553-L13554) · [Before (L14673-L14725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14673-L14725)

```diff
-       constructor() {
-         this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
-       }
-       update(rr, Lr, tr, pr) {
-         const sr = [],
-           Kr = new Set;
-         for (const Sr of Lr) {
-           var Cr, br, kr;
-           const {
-             box: Lr
-           } = Sr;
-           if ("reactor" !== Sr.kind || Sr.level <= 0 || (Lr.ctrl[0] - tr[0]) ** 2 + (Lr.ctrl[1] - tr[1]) ** 2 + (Lr.ctrl[2] - tr[2]) ** 2 > 576) continue;
-           const Rr = Wa(Lr);
-           Kr.add(Rr);
-           let Nr = this.spots.get(Rr);
-           if ((!Nr || pr - Nr.at > 3e3) && (Nr = {
- ... (37 more removed lines; see GitHub link above)
+       constructor(UU) {
+         this.name = vD, this.enabled = !0, this.required = !1, this._wasUsed = !1, this._exporter = UU
```

#### 259. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14727-L14729` → after: `L13556-L13558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13556-L13558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13556-L13558) · [Before (L14727-L14729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14727-L14729)

```diff
-       dispose() {
-         var rr;
-         null === (rr = this.emitter) || void 0 === rr || rr.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 260. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14731-L14736` → after: `L13560-L13578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13560-L13578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13560-L13578) · [Before (L14731-L14736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14731-L14736)

```diff
-       create(rr, Lr, tr) {
-         const pr = Math.ceil(14 * na.count * na.life[1]) + na.count;
-         return this.emitter = rr.createParticles(Ya(na, pr), {
-           pos: Lr,
-           half: tr
-         }), this.emitter
+       async postExportMaterialAdditionalTexturesAsync(UU, oU, yU) {
+         const qU = [];
+         if (yU instanceof ro) {
+           if (yU._baseDiffuseRoughness) return yU._baseDiffuseRoughnessTexture && qU.push(yU._baseDiffuseRoughnessTexture), qU
+         } else if (yU instanceof Uy && yU.baseDiffuseRoughness) return yU.baseDiffuseRoughnessTexture && qU.push(yU.baseDiffuseRoughnessTexture), qU;
+         return []
+       }
+       postExportMaterialAsync(UU, oU, yU) {
+         return new Promise((UU => {
+           let qU = null,
+             RU = null;
+           if (yU instanceof ro ? (qU = yU._baseDiffuseRoughness, RU = yU._baseDiffuseRoughnessTexture) : yU instanceof Uy && (qU = yU.baseDiffuseRoughness, RU = yU.baseDiffuseRoughnessTexture), !qU) return void UU(oU);
+           this._wasUsed = !0, oU.extensions = oU.extensions || {};
+           const DU = {
+             diffuseRoughnessFactor: qU,
+             diffuseRoughnessTexture: this._exporter._materialExporter.getTextureInfo(RU) ?? void 0
+ ... (3 more added lines; see GitHub link above)
```

#### 261. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14739-L14765` → after: `L13581-L13587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13581-L13587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13581-L13587) · [Before (L14739-L14765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14739-L14765)

```diff
-     const Ia = [2, 3.2],
-       Xa = 1 / 3,
-       Ma = 1 / .6,
-       ha = {
-         texture: Ha,
-         Ky: Math.ceil(18 * Ia[1]) + 4,
-         minLifeTime: Ia[0] / Ma,
-         maxLifeTime: Ia[1] / Ma,
-         minEmitPower: 1,
-         maxEmitPower: 1.8333333333333335,
-         minSize: .5,
-         maxSize: .9,
-         emitRate: 0,
-         gravity: [0, .6944444444444445, 0],
-         dir1: [-.2, 1, -.2],
-         dir2: [.2, 1, .2],
- ... (11 more removed lines; see GitHub link above)
+     let gD = !1;
+ 
+     function LD() {
+       gD || (gD = !0, zq.RegisterExtension(vD, (UU => new tD(UU))))
+     }
+     LD();
+     const ID = "KHR_materials_openpbr";
```

#### 262. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14767-L14779` → after: `L13589-L13590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13589-L13590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13589-L13590) · [Before (L14767-L14779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14767-L14779)

```diff
-       constructor(rr) {
-         this.plans = rr, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new da, this.frame = 0, this.outline = new va(rr)
-       }
-       onAfterRender(rr, Lr, tr) {
-         const pr = performance.now(),
-           sr = 0 === this.lastMs ? 0 : Math.min(pr - this.lastMs, 250) / 1e3;
-         if (this.lastMs = pr, this.outline.fade(rr, pr), this.puff(rr, sr, tr), this.sparks.emit(rr, sr, this.frame++), pr - this.lastCheckMs < 150) return;
-         this.lastCheckMs = pr;
-         const Kr = this.plans.all().filter((rr => rr.formed && Ga(rr.box.ctrl, tr) <= 4096));
-         this.plumes = Kr.filter((rr => "reactor" === rr.kind && rr.level > 0)).map((rr => ({
-           box: rr.box,
-           level: rr.level
-         }))), this.updateHums(rr, Lr, Kr, tr), this.sparks.update(rr, Kr, tr, pr), this.chimeFormed(rr, Lr, Kr, pr)
+       constructor() {
+         this.name = ID, this.enabled = !0, this.required = !1, this._wasUsed = !1
```

#### 263. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14781-L14792` → after: `L13592-L13594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13592-L13594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13592-L13594) · [Before (L14781-L14792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14781-L14792)

```diff
-       dispose(rr) {
-         var Lr;
-         this.outline.dispose(rr), null === (Lr = this.steam) || void 0 === Lr || Lr.dispose(), this.steam = null, this.sparks.dispose();
-         for (const tr of this.hums.values()) tr.stop();
-         this.hums.clear()
-       }
-       chimeFormed(rr, Lr, tr, pr) {
-         const sr = this.outline.check(rr, tr, pr);
-         sr && rr.playSound(Lr, "exp_levelup", .6, 1, {
-           DK: [sr.box.ctrl[0] + .5, sr.box.ctrl[1], sr.box.ctrl[2] + .5],
-           maxHearDist: 64
-         })
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 264. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14794-L14842` → after: `L13596-L13599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13596-L13599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13596-L13599) · [Before (L14794-L14842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14794-L14842)

```diff
-       puff(rr, Lr, tr) {
-         const pr = this.plumes;
-         if (0 === pr.length || !rr.particlesEnabled()) return void(this.plumeBudget = 0);
-         const sr = pr.reduce(((rr, Lr) => rr + 3 * Lr.level), 0);
-         if (this.plumeBudget = Math.min(this.plumeBudget + sr * Lr, 3), this.plumeBudget < 1) return;
-         this.plumeBudget--;
-         let Kr = this.plumeCursor % (sr / 3);
-         this.plumeCursor++;
-         let Cr = pr[0];
-         for (const Nr of pr) {
-           if (Kr < Nr.level) {
-             Cr = Nr;
-             break
-           }
-           Kr -= Nr.level
-         }
- ... (33 more removed lines; see GitHub link above)
+       postExportMaterialAsync(UU, oU, yU) {
+         return new Promise((UU => {
+           yU instanceof Uy && (this._wasUsed = !0, oU.extensions = oU.extensions || {}, oU.extensions[ID] = {}), UU(oU)
+         }))
```

#### 265. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14846-L14847` → after: `L13604-L13605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13604-L13605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13604-L13605) · [Before (L14846-L14847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14846-L14847)

```diff
-     function Ga(rr, Lr) {
-       return (rr[0] - Lr[0]) ** 2 + (rr[1] - Lr[1]) ** 2 + (rr[2] - Lr[2]) ** 2
+     function SD() {
+       jD || (jD = !0, zq.RegisterExtension(ID, (() => new BD)))
```

#### 266. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14851-L14879` → after: `L13611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13611) · [Before (L14851-L14879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14851-L14879)

```diff
-         this.snapshot = {
-           fuse: null,
-           blast: null
-         }, this.listeners = new Set
-       }
-       Ve(rr, Lr) {
-         let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
-         const pr = [rr.baf2BombAt[0], rr.baf2BombAt[1], rr.baf2BombAt[2]],
-           sr = rr.baf2BombR;
-         if (rr.baf2BombBoom) {
-           const rr = Math.hypot(Lr[0] - pr[0], Lr[1] - pr[1], Lr[2] - pr[2]);
-           this.qN({
-             fuse: null,
-             blast: {
-               at: pr,
-               r: sr,
- ... (13 more removed lines; see GitHub link above)
+         this.name = dD, this.enabled = !0, this.required = !1, this._wasUsed = !1
```

#### 267. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14881-L14882` → after: `L13613-L13615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13613-L13615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13613-L13615) · [Before (L14881-L14882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14881-L14882)

```diff
-       get() {
-         return this.snapshot
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
```

#### 268. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14884-L14886` → after: `L13617-L13637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13617-L13637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13617-L13637) · [Before (L14884-L14886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14884-L14886)

```diff
-       subscribe(rr) {
-         return this.listeners.add(rr), () => {
-           this.listeners.delete(rr)
+       postExportTexture(UU, oU, yU) {
+         if (yU.iW() || Oo.m.Warn(`${UU}: "scene" is not defined for Babylon texture ${yU.name}!`), (0 !== yU.uAng || 0 !== yU.vAng) && (Oo.m.Warn(`${UU}: Texture ${yU.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== yU.uRotationCenter || 0 !== yU.vRotatio … [truncated]
+         const qU = {};
+         let RU = !1;
+         if (0 === yU.uOffset && 0 === yU.vOffset || (qU.offset = [yU.uOffset, yU.vOffset], RU = !0), 1 === yU.uScale && 1 === yU.vScale || (qU.scale = [yU.uScale, yU.vScale], RU = !0), 0 !== yU.wAng) {
+           if (0 !== yU.uRotationCenter || 0 !== yU.vRotationCenter) {
+             if (yU.homogeneousRotationInUVTransform && yU.uScale !== yU.vScale) return void Oo.m.Warn(`${UU}: Texture ${yU.name} with homogenousRotationInUVTransform, non-uniform scaling, and non-zero rotation cannot be exported with ${dD}.`);
+             Oo.m.Warn(`${UU}: Texture ${yU.name} with non-origin rotation center will be exported using an adjusted offset with ${dD}.`), qU.offset = function(UU) {
+               const {
+                 uOffset: oU,
+                 vOffset: yU,
+                 uRotationCenter: qU,
+                 vRotationCenter: RU,
+                 uScale: DU,
+                 vScale: VU,
+                 wAng: kU
+ ... (5 more added lines; see GitHub link above)
```

#### 269. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14889-L14893` → after: `L13654-L13655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13654-L13655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13654-L13655) · [Before (L14889-L14893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14889-L14893)

```diff
-       dispose() {
-         this.listeners.clear(), this.snapshot = {
-           fuse: null,
-           blast: null
-         }
+       constructor(UU) {
+         this.name = cD, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = UU
```

#### 270. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14895-L14897` → after: `L13657-L13665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13657-L13665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13657-L13665) · [Before (L14895-L14897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14895-L14897)

```diff
-       qN(rr) {
-         this.snapshot = rr;
-         for (const Lr of this.listeners) Lr()
+       dispose() {}
+       postExportTexture(UU, oU) {
+         const yU = this._exporter._textures[oU.index],
+           qU = yU.source;
+         if (void 0 === qU) return;
+         const RU = this._exporter._images[qU];
+         "image/ktx2" === (RU.mimeType || (0, WD.h)(RU.uri)) && (yU.source = void 0, yU.extensions || (yU.extensions = {}), yU.extensions[cD] = {
+           source: qU
+         }, this._wasUsed = !0)
```

#### 271. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14900-L14953` → after: `L13668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13668) · [Before (L14900-L14953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14900-L14953)

```diff
-     const Va = (0, pr.memo)((function(rr) {
-       var Lr;
-       let {
-         store: tr
-       } = rr;
-       const {
-         t: sr
-       } = (0, Hs.z)(), [Kr, Cr] = (0, pr.useState)((() => tr.get())), [br, kr] = (0, pr.useState)((() => performance.now()));
-       (0, pr.useEffect)((() => (Cr(tr.get()), tr.subscribe((() => {
-         Cr(tr.get()), kr(performance.now())
-       })))), [tr]);
-       const {
-         fuse: Sr,
-         blast: Rr
-       } = Kr;
-       (0, pr.useEffect)((() => {
- ... (38 more removed lines; see GitHub link above)
+     let fD = !1;
```

#### 272. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14955-L14963` → after: `L13670-L13671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13670-L13671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13670-L13671) · [Before (L14955-L14963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14955-L14963)

```diff
-     function za(rr) {
-       const Lr = Math.min(4, Math.max(1, rr / 32));
-       return {
-         capHeight: Math.min(160, Math.max(40, 5 * rr / 4)),
-         capSpread: Math.min(5 * rr / 8, 24 * Lr),
-         capThick: 6 * Lr,
-         stemHalfWidth: 3 * Lr,
-         puffScale: Lr
-       }
+     function UV() {
+       fD || (fD = !0, zq.RegisterExtension(cD, (UU => new iD(UU))))
```

#### 273. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14966-L14967` → after: `L13676-L13677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13676-L13677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13676-L13677) · [Before (L14966-L14967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14966-L14967)

```diff
-       constructor() {
-         this.QS = !1
+       get wasUsed() {
+         return this._wasUsed
```

#### 274. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14969-L14970` → after: `L13679-L13680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13679-L13680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13679-L13680) · [Before (L14969-L14970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14969-L14970)

```diff
-       hold(rr) {
-         rr.getCameraFar() < 1e3 && (rr.setCameraFar(1e3), this.QS = !0)
+       constructor(UU) {
+         this.name = oV, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = UU
```

#### 275. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14972-L14973` → after: `L13682-L13690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13682-L13690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13682-L13690) · [Before (L14972-L14973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14972-L14973)

```diff
-       release(rr) {
-         this.QS && (this.QS = !1, rr.setCameraFar(null))
+       dispose() {}
+       postExportTexture(UU, oU) {
+         const yU = this._exporter._textures[oU.index],
+           qU = yU.source;
+         if (void 0 === qU) return;
+         const RU = this._exporter._images[qU];
+         "image/webp" === (RU.mimeType || (0, WD.h)(RU.uri)) && (yU.source = void 0, yU.extensions || (yU.extensions = {}), yU.extensions[oV] = {
+           source: qU
+         }, this._wasUsed = !0)
```

#### 276. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L14976-L15053` → after: `L13693-L13699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13693-L13699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13693-L13699) · [Before (L14976-L15053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L14976-L15053)

```diff
-     const re = 1 / .6,
-       Le = [.2, .1, .2],
-       te = [
-         ["cannonFire1", 1, .3],
-         ["cannonFire2", .8, .25]
-       ],
-       pe = {
-         count: 200,
-         fromMs: 0,
-         toMs: 2e4,
-         life: [8, 10],
-         size: [3, 5],
-         blend: Fb.f.Standard,
-         from: [
-           [255, 170, 60, .95],
-           [255, 120, 40, .9]
- ... (62 more removed lines; see GitHub link above)
+     let qV = !1;
+ 
+     function RV() {
+       qV || (qV = !0, zq.RegisterExtension(oV, (UU => new yV(UU))))
+     }
+     RV();
+     const DV = "EXT_texture_avif";
```

#### 277. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15055-L15056` → after: `L13701-L13702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13701-L13702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13701-L13702) · [Before (L15055-L15056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15055-L15056)

```diff
-       constructor(rr) {
-         this.store = rr, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new Ua, this.timers = []
+       get wasUsed() {
+         return this._wasUsed
```

#### 278. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15058-L15068` → after: `L13704-L13705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13704-L13705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13704-L13705) · [Before (L15058-L15068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15058-L15068)

```diff
-       onAfterRender(rr, Lr) {
-         const tr = performance.now(),
-           pr = 0 === this.lastMs ? 0 : Math.min(tr - this.lastMs, 250) / 1e3;
-         this.lastMs = tr;
-         const {
-           fuse: sr,
-           blast: Kr
-         } = this.store.get();
-         null !== Kr && Kr !== this.shownBlast && (this.shownBlast = Kr, this.startBlast(rr, Lr, Kr, tr));
-         const Cr = rr.particlesEnabled();
-         null !== sr && sr.endsAt > tr && Cr ? this.emitBeacon(rr, sr, pr, tr) : this.beaconBudget = 0, null !== this.cloud && (tr - this.cloud.startMs > 33e3 ? this.disposeCloud(rr) : (this.far.hold(rr), Cr && this.emitCloud(rr, pr, tr)))
+       constructor(UU) {
+         this.name = DV, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = UU
```

#### 279. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15070-L15109` → after: `L13707-L13715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13707-L13715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13707-L13715) · [Before (L15070-L15109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15070-L15109)

```diff
-       dispose(rr) {
-         var Lr;
-         null === (Lr = this.beacon) || void 0 === Lr || Lr.dispose(), this.beacon = null, this.disposeCloud(rr);
-         for (const tr of this.timers) clearTimeout(tr);
-         this.timers.length = 0
-       }
-       emitBeacon(rr, Lr, tr, pr) {
-         const sr = Lr.endsAt - pr < 5e3 ? 350 : 1e3,
-           Kr = .5 + .5 * Math.sin(2 * Math.PI * pr / sr);
-         if (this.beaconBudget = Math.min(this.beaconBudget + 40 * Kr * tr, 4), this.beaconBudget < 1) return;
-         const Cr = Math.floor(this.beaconBudget);
-         this.beaconBudget -= Cr;
-         const [br, kr, Sr] = Lr.at, Rr = [br + .5, kr + 1.1, Sr + .5];
-         this.beacon ??= rr.createParticles(Ce, {
-           pos: Rr,
-           half: Le
- ... (24 more removed lines; see GitHub link above)
+       dispose() {}
+       postExportTexture(UU, oU) {
+         const yU = this._exporter._textures[oU.index],
+           qU = yU.source;
+         if (void 0 === qU) return;
+         const RU = this._exporter._images[qU];
+         "image/avif" === (RU.mimeType || (0, WD.h)(RU.uri)) && (yU.source = void 0, yU.extensions || (yU.extensions = {}), yU.extensions[DV] = {
+           source: qU
+         }, this._wasUsed = !0)
```

#### 280. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15111-L15144` → after: `L13717-L13769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13717-L13769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13717-L13769) · [Before (L15111-L15144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15111-L15144)

```diff
-       emitCloud(rr, Lr, tr) {
-         const {
-           blast: pr,
-           startMs: sr
-         } = this.cloud, Kr = tr - sr, [Cr, br, kr] = pr.at, Sr = za(pr.r);
-         for (const Rr of this.streams) {
-           const {
-             spec: tr
-           } = Rr;
-           if (Rr.left <= 0 || Kr < tr.fromMs) continue;
-           Rr.budget += Rr.rate * Lr;
-           const sr = Math.min(Math.floor(Rr.budget), Rr.left);
-           if (sr < 1) continue;
-           Rr.budget -= sr, Rr.left -= sr;
-           const Nr = Rr.particles ??= this.createStream(rr, tr, pr);
-           if (tr === pe) {
- ... (18 more removed lines; see GitHub link above)
+     }
+     let kV = !1;
+ 
+     function MV() {
+       kV || (kV = !0, zq.RegisterExtension(DV, (UU => new VV(UU))))
+     }
+     MV();
+     class ZV {
+       static CreateSTL(UU) {
+         let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
+           RU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           DU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           VU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           kU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+           MU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+ ... (37 more added lines; see GitHub link above)
```

#### 281. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15146` → after: `L13771-L13782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13771-L13782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13771-L13782) · [Before (L15146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15146)

```diff
-           Nr.emit(sr)
+           const oU = new ArrayBuffer(84 + 50 * CU);
+           mU = new DataView(oU), wU += 80, mU.setUint32(wU, CU, DU), wU += 4
+         } else MU || (mU = "solid stlmesh\r\n");
+         for (let qU = 0; qU < UU.length; qU++) {
+           const oU = UU[qU];
+           !RU && MU && (mU += "solid " + oU.name + "\r\n"), !VU && oU instanceof Tq.d && oU.bakeCurrentTransformIntoVertices();
+           const yU = pU(oU),
+             kU = oU.IVU() || [];
+           for (let UU = 0; UU < kU.length; UU += 3) {
+             const oU = ZU(kU, yU, UU);
+             RU ? (wU = TU(mU, wU, oU.n, DU), wU = TU(mU, wU, oU.v[0], DU), wU = TU(mU, wU, oU.v[1], DU), wU = TU(mU, wU, oU.v[2], DU), wU += 2) : (mU += "\tfacet normal " + oU.n.x + " " + oU.n.y + " " + oU.n.z + "\r\n", mU += "\t\touter loop\r\n", mU += "\t\t\tvertex " + oU.v[0]. … [truncated]
+           }!RU && MU && (mU += "endsolid " + name + "\r\n")
```

#### 282. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15148-L15189` → after: `L13784-L13789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13784-L13789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13784-L13789) · [Before (L15148-L15189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15148-L15189)

```diff
-       }
-       createStream(rr, Lr, tr) {
-         const {
-           r: pr
-         } = tr, sr = Math.max(Lr.life[0], pr / 25), Kr = Lr === Ke ? [.9 * sr, sr] : Lr.life, Cr = za(pr), br = Lr === Ke ? 1 : Cr.puffScale, kr = {
-           texture: Ha,
-           Ky: Lr.count + 4,
-           minLifeTime: Kr[0] / re,
-           maxLifeTime: Kr[1] / re,
-           minSize: Lr.size[0] * br,
-           maxSize: Lr.size[1] * br,
-           minEmitPower: 0,
-           maxEmitPower: 0,
-           emitRate: 0,
-           gravity: [0, Lr.gravity * re * re, 0],
-           colorGradients: [{
- ... (26 more removed lines; see GitHub link above)
+         if (RU || MU || (mU += "endsolid stlmesh"), oU) {
+           const UU = document.createElement("a"),
+             oU = new Blob([mU], {
+               type: "application/octet-stream"
+             });
+           UU.href = window.URL.createObjectURL(oU), UU.download = yU + ".stl", UU.click()
```

#### 283. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15191` → after: `L13791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13791) · [Before (L15191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15191)

```diff
-         this.streams = [], this.cloud = null, this.far.release(rr)
+         return mU
```

#### 284. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15196` → after: `L13796-L13805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13796-L13805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13796-L13805) · [Before (L15196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15196)

```diff
-       return [(rr[0] + Lr[0]) / 2, (rr[1] + Lr[1]) / 2, (rr[2] + Lr[2]) / 2, .75 * rr[3]]
+       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
+         qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const RU = [];
+       for (let DU = 0; DU < UU.length / yU; DU++) {
+         const VU = UU[DU * yU] * (qU ? -1 : 1),
+           kU = UU[DU * yU + 1],
+           MU = UU[DU * yU + 2];
+         RU.push(`(${VU.toPrecision(oU.precision)}, ${kU.toPrecision(oU.precision)}, ${MU.toPrecision(oU.precision)})`)
+       }
+       return RU.join(", ")
```

#### 285. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15199-L15203` → after: `L13808-L13813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13808-L13813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13808-L13813) · [Before (L15199-L15203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15199-L15203)

```diff
-     function Se(rr, Lr, tr, pr, sr) {
-       try {
-         rr.playSound(Lr, tr, pr, sr)
-       } catch (Kr) {
-         console.error(Kr)
+     function TV(UU, oU) {
+       const yU = [];
+       for (let qU = 0; qU < UU.length / 2; qU++) {
+         const RU = UU[2 * qU],
+           DU = UU[2 * qU + 1];
+         yU.push(`(${RU.toPrecision(oU.precision)}, ${(1-DU).toPrecision(oU.precision)})`)
```

#### 286. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15206-L15246` → after: `L13817-L13825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13817-L13825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13817-L13825) · [Before (L15206-L15246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15206-L15246)

```diff
-     const Re = {
-         Ky: 720,
-         perS: 100
-       },
-       Ne = {
-         Ky: 320,
-         perS: 44
-       };
-     class ye {
-       constructor() {
-         this.zone = null, this.endsAt = 0
-       }
-       start(rr, Lr) {
-         this.zone = {
-           centre: [...rr.centre],
-           r: rr.r,
- ... (25 more removed lines; see GitHub link above)
+ 
+     function hV(UU, oU, yU, qU) {
+       const RU = UU.getVerticesData(nU.d.PositionKind),
+         DU = UU.getVerticesData(nU.d.NormalKind);
+       if (RU && DU) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${yU}"\n\t\tint[] faceVertexCounts = [${function(UU){const oU=UU.IVU()?.length?UU.getTotalIndices():UU.getTotalVertices();return Array(oU/3).fill(3).join(", ")}(UU)}]\n\t\tint[] faceVer … [truncated]
+       n\ tcolor3f[] primvars: displayColor = [$ {
+         nV(qU, oU, qU.length / UU.getTotalVertices())
+       }](\n\ t\ tinterpolation = "vertex"\
+         n\ t\ t)`),yU}(UU,oU)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
```

#### 287. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15248-L15340` → after: `L13827-L13829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13827-L13829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13827-L13829) · [Before (L15248-L15340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15248-L15340)

```diff
-     const qe = [5, 7],
-       Be = [24, 8, 24],
-       ae = .5,
-       ee = 1 / .6,
-       Ze = [{
-         rgba: [150, 150, 140, .85],
-         share: .7
-       }, {
-         rgba: [120, 225, 90, .9],
-         share: .3
-       }];
-     class ve {
-       constructor() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Eb.isMobile)();
-         this.state = new ye, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(rr) {
-           return rr ? Ne : Re
- ... (77 more removed lines; see GitHub link above)
+ 
+     function PV(UU, oU, yU, qU) {
+       return `\n        def "Geometry"\n        {\n        ${hV(UU,oU,yU,qU)}\n        }\n        `
```

#### 288. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15350-L15351` → after: `L13833-L13834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13833-L13834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13833-L13834) · [Before (L15350-L15351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15350-L15351)

```diff
-       const Lr = /\|rot(\d)/.exec(rr);
-       return we[Lr ? Number(Lr[1]) : 1]
+       let oU = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
+       return oU += UU, fflate.strToU8(oU)
```

#### 289. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15358-L15360` → after: `L13838-L13849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13838-L13849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13838-L13849) · [Before (L15358-L15360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15358-L15360)

```diff
-       if (-2 !== rr.count) return null;
-       const Lr = Ir(rr.item);
-       return null !== Lr && ce.has(Lr) ? Lr : null
+       const oU = UU.m;
+       return `( ${CV(oU,0)}, ${CV(oU,4)}, ${CV(oU,8)}, ${CV(oU,12)} )`
+     }
+ 
+     function CV(UU, oU) {
+       return `(${UU[oU+0]}, ${UU[oU+1]}, ${UU[oU+2]}, ${UU[oU+3]})`
+     }
+ 
+     function wV(UU, oU) {
+       const yU = "Object_" + UU.uniqueId,
+         qU = mV(oU);
+       return `def Xform "${yU}" (\n\tprepend references = @./geometries/Geometry_${UU.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${qU}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    re … [truncated]
```

#### 290. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15364-L15368` → after: `L13853-L13861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13853-L13861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13853-L13861) · [Before (L15364-L15368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15364-L15368)

```diff
-       const {
-         width: Lr,
-         height: tr
-       } = (0, ge.c)(rr).hitBoxDimensions;
-       return .55 / Math.max(Lr, tr)
+       switch (UU) {
+         case rU.d.TEXTURE_CLAMP_ADDRESSMODE:
+           return "clamp";
+         case rU.d.TEXTURE_MIRROR_ADDRESSMODE:
+           return "mirror";
+         case rU.d.TEXTURE_WRAP_ADDRESSMODE:
+         default:
+           return "repeat"
+       }
```

#### 291. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15371-L15376` → after: `L13864-L13865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13864-L13865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13864-L13865) · [Before (L15371-L15376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15371-L15376)

```diff
-     function ue(rr, Lr, tr) {
-       if (!tr) return !1;
-       const pr = rr[0] + .5 - Lr[0],
-         sr = rr[1] + .5 - Lr[1],
-         Kr = rr[2] + .5 - Lr[2];
-       return pr * pr + sr * sr + Kr * Kr <= 576
+     function FV(UU) {
+       return `(${UU.x}, ${UU.y})`
```

#### 292. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15379-L15380` → after: `L13868-L13869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13868-L13869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13868-L13869) · [Before (L15379-L15380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15379-L15380)

```diff
-     function He(rr, Lr) {
-       return Math.atan2(rr[0], rr[2]) + Math.PI + Lr
+     function eV(UU) {
+       return `(${UU.r}, ${UU.g}, ${UU.b})`
```

#### 293. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15383-L15385` → after: `L13872-L13873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13872-L13873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13872-L13873) · [Before (L15383-L15385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15383-L15385)

```diff
-     function Ee(rr, Lr) {
-       const tr = 2 * Math.PI;
-       return (rr + tr * Lr / 1e4) % tr
+     function lV(UU) {
+       return "image/jpeg" === UU || "image/png" === UU
```

#### 294. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15387-L15392` → after: `L13875-L13997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13875-L13997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13875-L13997) · [Before (L15387-L15392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15387-L15392)

```diff
-     class Ye {
-       constructor(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
-         this.labels = rr, this.now = Lr, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = rr.subscribe((() => {
-           this.sync()
-         }))
+ 
+     function sV(UU, oU, yU, RU, DU, VU) {
+       const kU = UU.getInternalTexture().uniqueId + "_" + UU.invertY,
+         ZU = UU.mimeType || (0, MU.b)(UU.getInternalTexture()?.url ?? ""),
+         nU = lV(ZU) ? ZU : "image/png",
+         TU = "image/jpeg" === nU ? "jpg" : "png";
+       DU[kU] = {
+         texture: UU,
+         mimeType: nU,
+         ext: TU
+       };
+       const hU = UU.coordinatesIndex > 0 ? "st" + UU.coordinatesIndex : "st",
+         PU = new qU.Vector2(UU.uScale, UU.vScale),
+         pU = new qU.Vector2(UU.uOffset, UU.vOffset),
+         mU = UU.wAng,
+         CU = Math.sin(mU),
+ ... (107 more added lines; see GitHub link above)
```

#### 295. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15394-L15399` → after: `L13999-L14002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R13999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L13999-L14002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L13999-L14002) · [Before (L15394-L15399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15394-L15399)

```diff
-       onAfterRender(rr, Lr) {
-         if (0 === this.farms.size) return;
-         const tr = this.now(),
-           pr = Number.isNaN(this.frameMs) ? 0 : Math.min(tr - this.frameMs, 100);
-         this.frameMs = tr, tr - this.checkedMs >= 1e3 && (this.checkedMs = tr, this.check(rr, Lr));
-         for (const sr of this.farms.values()) sr.shown && sr.running && null !== sr.model && pr > 0 && (sr.spin = Ee(sr.spin, pr), sr.model.setPose(sr.feet, He(sr.front, sr.spin)))
+       return oU.determinant() < 0 && RU.Tools.Warn(`Mesh ${UU.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
+         matrix: oU,
+         windingOrder: qU === DU.d.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
+         convertToRightHanded: VU
```

#### 296. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15401-L15428` → after: `L14004-L14043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14004-L14043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14004-L14043) · [Before (L15401-L15428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15401-L15428)

```diff
-       dispose() {
-         this.unsubscribe();
-         for (const rr of this.farms.values()) this.drop(rr);
-         this.farms.clear()
-       }
-       sync() {
-         const rr = new Set;
-         for (const Lr of this.labels.list()) {
-           const tr = le(Lr);
-           if (null === tr) continue;
-           rr.add(Lr.key);
-           const pr = this.farms.get(Lr.key);
-           if ((null === pr || void 0 === pr ? void 0 : pr.mob) === tr) continue;
-           pr && this.drop(pr);
-           const [sr, Kr, Cr] = Lr.pos;
-           this.farms.set(Lr.key, {
- ... (12 more removed lines; see GitHub link above)
+     }
+     async function OV(UU, oU, yU) {
+       const DU = {
+         fflateUrl: "https://unpkg.com/fflate@0.8.2",
+         includeAnchoringProperties: !0,
+         anchoringType: "plane",
+         planeAnchoringAlignment: "horizontal",
+         modelFileName: "model.usda",
+         precision: 5,
+         exportCamera: !1,
+         cameraSensorWidth: 35,
+         ...oU
+       };
+       "undefined" === typeof fflate && await RU.Tools.LoadScriptAsync(DU.fflateUrl);
+       const VU = {};
+       VU[DU.modelFileName] = null;
+ ... (24 more added lines; see GitHub link above)
```

#### 297. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15430-L15433` → after: `L14045-L14075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14045-L14075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14045-L14075) · [Before (L15430-L15433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15430-L15433)

```diff
-       check(rr, Lr) {
-         for (const tr of this.farms.values()) {
-           const [pr, sr, Kr] = tr.pos, Cr = nB(rr, tr.pos);
-           null !== Cr && it(Cr) === Tr && ue(tr.pos, Lr, "Air" === nB(rr, [pr, sr + 1, Kr])) ? (tr.running = Cr.endsWith("|Running"), tr.front = xe(Cr), null === tr.model && (tr.model = rr.createMobModel(tr.mob, fe(tr.mob)), null === tr.model) || (tr.model.setPose(tr.feet, He(tr. … [truncated]
+       UU.activeCamera && DU.exportCamera && (kU += function(UU, oU) {
+         const yU = "Camera_" + UU.uniqueId,
+           RU = mV(qU.Matrix.RotationY(Math.PI).multiply(UU.getWorldMatrix()));
+         if (UU.mode === rU.d.ORTHOGRAPHIC_CAMERA) return `def Camera "${yU}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${RU}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${UU.minZ.toPrecision(oU.precision)}, ${UU.maxZ.toPrecision(o … [truncated]
+         {
+           const qU = UU.Ep().getAspectRatio(UU),
+             DU = oU.cameraSensorWidth || 35;
+           return `def Camera "${yU}"\n\t\t{\n\t\t\tmatrix4d xformOp:transform = ${RU}\n\t\t\tuniform token[] xformOpOrder = ["xformOp:transform"]\n\n\t\t\tfloat2 clippingRange = (${UU.minZ.toPrecision(oU.precision)}, ${UU.maxZ.toPrecision(oU.precision)})\n\t\t\tfloat focalLength  … [truncated]
+         }
+       }(UU.activeCamera, DU)), kU += "\n            }\n        }";
+       const ZU = {};
+       kU += function(UU, oU, yU) {
+         const qU = [];
+         for (const RU in UU) {
+           const DU = UU[RU];
+           qU.push(rV(DU, oU, yU))
+ ... (15 more added lines; see GitHub link above)
```

#### 298. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15436-L15438` → after: `L14078-L14092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14078-L14092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14078-L14092) · [Before (L15436-L15438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15436-L15438)

```diff
-       drop(rr) {
-         var Lr;
-         null === (Lr = rr.model) || void 0 === Lr || Lr.dispose(), rr.model = null, rr.shown = !1
+       let nU = 0;
+       for (const qU in VU) {
+         const UU = VU[qU];
+         if (!UU) continue;
+         nU += 34 + qU.length;
+         const oU = 63 & nU;
+         if (4 !== oU) {
+           const yU = new Uint8Array(64 - oU);
+           VU[qU] = [UU, {
+             extra: {
+               12345: yU
+             }
+           }]
+         }
+         nU = UU.length
```

#### 299. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15442-L15481` → after: `L14100-L14118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14100-L14118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14100-L14118) · [Before (L15442-L15481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15442-L15481)

```diff
-       constructor() {
-         this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
-       }
-       onBeams(rr) {
-         var Lr;
-         this.island = rr.baf2ColIsland, this.islandSite = (Lr = rr.baf2ColSite) && 8 === Lr.length ? {
-           spawnXZ: [Lr[0], Lr[1]],
-           coreXZ: [Lr[2], Lr[3]],
-           minXZ: [Lr[4], Lr[5]],
-           maxXZ: [Lr[6], Lr[7]]
-         } : null, this.views = rr.baf2ColList.map((rr => ({
-           entry: Cs(rr)
-         }))), this.beamsVersion++, this.emit()
-       }
-       onStatus(rr) {
-         this.status = rr, this.emit()
- ... (24 more removed lines; see GitHub link above)
+       static Export(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
+           yU = arguments.length > 2 ? arguments[2] : void 0;
+         if (!UU || 0 === UU.bones.length) throw new Error("Invalid or empty skeleton provided");
+         let qU = oU;
+         oU && 0 !== oU.length || (qU = UU.animations.map((UU => UU.name)));
+         let RU = null;
+         for (const ZU of qU) {
+           const oU = UU.getAnimationRange(ZU);
+           oU && (RU = RU ? new JV.d("animation-range", Math.min(RU.from, oU.from), Math.max(RU.to, oU.to)) : oU)
+         }
+         if (!RU && (UU.animations.length > 0 && (RU = UU.getAnimationRange(UU.animations[0].name)), !RU)) throw new Error("No animation range found in skeleton");
+         const DU = yU || 1 / (UU.animations[0]?.framePerSecond || 30),
+           VU = this._BuildBoneHierarchy(UU, qU);
+         let kU = 0;
+         for (const ZU of VU) ZU.positionKeys.length > 0 && (kU = Math.max(kU, ZU.positionKeys.length)), ZU.rotationKeys.length > 0 && (kU = Math.max(kU, ZU.rotationKeys.length));
+ ... (3 more added lines; see GitHub link above)
```

#### 300. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15483-L15484` → after: `L14120-L14143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14120-L14143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14120-L14143) · [Before (L15483-L15484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15483-L15484)

```diff
-       getStatus() {
-         return this.status
+       static _BuildBoneHierarchy(UU, oU) {
+         const yU = new Map,
+           qU = [];
+         for (const RU of UU.bones) {
+           const UU = {
+             bone: RU,
+             children: [],
+             hasPositionChannels: !1,
+             hasRotationChannels: !1,
+             positionKeys: [],
+             rotationKeys: []
+           };
+           yU.set(RU, UU)
+         }
+         for (const RU of UU.bones) {
+           const UU = yU.get(RU);
+ ... (8 more added lines; see GitHub link above)
```

#### 301. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15486-L15487` → after: `L14145-L14162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14145-L14162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14145-L14162) · [Before (L15486-L15487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15486-L15487)

```diff
-       version() {
-         return this.beamsVersion
+       static _ExportHierarchy(UU, oU) {
+         let yU = "";
+         const qU = "    ".repeat(oU);
+         for (const RU of UU) {
+           const UU = RU.bone;
+           if (this._IsEndSite(RU)) {
+             yU += `${qU}End Site\n`, yU += `${qU}{\n`;
+             const oU = this._GetBoneOffset(UU);
+             yU += `${qU}    OFFSET ${oU.x.toFixed(6)} ${oU.y.toFixed(6)} ${oU.z.toFixed(6)}\n`, yU += `${qU}}\n`
+           } else {
+             yU += `${0===oU?"ROOT":`${qU}JOINT`} ${UU.name}\n`, yU += `${qU}{\n`;
+             const DU = this._GetBoneOffset(UU);
+             yU += `${qU}    OFFSET ${DU.x.toFixed(6)} ${DU.y.toFixed(6)} ${DU.z.toFixed(6)}\n`;
+             const VU = [];
+             RU.hasPositionChannels && VU.push("Xposition", "Yposition", "Zposition"), RU.hasRotationChannels && VU.push("Zrotation", "Xrotation", "Yrotation"), VU.length > 0 && (yU += `${qU}    CHANNELS ${VU.length} ${VU.join(" ")}\n`), RU.children.length > 0 && (yU += this._Expo … [truncated]
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 302. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15489-L15490` → after: `L14164-L14165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14164-L14165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14164-L14165) · [Before (L15489-L15490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15489-L15490)

```diff
-       lookLine(rr, Lr) {
-         return Tk(this.entries(), rr, Lr)
+       static _IsEndSite(UU) {
+         return 0 === UU.children.length
```

#### 303. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15492-L15496` → after: `L14167-L14172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14167-L14172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14167-L14172) · [Before (L15492-L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15492-L15496)

```diff
-       lookSource() {
-         return {
-           handles: rr => qp(rr) >= 0 || Bp(rr),
-           line: (rr, Lr) => this.lookLine(rr, Lr),
-           version: () => this.beamsVersion
+       static _GetBoneOffset(UU) {
+         try {
+           if (!UU.getParent()) return UU.getRestMatrix().getTranslation();
+           return UU.getLocalMatrix().getTranslation()
+         } catch (oU) {
+           return qU.cp.Zero()
```

#### 304. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15499-L15501` → after: `L14175-L14179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14175-L14179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14175-L14179) · [Before (L15499-L15501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15499-L15501)

```diff
-       subscribe(rr) {
-         return this.listeners.add(rr), () => {
-           this.listeners.delete(rr)
+       static _ExportMotionData(UU, oU, yU, qU) {
+         let RU = "";
+         for (let DU = 0; DU < oU; DU++) {
+           const oU = [];
+           this._CollectFrameValues(UU, DU + yU, oU, qU), RU += oU.map((UU => UU.toFixed(6))).join(" ") + "\n"
```

#### 305. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15504-L15505` → after: `L14183-L14196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14183-L14196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14183-L14196) · [Before (L15504-L15505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15504-L15505)

```diff
-       dispose() {
-         this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
+       static _CollectFrameValues(UU, oU, yU, qU) {
+         for (const RU of UU)
+           if (!this._IsEndSite(RU)) {
+             if (RU.hasPositionChannels) {
+               const UU = this._GetPositionAtFrameIndex(RU.positionKeys, oU);
+               yU.push(UU.x, UU.y, UU.z)
+             }
+             if (RU.hasRotationChannels) {
+               const UU = this._GetRotationAtFrameIndex(RU.rotationKeys, oU),
+                 qU = this._QuaternionToEuler(UU);
+               yU.push(qU.z, qU.x, qU.y)
+             }
+             RU.children.length > 0 && this._CollectFrameValues(RU.children, oU, yU, qU)
+           }
```

#### 306. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15507-L15508` → after: `L14198-L14212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14198-L14212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14198-L14212) · [Before (L15507-L15508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15507-L15508)

```diff
-       emit() {
-         for (const rr of this.listeners) rr()
+       static _GetPositionAtFrameIndex(UU, oU) {
+         if (0 === UU.length) return qU.cp.Zero();
+         return UU[Math.max(0, Math.min(oU, UU.length - 1))].value.clone()
+       }
+       static _GetRotationAtFrameIndex(UU, oU) {
+         if (0 === UU.length) return qU.Quaternion.Identity();
+         return UU[Math.max(0, Math.min(oU, UU.length - 1))].value.clone()
+       }
+       static _QuaternionToEuler(UU) {
+         const oU = new qU.Matrix;
+         UU.toRotationMatrix(oU);
+         const yU = oU.m;
+         let DU, VU, kU;
+         const MU = Math.sqrt(yU[0] * yU[0] + yU[1] * yU[1]);
+         return MU > Ny.b ? (DU = Math.atan2(yU[6], yU[10]), VU = Math.atan2(-yU[2], MU), kU = Math.atan2(yU[1], yU[0])) : (DU = Math.atan2(-yU[9], yU[5]), VU = Math.atan2(-yU[2], MU), kU = 0), new qU.cp(RU.Tools.ToDegrees(DU), RU.Tools.ToDegrees(VU), RU.Tools.ToDegrees(kU))
```

#### 307. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15516-L15528` → after: `L14216-L14228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14216-L14228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14216-L14228) · [Before (L15516-L15528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15516-L15528)

```diff
-     function ne(rr, Lr, tr, pr, sr, Kr, Cr) {
-       let br = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
-       const kr = Math.cos(br),
-         Sr = Math.sin(br),
-         Rr = rr.positions.length / 3,
-         {
-           positions: Nr,
-           indices: yr
-         } = ie;
-       for (let qr = 0; qr < Nr.length; qr += 3) {
-         const br = Nr[qr] * sr,
-           Rr = Nr[qr + 2] * Cr;
-         rr.positions.push(Lr + br * kr + Rr * Sr, tr + Nr[qr + 1] * Kr, pr - br * Sr + Rr * kr)
+     function YV(UU) {
+       return "string" === typeof UU?.name
+     }
+     const QV = Symbol("__xml:meta$__"),
+       AV = Symbol("__xml:name$__");
+ 
+     function HV(UU, oU) {
+       Object.prototype.hasOwnProperty.call(UU.metadata, QV) || (UU.metadata[QV] = []), UU.metadata[QV].push(oU)
+     }
+ 
+     function bV(UU) {
+       return (oU, yU) => {
+         oU[AV] = UU
```

#### 308. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15530` → after: `L14230-L14272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14230-L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14230-L14272) · [Before (L15530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15530)

```diff
-       for (const qr of yr) rr.indices.push(Rr + qr)
+     }
+ 
+     function xV() {
+       return (UU, oU) => HV(oU, {
+         kind: "none",
+         prop: String(oU.name),
+         ignore: !0
+       })
+     }
+ 
+     function NV(UU) {
+       return (oU, yU) => HV(yU, {
+         kind: "attr",
+         prop: String(yU.name),
+         ...UU
+       })
+ ... (27 more added lines; see GitHub link above)
```

#### 309. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15534-L15537` → after: `L14276-L14292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14276-L14292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14276-L14292) · [Before (L15534-L15537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15534-L15537)

```diff
-       let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-       return Lr < 1 ? {
-         rgb: rr,
-         alpha: Lr
+       if (YV(UU)) return UU;
+       const oU = (UU ?? "").trim();
+       if (!oU) return {
+         name: ""
+       };
+       const yU = oU.indexOf(":");
+       if (-1 === yU) return {
+         name: oU
+       };
+       if (-1 !== oU.indexOf(":", yU + 1)) return {
+         name: oU
+       };
+       const qU = oU.slice(0, yU),
+         RU = oU.slice(yU + 1);
+       return gV(qU) && gV(RU) ? {
+         ns: qU,
+ ... (1 more added lines; see GitHub link above)
```

#### 310. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15539-L15541` → after: `L14294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14294) · [Before (L15539-L15541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15539-L15541)

```diff
-         rgb: rr,
-         alpha: 1,
-         opaque: !0
+         name: oU
```

#### 311. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15544-L15589` → after: `L14297-L14322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14297-L14322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14297-L14322) · [Before (L15544-L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15544-L15589)

```diff
-     class Te {
-       constructor(rr, Lr) {
-         this.style = rr, this.perSource = Lr, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
-       }
-       setSources(rr) {
-         this.sources = rr, 0 === rr.length && (this.budget = 0)
-       }
-       ON(rr, Lr, tr) {
-         const pr = this.sources.length;
-         if (0 !== pr) {
-           var sr, Kr;
-           this.budget = Math.min(this.budget + (sr = pr, Kr = this.perSource, Math.min(sr * Kr, Vk) * Lr), 2);
-           for (let Lr = 0; Lr < pr && this.budget >= 1; Lr++) {
-             const Lr = this.sources[this.cursor % pr];
-             this.cursor = (this.cursor + 1) % pr;
-             if (!(Math.max(Math.abs(Lr.x - tr[0]), Math.abs(Lr.y - tr[1]), Math.abs(Lr.z - tr[2])) > 32)) return this.puff(rr, Lr), void this.budget--
- ... (30 more removed lines; see GitHub link above)
+ 
+     function IV(UU, oU) {
+       return oU ? `${oU}:${UU}` : UU
+     }
+     const BV = Object.freeze({
+         eps: 1e-6,
+         maxDecimalsCap: 15,
+         trimTrailingZeros: !0,
+         allowScientific: !1,
+         snapNearZero: !0
+       }),
+       jV = Object.freeze({
+         number: BV
+       });
+ 
+     function SV(UU) {
+ ... (10 more added lines; see GitHub link above)
```

#### 312. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15592-L15638` → after: `L14325-L14328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14325-L14328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14325-L14328) · [Before (L15592-L15638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15592-L15638)

```diff
-     const Je = [
-       [1, 0, 0],
-       [-1, 0, 0],
-       [0, 0, 1],
-       [0, 0, -1],
-       [0, 1, 0]
-     ];
-     class We {
-       constructor() {
-         this.green = new Te(Uk.green, Gk), this.pink = new Te(Uk.pink, Qk), this.colliders = [], this.lastMs = 0
-       }
-       setSources(rr) {
-         this.colliders = rr;
-         const Lr = [],
-           tr = [];
-         for (const pr of rr) {
- ... (31 more removed lines; see GitHub link above)
+ 
+     function dV(UU) {
+       return {
+         number: SV(UU?.number)
```

#### 313. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15646-L15696` → after: `L14333-L14347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14333-L14347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14333-L14347) · [Before (L15646-L15696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15646-L15696)

```diff
-         this.store = rr, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new We
-       }
-       onAfterRender(rr) {
-         this.store.version() !== this.builtVersion && this.rebuild(rr);
-         const Lr = performance.now();
-         for (const tr of this.beams) {
-           const pr = 1 + .35 * Math.sin(Lr / 700 * Math.PI * 2 + tr.phase);
-           rr.setGameMesh(tr.mesh, {
-             scale: [tr.alongX ? 1 : pr, pr, tr.alongX ? pr : 1]
-           })
-         }
-         this.glow.onAfterRender(rr)
-       }
-       dispose(rr) {
-         this.clear(rr), this.glow.dispose(), this.builtVersion = -1
-       }
- ... (35 more removed lines; see GitHub link above)
+         if (this.o = UU, this._o = UU.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
+       }
+       toString(UU) {
+         if (!Number.isFinite(UU)) throw new Error(`Cannot format non-finite number: ${UU}`);
+         const oU = this._o,
+           yU = this._clampInt(oU.maxDecimalsCap ?? 15, 0, 20),
+           qU = oU.trimTrailingZeros ?? !0,
+           RU = oU.snapNearZero ?? !0,
+           DU = oU.zeroThreshold ?? oU.eps,
+           VU = 1 / oU.eps;
+         let kU, MU = Math.round(UU * VU) / VU;
+         if (Object.is(MU, -0) && (MU = 0), RU && Math.abs(MU) <= DU && (MU = 0), kU = void 0 !== oU.fixedDecimals ? this._clampInt(oU.fixedDecimals, 0, yU) : this._clampInt(Math.ceil(-Math.log10(oU.eps)), 0, yU), oU.allowScientific, 0 === kU) return String(Math.trunc(MU));
+         let ZU = MU.toFixed(kU);
+         if (qU && void 0 === oU.fixedDecimals && (ZU = ZU.replace(/(\.\d*?[1-9])0+$/, "$1").replace(/\.0+$/, "").replace(/\.$/, "")), /[eE]/.test(ZU)) throw new Error(`Scientific notation not allowed in XML output: ${ZU}`);
+         return ZU
```

#### 314. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15698-L15700` → after: `L14349-L14350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14349-L14350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14349-L14350) · [Before (L15698-L15700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15698-L15700)

```diff
-       clear(rr) {
-         for (const Lr of this.meshes) rr.disposeGameMesh(Lr);
-         this.meshes = [], this.beams = []
+       _clampInt(UU, oU, yU) {
+         return Number.isFinite(UU) ? (UU = Math.trunc(UU), Math.max(oU, Math.min(yU, UU))) : oU
```

#### 315. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15709-L15715` → after: `L14354-L14355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14354-L14355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14354-L14355) · [Before (L15709-L15715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15709-L15715)

```diff
-     function me(rr, Lr, tr, pr) {
-       let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
-         Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
-       const Cr = sr / 2,
-         br = sr + Kr;
-       for (const kr of [-Cr, Cr])
-         for (const sr of [-Cr, Cr]) ne(rr, Lr, tr + kr, pr + sr, br, Kr, Kr), ne(rr, Lr + kr, tr, pr + sr, Kr, br, Kr), ne(rr, Lr + kr, tr + sr, pr, Kr, Kr, br)
+     function XV(UU) {
+       return UU instanceof Date
```

#### 316. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15719` → after: `L14359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14359) · [Before (L15719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15719)

```diff
-       return Lr => rr.isBlockInLoadedChunk(Lr[0], Lr[1], Lr[2]) && 0 === rr.getBlockId(Lr[0], Lr[1], Lr[2])
+       return "string" === typeof UU
```

#### 317. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15723-L15731` → after: `L14363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14363) · [Before (L15723-L15731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15723-L15731)

```diff
-       return rr.map((rr => {
-         let {
-           free: Lr,
-           blocked: tr,
-           gaps: pr,
-           supports: sr
-         } = rr;
-         return `${Lr.join(";")}|${tr.join(";")}|${pr.join(";")}|${sr.join(";")}`
-       })).join("/")
+       return "string" === typeof UU || "number" === typeof UU || "boolean" === typeof UU || "bigint" === typeof UU || XV(UU)
```

#### 318. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15734-L15743` → after: `L14366-L14367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14366-L14367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14366-L14367) · [Before (L15734-L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15734-L15743)

```diff
-     function Ve(rr, Lr, tr) {
-       let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
-         sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
-       const Kr = Lr[0],
-         Cr = {
-           positions: [],
-           indices: []
-         };
-       for (const [br, kr, Sr] of Lr) me(Cr, br - Kr[0] + .5, kr - Kr[1] + .5, Sr - Kr[2] + .5, pr, sr);
-       return rr.createGameMesh(Cr, tr, Kr)
+     function cV(UU) {
+       return "number" === typeof UU || "boolean" === typeof UU || "bigint" === typeof UU || XV(UU)
```

#### 319. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15746-L15747` → after: `L14370-L14371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14370-L14371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14370-L14371) · [Before (L15746-L15747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15746-L15747)

```diff
-       constructor(rr) {
-         this.store = rr, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
+       constructor(UU, oU) {
+         this._ns = new Map, this._prefixCount = 0, this._builder = UU, this._format = dV(oU), this._nFmt = new uV(this._format)
```

#### 320. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15749-L15760` → after: `L14373-L14376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14373-L14376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14373-L14376) · [Before (L15749-L15760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15749-L15760)

```diff
-       onAfterRender(rr, Lr, tr) {
-         var pr;
-         const sr = null === (pr = rr.csr(Lr)) || void 0 === pr ? void 0 : pr.name;
-         if (sr !== Sp && sr !== kp) return void("" !== this.shownKey && this.show(rr, "", []));
-         const Kr = performance.now();
-         if (Kr - this.lastCheckMs >= 200 && (this.lastCheckMs = Kr, sr === Sp ? this.check(rr, tr) : this.preview(rr, tr)), this.pulses.length > 0) {
-           const Lr = 1 + .12 * Math.sin(Kr / 1e3 * 1.25 * Math.PI * 2),
-             tr = [Lr, Lr, Lr];
-           for (const pr of this.pulses) rr.setGameMesh(pr, {
-             scale: tr
-           })
-         }
+       withNamespace() {
+         for (var UU = arguments.length, oU = new Array(UU), yU = 0; yU < UU; yU++) oU[yU] = arguments[yU];
+         for (const qU of oU) this._assignNamespace(qU);
+         return this
```

#### 321. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15762-L15763` → after: `L14378-L14384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14378-L14384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14378-L14384) · [Before (L15762-L15763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15762-L15763)

```diff
-       dispose(rr) {
-         this.clear(rr), this.shownKey = ""
+       serialize(UU, oU) {
+         if (!(oU = oU ?? tV(UU))) throw new Error("can not find name for given object");
+         const yU = LV(oU);
+         yU.ns && this._assignNamespace(yU.ns, "xmlns"), this._gatherNamespaces(UU, new WeakSet);
+         const qU = this._builder.ele(null, yU.name);
+         for (const [RU, DU] of Array.from(this._ns.entries())) qU.att("xmlns", DU, RU);
+         this._writeObjectContent(qU, UU, (new WeakSet).add(UU)), this._builder.end()
```

#### 322. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15765-L15772` → after: `L14386-L14390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14386-L14390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14386-L14390) · [Before (L15765-L15772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15765-L15772)

```diff
-       check(rr, Lr) {
-         const tr = Ge(rr),
-           pr = [];
-         for (const {
-             entry: Kr
-           }
-           of this.store.colliders()) {
-           Kr.focus.every(((rr, tr) => Math.abs(rr + .5 - Lr[tr]) <= bp.GHOST_REACH)) && pr.push(hk(Kr, tr))
+       _writeObject(UU, oU, yU) {
+         if (yU.has(oU)) return;
+         if (yU.add(oU), Array.isArray(oU)) {
+           for (const qU of oU) cV(qU) || (EV(qU) ? this._builder.text(qU) : this._writeObject(UU, qU, yU));
+           return
```

#### 323. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15775-L15797` → after: `L14393-L14438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14393-L14438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14393-L14438) · [Before (L15775-L15797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15775-L15797)

```diff
-         sr !== this.shownKey && this.show(rr, sr, pr)
-       }
-       preview(rr, Lr) {
-         const tr = rr.getTargetedBlock(),
-           pr = tr ? [tr.He[0], tr.He[1], tr.He[2]] : null,
-           sr = null !== pr && pr.every(((rr, tr) => Math.abs(rr + .5 - Lr[tr]) <= 8)),
-           Kr = this.store.site(),
-           Cr = sr && Kr ? function(rr, Lr, tr) {
-             const pr = ap(rr);
-             if (!pr.every(Lr)) return null;
-             const sr = xp(rr, tr);
-             return {
-               column: pr,
-               spots: hk({
-                 focus: pr[1],
-                 lasers: [!1, !1, !1, !1],
- ... (7 more removed lines; see GitHub link above)
+         if (!qU) return;
+         const RU = LV(qU),
+           DU = this._getPrefix(RU),
+           VU = IV(RU.name, DU);
+         UU.ele(null, VU), this._writeObjectContent(UU, oU, yU), this._builder.end()
+       }
+       _getPrefix(UU) {
+         if (UU.ns) {
+           const oU = this._ns.get(UU.ns.toLowerCase());
+           if ("xmlns" !== oU) return oU
+         }
+       }
+       _writeObjectContent(UU, oU, yU) {
+         const qU = vV(oU) ?? [],
+           RU = new Map;
+         for (const VU of qU) {
+ ... (30 more added lines; see GitHub link above)
```

#### 324. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15799-L15823` → after: `L14440-L14464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14440-L14464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14440-L14464) · [Before (L15799-L15823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15799-L15823)

```diff
-           }(pr, Ge(rr), Kr) : null,
-           br = Cr ? [Cr.spots] : [],
-           kr = Cr ? `preview ${pr.join(",")}|${Cr.fits}|${Qe(br)}` : "";
-         var Sr, Rr;
-         kr !== this.shownKey && this.show(rr, kr, br, null !== (Sr = null === Cr || void 0 === Cr ? void 0 : Cr.column) && void 0 !== Sr ? Sr : [], null === (Rr = null === Cr || void 0 === Cr ? void 0 : Cr.fits) || void 0 === Rr || Rr)
-       }
-       show(rr, Lr, tr) {
-         let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
-           sr = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-         this.clear(rr), this.shownKey = Lr, pr.length > 0 && this.meshes.push(Ve(rr, pr, De(sr ? Me : Xe)));
-         for (const {
-             free: Kr,
-             blocked: Cr,
-             gaps: br,
-             supports: kr
-           }
- ... (9 more removed lines; see GitHub link above)
+           } else cV(qU) || (EV(qU) ? this._builder.text(qU) : this._writeObject(UU, qU, yU))
+         }
+       }
+       _gatherNamespaces(UU, oU) {
+         if (oU.has(UU)) return;
+         if (oU.add(UU), Array.isArray(UU)) {
+           for (const yU of UU) WV(yU) || this._gatherNamespaces(yU, oU);
+           return
+         }
+         const yU = tV(UU);
+         yU && this._assignNamespace(yU);
+         const qU = vV(UU) ?? [],
+           RU = new Map;
+         for (const VU of qU) {
+           const UU = RU.get(VU.prop) ?? [];
+           UU.push(VU), RU.set(VU.prop, UU)
+ ... (9 more added lines; see GitHub link above)
```

#### 325. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15825` → after: `L14466-L14477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14466-L14477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14466-L14477) · [Before (L15825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15825)

```diff
-           Cr.length > 0 && this.meshes.push(Ve(rr, Cr, De(Ie))), br.length > 0 && this.meshes.push(Ve(rr, br, De(Xe), 1.06, .07)), kr.length > 0 && this.meshes.push(Ve(rr, kr, De(he)))
+           DU.push(oU)
+         }
+         for (const VU of DU) WV(VU) || this._gatherNamespaces(VU, oU)
+       }
+       _assignNamespace(UU, oU) {
+         const yU = LV(UU);
+         if (yU?.ns) {
+           const UU = yU.ns.toLowerCase();
+           this._ns.get(UU) || this._ns.set(UU, oU ?? this._buildNsPrefix(UU))
+         } else if ("xmlns" === oU) {
+           const UU = yU.name.toLowerCase();
+           this._ns.get(UU) || this._ns.set(UU, oU ?? this._buildNsPrefix(UU))
```

#### 326. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15828-L15830` → after: `L14480-L14490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14480-L14490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14480-L14490) · [Before (L15828-L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15828-L15830)

```diff
-       clear(rr) {
-         for (const Lr of this.meshes) rr.disposeGameMesh(Lr);
-         this.meshes = [], this.pulses = []
+       _buildNsPrefix(UU) {
+         let oU, yU = !1;
+         do {
+           oU = "ns" + this._prefixCount++;
+           for (const UU of Array.from(this._ns.values()))
+             if (UU === oU) {
+               yU = !0;
+               break
+             }
+         } while (yU);
+         return oU
```

#### 327. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15834-L15895` → after: `L14500-L14523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14500-L14523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14500-L14523) · [Before (L15834-L15895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15834-L15895)

```diff
-       constructor() {
-         this.stored = new Map, this.QS = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
-       }
-       apply(rr) {
-         if (!rr.baf2TermOpen) return !1;
-         rr.baf2TermReset && (this.stored.clear(), this.pending = []);
-         for (const [Lr, tr] of rr.baf2TermItems) tr > 0 ? this.stored.set(Lr, tr) : this.stored.delete(Lr);
-         if (rr.baf2TermHeld && (this.QS = new Map(rr.baf2TermHeld)), this.pending = this.pending.filter((Lr => Lr.seq > rr.baf2TermAcked)), this.silos = rr.baf2TermSilos, this.readOnly = rr.baf2TermReadOnly, this.pocket = !0 === rr.baf2TermPocket, rr.baf2TermReset) this.resort();
-         else {
-           const rr = new Set(this.order);
-           for (const Lr of this.stored.keys()) rr.has(Lr) || this.order.push(Lr)
-         }
-         return this.changed(), !0
-       }
-       resort() {
-         this.order = [...this.stored.keys()].sort(((rr, Lr) => this.amount(Lr) - this.amount(rr) || rr.localeCompare(Lr))), this.changed()
- ... (46 more removed lines; see GitHub link above)
+       constructor(UU) {
+         this._ctxStack = [], this._d = 0, this._w = UU
+       }
+       dec(UU, oU, yU) {
+         return this._w.write(fV.Dec), this._writeAttStr(fV.VersionKeyword, UU), oU && this._writeAttStr(fV.EncodingKeyword, oU), void 0 !== yU && this._writeAttStr(fV.StandaloneKeyword, yU ? "yes" : "no"), this._w.write(fV.Question, fV.CloseTag), this
+       }
+       att(UU, oU, yU) {
+         const qU = this._peekContext();
+         if (!qU) throw new Error("att() without open element");
+         if (qU.closed) throw new Error(`att() after start tag closed for <${qU.name}>`);
+         if (this._isXmlnsDecl(UU, oU)) {
+           if (oU === fV.Xmlns) qU.defaultNs = yU, this._registerNamespace(qU, "", yU), this._writeAttStr(fV.Xmlns, yU);
+           else if (UU) this._registerNamespace(qU, oU, yU), this._writeAttStr(`${UU}:${oU}`, yU);
+           else {
+             const UU = oU.slice(6);
+             this._registerNamespace(qU, UU, yU), this._writeAttStr(oU, yU)
+ ... (8 more added lines; see GitHub link above)
```

#### 328. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15897-L15898` → after: `L14525-L14532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14525-L14532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14525-L14532) · [Before (L15897-L15898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15897-L15898)

```diff
-       recent() {
-         return this.recents.filter((rr => this.amount(rr) > 0))
+       ele(UU, oU) {
+         const yU = this._peekContext();
+         yU && this._closeOpenTagIfNeeded(yU);
+         let qU = oU;
+         if (UU) {
+           qU = `${this._lookupPrefix(UU)??UU}:${oU}`
+         }
+         return this._pushContext(qU, ++this._d), this._w.write(fV.OpenTag, qU), this
```

#### 329. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15900-L15901` → after: `L14534-L14537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14534-L14537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14534-L14537) · [Before (L15900-L15901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15900-L15901)

```diff
-       siloCount() {
-         return this.silos
+       text(UU) {
+         const oU = this._peekContext();
+         if (!oU) throw new Error("text() without open element");
+         return this._closeOpenTagIfNeeded(oU), oU.lastToken = Uk.Text, this._w.write(this._escText(UU)), this
```

#### 330. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15903-L15904` → after: `L14539-L14541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14539-L14541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14539-L14541) · [Before (L15903-L15904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15903-L15904)

```diff
-       isReadOnly() {
-         return this.readOnly
+       end() {
+         const UU = this._popContext();
+         return UU && (this._d--, UU.closed ? this._w.write(fV.OpenTag, fV.Slash, UU.name, fV.CloseTag) : this._w.write(fV.Slash, fV.CloseTag)), this
```

#### 331. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15906-L15907` → after: `L14543-L14545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14543-L14545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14543-L14545) · [Before (L15906-L15907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15906-L15907)

```diff
-       isPocket() {
-         return this.pocket
+       _pushContext(UU, oU) {
+         const yU = new yk.Context(UU, oU);
+         return this._ctxStack.push(yU), yU
```

#### 332. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15909-L15912` → after: `L14547-L14548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14547-L14548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14547-L14548) · [Before (L15909-L15912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15909-L15912)

```diff
-       subscribe(rr) {
-         return this.listeners.add(rr), () => {
-           this.listeners.delete(rr)
-         }
+       _popContext() {
+         return this._ctxStack.pop()
```

#### 333. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15914-L15916` → after: `L14550-L14551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14550-L14551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14550-L14551) · [Before (L15914-L15916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15914-L15916)

```diff
-       changed() {
-         this.version++;
-         for (const rr of this.listeners) rr()
+       _peekContext() {
+         return this._ctxStack[this._ctxStack.length - 1]
```

#### 334. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15918-L15948` → after: `L14553-L14554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14553-L14554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14553-L14554) · [Before (L15918-L15948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15918-L15948)

```diff
-     }
-     var rZ = tr(40676);
-     const LZ = {
-       isBlock: rr => void 0 !== Fr.i[rr],
-       harvestType: rr => {
-         var Lr;
-         return null === (Lr = Fr.i[rr]) || void 0 === Lr ? void 0 : Lr.harvestType
-       },
-       harvestLevel: rr => {
-         var Lr;
-         return null === (Lr = Fr.i[rr]) || void 0 === Lr ? void 0 : Lr.harvestLevel
-       },
-       dropsNothing: rr => {
-         var Lr;
-         return null === (null === (Lr = Fr.i[rr]) || void 0 === Lr ? void 0 : Lr.drops)
-       },
- ... (15 more removed lines; see GitHub link above)
+       get _contextDepth() {
+         return this._ctxStack.length
```

#### 335. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L15950-L16024` → after: `L14556-L14557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14556-L14557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14556-L14557) · [Before (L15950-L16024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L15950-L16024)

```diff
-     };
- 
-     function tZ(rr, Lr, tr) {
-       return function(rr, Lr, tr, pr) {
-         var sr, Kr;
-         const Cr = Lr.split("|")[0],
-           br = rr.isBlock(Lr) ? Lr : rr.isBlock(Cr) ? Cr : null;
-         if (null === br || "rock" !== rr.harvestType(br) || rr.dropsNothing(br) && !Pp.has(Cr)) return null;
-         const kr = tr && "rock" === rr.harvests(tr) ? null !== (sr = rr.level(tr)) && void 0 !== sr ? sr : 0 : null,
-           Sr = null !== (Kr = null !== pr && void 0 !== pr ? pr : rr.harvestLevel(br)) && void 0 !== Kr ? Kr : 0;
-         return (null !== kr ? Sr <= kr : 0 === rr.harvestLevel(br)) ? null : Ep(rr, Sr)
-       }(LZ, rr, Lr, tr)
-     }
- 
-     function pZ(rr, Lr) {
-       return function(rr, Lr, tr) {
- ... (59 more removed lines; see GitHub link above)
+       _writeAttStr(UU, oU) {
+         this._w.write(fV.Space, UU, fV.Equal, fV.Quote, this._escAttr(oU), fV.Quote)
```

#### 336. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16026-L16135` → after: `L14559-L14566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14559-L14566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14559-L14566) · [Before (L16026-L16135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16026-L16135)

```diff
-       onAfterRender(rr, Lr, tr) {
-         var pr, sr, Kr;
-         let Cr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-         const br = null !== (pr = null === (sr = rr.csr(Lr)) || void 0 === sr ? void 0 : sr.name) && void 0 !== pr ? pr : null,
-           kr = rr.isPlayerCrouching(Lr),
-           Sr = 0 === tr ? null : this.resolve(rr, tr),
-           Rr = null !== Sr && null !== Cr && NZ.has(Sr.rootName) && function(rr, Lr) {
-             return yZ.some((tr => {
-               let [pr, sr] = tr;
-               const Kr = rr.getBlockId(Lr[0] + pr, Lr[1], Lr[2] + sr);
-               return 0 !== Kr && "Express Belt" === rr.getMetaInfo(Kr).rootName
-             }))
-           }(rr, Cr),
-           Nr = this.updatePlan(0 === tr ? null : Cr),
-           yr = this.tierOf(),
-           qr = null === Cr ? null : (0, rZ.f)(tr),
- ... (94 more removed lines; see GitHub link above)
+       _lookupPrefix(UU) {
+         let oU = this._ctxStack.length - 1;
+         if (oU >= 0)
+           do {
+             const yU = this._ctxStack[oU--],
+               qU = yU.ns2prefix?.get(UU);
+             if (qU) return qU
+           } while (oU >= 0)
```

#### 337. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16137-L16138` → after: `L14568-L14569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14568-L14569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14568-L14569) · [Before (L16137-L16138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16137-L16138)

```diff
-       get() {
-         return this.snapshot
+       _escText(UU) {
+         return UU.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
```

#### 338. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L16140-L16143` → after: `L14571-L14572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R14571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L14571-L14572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/288.js#L14571-L14572) · [Before (L16140-L16143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/288.js#L16140-L16143)

```diff
-       subscribe(rr) {
-         return this.listeners.add(rr), () => {
-           this.listeners.delete(rr)
-         }
+       _escAttr(UU) {
+         return this._escText(UU).replace(/"/g, "&quot;").replace(/'/g, "&apos;")
```
