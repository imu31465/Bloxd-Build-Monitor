# Changed — Bundle Modifications Report (Part 018 / 073)

- **Updated at**: `2026-12-01T00:58 JST`
- **Part**: `18 / 73` (**290** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 017](part-017.md) · [Part 019 →](part-019.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/302.js` (rsoc6a.fa9d956b → u1vbvt.471173eb · continued)

- **File**: `bundles/bloxd.io/chunks/js/302.js` (106 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a)

#### 91. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10608-L10672` → after: `L1517-L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1517-L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1517-L1607) · [Before (L10608-L10672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L10608-L10672)

```diff
-           of fX) this.attachDocumentToIframe(AX, oX), this.newDocumentQueue = this.newDocumentQueue.filter((XX => XX !== AX));
-         aX.forEach((XX => ii(XX)))
-       }
-       collectIframeAndAttachDocument(XX, RX) {
-         if (uA(RX, this.mirror)) {
-           const CX = this.newDocumentQueue.find((XX => XX.parentId === this.mirror.getId(RX)));
-           CX && XX.push({
-             mutationInQueue: CX,
-             builtNode: RX
-           })
-         }
-       }
-       waitForStylesheetLoad() {
-         var XX;
-         const RX = null == (XX = this.iframe.contentDocument) ? void 0 : XX.head;
-         if (RX) {
- ... (49 more removed lines; see GitHub link above)
+           get useAutoRotationBehavior() {
+             return null != this._autoRotationBehavior
+           }
+           set useAutoRotationBehavior(CC) {
+             CC !== this.useAutoRotationBehavior && (CC ? (this._autoRotationBehavior = new kC, this.addBehavior(this._autoRotationBehavior)) : this._autoRotationBehavior && (this.removeBehavior(this._autoRotationBehavior), this._autoRotationBehavior = null))
+           }
+           constructor(CC, DC, lC, aC, KC, LC) {
+             var vC;
+             let bC = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
+             super(CC, AC.k.Zero(), LC, bC), vC = this, this.alpha = ((0, oC.k)(this, GC), (0, oC.k)(this, gC, void 0)), this.beta = ((0, oC.k)(this, zC), (0, oC.k)(this, YC, void 0)), this.radius = ((0, oC.k)(this, NC), (0, oC.k)(this, pC, void 0)), this.overrideCloneAlphaBetaRad … [truncated]
+               let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+               lC ? (vC.setPosition(DC), vC.Mh && vC.Mh(lC)) : vC._previousPosition.mF(vC._position);
+               const oC = Math.cos(vC.alpha),
+                 aC = Math.sin(vC.alpha),
+                 PC = Math.cos(vC.beta);
+               let AC = Math.sin(vC.beta);
+ ... (75 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10686-L10698` → after: `L1610-L1722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1610-L1722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1610-L1722) · [Before (L10686-L10698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L10686-L10698)

```diff
-         }
-       }
-       applyIncremental(XX, RX) {
-         var CX, fX, aX;
-         const {
-           data: nX
-         } = XX;
-         switch (nX.source) {
-           case xA.Mutation:
-             try {
-               this.applyMutation(nX, RX)
-             } catch (AX) {
-               this.warn(`Exception in mutation ${AX.message||AX}`, nX)
+           _checkInputs() {
+             if (this._collisionTriggered) return;
+             this.inputs.checkInputs();
+             let CC = !1;
+             this.movement.computeCurrentFrameDeltas();
+             const DC = this.movement.rotationDeltaCurrentFrame,
+               lC = this.movement.zoomDeltaCurrentFrame,
+               oC = this.movement.panDeltaCurrentFrame;
+             if (0 === DC.x && 0 === DC.y && 0 === lC && 0 === oC.x && 0 === oC.y || (CC = !0, 0 === DC.x && 0 === DC.y && 0 === lC || this._applyRotationAndZoomDelta(DC.x, DC.y, lC), 0 === oC.x && 0 === oC.y || this._applyPanDelta(oC.x, oC.y)), 0 === this._inertialAlphaOffset &&  … [truncated]
+               this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
+               const DC = this._panningEpsilon;
+               Math.abs(this.inertialPanningX) < DC && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < DC && (this.inertialPanningY = 0), CC = !0
+             }
+             if (CC) this.stopInterpolation();
+             else if (this._isInterpolating) {
+               let CC = !1;
+ ... (97 more added lines; see GitHub link above)
```

#### 93. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10700-L10756` → after: `L1724-L1734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1724-L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1724-L1734) · [Before (L10700-L10756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L10700-L10756)

```diff
-             break;
-           case xA.Drag:
-           case xA.TouchMove:
-           case xA.MouseMove:
-             if (RX) {
-               const XX = nX.positions[nX.positions.length - 1];
-               this.mousePos = {
-                 x: XX.x,
-                 y: XX.y,
-                 id: XX.id,
-                 debugData: nX
-               }
-             } else nX.positions.forEach((CX => {
-               const fX = {
-                 doAction: () => {
-                   this.moveAndHover(CX.x, CX.y, CX.id, RX, nX)
- ... (41 more removed lines; see GitHub link above)
+             this.Sc = vC.b.Center(DC), oC || (this.maxZ = 2 * lC)
+           }
+           createRigCamera(DC, lC) {
+             let oC = 0;
+             switch (this.cameraRigMode) {
+               case XC.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
+               case XC.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
+               case XC.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
+               case XC.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
+               case XC.d.RIG_MODE_VR:
+                 oC = this._cameraRigParams.stereoHalfAngle * (0 === lC ? 1 : -1);
```

#### 94. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10758-L10759` → after: `L1736-L1751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1736-L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1736-L1751) · [Before (L10758-L10759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L10758-L10759)

```diff
-               case yA.TouchCancel:
-                 RX ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
+               case XC.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
+                 oC = this._cameraRigParams.stereoHalfAngle * (0 === lC ? -1 : 1)
+             }
+             const aC = new CC(DC, this.alpha + oC, this.beta, this.radius, this.Sc, this.YV());
+             return aC._cameraRigParams = {}, aC.isRigCamera = !0, aC.rigParent = this, aC.upVector = this.upVector, aC.mode = this.mode, aC.orthoLeft = this.orthoLeft, aC.orthoRight = this.orthoRight, aC.orthoBottom = this.orthoBottom, aC.orthoTop = this.orthoTop, aC
+           }
+           _updateRigCameras() {
+             const CC = this._rigCameras[0],
+               DC = this._rigCameras[1];
+             switch (CC.beta = DC.beta = this.beta, this.cameraRigMode) {
+               case XC.d.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
+               case XC.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
+               case XC.d.RIG_MODE_STEREOSCOPIC_OVERUNDER:
+               case XC.d.RIG_MODE_STEREOSCOPIC_INTERLACED:
+               case XC.d.RIG_MODE_VR:
+                 CC.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle, DC.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle;
```

#### 95. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10761-L10764` → after: `L1753-L2165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L1753-L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L1753-L2165) · [Before (L10761-L10764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L10761-L10764)

```diff
-               default:
-                 CX.dispatchEvent(XX)
-             }
-             break
+               case XC.d.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
+                 CC.alpha = this.alpha + this._cameraRigParams.stereoHalfAngle, DC.alpha = this.alpha - this._cameraRigParams.stereoHalfAngle
+             }
+             super._updateRigCameras()
+           }
+           _calculateLowerRadiusFromModelBoundingSphere(CC, DC) {
+             let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+             const oC = AC.k.Distance(CC, DC),
+               aC = this.YV().eQ().getAspectRatio(this),
+               PC = Math.tan(this.fov / 2),
+               KC = PC * aC,
+               LC = .5 * oC * lC,
+               vC = LC * Math.sqrt(1 + 1 / (KC * KC)),
+               bC = LC * Math.sqrt(1 + 1 / (PC * PC));
+             return Math.max(vC, bC)
+           }
+ ... (397 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10766-L10804` → after: `L2167-L2168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2167-L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L2167-L2168) · [Before (L10766-L10804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L10766-L10804)

```diff
-           case xA.Scroll:
-             if (-1 === nX.id) break;
-             if (this.usingVirtualDom) {
-               const XX = this.virtualDom.mirror.CfX(nX.id);
-               if (!XX) return this.debugNodeNotFound(nX, nX.id);
-               XX.scrollData = nX;
-               break
-             }
-             this.applyScroll(nX, RX);
-             break;
-           case xA.ViewportResize:
-             this.emitter.emit(KA.Resize, {
-               width: nX.width,
-               height: nX.height
-             });
-             break;
- ... (23 more removed lines; see GitHub link above)
+           _buildUniformLayout() {
+             this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniform … [truncated]
```

#### 97. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10806-L10858` → after: `L2170-L2171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2170-L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L2170-L2171) · [Before (L10806-L10858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L10806-L10858)

```diff
-           case xA.StyleSheetRule:
-           case xA.StyleDeclaration:
-             this.usingVirtualDom ? nX.styleId ? this.constructedStyleMutations.push(nX) : nX.id && (null == (fX = this.virtualDom.mirror.CfX(nX.id)) || fX.rules.push(nX)) : this.applyStyleSheetMutation(nX);
-             break;
-           case xA.CanvasMutation:
-             if (!this.config.UNSAFE_replayCanvas) return;
-             if (this.usingVirtualDom) {
-               const RX = this.virtualDom.mirror.CfX(nX.id);
-               if (!RX) return this.debugNodeNotFound(nX, nX.id);
-               RX.canvasMutations.push({
-                 event: XX,
-                 mutation: nX
-               })
-             } else {
-               const RX = this.mirror.CfX(nX.id);
-               if (!RX) return this.debugNodeNotFound(nX, nX.id);
- ... (37 more removed lines; see GitHub link above)
+           getClassName() {
+             return "HemisphericLight"
```

#### 98. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10860-L10871` → after: `L2173-L2174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2173-L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L2173-L2174) · [Before (L10860-L10871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L10860-L10871)

```diff
-         const CX = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
-         XX.removes = XX.removes.filter((RX => !!CX.CfX(RX.id) || (this.warnNodeNotFound(XX, RX.id), !1))), XX.removes.forEach((RX => {
-           var fX;
-           const aX = CX.CfX(RX.id);
-           if (!aX) return;
-           let nX = CX.CfX(RX.parentId);
-           if (!nX) return this.warnNodeNotFound(XX, RX.parentId);
-           if (RX.isShadow && zA(nX) && (nX = nX.shadowRoot), CX.removeNodeFromMap(aX), nX) try {
-             nX.removeChild(aX), this.usingVirtualDom && "#text" === aX.nodeName && "STYLE" === nX.nodeName && (null == (fX = nX.rules) ? void 0 : fX.length) > 0 && (nX.rules = [])
-           } catch (oX) {
-             if (!(oX instanceof DOMException)) throw oX;
-             this.warn("parent could not remove child in mutation", nX, aX, XX)
+           setDirectionToTarget(CC) {
+             return this.direction = PC.k.Normalize(CC.subtract(PC.k.Zero())), this.direction
```

#### 99. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10873-L10941` → after: `L2176-L2177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2176-L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L2176-L2177) · [Before (L10873-L10941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L10873-L10941)

```diff
-         }));
-         const fX = {
-             ...this.legacy_missingNodeRetryMap
-           },
-           aX = [],
-           nX = XX => {
-             var RX, nX;
-             if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
-             let AX = CX.CfX(XX.parentId);
-             if (!AX) return XX.node.type === qA.Document ? this.newDocumentQueue.push(XX) : aX.push(XX);
-             XX.node.isShadow && (zA(AX) || AX.attachShadow({
-               mode: "open"
-             }), AX = AX.shadowRoot);
-             let oX = null,
-               iX = null;
-             if (XX.previousId && (oX = CX.CfX(XX.previousId)), XX.nextId && (iX = CX.CfX(XX.nextId)), (XX => {
- ... (53 more removed lines; see GitHub link above)
+           getShadowGenerator() {
+             return null
```

#### 100. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10943-L10946` → after: `L2179-L2181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2179-L2181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L2179-L2181) · [Before (L10943-L10946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L10943-L10946)

```diff
-           for (const RX of XX) {
-             CX.CfX(RX.value.parentId) ? TA(RX, (XX => {
-               nX(XX)
-             })) : this.debug("Drop resolve tree since there is no parent for the root node.", RX)
+           transferToEffect(CC, DC) {
+             const lC = PC.k.Normalize(this.direction);
+             return this._uniformBuffer.updateFloat4("vLightData", lC.x, lC.y, lC.z, 0, DC), this._uniformBuffer.updateColor3("vLightGround", this.groundColor.scale(this.intensity), DC), this
```

#### 101. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10948-L10954` → after: `L2183-L2185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2183-L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L2183-L2185) · [Before (L10948-L10954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L10948-L10954)

```diff
-         }
-         Object.keys(fX).length && Object.assign(this.legacy_missingNodeRetryMap, fX), JA(XX.texts).forEach((RX => {
-           var fX;
-           const aX = CX.CfX(RX.id);
-           if (!aX) {
-             if (XX.removes.find((XX => XX.id === RX.id))) return;
-             return this.warnNodeNotFound(XX, RX.id)
+           transferToNodeMaterialEffect(CC, DC) {
+             const lC = PC.k.Normalize(this.direction);
+             return CC.setFloat3(DC, lC.x, lC.y, lC.z), this
```

#### 102. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10956-L10959` → after: `L2187-L2188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2187-L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L2187-L2188) · [Before (L10956-L10959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L10956-L10959)

```diff
-           const nX = aX.parentElement;
-           if (RX.value && nX && "STYLE" === nX.tagName ? aX.textContent = gC(RX.value, this.cache) : aX.textContent = RX.value, this.usingVirtualDom) {
-             const XX = aX.parentNode;
-             (null == (fX = null == XX ? void 0 : XX.rules) ? void 0 : fX.length) > 0 && (XX.rules = [])
+           computeWorldMatrix() {
+             return this._worldMatrix || (this._worldMatrix = PC.d.Identity()), this._worldMatrix
```

#### 103. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10961-L10966` → after: `L2190-L2191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2190-L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L2190-L2191) · [Before (L10961-L10966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L10961-L10966)

```diff
-         })), XX.attributes.forEach((RX => {
-           var fX;
-           const aX = CX.CfX(RX.id);
-           if (!aX) {
-             if (XX.removes.find((XX => XX.id === RX.id))) return;
-             return this.warnNodeNotFound(XX, RX.id)
+           getTypeID() {
+             return KC.e.LIGHTTYPEID_HEMISPHERICLIGHT
```

#### 104. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L10968-L11070` → after: `L2193-L2207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2193-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L2193-L2207) · [Before (L10968-L11070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L10968-L11070)

```diff
-           for (const XX in RX.attributes)
-             if ("string" === typeof XX) {
-               const AX = RX.attributes[XX];
-               if (null === AX) aX.removeAttribute(XX), "open" === XX && Li(aX, RX);
-               else if ("string" === typeof AX) try {
-                 if ("_cssText" === XX && ("LINK" === aX.nodeName || "STYLE" === aX.nodeName)) try {
-                   const XX = CX.getMeta(aX),
-                     fX = ff({
-                       ...XX,
-                       attributes: {
-                         ...XX.attributes,
-                         ...RX.attributes
-                       }
-                     }, {
-                       doc: aX.ownerDocument,
-                       mirror: CX,
- ... (87 more removed lines; see GitHub link above)
+           prepareLightSpecificDefines(CC, DC) {
+             CC["HEMILIGHT" + DC] = !0
+           }
+         }, (() => {
+           const PC = "function" === typeof Symbol && Symbol.metadata ? Object.create(LC[Symbol.metadata] ?? null) : void 0;
+           DC = [(0, aC.l)()], lC = [(0, aC.F)()], (0, oC.g)(null, null, DC, {
+             kind: "field",
+             name: "groundColor",
+             static: !1,
+             private: !1,
+             access: {
+               has: CC => "groundColor" in CC,
+               get: CC => CC.groundColor,
+               set: (CC, DC) => {
+                 CC.groundColor = DC
```

#### 105. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L11072-L11100` → after: `L2209-L2220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2209-L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L2209-L2220) · [Before (L11072-L11100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L11072-L11100)

```diff
-             }));
-           RX.forEach((XX => XX.removeAllRanges())), CX.forEach((XX => {
-             var RX;
-             return XX && (null == (RX = XX.selection) ? void 0 : RX.addRange(XX.range))
-           }))
-         } catch (RX) {}
-       }
-       applyStyleSheetMutation(XX) {
-         var RX;
-         let CX = null;
-         XX.styleId ? CX = this.styleMirror.getStyle(XX.styleId) : XX.id && (CX = (null == (RX = this.mirror.CfX(XX.id)) ? void 0 : RX.sheet) || null), CX && (XX.source === xA.StyleSheetRule ? this.applyStyleSheetRule(XX, CX) : XX.source === xA.StyleDeclaration && this.applyStyleD … [truncated]
-       }
-       applyStyleSheetRule(XX, RX) {
-         var CX, fX, aX, nX;
-         if (null == (CX = XX.adds) || CX.forEach((XX => {
-             let {
- ... (13 more removed lines; see GitHub link above)
+             },
+             metadata: PC
+           }, vC, bC), (0, oC.g)(null, null, lC, {
+             kind: "field",
+             name: "direction",
+             static: !1,
+             private: !1,
+             access: {
+               has: CC => "direction" in CC,
+               get: CC => CC.direction,
+               set: (CC, DC) => {
+                 CC.direction = DC
```

#### 106. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L11102-L11240` → after: `L2222-L2235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR2222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L2222-L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/302.js#L2222-L2235) · [Before (L11102-L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/302.js#L11102-L11240)

```diff
-             } catch (aX) {}
-           })), null == (fX = XX.removes) || fX.forEach((XX => {
-             let {
-               index: CX
-             } = XX;
-             try {
-               if (Array.isArray(CX)) {
-                 const {
-                   positions: XX,
-                   index: fX
-                 } = ZA(CX), aX = WA(RX.cssRules, XX);
-                 null == aX || aX.deleteRule(fX || 0)
-               } else null == RX || RX.deleteRule(CX)
-             } catch (fX) {}
-           })), "string" === typeof XX.replace) try {
-           null == (aX = RX.replace) || aX.call(RX, XX.replace)
- ... (123 more removed lines; see GitHub link above)
+             },
+             metadata: PC
+           }, cC, hC), PC && Object.defineProperty(CC, Symbol.metadata, {
+             enumerable: !0,
+             configurable: !0,
+             writable: !0,
+             value: PC
+           })
+         })(), CC
+       })(),
+       cC = !1;
+ 
+     function hC() {
+       cC || (cC = !0, LC.c.AddNodeConstructor("Light_Type_3", ((CC, DC) => () => new bC(CC, PC.k.Zero(), DC))), (0, vC.f)("BABYLON.HemisphericLight", bC))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/303.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/303.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a)

#### 1. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L5-L27` → after: `L4-L2730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4-L2730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/303.js#L4-L2730) · [Before (L5-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/303.js#L5-L27)

```diff
-   42478: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       FirebaseError: () => fX.c,
-       SDK_VERSION: () => fX.f,
-       _DEFAULT_ENTRY_NAME: () => fX.j,
-       ifX: () => fX.m,
-       _addOrOverwriteComponent: () => fX.n,
-       _apps: () => fX.o,
-       _clearComponents: () => fX.q,
-       _components: () => fX.t,
-       _getProvider: () => fX.x,
-       _registerComponent: () => fX.z,
-       _removeServiceInstance: () => fX.C,
-       deleteApp: () => fX.F,
-       getApp: () => fX.M,
-       getApps: () => fX.I,
- ... (7 more removed lines; see GitHub link above)
+   42930: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => aC
+     });
+     var oC = lC(42543);
+ 
+     function aC(CC) {
+       return class extends CC {
+         constructor() {
+           super(...arguments);
+           const CC = new.target;
+           if (!CC[Symbol.metadata]) {
+             const DC = Object.getPrototypeOf(CC)?.[Symbol.metadata];
+             CC[Symbol.metadata] = DC ? Object.create(DC) : {}
+           }
+           const DC = (0, oC.c)(CC[Symbol.metadata]);
+ ... (2711 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/304.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/304.js` (87 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc)

#### 1. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L5)

```diff
-   42497: (XX, RX, CX) => {
+   42852: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L7-L30` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L6) · [Before (L7-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L7-L30)

```diff
-       B: () => JX,
-       D: () => MX,
-       F: () => dX,
-       I: () => cX,
-       M: () => hX,
-       Q: () => qX,
-       T: () => GX,
-       W: () => eX,
-       _: () => ZX,
-       ab: () => QX,
-       db: () => TX,
-       e: () => PX,
-       g: () => zX,
-       gb: () => NX,
-       i: () => SX,
-       ib: () => bX,
- ... (8 more removed lines; see GitHub link above)
+       c: () => oC
```

#### 3. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L32-L37` → after: `L8-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L8-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L8-L65) · [Before (L32-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L32-L37)

```diff
-     const fX = function(XX) {
-         const RX = [];
-         let CX = 0;
-         for (let fX = 0; fX < XX.length; fX++) {
-           let aX = XX.charCodeAt(fX);
-           aX < 128 ? RX[CX++] = aX : aX < 2048 ? (RX[CX++] = aX >> 6 | 192, RX[CX++] = 63 & aX | 128) : 55296 === (64512 & aX) && fX + 1 < XX.length && 56320 === (64512 & XX.charCodeAt(fX + 1)) ? (aX = 65536 + ((1023 & aX) << 10) + (1023 & XX.charCodeAt(++fX)), RX[CX++] = aX >> 1 … [truncated]
+     class oC {
+       constructor(CC, DC, lC) {
+         this.bu = CC, this.bv = DC, this.distance = lC, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
+       }
+     }
+   },
+   42858: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => AC
+     });
+     var oC = lC(39150),
+       aC = lC(39144),
+       PC = lC(39147);
+     class AC {
+       constructor(CC, DC, lC) {
+         this.vectors = (0, oC.d)(8, aC.k.Zero), this.center = aC.k.Zero(), this.centerWorld = aC.k.Zero(), this.extendSize = aC.k.Zero(), this.extendSizeWorld = aC.k.Zero(), this.directions = (0, oC.d)(3, aC.k.Zero), this.vectorsWorld = (0, oC.d)(8, aC.k.Zero), this.minimumWorld  … [truncated]
+ ... (42 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L39` → after: `L67-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L67-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L67-L213) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L39)

```diff
-         return RX
+         aC.k.FromArrayToRef(CC.m, 0, oC[0]), aC.k.FromArrayToRef(CC.m, 4, oC[1]), aC.k.FromArrayToRef(CC.m, 8, oC[2]), this._worldMatrix = CC
+       }
+       isInFrustum(CC) {
+         return AC.IsInFrustum(this.vectorsWorld, CC)
+       }
+       isCompletelyInFrustum(CC) {
+         return AC.IsCompletelyInFrustum(this.vectorsWorld, CC)
+       }
+       intersectsPoint(CC) {
+         const DC = this.minimumWorld,
+           lC = this.maximumWorld,
+           oC = DC.x,
+           aC = DC.y,
+           AC = DC.z,
+           KC = lC.x,
+           LC = lC.y,
+ ... (131 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L42-L69` → after: `L216-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L216-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L216-L956) · [Before (L42-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L42-L69)

```diff
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
-           return this.ENCODED_VALS_BASE + "+/="
-         },
-         get ENCODED_VALS_WEBSAFE() {
-           return this.ENCODED_VALS_BASE + "-_."
-         },
-         HAS_NATIVE_SUPPORT: "function" === typeof atob,
-         encodeByteArray(XX, RX) {
-           if (!Array.isArray(XX)) throw Error("encodeByteArray takes an array as a parameter");
-           this.init_();
-           const CX = RX ? this.byteToCharMapWebSafe_ : this.byteToCharMap_,
- ... (12 more removed lines; see GitHub link above)
+         min: 0,
+         max: 0
+       },
+       vC = (CC, DC, lC) => {
+         const oC = aC.k.Dot(DC.centerWorld, CC),
+           PC = Math.abs(aC.k.Dot(DC.directions[0], CC)) * DC.extendSize.x + Math.abs(aC.k.Dot(DC.directions[1], CC)) * DC.extendSize.y + Math.abs(aC.k.Dot(DC.directions[2], CC)) * DC.extendSize.z;
+         lC.min = oC - PC, lC.max = oC + PC
+       },
+       bC = (CC, DC, lC) => (vC(CC, DC, KC), vC(CC, lC, LC), !(KC.min > LC.max || LC.min > KC.max));
+     class cC {
+       constructor(CC, DC, lC) {
+         this._isLocked = !1, this.boundingBox = new PC.e(CC, DC, lC), this.YKC = new AC(CC, DC, lC)
+       }
+       reConstruct(CC, DC, lC) {
+         this.boundingBox.reConstruct(CC, DC, lC), this.YKC.reConstruct(CC, DC, lC)
+       }
+ ... (725 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L71-L77` → after: `L958-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L958-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L958-L999) · [Before (L71-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L71-L77)

```diff
-           return fX.join("")
-         },
-         encodeString(XX, RX) {
-           return this.HAS_NATIVE_SUPPORT && !RX ? btoa(XX) : this.encodeByteArray(fX(XX), RX)
-         },
-         decodeString(XX, RX) {
-           return this.HAS_NATIVE_SUPPORT && !RX ? atob(XX) : function(XX) {
+           if (this.disableColorWrite) {
+             const CC = this._scene.eQ();
+             this._cachedColorWriteState = CC.getColorWrite(), CC.setColorWrite(!1)
+           }
+           if (0 !== this.depthFunction) {
+             const CC = this._scene.eQ();
+             this._cachedDepthFunctionState = CC.getDepthFunction() || 0, CC.setDepthFunction(this.depthFunction)
+           }
+         }
+         unbind() {
+           if (this._scene.getSceneUniformBuffer().unbindEffect(), this._onUnBindObservable && this._onUnBindObservable.notifyObservers(this), 0 !== this.depthFunction) {
+             this._scene.eQ().setDepthFunction(this._cachedDepthFunctionState)
+           }
+           if (this.disableDepthWrite) {
+             this._scene.eQ().setDepthWrite(this._cachedDepthWriteState)
+           }
+ ... (26 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L79-L94` → after: `L1001-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1001-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1001-L1003) · [Before (L79-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L79-L94)

```diff
-             let CX = 0,
-               fX = 0;
-             for (; CX < XX.length;) {
-               const aX = XX[CX++];
-               if (aX < 128) RX[fX++] = String.fromCharCode(aX);
-               else if (aX > 191 && aX < 224) {
-                 const nX = XX[CX++];
-                 RX[fX++] = String.fromCharCode((31 & aX) << 6 | 63 & nX)
-               } else if (aX > 239 && aX < 365) {
-                 const nX = ((7 & aX) << 18 | (63 & XX[CX++]) << 12 | (63 & XX[CX++]) << 6 | 63 & XX[CX++]) - 65536;
-                 RX[fX++] = String.fromCharCode(55296 + (nX >> 10)), RX[fX++] = String.fromCharCode(56320 + (1023 & nX))
-               } else {
-                 const nX = XX[CX++],
-                   AX = XX[CX++];
-                 RX[fX++] = String.fromCharCode((15 & aX) << 12 | (63 & nX) << 6 | 63 & AX)
-               }
+             for (const DC in this.meshMap) {
+               const lC = this.meshMap[DC];
+               lC && CC.push(lC)
```

#### 8. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L96-L116` → after: `L1005-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1005-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1005-L1026) · [Before (L96-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L96-L116)

```diff
-             return RX.join("")
-           }(this.decodeStringToByteArray(XX, RX))
-         },
-         decodeStringToByteArray(XX, RX) {
-           this.init_();
-           const CX = RX ? this.charToByteMapWebSafe_ : this.charToByteMap_,
-             fX = [];
-           for (let aX = 0; aX < XX.length;) {
-             const RX = CX[XX.charAt(aX++)],
-               AX = aX < XX.length ? CX[XX.charAt(aX)] : 0;
-             ++aX;
-             const oX = aX < XX.length ? CX[XX.charAt(aX)] : 64;
-             ++aX;
-             const iX = aX < XX.length ? CX[XX.charAt(aX)] : 64;
-             if (++aX, null == RX || null == AX || null == oX || null == iX) throw new nX;
-             const LX = RX << 2 | AX >> 4;
- ... (5 more removed lines; see GitHub link above)
+             return CC
+           }
+           return this._scene.meshes.filter((CC => CC.material === this))
+         }
+         forceCompilation(CC, DC, lC, oC) {
+           const aC = {
+               clipPlane: !1,
+               useInstances: !1,
+               ...lC
+             },
+             PC = this.YV(),
+             AC = this.allowShaderHotSwapping;
+           this.allowShaderHotSwapping = !1;
+           const KC = () => {
+             if (!this._scene || !this._scene.eQ()) return;
+             const lC = PC.clipPlane;
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L118` → after: `L1028-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1028-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1028-L1106) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L118)

```diff
-             }
+               lC && (this.allowShaderHotSwapping = AC, PC && oC && oC(PC), DC && DC(this))
+             } else this.isReady() ? (this.allowShaderHotSwapping = AC, DC && DC(this)) : setTimeout(KC, 16);
+             aC.clipPlane && (PC.clipPlane = lC)
+           };
+           KC()
+         }
+         async forceCompilationAsync(CC, DC) {
+           return await new Promise(((lC, oC) => {
+             this.forceCompilation(CC, (() => {
+               lC()
+             }), DC, (CC => {
+               oC(CC)
+             }))
+           }))
+         }
+         RoC(DC) {
+ ... (63 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L120-L125` → after: `L1108-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1108-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1108-L1116) · [Before (L120-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L120-L125)

```diff
-           return fX
-         },
-         init_() {
-           if (!this.byteToCharMap_) {
-             this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {};
-             for (let XX = 0; XX < this.ENCODED_VALS.length; XX++) this.byteToCharMap_[XX] = this.ENCODED_VALS.charAt(XX), this.charToByteMap_[this.byteToCharMap_[XX]] = XX, this.byteToCharMapWebSafe_[XX] = this.ENCODED_VALS_WEBSAFE.charAt(XX), this.charToByteMapWebSafe_[this.byte … [truncated]
+         }
+         setPrePassRenderer(CC) {
+           return !1
+         }
+         dispose(CC, DC, lC) {
+           const oC = this.YV();
+           if (oC.stopAnimation(this), oC.freeProcessedMaterials(), oC.removeMaterial(this), this._eventInfo.forceDisposeTextures = DC, this._callbackPluginEventGeneric(2, this._eventInfo), this._parentContainer) {
+             const CC = this._parentContainer.materials.indexOf(this);
+             CC > -1 && this._parentContainer.materials.splice(CC, 1), this._parentContainer = null
```

#### 11. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L128-L144` → after: `L1129-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1129-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1129-L1144) · [Before (L128-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L128-L144)

```diff
-       };
-     class nX extends Error {
-       constructor() {
-         super(...arguments), this.name = "DecodeBase64StringError"
-       }
-     }
-     const AX = function(XX) {
-         return function(XX) {
-           const RX = fX(XX);
-           return aX.encodeByteArray(RX, !0)
-         }(XX).replace(/\./g, "")
-       },
-       oX = function(XX) {
-         try {
-           return aX.decodeString(XX, !0)
-         } catch (RX) {
- ... (1 more removed lines; see GitHub link above)
+         _disposeMeshResources(CC) {
+           if (!CC) return;
+           const DC = CC.geometry,
+             lC = CC._internalAbstractMeshDataInfo._materialForRenderPass;
+           if (this._storeEffectOnSubMeshes) {
+             if (CC.PU && lC)
+               for (const oC of CC.PU) {
+                 const CC = oC._drawWrappers;
+                 for (let aC = 0; aC < CC.length; aC++) {
+                   const PC = CC[aC]?.effect;
+                   if (!PC) continue;
+                   lC[aC] === this && (DC?._releaseVertexArrayObject(PC), oC._removeDrawWrapper(aC, !0, !0))
+                 }
+               }
+           } else DC?._releaseVertexArrayObject(this._drawWrapper.effect);
+           CC.material !== this || CC.xLC || (CC.material = null)
```

#### 12. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L146-L164` → after: `L1146-L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1146-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1146-L1173) · [Before (L146-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L146-L164)

```diff
-         return null
-       };
-     const iX = () => function() {
-         if ("undefined" !== typeof self) return self;
-         if ("undefined" !== typeof window) return window;
-         if ("undefined" !== typeof CX.g) return CX.g;
-         throw new Error("Unable to locate global object.")
-       }().__FIREBASE_DEFAULTS__,
-       LX = () => {
-         try {
-           return iX() || (() => {
-             if ("undefined" === typeof process) return
-           })() || (() => {
-             if ("undefined" === typeof document) return;
-             let XX;
-             try {
- ... (3 more removed lines; see GitHub link above)
+         serialize() {
+           const CC = kC.e.Serialize(this);
+           return CC.stencil = this.stencil.serialize(), CC.uniqueId = this.uniqueId, this._serializePlugins(CC), CC
+         }
+         _serializePlugins(CC) {
+           if (CC.plugins = {}, this.pluginManager)
+             for (const DC of this.pluginManager._plugins) DC.doNotSerialize || (CC.plugins[DC.getClassName()] = DC.serialize())
+         }
+         static ParseAlphaMode(CC, DC) {
+           void 0 !== CC._alphaMode ? DC._alphaMode = Array.isArray(CC._alphaMode) ? [...CC._alphaMode] : [CC._alphaMode] : void 0 !== CC.alphaMode ? DC._alphaMode = Array.isArray(CC.alphaMode) ? [...CC.alphaMode] : [CC.alphaMode] : DC._alphaMode = [2]
+         }
+         static Parse(DC, lC, oC) {
+           if (DC.customType) {
+             if ("BABYLON.PBRMaterial" === DC.customType && DC.overloadedAlbedo && (DC.customType = "BABYLON.LegacyPBRMaterial", !BABYLON.LegacyPBRMaterial)) return bC.c.Error("Your scene is trying to load a legacy version of the PBRMaterial, please, include it from the materials  … [truncated]
+           } else DC.customType = "BABYLON.StandardMaterial";
+           const aC = PC.j.Instantiate(DC.customType).Parse(DC, lC, oC);
+ ... (12 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L172-L184` → after: `L1176-L1563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1176-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1176-L1563) · [Before (L172-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L172-L184)

```diff
-       },
-       cX = XX => {
-         var RX, CX;
-         return null === (CX = null === (RX = LX()) || void 0 === RX ? void 0 : RX.emulatorHosts) || void 0 === CX ? void 0 : CX[XX]
-       },
-       dX = () => {
-         var XX;
-         return null === (XX = LX()) || void 0 === XX ? void 0 : XX.config
-       },
-       hX = XX => {
-         var RX;
-         return null === (RX = LX()) || void 0 === RX ? void 0 : RX[`_${XX}`]
-       };
+       }, (() => {
+         const PC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         DC = [(0, aC.J)()], lC = [(0, aC.J)()], iC = [(0, aC.J)()], XC = [(0, aC.J)()], RC = [(0, aC.J)()], EC = [(0, aC.J)()], xC = [(0, aC.J)()], nC = [(0, aC.J)("alpha")], wC = [(0, aC.J)("backFaceCulling")], uC = [(0, aC.J)("textureRepetitionMode")], jC = [(0, aC.J)("textureR … [truncated]
+           kind: "getter",
+           name: "pointsCloud",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "pointsCloud" in CC,
+             get: CC => CC.pointsCloud
+           },
+           metadata: PC
+         }, null, mC), (0, oC.g)(CC, null, OC, {
+           kind: "getter",
+           name: "fillMode",
+           static: !1,
+ ... (372 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L186-L189` → after: `L1565-L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1565-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1565-L1566) · [Before (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L186-L189)

```diff
-       constructor() {
-         this.reject = () => {}, this.resolve = () => {}, this.promise = new Promise(((XX, RX) => {
-           this.resolve = XX, this.reject = RX
-         }))
+       static get DiffuseTextureEnabled() {
+         return this._DiffuseTextureEnabled
```

#### 15. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L191-L194` → after: `L1568-L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1568-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1568-L1713) · [Before (L191-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L191-L194)

```diff
-       wrapCallback(XX) {
-         return (RX, CX) => {
-           RX ? this.reject(RX) : this.resolve(CX), "function" === typeof XX && (this.promise.catch((() => {})), 1 === XX.length ? XX(RX) : XX(RX, CX))
-         }
+       static set DiffuseTextureEnabled(CC) {
+         this._DiffuseTextureEnabled !== CC && (this._DiffuseTextureEnabled = CC, oC.c.MarkAllMaterialsAsDirty(1))
+       }
+       static get BaseWeightTextureEnabled() {
+         return this._BaseWeightTextureEnabled
+       }
+       static set BaseWeightTextureEnabled(CC) {
+         this._BaseWeightTextureEnabled !== CC && (this._BaseWeightTextureEnabled = CC, oC.c.MarkAllMaterialsAsDirty(1))
+       }
+       static get BaseDiffuseRoughnessTextureEnabled() {
+         return this._BaseDiffuseRoughnessTextureEnabled
+       }
+       static set BaseDiffuseRoughnessTextureEnabled(CC) {
+         this._BaseDiffuseRoughnessTextureEnabled !== CC && (this._BaseDiffuseRoughnessTextureEnabled = CC, oC.c.MarkAllMaterialsAsDirty(1))
+       }
+       static get DetailTextureEnabled() {
+ ... (130 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L198-L199` → after: `L1776-L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1776-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1776-L1778) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L198-L199)

```diff
-     function GX() {
-       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
+     function cC(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       lC && CC.fogEnabled && (!DC || DC.applyFog) && 0 !== CC.fogMode && (lC.setFloat4("vFogInfos", CC.fogMode, CC.fogStart, CC.fogEnd, CC.fogDensity), oC ? (CC.fogColor.toLinearSpaceToRef(vC, CC.eQ().useExactSrgbConversions), lC.setColor3("vFogColor", vC)) : lC.setColor3("vFogCo … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L202-L203` → after: `L1781-L1783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1781-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1781-L1783) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L202-L203)

```diff
-     function NX() {
-       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(GX())
+     function hC(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC) {
+       const cC = CC.numMaxInfluencers || CC.numInfluencers;
+       return cC <= 0 ? 0 : (DC.push("#define MORPHTARGETS"), CC.hasPositions && DC.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), CC.hasNormals && DC.push("#define MORPHTARGETTEXTURE_HASNORMALS"), CC.hasTangents && DC.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), CC.hasUVs && … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L206-L208` → after: `L1786-L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1786-L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1786-L1800) · [Before (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L206-L208)

```diff
-     function eX() {
-       const XX = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
-       return "object" === typeof XX && void 0 !== XX.id
+     function kC(CC, DC, lC) {
+       let PC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+       const AC = lC.NUM_MORPH_INFLUENCERS;
+       if (AC > 0 && aC.b.LastCreatedEngine) {
+         const KC = aC.b.LastCreatedEngine.getCaps().maxVertexAttribs,
+           LC = DC.morphTargetManager;
+         if (LC?.isUsingTextureForTargets) return;
+         const vC = LC && LC.supportsPositions && PC,
+           bC = LC && LC.supportsNormals && lC.NORMAL,
+           cC = LC && LC.supportsTangents && lC.TANGENT,
+           hC = LC && LC.supportsUVs && lC.UV1,
+           kC = LC && LC.supportsUV2s && lC.UV2,
+           QC = LC && LC.supportsColors && lC.VERTEXCOLOR;
+         for (let lC = 0; lC < AC; lC++) vC && CC.push("position" + lC), bC && CC.push("normal" + lC), cC && CC.push("tangent" + lC), hC && CC.push("uv_" + lC), kC && CC.push("uv2_" + lC), QC && CC.push("color" + lC), CC.length > KC && oC.c.Error("Cannot add more vertex attributes … [truncated]
+       }
```

#### 19. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L211-L212` → after: `L1803-L1805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1803-L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1803-L1805) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L211-L212)

```diff
-     function bX() {
-       return "object" === typeof navigator && "ReactNative" === navigator.product
+     function QC(CC) {
+       let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       CC.push("world0"), CC.push("world1"), CC.push("world2"), CC.push("world3"), DC && (CC.push("previousWorld0"), CC.push("previousWorld1"), CC.push("previousWorld2"), CC.push("previousWorld3"))
```

#### 20. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L215-L217` → after: `L1808-L1810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1808-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1808-L1810) · [Before (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L215-L217)

```diff
-     function QX() {
-       const XX = GX();
-       return XX.indexOf("MSIE ") >= 0 || XX.indexOf("Trident/") >= 0
+     function rC(CC, DC) {
+       const lC = CC.morphTargetManager;
+       CC && lC && DC.setFloatArray("morphTargetInfluences", lC.influences)
```

#### 21. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L220-L225` → after: `L1813-L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1813-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1813-L1814) · [Before (L220-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L220-L225)

```diff
-     function TX() {
-       try {
-         return "object" === typeof indexedDB
-       } catch (XX) {
-         return !1
-       }
+     function yC(CC, DC) {
+       DC.bindToEffect(CC, "Scene")
```

#### 22. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L228-L243` → after: `L1817-L1829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1817-L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1817-L1829) · [Before (L228-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L228-L243)

```diff
-     function uX() {
-       return new Promise(((XX, RX) => {
-         try {
-           let CX = !0;
-           const fX = "validate-browser-context-for-indexeddb-analytics-module",
-             aX = self.indexedDB.open(fX);
-           aX.onsuccess = () => {
-             aX.result.close(), CX || self.indexedDB.deleteDatabase(fX), XX(!0)
-           }, aX.onupgradeneeded = () => {
-             CX = !1
-           }, aX.onerror = () => {
-             var XX;
-             RX((null === (XX = aX.error) || void 0 === XX ? void 0 : XX.message) || "")
-           }
-         } catch (CX) {
-           RX(CX)
+     function iC(CC, DC, lC, oC) {
+       let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+         PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         AC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         LC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         vC = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         bC = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
+         cC = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+         hC = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
+       if (CC.texturesEnabled && aC && KC.d.ReflectionTextureEnabled) {
+         if (lC.QDC("reflectionMatrix", aC.getReflectionTextureMatrix()), lC.updateFloat2("vReflectionInfos", aC.level * CC.iblIntensity, hC), LC && aC.boundingBoxSize) {
+           const CC = aC;
+           lC.updateVector3("vReflectionPosition", CC.boundingBoxPosition), lC.updateVector3("vReflectionSize", CC.boundingBoxSize)
```

#### 23. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L245` → after: `L1831-L1845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1831-L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1831-L1845) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L245)

```diff
-       }))
+         if (PC) {
+           const CC = aC.getSize().width;
+           lC.updateFloat2("vReflectionFilteringInfo", CC, Math.log2(CC))
+         }
+         if (bC && !DC.USEIRRADIANCEMAP) {
+           const CC = aC.sphericalPolynomial;
+           if (DC.USESPHERICALFROMREFLECTIONMAP && CC)
+             if (DC.SPHERICAL_HARMONICS) {
+               const DC = CC.preScaledHarmonics;
+               lC.updateVector3("vSphericalL00", DC.l00), lC.updateVector3("vSphericalL1_1", DC.l1_1), lC.updateVector3("vSphericalL10", DC.l10), lC.updateVector3("vSphericalL11", DC.l11), lC.updateVector3("vSphericalL2_2", DC.l2_2), lC.updateVector3("vSphericalL2_1", DC.l2_1), lC … [truncated]
+             } else lC.updateFloat3("vSphericalX", CC.x.x, CC.x.y, CC.x.z), lC.updateFloat3("vSphericalY", CC.y.x, CC.y.y, CC.y.z), lC.updateFloat3("vSphericalZ", CC.z.x, CC.z.y, CC.z.z), lC.updateFloat3("vSphericalXX_ZZ", CC.xx.x - CC.zz.x, CC.xx.y - CC.zz.y, CC.xx.z - CC.zz.z),  … [truncated]
+         } else vC && DC.USEIRRADIANCEMAP && DC.USE_IRRADIANCE_DOMINANT_DIRECTION && aC.irradianceTexture && lC.updateVector3("vReflectionDominantDirection", aC.irradianceTexture._dominantDirection);
+         AC && lC.updateFloat3("vReflectionMicrosurfaceInfos", aC.getSize().width, aC.lodGenerationScale, aC.lodGenerationOffset)
+       }
+       cC && lC.updateColor3("vReflectionColor", oC)
```

#### 24. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L248-L253` → after: `L1848-L1854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1848-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1848-L1854) · [Before (L248-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L248-L253)

```diff
-     function jX() {
-       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
-     }
-     class SX extends Error {
-       constructor(XX, RX, CX) {
-         super(RX), this.code = XX, this.customData = CX, this.name = "FirebaseError", Object.setPrototypeOf(this, SX.prototype), Error.captureStackTrace && Error.captureStackTrace(this, zX.prototype.create)
+     function XC(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+         aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       if (oC && KC.d.ReflectionTextureEnabled) {
+         DC.LODBASEDMICROSFURACE ? lC.setTexture("reflectionSampler", oC) : (lC.setTexture("reflectionSampler", oC._lodTextureMid || oC), lC.setTexture("reflectionSamplerLow", oC._lodTextureLow || oC), lC.setTexture("reflectionSamplerHigh", oC._lodTextureHigh || oC)), DC.USEIRRADI … [truncated]
+         const PC = CC.iblCdfGenerator;
+         aC && PC && lC.setTexture("icdfSampler", PC.getIcdfTexture())
```

#### 25. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L256-L272` → after: `L1857-L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1857-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1857-L1859) · [Before (L256-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L256-L272)

```diff
-     class zX {
-       constructor(XX, RX, CX) {
-         this.service = XX, this.serviceName = RX, this.errors = CX
-       }
-       create(XX) {
-         const RX = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
-           CX = `${this.service}/${XX}`,
-           fX = this.errors[XX],
-           aX = fX ? function(XX, RX) {
-             return XX.replace(WX, ((XX, CX) => {
-               const fX = RX[CX];
-               return null != fX ? String(fX) : `<${CX}?>`
-             }))
-           }(fX, RX) : "Error",
-           nX = `${this.serviceName}: ${aX} (${CX}).`;
-         return new SX(CX, nX, RX)
- ... (1 more removed lines; see GitHub link above)
+ 
+     function RC(CC, DC, lC) {
+       DC._needUVs = !0, DC[lC] = !0, CC.optimizeUVAllocation && CC.getTextureMatrix().isIdentityAs3x2() ? (DC[lC + "DIRECTUV"] = CC.coordinatesIndex + 1, DC["MAINUV" + (CC.coordinatesIndex + 1)] = !0) : DC[lC + "DIRECTUV"] = 0
```

#### 26. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L276-L279` → after: `L1862-L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1862-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1862-L1864) · [Before (L276-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L276-L279)

```diff
-     function ZX(XX) {
-       for (const RX in XX)
-         if (Object.prototype.hasOwnProperty.call(XX, RX)) return !1;
-       return !0
+     function EC(CC, DC, lC) {
+       const oC = CC.getTextureMatrix();
+       DC.QDC(lC + "Matrix", oC)
```

#### 27. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L282-L296` → after: `L1867-L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1867-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1867-L1868) · [Before (L282-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L282-L296)

```diff
-     function JX(XX, RX) {
-       if (XX === RX) return !0;
-       const CX = Object.keys(XX),
-         fX = Object.keys(RX);
-       for (const aX of CX) {
-         if (!fX.includes(aX)) return !1;
-         const CX = XX[aX],
-           nX = RX[aX];
-         if (pX(CX) && pX(nX)) {
-           if (!JX(CX, nX)) return !1
-         } else if (CX !== nX) return !1
-       }
-       for (const aX of fX)
-         if (!CX.includes(aX)) return !1;
-       return !0
+     function xC(CC, DC, lC) {
+       lC.BAKED_VERTEX_ANIMATION_TEXTURE && lC.INSTANCES && CC.push("bakedVertexAnimationSettingsInstanced")
```

#### 28. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L299-L300` → after: `L1871-L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1871-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1871-L1882) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L299-L300)

```diff
-     function pX(XX) {
-       return null !== XX && "object" === typeof XX
+     function nC(CC, DC, lC) {
+       var oC;
+       if (DC && CC && (CC.computeBonesUsingShaders && DC._bonesComputationForcedToCPU && (CC.computeBonesUsingShaders = !1), CC.useBones && CC.computeBonesUsingShaders && CC.skeleton)) {
+         const aC = CC.skeleton;
+         if (aC.isUsingTextureForMatrices && DC.getUniformIndex("boneTextureInfo") > -1) {
+           const lC = aC.getTransformMatrixTexture(CC);
+           DC.setTexture("boneSampler", lC), DC.setFloat2("boneTextureInfo", aC._textureWidth, aC._textureHeight)
+         } else {
+           const PC = aC.getTransformMatrices(CC);
+           PC && (DC.setMatrices("mBones", PC), lC && CC.YV().prePassRenderer && CC.YV().prePassRenderer.getIndex(2) && (lC.previousBones[CC.uniqueId] || (lC.previousBones[CC.uniqueId] = PC.slice()), DC.setMatrices("mPreviousBones", lC.previousBones[CC.uniqueId]), oC = PC, lC.prev … [truncated]
+         }
+       }
```

#### 29. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L303-L308` → after: `L1885-L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1885-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1885-L1887) · [Before (L303-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L303-L308)

```diff
-     function BX(XX) {
-       const RX = [];
-       for (const [CX, fX] of Object.entries(XX)) Array.isArray(fX) ? fX.forEach((XX => {
-         RX.push(encodeURIComponent(CX) + "=" + encodeURIComponent(XX))
-       })) : RX.push(encodeURIComponent(CX) + "=" + encodeURIComponent(fX));
-       return RX.length ? "&" + RX.join("&") : ""
+     function wC(CC, DC, lC, oC, aC) {
+       let PC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+       CC._bindLight(DC, lC, oC, aC, PC)
```

#### 30. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L311-L318` → after: `L1892-L1897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1892-L1897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1892-L1897) · [Before (L311-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L311-L318)

```diff
-     function VX(XX) {
-       const RX = {};
-       return XX.replace(/^\?/, "").split("&").forEach((XX => {
-         if (XX) {
-           const [CX, fX] = XX.split("=");
-           RX[decodeURIComponent(CX)] = decodeURIComponent(fX)
-         }
-       })), RX
+     function SC(CC, DC, lC, oC) {
+       let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
+       const PC = Math.min(DC.lightSources.length, aC);
+       for (let AC = 0; AC < PC; AC++) {
+         wC(DC.lightSources[AC], AC, CC, lC, "boolean" === typeof oC ? oC : oC.SPECULARTERM, DC.receiveShadows)
+       }
```

#### 31. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L321-L325` → after: `L1900-L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1900-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1900-L1901) · [Before (L321-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L321-L325)

```diff
-     function MX(XX) {
-       const RX = XX.indexOf("?");
-       if (!RX) return "";
-       const CX = XX.indexOf("#", RX);
-       return XX.substring(RX, CX > 0 ? CX : void 0)
+     function BC(CC, DC, lC, oC) {
+       lC.NUM_BONE_INFLUENCERS > 0 && (oC.addCPUSkinningFallback(0, DC), CC.push("matricesIndices"), CC.push("matricesWeights"), lC.NUM_BONE_INFLUENCERS > 4 && (CC.push("matricesIndicesExtra"), CC.push("matricesWeightsExtra")))
```

#### 32. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L329-L330` → after: `L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1905) · [Before (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L329-L330)

```diff
-       const CX = new FX(XX, RX);
-       return CX.subscribe.bind(CX)
+       (DC.INSTANCES || DC.THIN_INSTANCES) && QC(CC, !!DC.PREPASS_VELOCITY), DC.INSTANCESCOLOR && CC.push("instanceColor")
```

#### 33. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L332-L394` → after: `L1907-L1927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1907-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1907-L1927) · [Before (L332-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L332-L394)

```diff
-     class FX {
-       constructor(XX, RX) {
-         this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = RX, this.task.then((() => {
-           XX(this)
-         })).catch((XX => {
-           this.error(XX)
-         }))
-       }
-       next(XX) {
-         this.forEachObserver((RX => {
-           RX.next(XX)
-         }))
-       }
-       error(XX) {
-         this.forEachObserver((RX => {
-           RX.error(XX)
- ... (47 more removed lines; see GitHub link above)
+ 
+     function ZC(CC, DC) {
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
+         oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         aC = 0;
+       for (let PC = 0; PC < lC && CC["LIGHT" + PC]; PC++) PC > 0 && (aC = oC + PC, DC.addFallback(aC, "LIGHT" + PC)), CC.SHADOWS || (CC["SHADOW" + PC] && DC.addFallback(oC, "SHADOW" + PC), CC["SHADOWPCF" + PC] && DC.addFallback(oC, "SHADOWPCF" + PC), CC["SHADOWPCSS" + PC] && DC.a … [truncated]
+       return aC
+     }
+ 
+     function UC(CC, DC, lC, oC, aC, PC, AC) {
+       let KC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         LC = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         vC = arguments.length > 9 ? arguments[9] : void 0,
+         bC = arguments.length > 10 ? arguments[10] : void 0;
+       if (AC._areMiscDirty) {
+         AC.LOGARITHMICDEPTH = lC, AC.POINTSIZE = oC, AC.FOG = aC && function(CC, DC) {
+ ... (5 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L398-L402` → after: `L1931-L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1931-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1931-L1939) · [Before (L398-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L398-L402)

```diff
-     function xX() {}
-     const yX = 1e3,
-       kX = 2,
-       mX = 144e5,
-       vX = .5;
+     function TC(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       if (!CC.lightsEnabled || oC) return !0;
+       const aC = DC.lightSources,
+         PC = Math.min(aC.length, lC);
+       for (let AC = 0; AC < PC; AC++)
+         if (!aC[AC].areLightTexturesReady()) return !1;
+       return !0
+     }
```

#### 35. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L404-L408` → after: `L1941-L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1941-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1941-L1973) · [Before (L404-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L404-L408)

```diff
-     function KX(XX) {
-       let RX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kX;
-       const CX = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yX) * Math.pow(RX, XX),
-         fX = Math.round(vX * CX * (Math.random() - .5) * 2);
-       return Math.min(mX, CX + fX)
+     function dC(CC, DC, lC, aC) {
+       let PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
+         AC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       if (!lC._areLightsDirty) return lC._needNormals;
+       const KC = PC;
+       PC = function(CC, DC) {
+         const lC = CC.eQ().getCaps().maxUniformBuffersPerShaderStage;
+         if (null == lC) return DC;
+         const oC = Math.max(lC - uC, 1);
+         return Math.min(DC, oC)
+       }(CC, PC);
+       let LC = 0;
+       const vC = {
+         needNormals: lC._needNormals,
+         needRebuild: !1,
+         lightmapMode: !1,
+ ... (17 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L411-L412` → after: `L1976-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR1976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L1976-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L1976-L2014) · [Before (L411-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L411-L412)

```diff
-     function qX(XX) {
-       return XX && XX._delegate ? XX._delegate : XX
+     function MC(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+         aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
+         PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       if (DC && KC.d.ReflectionTextureEnabled) {
+         if (!DC.isReadyOrNotBlocking()) return !1;
+         lC._needNormals = !0, lC.REFLECTION = !0, lC.GAMMAREFLECTION = DC.gammaSpace, lC.RGBDREFLECTION = DC.isRGBD, lC.LODINREFLECTIONALPHA = DC.lodLevelInAlpha, lC.LINEARSPECULARREFLECTION = DC.linearSpecularLOD, lC.USEIRRADIANCEMAP = !1, lC.LODBASEDMICROSFURACE = CC.eQ().getCa … [truncated]
+         const AC = CC.eQ();
+         switch (oC && aC > 0 ? (lC.NUM_SAMPLES = "" + aC, AC._features.needTypeSuffixInShaderConstants && (lC.NUM_SAMPLES = lC.NUM_SAMPLES + "u"), lC.REALTIME_FILTERING = !0, CC.iblCdfGenerator && (lC.IBL_CDF_FILTERING = !0)) : lC.REALTIME_FILTERING = !1, lC.INVERTCUBICMAP = 6 == … [truncated]
+           case 0:
+             lC.REFLECTIONMAP_EXPLICIT = !0;
+             break;
+           case 2:
+             lC.REFLECTIONMAP_PLANAR = !0;
+             break;
+           case 4:
+ ... (23 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L458-L468` → after: `L2017-L2033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2017-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2017-L2033) · [Before (L458-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L458-L468)

```diff
-     function GX(XX) {
-       return XX !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (oX || (oX = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(XX) ? function() {
-         for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
-         return XX.apply(bX(this), CX), eX(iX.get(this))
-       } : function() {
-         for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
-         return eX(XX.apply(bX(this), CX))
-       } : function(RX) {
-         for (var CX = arguments.length, fX = new Array(CX > 1 ? CX - 1 : 0), aX = 1; aX < CX; aX++) fX[aX - 1] = arguments[aX];
-         const nX = XX.call(bX(this), RX, ...fX);
-         return cX.set(nX, RX.sort ? RX.sort() : [RX]), eX(nX)
+     function IC(CC, DC, lC, oC, aC, AC, KC) {
+       switch (KC.needNormals = !0, void 0 === aC["LIGHT" + oC] && (KC.needRebuild = !0), aC["LIGHT" + oC] = !0, aC["SPOTLIGHT" + oC] = !1, aC["HEMILIGHT" + oC] = !1, aC["POINTLIGHT" + oC] = !1, aC["DIRLIGHT" + oC] = !1, aC["AREALIGHT" + oC] = !1, aC["CLUSTLIGHT" + oC] = !1, lC.pr … [truncated]
+         case PC.e.FALLOFF_GLTF:
+           aC["LIGHT_FALLOFF_GLTF" + oC] = !0;
+           break;
+         case PC.e.FALLOFF_PHYSICAL:
+           aC["LIGHT_FALLOFF_PHYSICAL" + oC] = !0;
+           break;
+         case PC.e.FALLOFF_STANDARD:
+           aC["LIGHT_FALLOFF_STANDARD" + oC] = !0
+       }
+       if (AC && !lC.specular.equalsFloats(0, 0, 0) && (KC.specularEnabled = !0), aC["SHADOW" + oC] = !1, aC["SHADOWCSM" + oC] = !1, aC["SHADOWCSMDEBUG" + oC] = !1, aC["SHADOWCSMNUM_CASCADES" + oC] = !1, aC["SHADOWCSMUSESHADOWMAXZ" + oC] = !1, aC["SHADOWCSMNOBLEND" + oC] = !1, aC[ … [truncated]
+         const DC = lC.getShadowGenerator(CC.activeCamera) ?? lC.getShadowGenerator();
+         if (DC) {
+           const CC = DC.getShadowMap();
+           CC && CC.renderList && CC.renderList.length > 0 && (KC.shadowEnabled = !0, DC.prepareDefines(aC, oC))
+ ... (1 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L472-L489` → after: `L2038-L2052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2038-L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2038-L2052) · [Before (L472-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L472-L489)

```diff
-     function NX(XX) {
-       return "function" === typeof XX ? GX(XX) : (XX instanceof IDBTransaction && function(XX) {
-         if (LX.has(XX)) return;
-         const RX = new Promise(((RX, CX) => {
-           const fX = () => {
-               XX.removeEventListener("complete", aX), XX.removeEventListener("error", nX), XX.removeEventListener("abort", nX)
-             },
-             aX = () => {
-               RX(), fX()
-             },
-             nX = () => {
-               CX(XX.error || new DOMException("AbortError", "AbortError")), fX()
-             };
-           XX.addEventListener("complete", aX), XX.addEventListener("error", nX), XX.addEventListener("abort", nX)
-         }));
-         LX.set(XX, RX)
- ... (2 more removed lines; see GitHub link above)
+     function eC(CC, DC, lC, oC, aC) {
+       let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+         KC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         LC = function(CC, DC) {
+           let lC = !1;
+           if (CC.activeCamera) {
+             const oC = DC.CAMERA_ORTHOGRAPHIC ? 1 : 0,
+               aC = DC.CAMERA_PERSPECTIVE ? 1 : 0,
+               PC = 1 === CC.activeCamera.mode ? 1 : 0,
+               AC = 0 === CC.activeCamera.mode ? 1 : 0;
+             (oC ^ PC || aC ^ AC) && (DC.CAMERA_ORTHOGRAPHIC = 1 === PC, DC.CAMERA_PERSPECTIVE = 1 === AC, lC = !0)
+           }
+           return lC
+         }(CC, oC);
+       !1 !== PC && (LC = (0, AC.d)(lC, CC, oC)), oC.DEPTHPREPASS !== !DC.getColorWrite() && (oC.DEPTHPREPASS = !oC.DEPTHPREPASS, LC = !0), oC.INSTANCES !== aC && (oC.INSTANCES = aC, LC = !0), oC.THIN_INSTANCES !== KC && (oC.THIN_INSTANCES = KC, LC = !0), LC && oC.markAsUnprocesse … [truncated]
```

#### 39. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L492-L512` → after: `L2059-L2103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2059-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2059-L2103) · [Before (L492-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L492-L512)

```diff
-     function eX(XX) {
-       if (XX instanceof IDBRequest) return function(XX) {
-         const RX = new Promise(((RX, CX) => {
-           const fX = () => {
-               XX.removeEventListener("success", aX), XX.removeEventListener("error", nX)
-             },
-             aX = () => {
-               RX(eX(XX.result)), fX()
-             },
-             nX = () => {
-               CX(XX.error), fX()
-             };
-           XX.addEventListener("success", aX), XX.addEventListener("error", nX)
-         }));
-         return RX.then((RX => {
-           RX instanceof IDBCursor && iX.set(RX, XX)
- ... (5 more removed lines; see GitHub link above)
+     function OC(CC, DC, lC, aC) {
+       let PC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         AC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+         KC = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
+       if (!DC._areAttributesDirty && DC._needNormals === DC._normals && DC._needUVs === DC._uvs) return !1;
+       DC._normals = DC._needNormals, DC._uvs = DC._needUVs, DC.NORMAL = DC._needNormals && CC.isVerticesDataPresent("normal"), DC._needNormals && CC.isVerticesDataPresent("tangent") && (DC.TANGENT = !0);
+       for (let oC = 1; oC <= 6; ++oC) DC["UV" + oC] = !!DC._needUVs && CC.isVerticesDataPresent(`uv${1===oC?"":oC}`);
+       if (lC) {
+         const lC = CC.useVertexColors && CC.isVerticesDataPresent("color");
+         DC.VERTEXCOLOR = lC, DC.VERTEXALPHA = CC.hasVertexAlpha && lC && AC
+       }
+       return CC.isVerticesDataPresent("instanceColor") && (CC.ELC || CC.hasThinInstances) && (DC.INSTANCESCOLOR = !0), aC && function(CC, DC) {
+         if (CC.useBones && CC.computeBonesUsingShaders && CC.skeleton) {
+           DC.NUM_BONE_INFLUENCERS = CC.numBoneInfluencers;
+           const lC = void 0 !== DC.BONETEXTURE;
+           if (CC.skeleton.isUsingTextureForMatrices && lC) DC.BONETEXTURE = !0;
+ ... (29 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L520-L553` → after: `L2107-L2109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2107-L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2107-L2109) · [Before (L520-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L520-L553)

```diff
-       if (!(XX instanceof IDBDatabase) || RX in XX || "string" !== typeof RX) return;
-       if (uX.get(RX)) return uX.get(RX);
-       const CX = RX.replace(/FromIndex$/, ""),
-         fX = RX !== CX,
-         aX = TX.includes(CX);
-       if (!(CX in (fX ? IDBIndex : IDBObjectStore).prototype) || !aX && !QX.includes(CX)) return;
-       const nX = async function(XX) {
-         const RX = this.transaction(XX, aX ? "readwrite" : "readonly");
-         let nX = RX.store;
-         for (var AX = arguments.length, oX = new Array(AX > 1 ? AX - 1 : 0), iX = 1; iX < AX; iX++) oX[iX - 1] = arguments[iX];
-         return fX && (nX = nX.index(oX.shift())), (await Promise.all([nX[CX](...oX), aX && RX.done]))[0]
-       };
-       return uX.set(RX, nX), nX
-     }
-     PX = (XX => ({
-       ...XX,
- ... (18 more removed lines; see GitHub link above)
+       if (CC.activeCamera) {
+         const lC = DC.MULTIVIEW;
+         DC.MULTIVIEW = null !== CC.activeCamera.outputRenderTarget && CC.activeCamera.outputRenderTarget.getViewCount() > 1, DC.MULTIVIEW != lC && DC.markAsUnprocessed()
```

#### 41. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L615-L620` → after: `L2113-L2116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2113-L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2113-L2116) · [Before (L615-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L615-L620)

```diff
-     function CR(XX, RX) {
-       try {
-         XX.container.Uy(RX)
-       } catch (CX) {
-         ZX.debug(`Component ${RX.name} failed to register with FirebaseApp ${XX.name}`, CX)
-       }
+     function HC(CC, DC, lC) {
+       const oC = DC.ORDER_INDEPENDENT_TRANSPARENCY,
+         aC = DC.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
+       DC.ORDER_INDEPENDENT_TRANSPARENCY = CC.useOrderIndependentTransparency && lC, DC.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !CC.eQ().getCaps().textureFloatLinearFiltering, oC === DC.ORDER_INDEPENDENT_TRANSPARENCY && aC === DC.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || DC.markAsU … [truncated]
```

#### 42. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L623-L624` → after: `L2119-L2180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2119-L2180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2119-L2180) · [Before (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L623-L624)

```diff
-     function fR(XX, RX) {
-       XX.container.addOrOverwriteComponent(RX)
+     function WC(CC, DC, lC) {
+       const oC = DC.PREPASS;
+       if (!DC._arePrePassDirty) return;
+       const aC = [{
+         type: 1,
+         define: "PREPASS_POSITION",
+         index: "PREPASS_POSITION_INDEX"
+       }, {
+         type: 9,
+         define: "PREPASS_LOCAL_POSITION",
+         index: "PREPASS_LOCAL_POSITION_INDEX"
+       }, {
+         type: 2,
+         define: "PREPASS_VELOCITY",
+         index: "PREPASS_VELOCITY_INDEX"
+       }, {
+ ... (46 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L627-L632` → after: `L2183-L2190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2183-L2190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2183-L2190) · [Before (L627-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L627-L632)

```diff
-     function aR(XX) {
-       const RX = XX.name;
-       if (RR.has(RX)) return ZX.debug(`There were multiple attempts to register component ${RX}.`), !1;
-       RR.set(RX, XX);
-       for (const CX of XR.values()) CR(CX, XX);
-       return !0
+     function mC(CC, DC, lC, oC) {
+       let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+         PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         AC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         KC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         LC = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         vC = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
+       aC && aC.push("Light" + CC), PC || (DC.push("vLightData" + CC, "vLightDiffuse" + CC, "vLightSpecular" + CC, "vLightDirection" + CC, "vLightWidth" + CC, "vLightHeight" + CC, "vLightFalloff" + CC, "vLightGround" + CC, "vSliceData" + CC, "vSliceRanges" + CC, "lightMatrix" + CC … [truncated]
```

#### 44. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L635-L639` → after: `L2193-L2196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2193-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2193-L2196) · [Before (L635-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L635-L639)

```diff
-     function nR(XX, RX) {
-       const CX = XX.container.getProvider("heartbeat").getImmediate({
-         optional: !0
-       });
-       return CX && CX.triggerHeartbeat(), XX.container.getProvider(RX)
+     function fC(CC, DC, lC) {
+       const oC = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
+       lC && oC.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSpheri … [truncated]
+       DC.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
```

#### 45. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L642-L644` → after: `L2199-L2207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2199-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2199-L2207) · [Before (L642-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L642-L644)

```diff
-     function AR(XX, RX) {
-       let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tX;
-       nR(XX, RX).clearInstance(CX)
+     function GC(CC, DC, lC) {
+       let oC, aC, PC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
+         AC = null;
+       if (CC.uniformsNames) {
+         const KC = CC;
+         oC = KC.uniformsNames, aC = KC.uniformBuffersNames, DC = KC.samplers, lC = KC.defines, PC = KC.maxSimultaneousLights || 0, AC = KC.shaderLanguage ?? null
+       } else oC = CC, DC || (DC = []);
+       for (let KC = 0; KC < PC && lC["LIGHT" + KC]; KC++) mC(KC, oC, DC, lC["PROJECTEDLIGHTTEXTURE" + KC], aC, !1, lC["IESLIGHTTEXTURE" + KC], lC["CLUSTLIGHT" + KC], lC["RECTAREALIGHTEMISSIONTEXTURE" + KC], 1 === AC);
+       lC.NUM_MORPH_INFLUENCERS && (oC.push("morphTargetInfluences"), oC.push("morphTargetCount")), lC.BAKED_VERTEX_ANIMATION_TEXTURE && (oC.push("bakedVertexAnimationSettings"), oC.push("bakedVertexAnimationTextureSizeInverted"), oC.push("bakedVertexAnimationTime"), DC.push("bake … [truncated]
```

#### 46. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L647-L648` → after: `L2210-L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2210-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2210-L2216) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L647-L648)

```diff
-     function oR() {
-       RR.clear()
+     function gC(CC) {
+       let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+         lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+         aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       CC.addUniform("vReflectionInfos", 2), CC.addUniform("reflectionMatrix", 16), DC && CC.addUniform("vReflectionMicrosurfaceInfos", 3), lC && (CC.addUniform("vReflectionPosition", 3), CC.addUniform("vReflectionSize", 3)), oC && (CC.addUniform("vReflectionFilteringInfo", 2), CC … [truncated]
```

#### 47. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L650-L666` → after: `L2218-L2228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2218-L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2218-L2228) · [Before (L650-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L650-L666)

```diff
-     const iR = {
-         "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
-         "bad-app-name": "Illegal App name: '{$appName}",
-         "duplicate-app": "Firebase App named '{$appName}' already exists with different options or config",
-         "app-deleted": "Firebase App named '{$appName}' already deleted",
-         "no-options": "Need to provide options, when not being deployed to hosting via source.",
-         "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
-         "invalid-log-argument": "First argument to `onLog` must be null or a function.",
-         "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-get": "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-set": "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
-         "idb-delete": "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}."
-       },
-       LR = new nX.g("app", "Firebase", iR);
-     class cR {
-       constructor(XX, RX, CX) {
- ... (1 more removed lines; see GitHub link above)
+   },
+   42890: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => PC
+     });
+     var oC = lC(39144),
+       aC = lC(42843);
+     class PC extends aC.b {
+       constructor(CC, DC) {
+         let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         super(CC, DC, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new oC.d, this._storeEffectOnSubMeshes = lC
```

#### 48. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L668-L669` → after: `L2230-L2231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2230-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2230-L2231) · [Before (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L668-L669)

```diff
-       get automaticDataCollectionEnabled() {
-         return this.checkDestroyed(), this._automaticDataCollectionEnabled
+       getEffect() {
+         return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
```

#### 49. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L671-L672` → after: `L2233-L2234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2233-L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2233-L2234) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L671-L672)

```diff
-       set automaticDataCollectionEnabled(XX) {
-         this.checkDestroyed(), this._automaticDataCollectionEnabled = XX
+       isReady(CC, DC) {
+         return !!CC && (!this._storeEffectOnSubMeshes || (!CC.PU || 0 === CC.PU.length || this.isReadyForSubMesh(CC, CC.PU[0], DC)))
```

#### 50. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L674-L675` → after: `L2236-L2238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2236-L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2236-L2238) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L674-L675)

```diff
-       get name() {
-         return this.checkDestroyed(), this._name
+       _isReadyForSubMesh(CC) {
+         const DC = CC.materialDefines;
+         return !(this.checkReadyOnEveryCall || !CC.effect || !DC || DC._renderId !== this.YV().getRenderId())
```

#### 51. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L677-L678` → after: `L2240-L2241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2240-L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2240-L2241) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L677-L678)

```diff
-       get options() {
-         return this.checkDestroyed(), this._options
+       bindOnlyWorldMatrix(CC) {
+         this._activeEffect.setMatrix("world", CC)
```

#### 52. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L680-L681` → after: `L2243-L2244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2243-L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2243-L2244) · [Before (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L680-L681)

```diff
-       get config() {
-         return this.checkDestroyed(), this._config
+       bindOnlyNormalMatrix(CC) {
+         this._activeEffect.setMatrix("normalMatrix", CC)
```

#### 53. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L683-L684` → after: `L2246-L2247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2246-L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2246-L2247) · [Before (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L683-L684)

```diff
-       get container() {
-         return this._container
+       bind(CC, DC) {
+         DC && this.bindForSubMesh(CC, DC, DC.PU[0])
```

#### 54. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L686-L687` → after: `L2249-L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2249-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2249-L2252) · [Before (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L686-L687)

```diff
-       get isDeleted() {
-         return this._isDeleted
+       _afterBind(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           lC = arguments.length > 2 ? arguments[2] : void 0;
+         super._afterBind(CC, DC, lC), this.YV()._cachedEffect = DC, lC ? lC._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
```

#### 55. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L689-L690` → after: `L2254-L2256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2254-L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2254-L2256) · [Before (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L689-L690)

```diff
-       set isDeleted(XX) {
-         this._isDeleted = XX
+       _mustRebind(CC, DC, lC) {
+         let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
+         return lC._drawWrapper._forceRebindOnNextCall || CC.isCachedMaterialInvalid(this, DC, oC)
```

#### 56. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L692-L695` → after: `L2258-L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2258-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2258-L2259) · [Before (L692-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L692-L695)

```diff
-       checkDestroyed() {
-         if (this.isDeleted) throw LR.create("app-deleted", {
-           appName: this._name
-         })
+       dispose(CC, DC, lC) {
+         this._activeEffect = void 0, super.dispose(CC, DC, lC)
```

#### 57. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L698` → after: `L2262-L2268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2262-L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2262-L2268) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L698)

```diff
-     const dR = "9.23.0";
+   },
+   42902: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => PC,
+       h: () => aC
+     });
+     const oC = new WeakMap;
```

#### 58. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L701-L717` → after: `L2271-L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2271-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2271-L2273) · [Before (L701-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L701-L717)

```diff
-       let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         CX = XX;
-       if ("object" !== typeof RX) {
-         RX = {
-           name: RX
-         }
-       }
-       const aX = Object.assign({
-           name: tX,
-           automaticDataCollectionEnabled: !1
-         }, RX),
-         AX = aX.name;
-       if ("string" !== typeof AX || !AX) throw LR.create("bad-app-name", {
-         appName: String(AX)
-       });
-       if (CX || (CX = (0, nX.F)()), !CX) throw LR.create("no-options");
- ... (1 more removed lines; see GitHub link above)
+       const DC = CC.getVertexBuffers();
+       if (!DC) return null;
+       let lC = oC.get(CC);
```

#### 59. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L719-L722` → after: `L2275-L2295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2275-L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2275-L2295) · [Before (L719-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L719-L722)

```diff
-         if ((0, nX.B)(CX, oX.options) && (0, nX.B)(aX, oX.config)) return oX;
-         throw LR.create("duplicate-app", {
-           appName: AX
-         })
+         let CC = !1;
+         for (const oC in DC)
+           if (!lC.has(oC)) {
+             CC = !0;
+             break
+           } if (!CC) return lC
+       } else lC = new Map, oC.set(CC, lC);
+       for (const oC in DC) {
+         const CC = DC[oC];
+         if (CC) {
+           const DC = CC.byteOffset,
+             aC = CC.byteStride,
+             PC = CC.type,
+             AC = CC.normalized;
+           lC.set(oC, {
+             offset: DC,
+ ... (5 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L765-L876` → after: `L2301-L2304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2301-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2301-L2304) · [Before (L765-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L765-L876)

```diff
-       if (null !== XX && "function" !== typeof XX) throw LR.create("invalid-log-argument");
-       (0, aX.k)(XX, RX)
-     }
- 
-     function QR(XX) {
-       (0, aX.h)(XX)
-     }
-     const TR = "firebase-heartbeat-store";
-     let uR = null;
- 
-     function jR() {
-       return uR || (uR = function(XX, RX) {
-         let {
-           blocked: CX,
-           upgrade: fX,
-           blocking: aX,
- ... (96 more removed lines; see GitHub link above)
+       DC.forEach(((DC, lC) => {
+         const oC = `vp_${lC}_info`;
+         CC.setFloat4(oC, DC.offset, DC.stride, DC.type, DC.normalized ? 1 : 0)
+       }))
```

#### 61. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L878-L901` → after: `L2306-L2325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2306-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2306-L2325) · [Before (L878-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L878-L901)

```diff
-     class JR {
-       constructor(XX) {
-         this.app = XX, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
-       }
-       async runIndexedDBEnvironmentCheck() {
-         return !!(0, nX.db)() && (0, nX.pb)().then((() => !0)).catch((() => !1))
-       }
-       async read() {
-         if (await this._canUseIndexedDBPromise) {
-           return await async function(XX) {
-             try {
-               const RX = await jR();
-               return await RX.transaction(TR).objectStore(TR).get(zR(XX))
-             } catch (RX) {
-               if (RX instanceof nX.i) ZX.warn(RX.message);
-               else {
- ... (8 more removed lines; see GitHub link above)
+   },
+   42862: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => KC,
+       e: () => LC
+     });
+     var oC = lC(42530),
+       aC = lC(39144),
+       PC = lC(42534);
+     let AC = (() => {
+       var CC;
+       let DC, lC, aC = [];
+       return CC = class {
+         static extractMinAndMaxIndexed(CC, DC, lC, oC, aC, PC) {
+           for (let AC = lC; AC < lC + oC; AC++) {
+             const lC = 3 * DC[AC],
+ ... (4 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L904-L925` → after: `L2328-L2334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2328-L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2328-L2334) · [Before (L904-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L904-L925)

```diff
-         return {
-           heartbeats: []
-         }
-       }
-       async overwrite(XX) {
-         var RX;
-         if (await this._canUseIndexedDBPromise) {
-           const CX = await this.read();
-           return SR(this.app, {
-             lastSentHeartbeatDate: null !== (RX = XX.lastSentHeartbeatDate) && void 0 !== RX ? RX : CX.lastSentHeartbeatDate,
-             heartbeats: XX.heartbeats
-           })
-         }
-       }
-       async add(XX) {
-         var RX;
- ... (6 more removed lines; see GitHub link above)
+         static extractMinAndMax(CC, DC, lC, oC, aC, PC) {
+           for (let AC = DC, KC = DC * oC; AC < DC + lC; AC++, KC += oC) {
+             const DC = CC[KC],
+               lC = CC[KC + 1],
+               oC = CC[KC + 2];
+             aC.minimizeInPlaceFromFloats(DC, lC, oC), PC.maximizeInPlaceFromFloats(DC, lC, oC)
+           }
```

#### 63. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L930-L934` → after: `L2381-L2389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2381-L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2381-L2389) · [Before (L930-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L930-L934)

```diff
-     function pR(XX) {
-       return (0, nX.r)(JSON.stringify({
-         version: 2,
-         heartbeats: XX
-       })).length
+     function LC(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+         PC = arguments.length > 4 ? arguments[4] : void 0;
+       const KC = new aC.k(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+         LC = new aC.k(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+       return PC || (PC = 3), AC.extractMinAndMax(CC, DC, lC, PC, KC, LC), oC && (KC.x -= KC.x * oC.x + oC.y, KC.y -= KC.y * oC.x + oC.y, KC.z -= KC.z * oC.x + oC.y, LC.x += LC.x * oC.x + oC.y, LC.y += LC.y * oC.x + oC.y, LC.z += LC.z * oC.x + oC.y), {
+         minimum: KC,
+         maximum: LC
+       }
```

#### 64. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L939` → after: `L2392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2392) · [Before (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L939)

```diff
-   42491: (XX, RX, CX) => {
+   42848: (CC, DC, lC) => {
```

#### 65. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L941-L942` → after: `L2394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2394) · [Before (L941-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L941-L942)

```diff
-       d: () => oX,
-       h: () => aX
+       d: () => bC
```

#### 66. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L944` → after: `L2396-L2401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2396-L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2396-L2401) · [Before (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L944)

```diff
-     var fX = CX(42497);
+     var oC, aC = lC(42704),
+       PC = lC(42852),
+       AC = lC(42854),
+       KC = lC(42862),
+       LC = lC(42871),
+       vC = lC(42405);
```

#### 67. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L946-L950` → after: `L2403-L2445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2403-L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2403-L2445) · [Before (L946-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L946-L950)

```diff
-       constructor(XX, RX, CX) {
-         this.name = XX, this.instanceFactory = RX, this.type = CX, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
-       }
-       setInstantiationMode(XX) {
-         return this.instantiationMode = XX, this
+       get materialDefines() {
+         const CC = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
+         return "string" === typeof CC ? null : CC
+       }
+       set materialDefines(CC) {
+         (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = CC
+       }
+       _getDrawWrapper(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         CC = CC ?? this._engine.currentRenderPassId;
+         let lC = this._drawWrappers[CC];
+         return !lC && DC && (this._drawWrappers[CC] = lC = new LC.b(this._mesh.YV().eQ())), lC
+       }
+       _removeDrawWrapper(CC) {
+         let DC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[CC]?.dispose(DC), this._drawWrappers[CC] = void 0
+ ... (27 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L952-L953` → after: `L2447-L2448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2447-L2448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2447-L2448) · [Before (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L952-L953)

```diff
-       setMultipleInstances(XX) {
-         return this.multipleInstances = XX, this
+       static AddToMesh(CC, DC, lC, oC, aC, PC, AC) {
+         return new bC(CC, DC, lC, oC, aC, PC, AC, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
```

#### 69. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L955-L956` → after: `L2450-L2453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2450-L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2450-L2453) · [Before (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L955-L956)

```diff
-       setServiceProps(XX) {
-         return this.serviceProps = XX, this
+       constructor(CC, DC, lC, oC, aC, PC, AC) {
+         let KC = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
+           LC = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
+         this.materialIndex = CC, this.verticesStart = DC, this.verticesCount = lC, this.indexStart = oC, this.indexCount = aC, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastCollide … [truncated]
```

#### 70. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L958-L959` → after: `L2455-L2456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2455-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2455-L2456) · [Before (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L958-L959)

```diff
-       setInstanceCreatedCallback(XX) {
-         return this.onInstanceCreated = XX, this
+       get IsGlobal() {
+         return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
```

#### 71. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L961-L1020` → after: `L2458-L2459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2458-L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2458-L2459) · [Before (L961-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L961-L1020)

```diff
-     }
-     const nX = "[DEFAULT]";
-     class AX {
-       constructor(XX, RX) {
-         this.name = XX, this.container = RX, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
-       }
-       get(XX) {
-         const RX = this.normalizeInstanceIdentifier(XX);
-         if (!this.instancesDeferred.has(RX)) {
-           const XX = new fX.e;
-           if (this.instancesDeferred.set(RX, XX), this.isInitialized(RX) || this.shouldAutoInitialize()) try {
-             const CX = this.getOrInitializeService({
-               instanceIdentifier: RX
-             });
-             CX && XX.resolve(CX)
-           } catch (CX) {}
- ... (44 more removed lines; see GitHub link above)
+       cW() {
+         return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.cW() : this._boundingInfo
```

#### 72. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1022-L1024` → after: `L2461-L2462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2461-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2461-L2462) · [Before (L1022-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L1022-L1024)

```diff
-       clearInstance() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nX;
-         this.instancesDeferred.delete(XX), this.instancesOptions.delete(XX), this.instances.delete(XX)
+       setBoundingInfo(CC) {
+         return this._boundingInfo = CC, this
```

#### 73. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1026-L1028` → after: `L2464-L2465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2464-L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2464-L2465) · [Before (L1026-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L1026-L1028)

```diff
-       async delete() {
-         const XX = Array.from(this.instances.values());
-         await Promise.all([...XX.filter((XX => "INTERNAL" in XX)).map((XX => XX.INTERNAL.delete())), ...XX.filter((XX => "_delete" in XX)).map((XX => XX._delete()))])
+       getMesh() {
+         return this._mesh
```

#### 74. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1030-L1031` → after: `L2467-L2468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2467-L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2467-L2468) · [Before (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L1030-L1031)

```diff
-       isComponentSet() {
-         return null != this.component
+       getRenderingMesh() {
+         return this._renderingMesh
```

#### 75. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1033-L1035` → after: `L2470-L2471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2470-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2470-L2471) · [Before (L1033-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L1033-L1035)

```diff
-       isInitialized() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nX;
-         return this.instances.has(XX)
+       getReplacementMesh() {
+         return this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null
```

#### 76. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1037-L1039` → after: `L2473-L2475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2473-L2475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2473-L2475) · [Before (L1037-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L1037-L1039)

```diff
-       getOptions() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nX;
-         return this.instancesOptions.get(XX) || {}
+       getEffectiveMesh() {
+         const CC = this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
+         return CC || this._renderingMesh
```

#### 77. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1041-L1053` → after: `L2477-L2483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2477-L2483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2477-L2483) · [Before (L1041-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L1041-L1053)

```diff
-       initialize() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         const {
-           options: RX = {}
-         } = XX, CX = this.normalizeInstanceIdentifier(XX.instanceIdentifier);
-         if (this.isInitialized(CX)) throw Error(`${this.name}(${CX}) has already been initialized`);
-         if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
-         const fX = this.getOrInitializeService({
-           instanceIdentifier: CX,
-           options: RX
-         });
-         for (const [aX, nX] of this.instancesDeferred.entries()) {
-           CX === this.normalizeInstanceIdentifier(aX) && nX.resolve(fX)
+       OQ() {
+         let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         const DC = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
+         if (!DC) return CC && this._mesh.YV()._hasDefaultMaterial ? this._mesh.YV().defaultMaterial : null;
+         if (this._isMultiMaterial(DC)) {
+           const CC = DC.getSubMaterial(this.materialIndex);
+           return this._currentMaterial !== CC && (this._currentMaterial = CC, this.resetDrawCache()), CC
```

#### 78. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1057-L1169` → after: `L2487-L2488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2487-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2487-L2488) · [Before (L1057-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L1057-L1169)

```diff
-       sd(XX, RX) {
-         var CX;
-         const fX = this.normalizeInstanceIdentifier(RX),
-           aX = null !== (CX = this.onInitCallbacks.get(fX)) && void 0 !== CX ? CX : new Set;
-         aX.add(XX), this.onInitCallbacks.set(fX, aX);
-         const nX = this.instances.get(fX);
-         return nX && XX(nX, fX), () => {
-           aX.delete(XX)
-         }
-       }
-       invokeOnInitCallbacks(XX, RX) {
-         const CX = this.onInitCallbacks.get(RX);
-         if (CX)
-           for (const aX of CX) try {
-             aX(XX, RX)
-           } catch (fX) {}
- ... (97 more removed lines; see GitHub link above)
+       _isMultiMaterial(CC) {
+         return void 0 !== CC.getSubMaterial
```

#### 79. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1171-L1176` → after: `L2490-L2554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2490-L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2490-L2554) · [Before (L1171-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L1171-L1176)

```diff
-       set logHandler(XX) {
-         if ("function" !== typeof XX) throw new TypeError("Value assigned to `logHandler` must be a function");
-         this._logHandler = XX
-       }
-       get userLogHandler() {
-         return this._userLogHandler
+       refreshBoundingInfo() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
+         if (CC || (CC = this._renderingMesh.getVerticesData(aC.l.PositionKind)), !CC) return this._boundingInfo = this._mesh.cW(), this;
+         const DC = this._renderingMesh.VaC();
+         let lC;
+         if (0 === this.indexStart && this.indexCount === DC.length) {
+           const CC = this._renderingMesh.cW();
+           lC = {
+             minimum: CC.minimum.clone(),
+             maximum: CC.maximum.clone()
+           }
+         } else lC = (0, KC.d)(CC, DC, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
+         return this._boundingInfo ? this._boundingInfo.reConstruct(lC.minimum, lC.maximum) : this._boundingInfo = new AC.d(lC.minimum, lC.maximum), this
+       }
+       _checkCollision(CC) {
+ ... (49 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1178-L1179` → after: `L2556-L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2556-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2556-L2564) · [Before (L1178-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L1178-L1179)

```diff
-       set userLogHandler(XX) {
-         this._userLogHandler = XX
+       _intersectLines(CC, DC, lC, oC, aC) {
+         let AC = null;
+         for (let KC = this.indexStart; KC < this.indexStart + this.indexCount; KC += 2) {
+           const LC = DC[lC[KC]],
+             vC = DC[lC[KC + 1]],
+             bC = CC.intersectionSegment(LC, vC, oC);
+           if (!(bC < 0) && ((aC || !AC || bC < AC.distance) && (AC = new PC.c(null, null, bC), AC.faceId = KC / 2, aC))) break
+         }
+         return AC
```

#### 81. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1181-L1183` → after: `L2566-L2574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2566-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2566-L2574) · [Before (L1181-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L1181-L1183)

```diff
-       debug() {
-         for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
-         this._userLogHandler && this._userLogHandler(this, aX.DEBUG, ...RX), this._logHandler(this, aX.DEBUG, ...RX)
+       _intersectUnIndexedLines(CC, DC, lC, oC, aC) {
+         let AC = null;
+         for (let KC = this.verticesStart; KC < this.verticesStart + this.verticesCount; KC += 2) {
+           const lC = DC[KC],
+             LC = DC[KC + 1],
+             vC = CC.intersectionSegment(lC, LC, oC);
+           if (!(vC < 0) && ((aC || !AC || vC < AC.distance) && (AC = new PC.c(null, null, vC), AC.faceId = KC / 2, aC))) break
+         }
+         return AC
```

#### 82. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1185-L1187` → after: `L2576-L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2576-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2576-L2599) · [Before (L1185-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L1185-L1187)

```diff
-       log() {
-         for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
-         this._userLogHandler && this._userLogHandler(this, aX.VERBOSE, ...RX), this._logHandler(this, aX.VERBOSE, ...RX)
+       _intersectTriangles(CC, DC, lC, oC, aC, PC, AC) {
+         let KC = null,
+           LC = -1;
+         for (let vC = this.indexStart; vC < this.indexStart + this.indexCount - (3 - oC); vC += oC) {
+           LC++;
+           const oC = lC[vC],
+             bC = lC[vC + 1],
+             cC = lC[vC + 2];
+           if (aC && 4294967295 === cC) {
+             vC += 2;
+             continue
+           }
+           const hC = DC[oC],
+             kC = DC[bC],
+             QC = DC[cC];
+           if (!hC || !kC || !QC) continue;
+ ... (8 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1189-L1191` → after: `L2601-L2614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2601-L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2601-L2614) · [Before (L1189-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L1189-L1191)

```diff
-       info() {
-         for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
-         this._userLogHandler && this._userLogHandler(this, aX.INFO, ...RX), this._logHandler(this, aX.INFO, ...RX)
+       _intersectUnIndexedTriangles(CC, DC, lC, oC, aC) {
+         let PC = null;
+         for (let AC = this.verticesStart; AC < this.verticesStart + this.verticesCount; AC += 3) {
+           const lC = DC[AC],
+             KC = DC[AC + 1],
+             LC = DC[AC + 2];
+           if (aC && !aC(lC, KC, LC, CC, -1, -1, -1)) continue;
+           const vC = CC.intersectsTriangle(lC, KC, LC);
+           if (vC) {
+             if (vC.distance < 0) continue;
+             if ((oC || !PC || vC.distance < PC.distance) && (PC = vC, PC.faceId = AC / 3, oC)) break
+           }
+         }
+         return PC
```

#### 84. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1193-L1195` → after: `L2616-L2617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2616-L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2616-L2617) · [Before (L1193-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L1193-L1195)

```diff
-       warn() {
-         for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
-         this._userLogHandler && this._userLogHandler(this, aX.WARN, ...RX), this._logHandler(this, aX.WARN, ...RX)
+       _rebuild() {
+         this._linesIndexBuffer && (this._linesIndexBuffer = null)
```

#### 85. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1197-L1199` → after: `L2619-L2626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2619-L2626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2619-L2626) · [Before (L1197-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L1197-L1199)

```diff
-       error() {
-         for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
-         this._userLogHandler && this._userLogHandler(this, aX.ERROR, ...RX), this._logHandler(this, aX.ERROR, ...RX)
+       clone(CC, DC) {
+         const lC = new bC(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, CC, DC, !1);
+         if (!this.IsGlobal) {
+           const CC = this.cW();
+           if (!CC) return lC;
+           lC._boundingInfo = new AC.d(CC.minimum, CC.maximum)
+         }
+         return lC
```

#### 86. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1201-L1230` → after: `L2628-L2644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2628-L2644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2628-L2644) · [Before (L1201-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L1201-L1230)

```diff
-     }
- 
-     function cX(XX) {
-       fX.forEach((RX => {
-         RX.setLogLevel(XX)
-       }))
-     }
- 
-     function dX(XX, RX) {
-       for (const CX of fX) {
-         let fX = null;
-         RX && RX.level && (fX = nX[RX.level]), CX.userLogHandler = null === XX ? null : function(RX, CX) {
-           for (var nX = arguments.length, AX = new Array(nX > 2 ? nX - 2 : 0), oX = 2; oX < nX; oX++) AX[oX - 2] = arguments[oX];
-           const iX = AX.map((XX => {
-             if (null == XX) return null;
-             if ("string" === typeof XX) return XX;
- ... (14 more removed lines; see GitHub link above)
+       dispose() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         this._linesIndexBuffer && (this._mesh.YV().eQ()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
+         const DC = this._mesh.PU.indexOf(this);
+         this._mesh.PU.splice(DC, 1), this.resetDrawCache(void 0, CC)
+       }
+       getClassName() {
+         return "SubMesh"
+       }
+       static CreateFromIndices(CC, DC, lC, oC, aC) {
+         let PC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+           AC = Number.MAX_VALUE,
+           KC = -Number.MAX_VALUE;
+         const LC = (aC || oC).VaC();
+         for (let vC = DC; vC < DC + lC; vC++) {
+           const CC = LC[vC];
+ ... (1 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L1233` → after: `L2648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR2648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/304.js#L2648) · [Before (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/304.js#L1233)

```diff
-     }
+     }(oC = bC.prototype).projectToRef ?? (oC.projectToRef = (0, vC.i)("SubMesh", "projectToRef"))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/305.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/305.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e)

#### 1. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L5-L18` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L4-L6) · [Before (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L5-L18)

```diff
-   42504: (XX, RX, CX) => {
-     CX.r(RX), CX.d(RX, {
-       getAnalytics: () => HR,
-       getGoogleAnalyticsClientId: () => ER,
-       initializeAnalytics: () => sR,
-       isSupported: () => OR,
-       logEvent: () => CC,
-       setAnalyticsCollectionEnabled: () => XC,
-       setConsent: () => fC,
-       setCurrentScreen: () => gR,
-       setDefaultEventParameters: () => RC,
-       setUserId: () => tR,
-       setUserProperties: () => rR,
-       settings: () => IR
+   54434: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => oC
```

#### 2. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L20-L35` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L8-L26) · [Before (L20-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L20-L35)

```diff
-     var fX = CX(42486),
-       aX = CX(42502),
-       nX = CX(42497),
-       AX = CX(42491);
-     let oX, iX;
-     const LX = new WeakMap,
-       cX = new WeakMap,
-       dX = new WeakMap,
-       hX = new WeakMap,
-       PX = new WeakMap;
-     let GX = {
-       get(XX, RX, CX) {
-         if (XX instanceof IDBTransaction) {
-           if ("done" === RX) return cX.get(XX);
-           if ("objectStoreNames" === RX) return XX.objectStoreNames || dX.get(XX);
-           if ("store" === RX) return CX.objectStoreNames[1] ? void 0 : CX.objectStore(CX.objectStoreNames[0])
+     class oC {}
+     oC.AUTOSAMPLERSUFFIX = "Sampler", oC.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", oC.ALPHA_DISABLE = 0, oC.ALPHA_ADD = 1, oC.ALPHA_COMBINE = 2, oC.ALPHA_SUBTRACT = 3, oC.ALPHA_MULTIPLY = 4, oC.ALPHA_MAXIMIZED = 5, oC.ALPHA_ONEONE = 6, oC.ALPHA_PREMULTIPLIED = 7, oC.ALPH … [truncated]
+   },
+   54413: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => LC
+     });
+     var oC = lC(42530),
+       aC = lC(42534),
+       PC = lC(39144),
+       AC = lC(42801),
+       KC = lC(42772);
+     let LC = (() => {
+       var CC;
+       let DC, lC, LC, vC, bC = AC.e,
+         cC = [];
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L37-L53` → after: `L28-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L28-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L28-L185) · [Before (L37-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L37-L53)

```diff
-         return bX(XX[RX])
-       },
-       set: (XX, RX, CX) => (XX[RX] = CX, !0),
-       has: (XX, RX) => XX instanceof IDBTransaction && ("done" === RX || "store" === RX) || RX in XX
-     };
- 
-     function NX(XX) {
-       return XX !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (iX || (iX = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(XX) ? function() {
-         for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
-         return XX.apply(QX(this), CX), bX(LX.get(this))
-       } : function() {
-         for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
-         return bX(XX.apply(QX(this), CX))
-       } : function(RX) {
-         for (var CX = arguments.length, fX = new Array(CX > 1 ? CX - 1 : 0), aX = 1; aX < CX; aX++) fX[aX - 1] = arguments[aX];
-         const nX = XX.call(QX(this), RX, ...fX);
- ... (1 more removed lines; see GitHub link above)
+         _setPosition(CC) {
+           this._position = CC
+         }
+         get position() {
+           return this._position
+         }
+         set position(CC) {
+           this._setPosition(CC)
+         }
+         _setDirection(CC) {
+           this._direction = CC
+         }
+         get direction() {
+           return this._direction
+         }
+         set direction(CC) {
+ ... (142 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L55-L213` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L187-L188) · [Before (L55-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L55-L213)

```diff
-     }
- 
-     function eX(XX) {
-       return "function" === typeof XX ? NX(XX) : (XX instanceof IDBTransaction && function(XX) {
-         if (cX.has(XX)) return;
-         const RX = new Promise(((RX, CX) => {
-           const fX = () => {
-               XX.removeEventListener("complete", aX), XX.removeEventListener("error", nX), XX.removeEventListener("abort", nX)
-             },
-             aX = () => {
-               RX(), fX()
-             },
-             nX = () => {
-               CX(XX.error || new DOMException("AbortError", "AbortError")), fX()
-             };
-           XX.addEventListener("complete", aX), XX.addEventListener("error", nX), XX.addEventListener("abort", nX)
- ... (143 more removed lines; see GitHub link above)
+       update(CC) {
+         this.updateMipLevel(CC, 0)
```

#### 5. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L215-L385` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L190-L191) · [Before (L215-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L215-L385)

```diff
-     }
- 
-     function YX(XX) {
-       return `${XX.appName}!${XX.appId}`
-     }
-     const DX = new Map;
- 
-     function IX(XX, RX) {
-       const CX = YX(XX);
-       wX(CX, RX),
-         function(XX, RX) {
-           const CX = sX();
-           CX && CX.postMessage({
-             key: XX,
-             fid: RX
-           });
- ... (155 more removed lines; see GitHub link above)
+       updateMipLevel(CC, DC) {
+         this._getEngine().updateRawTexture(this._texture, CC, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, DC), this._waitingForData = !1
```

#### 6. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L387-L396` → after: `L193-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L193-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L193-L196) · [Before (L387-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L387-L396)

```diff
-     }
-     async function fR(XX) {
-       let RX = await aR(XX.appConfig);
-       for (; 1 === RX.registrationStatus;) await KX(100), RX = await aR(XX.appConfig);
-       if (0 === RX.registrationStatus) {
-         const {
-           installationEntry: RX,
-           registrationPromise: CX
-         } = await CR(XX);
-         return CX || RX
+       clone() {
+         if (!this._texture) return super.clone();
+         const CC = new aC(null, this.getSize().width, this.getSize().height, this.format, this.YV(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
+         return CC._texture = this._texture, this._texture.incrementReferences(), CC
```

#### 7. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L398-L432` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L198-L199) · [Before (L398-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L398-L432)

```diff
-       return RX
-     }
- 
-     function aR(XX) {
-       return RR(XX, (XX => {
-         if (!XX) throw MX.create("installation-not-found");
-         return nR(XX)
-       }))
-     }
- 
-     function nR(XX) {
-       return 1 === (RX = XX).registrationStatus && RX.registrationTime + ZX < Date.now() ? {
-         fid: XX.fid,
-         registrationStatus: 0
-       } : XX;
-       var RX
- ... (19 more removed lines; see GitHub link above)
+       isReady() {
+         return super.isReady() && !this._waitingForData
```

#### 8. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L434-L447` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L201-L202) · [Before (L434-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L434-L447)

```diff
-       const oX = {
-           installation: {
-             sdkVersion: JX,
-             appId: CX.appId
-           }
-         },
-         iX = {
-           method: "POST",
-           headers: nX,
-           body: JSON.stringify(oX)
-         },
-         LX = await vX((() => fetch(aX, iX)));
-       if (LX.ok) {
-         return xX(await LX.json())
+       static CreateLuminanceTexture(CC, DC, lC, oC) {
+         return new aC(CC, DC, lC, 1, oC, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
```

#### 9. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L449-L599` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L204-L205) · [Before (L449-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L449-L599)

```diff
-       throw await yX("Generate Auth Token", LX)
-     }
-     async function oR(XX) {
-       let RX, CX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const fX = await RR(XX.appConfig, (fX => {
-         if (!LR(fX)) throw MX.create("not-registered");
-         const aX = fX.authToken;
-         if (!CX && function(XX) {
-             return 2 === XX.requestStatus && ! function(XX) {
-               const RX = Date.now();
-               return RX < XX.creationTime || XX.creationTime + XX.expiresIn < RX + BX
-             }(XX)
-           }(aX)) return fX;
-         if (1 === aX.requestStatus) return RX = async function(XX, RX) {
-           let CX = await iR(XX.appConfig);
-           for (; 1 === CX.authToken.requestStatus;) await KX(100), CX = await iR(XX.appConfig);
- ... (135 more removed lines; see GitHub link above)
+       static CreateLuminanceAlphaTexture(CC, DC, lC, oC) {
+         return new aC(CC, DC, lC, 2, oC, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
```

#### 10. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L601-L675` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L207-L208) · [Before (L601-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L601-L675)

```diff
-       return XX
-     }
- 
-     function jR(XX) {
-       return Promise.all(XX.map((XX => XX.catch((XX => XX)))))
-     }
- 
-     function SR(XX, RX) {
-       const CX = function(XX, RX) {
-           let CX;
-           return window.trustedTypes && (CX = window.trustedTypes.createPolicy(XX, RX)), CX
-         }("firebase-js-sdk-policy", {
-           createScriptURL: uR
-         }),
-         fX = document.createElement("script"),
-         aX = `${eR}?l=${XX}&id=${RX}`;
- ... (59 more removed lines; see GitHub link above)
+       static CreateAlphaTexture(CC, DC, lC, oC) {
+         return new aC(CC, DC, lC, 0, oC, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
```

#### 11. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L677-L682` → after: `L210-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L210-L211) · [Before (L677-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L677-L682)

```diff
-     }
-     const WR = new class {
-       constructor() {
-         let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-           RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
-         this.throttleMetadata = XX, this.intervalMillis = RX
+       static CreateRGBTexture(CC, DC, lC, oC) {
+         return new aC(CC, DC, lC, 4, oC, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L684-L685` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L213-L214) · [Before (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L684-L685)

```diff
-       getThrottleMetadata(XX) {
-         return this.throttleMetadata[XX]
+       static CreateRGBATexture(CC, DC, lC, oC) {
+         return new aC(CC, DC, lC, 5, oC, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L687-L688` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L216-L217) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L687-L688)

```diff
-       setThrottleMetadata(XX, RX) {
-         this.throttleMetadata[XX] = RX
+       static CreateRGBAStorageTexture(CC, DC, lC, oC) {
+         return new aC(CC, DC, lC, 5, oC, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L690-L691` → after: `L219-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L219-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L219-L223) · [Before (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L690-L691)

```diff
-       deleteThrottleMetadata(XX) {
-         delete this.throttleMetadata[XX]
+       static CreateRTexture(CC, DC, lC, PC) {
+         let AC = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           KC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           LC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : oC.c.TRILINEAR_SAMPLINGMODE;
+         return new aC(CC, DC, lC, 6, PC, AC, KC, LC, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
```

#### 15. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L693-L715` → after: `L225-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L225-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L225-L229) · [Before (L693-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L693-L715)

```diff
-     };
- 
-     function ZR(XX) {
-       return new Headers({
-         Accept: "application/json",
-         "x-goog-api-key": XX
-       })
-     }
-     async function JR(XX) {
-       let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WR,
-         CX = arguments.length > 2 ? arguments[2] : void 0;
-       const {
-         appId: fX,
-         apiKey: aX,
-         measurementId: nX
-       } = XX.options;
- ... (7 more removed lines; see GitHub link above)
+       static CreateRStorageTexture(CC, DC, lC, PC) {
+         let AC = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           KC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           LC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : oC.c.TRILINEAR_SAMPLINGMODE;
+         return new aC(CC, DC, lC, 6, PC, AC, KC, LC, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
```

#### 16. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L730-L758` → after: `L232-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L232-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L232-L261) · [Before (L730-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L730-L758)

```diff
-     async function pR(XX, RX, CX) {
-       let {
-         throttleEndTimeMillis: fX,
-         backoffCount: aX
-       } = RX, AX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : WR;
-       var oX;
-       const {
-         appId: iX,
-         measurementId: LX
-       } = XX;
-       try {
-         await
-         function(XX, RX) {
-           return new Promise(((CX, fX) => {
-             const aX = Math.max(RX - Date.now(), 0),
-               nX = setTimeout(CX, aX);
- ... (13 more removed lines; see GitHub link above)
+   },
+   54469: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => oC.c
+     });
+     var oC = lC(42968);
+     (0, oC.e)()
+   },
+   54419: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => oC.c
+     });
+     var oC = lC(42991);
+     (0, oC.g)()
+   },
+   42991: (CC, DC, lC) => {
+ ... (14 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L760-L793` → after: `L263-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L263-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L263-L280) · [Before (L760-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L760-L793)

```diff
-       try {
-         const RX = await async function(XX) {
-           var RX;
-           const {
-             appId: CX,
-             apiKey: fX
-           } = XX, aX = {
-             method: "GET",
-             headers: ZR(fX)
-           }, nX = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", CX), AX = await fetch(nX, aX);
-           if (200 !== AX.status && 304 !== AX.status) {
-             let XX = "";
-             try {
-               const CX = await AX.json();
-               (null === (RX = CX.error) || void 0 === RX ? void 0 : RX.message) && (XX = CX.error.message)
-             } catch (oX) {}
- ... (18 more removed lines; see GitHub link above)
+       constructor(CC) {
+         let DC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           oC = arguments.length > 5 ? arguments[5] : void 0,
+           aC = arguments.length > 6 ? arguments[6] : void 0,
+           KC = arguments.length > 7 ? arguments[7] : void 0;
+         super(CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, DC, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = oC, this.useVertexAlpha = aC, this.color = new  … [truncated]
+         const LC = {
+           attributes: [AC.l.PositionKind],
+           uniforms: ["world", "viewProjection"],
+           needAlphaBlending: !0,
+           defines: [],
+           useClipPlane: null,
+           shaderLanguage: 0
+         };
+         if (this.useVertexAlpha ? LC.defines.push("#define VERTEXALPHA") : LC.needAlphaBlending = !1, this.useVertexColor ? (LC.defines.push("#define VERTEXCOLOR"), LC.attributes.push(AC.l.ColorKind)) : (LC.uniforms.push("color"), this._color4 = new PC.f), KC) this.material = KC;
+         else {
+ ... (2 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L795` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L282-L283) · [Before (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L795)

```diff
-           throw cX
+           const CC = new bC.o("colorShader", this.YV(), "color", LC, !1);
+           CC.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(CC)
```

#### 19. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L804-L807` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L286-L287) · [Before (L804-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L804-L807)

```diff
-     }
-     class BR {
-       constructor() {
-         this.listeners = []
+       getClassName() {
+         return "LinesMesh"
```

#### 20. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L809-L810` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L289-L290) · [Before (L809-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L809-L810)

```diff
-       addEventListener(XX) {
-         this.listeners.push(XX)
+       get material() {
+         return this._internalAbstractMeshDataInfo._material
```

#### 21. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L812-L813` → after: `L292-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L292-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L292-L296) · [Before (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L812-L813)

```diff
-       abort() {
-         this.listeners.forEach((XX => XX()))
+       set material(CC) {
+         const DC = this.material;
+         if (DC === CC) return;
+         const lC = DC && this._ownsMaterial;
+         this._ownsMaterial = !1, this._setInternalMaterial(CC), lC && DC?.dispose()
```

#### 22. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L815-L855` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L298-L299) · [Before (L815-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L815-L855)

```diff
-     }
-     let VR, MR;
- 
-     function UR(XX) {
-       MR = XX
-     }
- 
-     function FR(XX) {
-       VR = XX
-     }
-     async function xR(XX, RX, CX, fX, aX, AX, oX) {
-       var iX;
-       const LX = JR(XX);
-       LX.then((RX => {
-         CX[RX.measurementId] = RX.appId, XX.options.measurementId && RX.measurementId !== XX.options.measurementId && bR.warn(`The measurement ID in the local Firebase config (${XX.options.measurementId}) does not match the measurement ID fetched from the server (${RX.measurement … [truncated]
-       })).catch((XX => bR.error(XX))), RX.push(LX);
- ... (25 more removed lines; see GitHub link above)
+       _setInternalMaterial(CC) {
+         this._setMaterial(CC), this.material && (this.material.fillMode = vC.b.LineListDrawMode, this.material.disableLighting = !0)
```

#### 23. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L857-L858` → after: `L301-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L301-L302) · [Before (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L857-L858)

```diff
-       _delete() {
-         return delete kR[this.app.options.appId], Promise.resolve()
+       get checkCollisions() {
+         return !1
```

#### 24. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L860-L881` → after: `L304-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L304-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L304-L314) · [Before (L860-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L860-L881)

```diff
-     }
-     let kR = {},
-       mR = [];
-     const vR = {};
-     let KR, qR, lR = "dataLayer",
-       YR = "gtag",
-       DR = !1;
- 
-     function IR(XX) {
-       if (DR) throw TR.create("already-initialized");
-       XX.dataLayerName && (lR = XX.dataLayerName), XX.gtagName && (YR = XX.gtagName)
-     }
- 
-     function wR(XX, RX, CX) {
-       ! function() {
-         const XX = [];
- ... (6 more removed lines; see GitHub link above)
+       set checkCollisions(CC) {}
+       _bind(CC, DC) {
+         if (!this._geometry) return this;
+         const lC = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
+         if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(DC, lC) : this._geometry._bind(DC, lC, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMate … [truncated]
+           const {
+             r: CC,
+             g: DC,
+             b: lC
+           } = this.color;
+           this._color4.set(CC, DC, lC, this.alpha), this.material.setColor4("color", this._color4)
```

#### 25. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L883-L888` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L316) · [Before (L883-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L883-L888)

```diff
-       }();
-       const fX = XX.options.appId;
-       if (!fX) throw TR.create("no-app-id");
-       if (!XX.options.apiKey) {
-         if (!XX.options.measurementId) throw TR.create("no-api-key");
-         bR.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${XX.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
+         return this
```

#### 26. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L890-L911` → after: `L318-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L318-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L318-L321) · [Before (L890-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L890-L911)

```diff
-       if (null != kR[fX]) throw TR.create("already-exists", {
-         id: fX
-       });
-       if (!DR) {
-         ! function(XX) {
-           let RX = [];
-           Array.isArray(window[XX]) ? RX = window[XX] : window[XX] = RX
-         }(lR);
-         const {
-           wrappedGtag: XX,
-           gtagCore: RX
-         } = function(XX, RX, CX, fX, aX) {
-           let nX = function() {
-             for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
-             window[fX].push(arguments)
-           };
- ... (6 more removed lines; see GitHub link above)
+       _draw(CC, DC, lC) {
+         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
+         const oC = this.YV().eQ();
+         return this._unIndexed ? oC.drawArraysType(vC.b.LineListDrawMode, CC.verticesStart, CC.verticesCount, lC) : oC.drawElementsType(vC.b.LineListDrawMode, CC.indexStart, CC.indexCount, lC), this
```

#### 27. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L913-L930` → after: `L323-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L323-L325) · [Before (L913-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L913-L930)

```diff
-       kR[fX] = xR(XX, mR, vR, RX, KR, lR, CX);
-       return new yR(XX)
-     }
- 
-     function HR() {
-       let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, fX.M)();
-       XX = (0, nX.Q)(XX);
-       const RX = (0, fX.x)(XX, NR);
-       return RX.isInitialized() ? RX.getImmediate() : sR(XX)
-     }
- 
-     function sR(XX) {
-       let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const CX = (0, fX.x)(XX, NR);
-       if (CX.isInitialized()) {
-         const XX = CX.getImmediate();
- ... (2 more removed lines; see GitHub link above)
+       dispose(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || DC) && this.material?.dispose(!1, !1, !0), super.dispose(CC)
```

#### 28. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L932-L943` → after: `L327-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L327-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L327-L334) · [Before (L932-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L932-L943)

```diff
-       return CX.initialize({
-         options: RX
-       })
-     }
-     async function OR() {
-       if ((0, nX.W)()) return !1;
-       if (!(0, nX.l)()) return !1;
-       if (!(0, nX.db)()) return !1;
-       try {
-         return await (0, nX.pb)()
-       } catch (XX) {
-         return !1
+       clone(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           lC = arguments.length > 2 ? arguments[2] : void 0;
+         if (DC && void 0 === DC._addToSceneRootNodes) {
+           const lC = DC;
+           return lC.source = this, new hC(CC, this.YV(), lC.parent, lC.source, lC.doNotCloneChildren)
+         }
+         return new hC(CC, this.YV(), DC, this, lC)
```

#### 29. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L945-L986` → after: `L336-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L336-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L336-L340) · [Before (L945-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L945-L986)

```diff
-     }
- 
-     function gR(XX, RX, CX) {
-       XX = (0, nX.Q)(XX), async function(XX, RX, CX, fX) {
-         if (fX && fX.global) return XX("set", {
-           screen_name: CX
-         }), Promise.resolve();
-         XX("config", await RX, {
-           update: !0,
-           screen_name: CX
-         })
-       }(qR, kR[XX.app.options.appId], RX, CX).catch((XX => bR.error(XX)))
-     }
-     async function ER(XX) {
-       return XX = (0, nX.Q)(XX), async function(XX, RX) {
-         const CX = await RX;
- ... (26 more removed lines; see GitHub link above)
+       createInstance(CC) {
+         const DC = new kC(CC, this);
+         if (this.vW) {
+           DC.vW = {};
+           for (const CC in this.vW) DC.vW[CC] = this.vW[CC]
```

#### 30. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L988-L1003` → after: `L342-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L342-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L342-L350) · [Before (L988-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L988-L1003)

```diff
-         XX("config", await RX, {
-           update: !0,
-           user_properties: CX
-         })
-       }(qR, kR[XX.app.options.appId], RX, CX).catch((XX => bR.error(XX)))
-     }
- 
-     function XC(XX, RX) {
-       XX = (0, nX.Q)(XX), async function(XX, RX) {
-         const CX = await XX;
-         window[`ga-disable-${CX}`] = !RX
-       }(kR[XX.app.options.appId], RX).catch((XX => bR.error(XX)))
-     }
- 
-     function RC(XX) {
-       qR ? qR("set", XX) : FR(XX)
+         return DC
+       }
+       serialize(CC) {
+         super.serialize(CC), CC.color = this.color.OaC(), CC.alpha = this.alpha
+       }
+       static Parse(CC, DC) {
+         const lC = new hC(CC.name, DC);
+         return lC.color = PC.e.FromArray(CC.color), lC.alpha = CC.alpha, lC
+       }
```

#### 31. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1005-L1015` → after: `L352-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L352-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L352-L359) · [Before (L1005-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L1005-L1015)

```diff
- 
-     function CC(XX, RX, CX, fX) {
-       XX = (0, nX.Q)(XX), async function(XX, RX, CX, fX, aX) {
-         if (aX && aX.global) XX("event", CX, fX);
-         else {
-           const aX = await RX;
-           XX("event", CX, Object.assign(Object.assign({}, fX), {
-             send_to: aX
-           }))
-         }
-       }(qR, kR[XX.app.options.appId], RX, CX, fX).catch((XX => bR.error(XX)))
+     hC.ForceGLSL = !1;
+     class kC extends LC.c {
+       constructor(CC, DC) {
+         super(CC, DC), this.intersectionThreshold = DC.intersectionThreshold
+       }
+       getClassName() {
+         return "InstancedLinesMesh"
+       }
```

#### 32. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L1018-L1039` → after: `L363-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L363-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/305.js#L363-L365) · [Before (L1018-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/305.js#L1018-L1039)

```diff
-     function fC(XX) {
-       qR ? qR("consent", "update", XX) : UR(XX)
-     }
-     const aC = "@firebase/analytics",
-       nC = "0.10.0";
-     (0, fX.z)(new AX.h(NR, ((XX, RX) => {
-       let {
-         options: CX
-       } = RX;
-       return wR(XX.getProvider("app").getImmediate(), XX.getProvider("installations-internal").getImmediate(), CX)
-     }), "PUBLIC")), (0, fX.z)(new AX.h("analytics-internal", (function(XX) {
-       try {
-         const RX = XX.getProvider(NR).getImmediate();
-         return {
-           logEvent: (XX, CX, fX) => CC(RX, XX, CX, fX)
-         }
- ... (6 more removed lines; see GitHub link above)
+     function rC() {
+       QC || (QC = !0, KC.b._LinesMeshParser = (CC, DC) => hC.Parse(CC, DC))
+     }(oC = hC.prototype).enableEdgesRendering ?? (oC.enableEdgesRendering = (0, cC.i)("LinesMesh", "enableEdgesRendering")), (aC = kC.prototype).enableEdgesRendering ?? (aC.enableEdgesRendering = (0, cC.i)("InstancedLinesMesh", "enableEdgesRendering"))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/306.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/306.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2)

#### 1. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L5-L3926` → after: `L4-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L4-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/306.js#L4-L239) · [Before (L5-L3926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/306.js#L5-L3926)

```diff
-     42509: (XX, RX, CX) => {
-         CX.r(RX), CX.d(RX, {
-           ActionCodeOperation: () => hX,
-           ActionCodeURL: () => ER,
-           AuthCredential: () => vR,
-           AuthErrorCodes: () => bX,
-           EmailAuthCredential: () => wR,
-           EmailAuthProvider: () => rR,
-           FacebookAuthProvider: () => fC,
-           FactorId: () => iX,
-           GithubAuthProvider: () => nC,
-           GoogleAuthProvider: () => aC,
-           OAuthCredential: () => sR,
-           OAuthProvider: () => CC,
-           OperationType: () => dX,
-           PhoneAuthCredential: () => gR,
- ... (3906 more removed lines; see GitHub link above)
+   43001: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => wC,
+       d: () => xC,
+       h: () => RC,
+       l: () => EC,
+       m: () => XC,
+       o: () => iC
+     });
+     var oC = lC(42557),
+       aC = lC(42644),
+       PC = lC(39144),
+       AC = lC(42704),
+       KC = lC(43006),
+       LC = lC(42892),
+       vC = lC(42594),
+ ... (220 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L3928-L3952` → after: `L241-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L241-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/306.js#L241-L354) · [Before (L3928-L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/306.js#L3928-L3952)

```diff
-           Ya = new Map([
-             ["identitytoolkit.googleapis.com", "p"],
-             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
-             ["test-identitytoolkit.sandbox.googleapis.com", "t"]
-           ]);
- 
-         function Da(XX) {
-           const RX = XX.config;
-           ZX(RX.authDomain, XX, "auth-domain-config-required");
-           const CX = RX.emulator ? FX(RX, "emulator/auth/iframe") : `https://${XX.config.authDomain}/__/auth/iframe`,
-             nX = {
-               apiKey: RX.apiKey,
-               appName: XX.name,
-               v: aX.f
-             },
-             AX = Ya.get(XX.config.apiHost);
- ... (9 more removed lines; see GitHub link above)
+           shaderLanguage: this._options.shaderLanguage,
+           extraInitializationsAsync: this._options.extraInitializationsAsync
+         }, KC), oC ? lC.setEffect(BC, SC, this._materialContext) : wC && wC.setEffect(BC, SC), this._onEffectCreatedObservable && (yC.effect = BC, yC.subMesh = lC ?? CC?.PU[0] ?? null, this._onEffectCreatedObservable.notifyObservers(yC))), wC._wasPreviouslyUsingInstances = !!DC,  … [truncated]
+       }
+       bindOnlyWorldMatrix(CC, DC) {
+         const lC = DC ?? this.getEffect();
+         if (!lC) return;
+         const oC = this._options.uniforms; - 1 !== oC.indexOf("world") && lC.setMatrix("world", CC);
+         const aC = this.YV(); - 1 !== oC.indexOf("worldView") && (CC.multiplyToRef(aC.getViewMatrix(), this._cachedWorldViewMatrix), lC.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== oC.indexOf("worldViewProjection") && (CC.multiplyToRef(aC.getTransformMatrix(), thi … [truncated]
+       }
+       bindForSubMesh(CC, DC, lC) {
+         this.bind(CC, DC, lC._drawWrapperOverride?.effect, lC)
+       }
+       bind(CC, DC, lC, oC) {
+         const aC = oC && this._storeEffectOnSubMeshes,
+           PC = lC ?? (aC ? oC.effect : this.getEffect());
+ ... (98 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L3954-L4026` → after: `L356-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L356-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/306.js#L356-L573) · [Before (L3954-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/306.js#L3954-L4026)

```diff
-         class wa {
-           constructor(XX) {
-             this.window = XX, this.associatedEvent = null
-           }
-           close() {
-             if (this.window) try {
-               this.window.close()
-             } catch (XX) {}
-           }
-         }
- 
-         function Ha(XX, RX, CX) {
-           let aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
-             nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
-           const AX = Math.max((window.screen.availHeight - nX) / 2, 0).toString(),
-             oX = Math.max((window.screen.availWidth - aX) / 2, 0).toString();
- ... (57 more removed lines; see GitHub link above)
+         const lC = Object.keys(this._options);
+         for (const oC of lC) {
+           const CC = this._options[oC];
+           Array.isArray(CC) && (this._options[oC] = CC.slice(0))
+         }
+         this.stencil.copyTo(DC.stencil);
+         for (const oC in this._textures) DC.setTexture(oC, this._textures[oC]);
+         for (const oC in this._internalTextures) DC.setInternalTexture(oC, this._internalTextures[oC]);
+         for (const oC in this._textureArrays) DC.setTextureArray(oC, this._textureArrays[oC]);
+         for (const oC in this._externalTextures) DC.setExternalTexture(oC, this._externalTextures[oC]);
+         for (const oC in this._ints) DC.setInt(oC, this._ints[oC]);
+         for (const oC in this._uints) DC.setUInt(oC, this._uints[oC]);
+         for (const oC in this._floats) DC.setFloat(oC, this._floats[oC]);
+         for (const oC in this._floatsArrays) DC.setFloats(oC, this._floatsArrays[oC]);
+         for (const oC in this._colors3) DC.setColor3(oC, this._colors3[oC]);
+         for (const oC in this._colors3Arrays) DC._colors3Arrays[oC] = this._colors3Arrays[oC];
+ ... (202 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (87 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 1. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L4-L142` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L4-L6) · [Before (L4-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L4-L142)

```diff
-   42555: (XX, RX, CX) => {
-     CX.d(RX, {
-       $b: () => tX,
-       $c: () => WX,
-       $d: () => qR,
-       $e: () => lC,
-       Af: () => af,
-       Bc: () => IR,
-       Cc: () => lX,
-       Ce: () => sC,
-       D: () => IX,
-       Db: () => RC,
-       Dd: () => yX,
-       Ef: () => rC,
-       Fc: () => wX,
-       Fe: () => wC,
- ... (123 more removed lines; see GitHub link above)
+   43010: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       default: () => Ul
```

#### 2. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L144-L784` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L8-L12) · [Before (L144-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L144-L784)

```diff
-     const fX = -2147483648,
-       aX = 12,
-       nX = 12,
-       AX = 4095,
-       oX = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       iX = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (625 more removed lines; see GitHub link above)
+     var oC = lC(81),
+       aC = lC(1214),
+       PC = lC.n(aC);
+     const AC = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       KC = 3e3;
```

#### 3. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L786-L840` → after: `L14-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L14-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L14-L23) · [Before (L786-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L786-L840)

```diff
-     function iC(XX, RX, CX, fX, aX) {
-       var nX, AX, oX, iX, LX, cX, dX, hX, PX, GX, NX, eX, bX, QX, TX, uX, jX, SX, zX, WX, ZX, JX, pX, BX, VX;
-       switch (XX) {
-         case 32:
-           return 4 === fX && (null === (nX = aX.tickEnd) || void 0 === nX || nX.call(aX, bR.Id(RX, CX)), !0);
-         case 33:
-           return 12 === fX && (null === (AX = aX.entitySpawned) || void 0 === AX || AX.call(aX, QR.serverId(RX, CX), QR.index(RX, CX), QR.kind(RX, CX)), !0);
-         case 34:
-           return 12 === fX && (null === (oX = aX.entityDespawned) || void 0 === oX || oX.call(aX, QR.serverId(RX, CX), QR.index(RX, CX), QR.kind(RX, CX)), !0);
-         case 39:
-           return !(fX < 20) && (null === (iX = aX.changeBlockFail) || void 0 === iX || iX.call(aX, TR.pos(RX, CX, 0), TR.pos(RX, CX, 1), TR.pos(RX, CX, 2), TR.actual(RX, CX), TR.dataLen(RX, CX), CX + 20, fX - 20), !0);
-         case 46:
-           return 0 === fX && (null === (LX = aX.changeBlockFailEnd) || void 0 === LX || LX.call(aX), !0);
-         case 48:
-           return 20 === fX && (null === (cX = aX.inventoryEvent) || void 0 === cX || cX.call(aX, uR.what(RX, CX), uR.value(RX, CX), uR.pos(RX, CX, 0), uR.pos(RX, CX, 1), uR.pos(RX, CX, 2), uR.block(RX, CX)), !0);
-         case 49:
- ... (39 more removed lines; see GitHub link above)
+     function LC(CC) {
+       return CC.down && CC.inPlay && !CC.bound
+     }
+ 
+     function vC(CC, DC) {
+       let lC = 0,
+         oC = CC.length;
+       for (; lC < oC;) {
+         const aC = lC + oC >> 1;
+         CC[aC].atMs <= DC ? lC = aC + 1 : oC = aC
```

#### 4. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L899` → after: `L29-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L29-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L29-L33) · [Before (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L899)

```diff
-       return cC.buffer !== XX.buffer && (cC = new Uint8Array(XX.buffer)), cC
+       let {
+         code: DC,
+         unbound: lC
+       } = CC;
+       return `${DC}:${lC}`
```

#### 5. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L902-L905` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L36-L37) · [Before (L902-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L902-L905)

```diff
-     function hC(XX, RX, CX) {
-       const fX = XX.xd(66, RX, 4);
-       if (fX < 0) return !1;
-       return XX.view.setUint8(fX + 0, CX), !0
+     function cC(CC, DC) {
+       return DC[1] - CC[1] || (CC[0] < DC[0] ? -1 : 1)
```

#### 6. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L908-L911` → after: `L74-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L74-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L74-L79) · [Before (L908-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L908-L911)

```diff
-     function PC(XX, RX, CX) {
-       const fX = XX.xd(67, RX, 4);
-       if (fX < 0) return !1;
-       return XX.view.setUint32(fX + 0, CX, !0), !0
+     function kC(CC) {
+       var DC;
+       const lC = hC[CC];
+       if (void 0 !== lC) return lC;
+       const oC = null !== (DC = /^(?:Key|Digit)(.)$/.exec(CC)) && void 0 !== DC ? DC : /^Numpad(.+)$/.exec(CC);
+       return null !== oC ? CC.startsWith("Numpad") ? `Num ${oC[1]}` : oC[1] : CC
```

#### 7. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L914-L917` → after: `L86-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L86-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L86-L91) · [Before (L914-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L914-L917)

```diff
-     function GC(XX, RX, CX) {
-       const fX = XX.xd(68, RX, 4);
-       if (fX < 0) return !1;
-       return XX.view.setUint8(fX + 0, CX), !0
+     function XC(CC) {
+       const DC = Math.max(0, Math.floor(CC / 1e3)),
+         lC = Math.floor(DC / 3600),
+         oC = Math.floor(DC % 3600 / 60),
+         aC = String(DC % 60).padStart(2, "0");
+       return lC > 0 ? `${lC}:${String(oC).padStart(2,"0")}:${aC}` : `${oC}:${aC}`
```

#### 8. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L920-L924` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L94-L95) · [Before (L920-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L920-L924)

```diff
-     function NC(XX, RX, CX, fX) {
-       const aX = XX.xd(69, RX, 4 + fX.length);
-       if (aX < 0) return !1;
-       const nX = XX.view;
-       return nX.setUint8(aX + 0, CX), dC(nX).set(fX, nX.byteOffset + aX + 4), !0
+     function RC(CC, DC) {
+       return getComputedStyle(CC).getPropertyValue(DC).trim()
```

#### 9. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L927-L931` → after: `L98-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L98-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L98-L106) · [Before (L927-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L927-L931)

```diff
-     function eC(XX, RX, CX, fX, aX) {
-       const nX = XX.xd(128, RX, 4 + aX.length);
-       if (nX < 0) return !1;
-       const AX = XX.view;
-       return AX.setUint8(nX + 0, CX), AX.setUint16(nX + 2, fX, !0), dC(AX).set(aX, AX.byteOffset + nX + 4), !0
+     function EC(CC, DC) {
+       switch (CC.kind) {
+         case "note":
+           return CC.label;
+         case "hidden":
+           return DC.tabHidden;
+         default:
+           return DC[CC.kind]
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L934-L937` → after: `L109-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L109-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L109-L127) · [Before (L934-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L934-L937)

```diff
-     function bC(XX, RX, CX) {
-       const fX = XX.xd(131, RX, 4);
-       if (fX < 0) return !1;
-       return XX.view.setInt32(fX + 0, CX, !0), !0
+     function xC(CC) {
+       let {
+         draw: DC,
+         className: lC
+       } = CC;
+       const aC = (0, oC.useRef)(null);
+       return (0, oC.useEffect)((() => {
+         const CC = aC.current,
+           lC = CC.getContext("2d");
+         if (null === DC || null === lC) return;
+         const {
+           clientWidth: oC,
+           clientHeight: PC
+         } = CC, AC = window.devicePixelRatio;
+         CC.width = Math.round(oC * AC), CC.height = Math.round(PC * AC), lC.setTransform(AC, 0, 0, AC, 0, 0), DC(lC, oC, PC, CC)
+       }), [DC]), (0, yC.jsx)("canvas", {
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L940-L943` → after: `L130-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L130-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L130-L350) · [Before (L940-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L940-L943)

```diff
-     function QC(XX, RX, CX) {
-       const fX = XX.xd(132, RX, 4);
-       if (fX < 0) return !1;
-       return XX.view.setUint32(fX + 0, CX, !0), !0
+     function nC(CC) {
+       let {
+         controller: DC,
+         frames: lC,
+         input: aC,
+         markers: PC,
+         inactiveRanges: AC,
+         videoGaps: vC,
+         labels: bC
+       } = CC;
+       const {
+         timeline: hC
+       } = DC, nC = (0, oC.useRef)(null), [wC, uC] = (0, oC.useState)(0), [jC, SC] = (0, oC.useState)(null), BC = (0, oC.useRef)(null), sC = Math.max(1, hC.durationMs);
+       ! function(CC, DC, lC) {
+         (0, oC.useEffect)((() => {
+           let oC = 0,
+ ... (205 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L946-L949` → after: `L364-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L364-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L364-L373) · [Before (L946-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L946-L949)

```diff
-     function TC(XX, RX, CX) {
-       const fX = XX.xd(133, RX, 4);
-       if (fX < 0) return !1;
-       return XX.view.setUint32(fX + 0, CX, !0), !0
+     function IC(CC) {
+       const DC = CC.filter((CC => CC.endMs > CC.startMs)).sort(((CC, DC) => CC.startMs - DC.startMs)),
+         lC = [];
+       for (const oC of DC) {
+         const CC = lC.at(-1);
+         void 0 !== CC && oC.startMs <= CC.endMs ? CC.endMs = Math.max(CC.endMs, oC.endMs) : lC.push({
+           ...oC
+         })
+       }
+       return lC
```

#### 13. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L951-L955` → after: `L375-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L375-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L375-L412) · [Before (L951-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L951-L955)

```diff
- 
-     function uC(XX, RX, CX) {
-       const fX = XX.xd(144, RX, 4);
-       if (fX < 0) return !1;
-       return XX.view.setUint8(fX + 0, CX), !0
+     class eC {
+       constructor(CC) {
+         this.Ey = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Ey = IC(CC), this.positionStarts = [];
+         let DC = 0;
+         for (const lC of this.Ey) this.positionStarts.push(DC), DC += lC.endMs - lC.startMs;
+         this.durationMs = DC
+       }
+       get startMs() {
+         var CC, DC;
+         return null !== (CC = null === (DC = this.Ey[0]) || void 0 === DC ? void 0 : DC.startMs) && void 0 !== CC ? CC : 0
+       }
+       get endMs() {
+         var CC, DC;
+         return null !== (CC = null === (DC = this.Ey.at(-1)) || void 0 === DC ? void 0 : DC.endMs) && void 0 !== CC ? CC : 0
+       }
+       toPosition(CC) {
+ ... (22 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L958-L962` → after: `L415-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L415-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L415-L416) · [Before (L958-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L958-L962)

```diff
-     function jC(XX, RX, CX, fX, aX) {
-       const nX = XX.xd(145, RX, 12);
-       if (nX < 0) return !1;
-       const AX = XX.view;
-       return AX.setInt32(nX + 0, CX, !0), AX.setInt32(nX + 4, fX, !0), AX.setInt32(nX + 8, aX, !0), !0
+     function qC(CC) {
+       return [...CC].sort(((CC, DC) => CC.startMs - DC.startMs))
```

#### 15. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L965-L969` → after: `L419-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L419-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L419-L466) · [Before (L965-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L965-L969)

```diff
-     function SC(XX, RX, CX, fX) {
-       const aX = XX.xd(256, RX, 4 + fX.length);
-       if (aX < 0) return !1;
-       const nX = XX.view;
-       return nX.setUint16(aX + 0, CX, !0), dC(nX).set(fX, nX.byteOffset + aX + 4), !0
+     function tC(CC, DC) {
+       let lC = 1 / 0,
+         oC = -1 / 0;
+       const aC = CC => {
+         lC = Math.min(lC, CC), oC = Math.max(oC, CC)
+       };
+       for (const PC of [...CC.videoSegments, ...CC.telemetryChunks]) aC(PC.startMs), aC(PC.endMs);
+       for (const PC of CC.domEvents) aC(DC.toEpoch(PC.timestamp));
+       return lC < oC ? {
+         startMs: lC,
+         endMs: oC
+       } : {
+         startMs: 0,
+         endMs: 0
+       }
+     }
+ ... (32 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L973-L975` → after: `L511-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L511-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L511-L535) · [Before (L973-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L973-L975)

```diff
-       const fX = XX.xd(258, RX, 4);
-       if (fX < 0) return !1;
-       return XX.view.setUint8(fX + 0, CX), !0
+       return function(CC, DC) {
+         const lC = [];
+         for (const oC of CC) {
+           let CC = oC.startMs;
+           for (const aC of DC) aC.endMs <= CC || aC.startMs >= oC.endMs || (aC.startMs > CC && lC.push({
+             startMs: CC,
+             endMs: aC.startMs
+           }), CC = Math.max(CC, aC.endMs));
+           CC < oC.endMs && lC.push({
+             startMs: CC,
+             endMs: oC.endMs
+           })
+         }
+         return lC
+       }(function(CC) {
+         const DC = [];
+ ... (9 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L978-L985` → after: `L538-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L538-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L538-L540) · [Before (L978-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L978-L985)

```diff
-     function WC(XX, RX, CX, fX, aX, nX, AX, oX, iX) {
-       const LX = XX.xd(320, RX, 48 + iX.length);
-       if (LX < 0) return !1;
-       const cX = XX.view;
-       cX.setUint32(LX + 0, CX, !0), cX.setUint16(LX + 4, fX, !0), cX.setUint16(LX + 6, aX, !0), cX.setUint32(LX + 8, nX, !0);
-       for (let dX = 0; dX < 3; dX++) cX.setFloat64(LX + 12 + 8 * dX, AX[dX], !0);
-       for (let dX = 0; dX < 3; dX++) cX.setFloat32(LX + 36 + 4 * dX, oX[dX], !0);
-       return dC(cX).set(iX, cX.byteOffset + LX + 48), !0
+     function gC(CC) {
+       var DC, lC, oC;
+       return CC.type === MC.d.IncrementalSnapshot ? VC.has(null !== (lC = null === (oC = CC.data) || void 0 === oC ? void 0 : oC.source) && void 0 !== lC ? lC : -1) : CC.type === MC.d.Custom && (null === (DC = CC.data) || void 0 === DC ? void 0 : DC.tag) === HC
```

#### 18. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L988-L995` → after: `L543-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L543-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L543-L562) · [Before (L988-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L988-L995)

```diff
-     function ZC(XX, RX, CX, fX, aX, nX, AX, oX, iX) {
-       const LX = XX.xd(321, RX, 48 + iX.length);
-       if (LX < 0) return !1;
-       const cX = XX.view;
-       cX.setUint32(LX + 0, CX, !0), cX.setInt32(LX + 4, fX, !0), cX.setUint16(LX + 8, aX, !0), cX.setUint16(LX + 10, nX, !0);
-       for (let dX = 0; dX < 3; dX++) cX.setFloat64(LX + 12 + 8 * dX, AX[dX], !0);
-       for (let dX = 0; dX < 3; dX++) cX.setFloat32(LX + 36 + 4 * dX, oX[dX], !0);
-       return dC(cX).set(iX, cX.byteOffset + LX + 48), !0
+     function zC(CC, DC) {
+       const lC = [];
+       for (const AC of CC)
+         if (AC.type === MC.d.Custom) {
+           var oC;
+           const CC = null === (oC = AC.data) || void 0 === oC ? void 0 : oC.tag,
+             aC = void 0 === CC ? void 0 : fC[CC];
+           void 0 !== aC && lC.push({
+             kind: aC,
+             atMs: DC.toEpoch(AC.timestamp)
+           })
+         } else if (AC.type === MC.d.Plugin) {
+         var aC, PC;
+         const CC = AC.data;
+         "rrweb/console@1" !== (null === CC || void 0 === CC ? void 0 : CC.plugin) || "error" !== (null === (aC = CC.payload) || void 0 === aC ? void 0 : aC.level) && "assert" !== (null === (PC = CC.payload) || void 0 === PC ? void 0 : PC.level) || lC.push({
+           kind: "error",
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L997-L1005` → after: `L564-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L564-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L564-L597) · [Before (L997-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L997-L1005)

```diff
- 
-     function JC(XX, RX, CX, fX, aX, nX, AX) {
-       const oX = XX.xd(322, RX, 44 + AX.length);
-       if (oX < 0) return !1;
-       const iX = XX.view;
-       iX.setUint32(oX + 0, CX, !0), iX.setUint32(oX + 4, fX, !0);
-       for (let LX = 0; LX < 3; LX++) iX.setFloat64(oX + 8 + 8 * LX, aX[LX], !0);
-       for (let LX = 0; LX < 3; LX++) iX.setFloat32(oX + 32 + 4 * LX, nX[LX], !0);
-       return dC(iX).set(AX, iX.byteOffset + oX + 44), !0
+     const YC = 3e6;
+     class NC {
+       constructor(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
+           oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : YC;
+         this.fetchUrls = CC, this.onUrls = DC, this.wallNowMs = lC, this.refreshableAfterMs = oC, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = lC()
+       }
+       get refreshing() {
+         return this.inFlight
+       }
+       request() {
+         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
+         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
+         const CC = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
+         CC > 0 ? this.timer = setTimeout((() => {
+           this.timer = null, this.request()
+ ... (18 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1007-L1011` → after: `L599-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L599-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L599-L759) · [Before (L1007-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1007-L1011)

```diff
- 
-     function pC(XX, RX, CX) {
-       const fX = XX.xd(323, RX, 4);
-       if (fX < 0) return !1;
-       return XX.view.setUint32(fX + 0, CX, !0), !0
+     class pC {
+       constructor(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
+           oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : YC;
+         this.source = CC, this.description = DC, this.wallNowMs = lC, this.refreshableAfterMs = oC, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
+       }
+       reset(CC) {
+         this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
+         const DC = this.wallNowMs();
+         for (const lC of CC) this.entries.set(lC.sequence, {
+           urls: lC,
+           fetchedAtWallMs: DC
+         })
+       }
+       get(CC) {
+         const DC = this.getFresh(CC);
+ ... (145 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1014-L1020` → after: `L762-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L762-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L762-L770) · [Before (L1014-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1014-L1020)

```diff
-     function BC(XX, RX, CX, fX, aX, nX) {
-       const AX = XX.xd(324, RX, 32 + nX.length);
-       if (AX < 0) return !1;
-       const oX = XX.view;
-       oX.setUint32(AX + 0, CX, !0), oX.setUint32(AX + 4, fX, !0);
-       for (let iX = 0; iX < 3; iX++) oX.setFloat64(AX + 8 + 8 * iX, aX[iX], !0);
-       return dC(oX).set(nX, oX.byteOffset + AX + 32), !0
+     function DD(CC) {
+       return {
+         inputRecorded: CC.some((CC => CC.keys.length > 0)),
+         frames: CC.flatMap((CC => CC.frames)),
+         states: CC.flatMap((CC => CC.states)),
+         events: CC.flatMap((CC => CC.events)),
+         actions: CC.flatMap((CC => CC.actions)),
+         keys: CC.flatMap((CC => CC.keys))
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1024` → after: `L774-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L774-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L774-L783) · [Before (L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1024)

```diff
-       return !(XX.xd(325, RX, 0) < 0)
+       const {
+         actions: lC
+       } = CC;
+       return !CC.inputRecorded || lC.length > 0 && lC[0].atMs <= DC.startMs + 1 ? CC : {
+         ...CC,
+         actions: [{
+           atMs: DC.startMs,
+           bits: 0
+         }, ...lC]
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1027-L1031` → after: `L786-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L786-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L786-L796) · [Before (L1027-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1027-L1031)

```diff
-     function MC(XX, RX, CX, fX, aX, nX) {
-       const AX = XX.xd(384, RX, 16);
-       if (AX < 0) return !1;
-       const oX = XX.view;
-       return oX.setUint32(AX + 0, CX, !0), oX.setUint32(AX + 4, fX, !0), oX.setFloat32(AX + 8, aX, !0), oX.setFloat32(AX + 12, nX, !0), !0
+     function oD(CC) {
+       return CC.flatMap((CC => {
+         let {
+           sequence: DC,
+           url: lC
+         } = CC;
+         return void 0 === DC || void 0 === lC ? [] : [{
+           sequence: DC,
+           url: lC
+         }]
+       }))
```

#### 24. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1034-L1040` → after: `L799-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L799-L800) · [Before (L1034-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1034-L1040)

```diff
-     function UC(XX, RX, CX, fX, aX, nX, AX) {
-       const oX = XX.xd(385, RX, 36 + AX.length);
-       if (oX < 0) return !1;
-       const iX = XX.view;
-       iX.setUint32(oX + 0, CX, !0), iX.setUint32(oX + 4, fX, !0);
-       for (let LX = 0; LX < 3; LX++) iX.setFloat64(oX + 8 + 8 * LX, aX[LX], !0);
-       return iX.setUint32(oX + 32, nX, !0), dC(iX).set(AX, iX.byteOffset + oX + 36), !0
+     function aD(CC, DC) {
+       return CC < DC.startMs ? DC.startMs - CC : CC > DC.endMs ? 2 * (CC - DC.endMs) : 0
```

#### 25. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1042-L1050` → after: `L802-L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L802-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L802-L890) · [Before (L1042-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1042-L1050)

```diff
- 
-     function FC(XX, RX, CX, fX, aX, nX, AX, oX, iX) {
-       const LX = XX.xd(386, RX, 56 + iX.length);
-       if (LX < 0) return !1;
-       const cX = XX.view;
-       cX.setUint32(LX + 0, CX, !0), cX.setUint8(LX + 4, fX);
-       for (let dX = 0; dX < 4; dX++) cX.setFloat32(LX + 8 + 4 * dX, aX[dX], !0);
-       for (let dX = 0; dX < 3; dX++) cX.setFloat64(LX + 24 + 8 * dX, nX[dX], !0);
-       return cX.setUint32(LX + 48, AX, !0), cX.setUint32(LX + 52, oX, !0), dC(cX).set(iX, cX.byteOffset + LX + 56), !0
+     class PD {
+       constructor(CC, DC, lC, oC) {
+         this.data = CC, this.domClock = DC, this.timeline = lC, this.options = oC, this.telemetry = void 0, this.activityTimes = void 0, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.activityTimes = function(CC, DC) {
+           return CC.filter(gC).map((CC => DC.toEpoch(CC.timestamp)))
+         }(CC.domEvents, DC), this.telemetry = new CD(CC.telemetryChunks, oC.loadTelemetryChunk, (() => {
+           this.rebuild()
+         }), oC.onTelemetryFailed, oC.telemetryUrls), this.rebuild()
+       }
+       get markers() {
+         return this.markerList
+       }
+       get inactiveRanges() {
+         return this.inactiveRangeList
+       }
+       get videoGaps() {
+         return this.videoGapRanges
+ ... (73 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1053-L1062` → after: `L893-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L893-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L893-L894) · [Before (L1053-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1053-L1062)

```diff
-     function xC(XX, RX, CX, fX, aX, nX, AX, oX, iX) {
-       const LX = XX.xd(387, RX, 56);
-       if (LX < 0) return !1;
-       const cX = XX.view;
-       cX.setUint32(LX + 0, CX, !0), cX.setUint16(LX + 4, fX, !0), cX.setUint8(LX + 6, aX);
-       for (let dX = 0; dX < 3; dX++) cX.setFloat64(LX + 8 + 8 * dX, nX[dX], !0);
-       for (let dX = 0; dX < 2; dX++) cX.setFloat32(LX + 32 + 4 * dX, AX[dX], !0);
-       cX.setFloat32(LX + 40, oX, !0);
-       for (let dX = 0; dX < 3; dX++) cX.setFloat32(LX + 44 + 4 * dX, iX[dX], !0);
-       return !0
+     function AD(CC) {
+       return DC => CC >= DC.startMs && CC < DC.endMs
```

#### 27. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1064-L1068` → after: `L896-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L896-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L896-L935) · [Before (L1064-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1064-L1068)

```diff
- 
-     function yC(XX, RX, CX) {
-       const fX = XX.xd(388, RX, 4);
-       if (fX < 0) return !1;
-       return XX.view.setUint32(fX + 0, CX, !0), !0
+     class KD {
+       constructor() {
+         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
+           handler: (CC, DC, lC) => {
+             let {
+               replayer: oC
+             } = lC;
+             this.record(CC), DC && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
+               this.settleQueued = !1, this.settle(oC)
+             })))
+           }
+         }
+       }
+       settle(CC) {
+         const DC = CC.iframe.contentDocument;
+         if (null === DC || void 0 === DC || !DC.documentElement.classList.contains("rrweb-paused")) return;
+ ... (24 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1071-L1075` → after: `L949-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L949-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L949-L962) · [Before (L1071-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1071-L1075)

```diff
-     function kC(XX, RX, CX, fX) {
-       const aX = XX.xd(389, RX, 8);
-       if (aX < 0) return !1;
-       const nX = XX.view;
-       return nX.setInt32(aX + 0, CX, !0), nX.setFloat32(aX + 4, fX, !0), !0
+     function RD(CC, DC) {
+       let {
+         hosts: lC
+       } = DC, oC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const aC = CC.trim();
+       if (/[\\\u0000-\u001f]/.test(aC)) return !1;
+       if (!yD.test(aC)) return !0;
+       let PC;
+       try {
+         PC = new URL(aC.startsWith("//") ? `https:${aC}` : aC)
+       } catch {
+         return !1
+       }
+       return "data:" === PC.protocol ? oC ? "text/css" !== aC.slice(5).split(/[,;]/)[0].trim().toLowerCase() : iD.test(aC) : "blob:" === PC.protocol || ("http:" === PC.protocol || "https:" === PC.protocol) && lC.some((CC => PC.hostname === CC || PC.hostname.endsWith(`.${CC}`)))
```

#### 29. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1078-L1082` → after: `L965-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L965-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L965-L971) · [Before (L1078-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1078-L1082)

```diff
-     function mC(XX, RX, CX, fX) {
-       const aX = XX.xd(390, RX, 8);
-       if (aX < 0) return !1;
-       const nX = XX.view;
-       return nX.setInt32(aX + 0, CX, !0), nX.setFloat32(aX + 4, fX, !0), !0
+     function ED(CC, DC) {
+       return CC.replace(hD, (function(CC) {
+         for (var lC = arguments.length, oC = new Array(lC > 1 ? lC - 1 : 0), aC = 1; aC < lC; aC++) oC[aC - 1] = arguments[aC];
+         if (RD(oC.slice(0, 7).find((CC => "string" === typeof CC)), DC, !0)) return CC;
+         const PC = CC.slice(0, 4).toLowerCase();
+         return "url(" === PC ? `url("${XD}")` : "@imp" === PC ? `@import "${XD}"` : `"${XD}"`
+       }))
```

#### 30. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1085-L1089` → after: `L974-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L974-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L974-L975) · [Before (L1085-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1085-L1089)

```diff
-     function vC(XX, RX, CX, fX, aX, nX) {
-       const AX = XX.xd(391, RX, 12);
-       if (AX < 0) return !1;
-       const oX = XX.view;
-       return oX.setFloat32(AX + 0, CX, !0), oX.setFloat32(AX + 4, fX, !0), oX.setUint8(AX + 8, aX), oX.setUint8(AX + 9, nX), !0
+     function xD(CC) {
+       return rD.test(CC.replace(hD, '""'))
```

#### 31. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1092-L1095` → after: `L978-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L978-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L978-L991) · [Before (L1092-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1092-L1095)

```diff
-     function KC(XX, RX, CX) {
-       const fX = XX.xd(392, RX, 4);
-       if (fX < 0) return !1;
-       return XX.view.setUint32(fX + 0, CX, !0), !0
+     function nD(CC) {
+       let DC = "between";
+       for (let lC = 0; lC < CC.length; lC++) {
+         const oC = CC[lC];
+         if ("/" === oC && "*" === CC[lC + 1]) {
+           if (lC = CC.indexOf("*/", lC + 2), -1 === lC) return "open";
+           lC++, DC = "between"
+         } else if ('"' === oC || "'" === oC) {
+           for (lC++; lC < CC.length && CC[lC] !== oC && !/[\n\r\f]/.test(CC[lC]); lC++) "\\" === CC[lC] && lC++;
+           if (lC >= CC.length) return "open";
+           DC = "token"
+         } else "\\" === oC ? (lC++, DC = "token") : ";" === oC || "{" === oC || "}" === oC ? DC = "between" : /\s/.test(oC) || (DC = "token")
+       }
+       return DC
```

#### 32. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1098-L1102` → after: `L994-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L994-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L994-L1001) · [Before (L1098-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1098-L1102)

```diff
-     function qC(XX, RX, CX, fX, aX) {
-       const nX = XX.xd(393, RX, 12);
-       if (nX < 0) return !1;
-       const AX = XX.view;
-       return AX.setUint32(nX + 0, CX, !0), AX.setUint16(nX + 4, fX, !0), AX.setFloat32(nX + 8, aX, !0), !0
+     function wD(CC, DC) {
+       const lC = ED(CC, DC);
+       if (xD(lC) || "open" === nD(lC)) return "";
+       if (!lC.includes("\\")) return lC;
+       const oC = function(CC) {
+         return CC.replace(QD, ((CC, DC, lC) => void 0 !== DC ? String.fromCodePoint(Math.min(parseInt(DC, 16), 1114111)) : null !== lC && void 0 !== lC ? lC : ""))
+       }(lC);
+       return ED(oC, DC) !== oC || xD(oC) ? "" : lC
```

#### 33. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1105-L1113` → after: `L1004-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1004-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1004-L1006) · [Before (L1105-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1105-L1113)

```diff
-     function lC(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX, cX, dX) {
-       const hX = XX.xd(394, RX, 56 + dX.length);
-       if (hX < 0) return !1;
-       const PX = XX.view;
-       PX.setUint32(hX + 0, CX, !0), PX.setUint16(hX + 4, fX, !0), PX.setUint8(hX + 6, aX), PX.setUint8(hX + 7, nX);
-       for (let GX = 0; GX < 3; GX++) PX.setFloat64(hX + 8 + 8 * GX, AX[GX], !0);
-       PX.setFloat32(hX + 32, oX, !0), PX.setInt32(hX + 36, iX, !0);
-       for (let GX = 0; GX < 3; GX++) PX.setFloat32(hX + 40 + 4 * GX, LX[GX], !0);
-       return PX.setFloat32(hX + 52, cX, !0), dC(PX).set(dX, PX.byteOffset + hX + 56), !0
+     function uD(CC, DC) {
+       const lC = kD.test(CC) ? wD(CC, DC) : CC;
+       return lC.split("/* rr_split */").every((CC => "between" === nD(CC))) ? lC : ""
```

#### 34. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1117-L1119` → after: `L1010-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1010-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1010-L1039) · [Before (L1117-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1117-L1119)

```diff
-       const fX = XX.xd(398, RX, 4);
-       if (fX < 0) return !1;
-       return XX.view.setUint32(fX + 0, CX, !0), !0
+       if ("string" === typeof DC) {
+         const oC = CC.toLowerCase();
+         if (cD.has(oC)) return null;
+         if (vD.has(oC)) return function(CC, DC) {
+           return CC.split(",").every((CC => {
+             const lC = CC.trim().split(/\s+/)[0];
+             return void 0 === lC || "" === lC || RD(lC, DC)
+           }))
+         }(DC, lC) ? DC : null;
+         if (bD.has(oC)) {
+           return DC.split(";").every((CC => RD(CC, lC))) ? jD("", DC, lC) : null
+         }
+         return LD.has(oC) ? RD(DC, lC) ? DC : null : "_csstext" === oC ? uD(DC, lC) : kD.test(DC) ? wD(DC, lC) : DC
+       }
+       if (Array.isArray(DC)) return DC.map((CC => jD("", CC, lC)));
+       if (null !== DC && "object" === typeof DC) {
+ ... (14 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1122-L1126` → after: `L1042-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1042-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1042-L1054) · [Before (L1122-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1122-L1126)

```diff
-     function DC(XX, RX, CX, fX, aX) {
-       const nX = XX.xd(399, RX, 12);
-       if (nX < 0) return !1;
-       const AX = XX.view;
-       return AX.setUint32(nX + 0, CX, !0), AX.setUint32(nX + 4, fX, !0), AX.setFloat32(nX + 8, aX, !0), !0
+     function SD(CC, DC) {
+       const lC = (CC, oC) => {
+         if (null === CC || "object" !== typeof CC) return;
+         const aC = CC;
+         if (DC(aC, oC), Array.isArray(aC.childNodes))
+           for (const DC of aC.childNodes) lC(DC, aC.id)
+       };
+       for (const oC of CC) {
+         const CC = oC.data;
+         if (oC.type === MC.d.FullSnapshot) lC(null === CC || void 0 === CC ? void 0 : CC.node, null);
+         else if (oC.type === MC.d.IncrementalSnapshot && Array.isArray(null === CC || void 0 === CC ? void 0 : CC.adds))
+           for (const DC of CC.adds) lC(null === DC || void 0 === DC ? void 0 : DC.node, null === DC || void 0 === DC ? void 0 : DC.parentId)
+       }
```

#### 36. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1129-L1132` → after: `L1057-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1057-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1057-L1076) · [Before (L1129-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1129-L1132)

```diff
-     function IC(XX, RX, CX) {
-       const fX = XX.xd(448, RX, 4);
-       if (fX < 0) return !1;
-       return XX.view.setFloat32(fX + 0, CX, !0), !0
+     function BD(CC) {
+       const DC = new Set,
+         lC = [];
+       SD(CC, ((CC, oC) => {
+         let {
+           id: aC,
+           tagName: PC
+         } = CC;
+         "number" === typeof aC && ("string" === typeof PC && "style" === PC.toLowerCase() && DC.add(aC), lC.push({
+           id: aC,
+           parentId: oC
+         }))
+       }));
+       const oC = new Set;
+       for (const {
+           id: aC,
+ ... (4 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1135-L1140` → after: `L1104-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1104-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1104-L1111) · [Before (L1135-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1135-L1140)

```diff
-     function wC(XX, RX, CX, fX) {
-       const aX = XX.xd(450, RX, 12);
-       if (aX < 0) return !1;
-       const nX = XX.view;
-       for (let AX = 0; AX < 2; AX++) nX.setFloat32(aX + 0 + 4 * AX, CX[AX], !0);
-       return nX.setUint8(aX + 8, fX), !0
+     function eD(CC, DC) {
+       return CC.replace(dD, (CC => CC.replace(MD, ((CC, lC, oC) => {
+         const aC = lC.toLowerCase(),
+           PC = sD[DC][aC];
+         if (void 0 === oC) return "none" === PC ? TD : UD;
+         const AC = oC.toLowerCase();
+         return ZD[aC].includes(AC) ? AC === PC ? UD : TD : CC
+       }))))
```

#### 38. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1143-L1147` → after: `L1114-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1114-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1114-L1118) · [Before (L1143-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1143-L1147)

```diff
-     function HC(XX, RX, CX, fX) {
-       const aX = XX.xd(452, RX, 8);
-       if (aX < 0) return !1;
-       const nX = XX.view;
-       return nX.setFloat32(aX + 0, CX, !0), nX.setUint8(aX + 4, fX), !0
+     function qD(CC) {
+       const DC = CC.attributes,
+         lC = null === DC || void 0 === DC ? void 0 : DC.rel,
+         oC = null === DC || void 0 === DC ? void 0 : DC.href;
+       return "link" === CC.tagName && "string" === typeof lC && lC.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof oC ? oC : null
```

#### 39. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1150-L1154` → after: `L1121-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1121-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1121-L1138) · [Before (L1150-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1150-L1154)

```diff
-     function sC(XX, RX, CX, fX, aX) {
-       const nX = XX.xd(454, RX, 4);
-       if (nX < 0) return !1;
-       const AX = XX.view;
-       return AX.setUint8(nX + 0, CX), AX.setUint8(nX + 1, fX), AX.setUint8(nX + 2, aX), !0
+     function tD(CC) {
+       const DC = new Map;
+       SD(CC, (CC => {
+         const lC = qD(CC);
+         null !== lC && DC.set(CC.id, lC)
+       }));
+       const lC = new Map;
+       for (const aC of CC) {
+         const CC = aC.data;
+         if (aC.type === MC.d.IncrementalSnapshot && (null === CC || void 0 === CC ? void 0 : CC.source) === MC.h.Mutation)
+           for (const aC of null !== (oC = CC.attributes) && void 0 !== oC ? oC : []) {
+             var oC;
+             const CC = aC.attributes._cssText,
+               PC = DC.get(aC.id);
+             "string" !== typeof CC || void 0 === PC || lC.has(PC) || lC.set(PC, CC)
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1157-L1162` → after: `L1141-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1141-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1141-L1183) · [Before (L1157-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1157-L1162)

```diff
-     function OC(XX, RX, CX, fX) {
-       const aX = XX.xd(455, RX, 40);
-       if (aX < 0) return !1;
-       const nX = XX.view;
-       for (let AX = 0; AX < 9; AX++) nX.setInt32(aX + 0 + 4 * AX, CX[AX], !0);
-       return nX.setUint32(aX + 36, fX, !0), !0
+     function FD(CC, DC, lC) {
+       var oC;
+       if ("string" === typeof CC) return null !== lC.pointer && ID.has(DC) ? eD(CC, lC.pointer) : CC;
+       if (Array.isArray(CC)) {
+         let DC = !1;
+         const oC = CC.map((CC => {
+           const oC = FD(CC, "", lC);
+           return DC ||= oC !== CC, oC
+         }));
+         return DC ? oC : CC
+       }
+       if (null === CC || "object" !== typeof CC) return CC;
+       const aC = function(CC, DC) {
+         const lC = CC.attributes,
+           oC = qD(CC),
+           aC = null !== oC && void 0 === (null === lC || void 0 === lC ? void 0 : lC._cssText) ? DC.sheets.get(oC) : void 0;
+ ... (27 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1164-L1169` → after: `L1185-L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1185-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1185-L1278) · [Before (L1164-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1164-L1169)

```diff
- 
-     function gC(XX, RX, CX, fX) {
-       const aX = XX.xd(456, RX, 8);
-       if (aX < 0) return !1;
-       const nX = XX.view;
-       return nX.setFloat32(aX + 0, CX, !0), nX.setUint8(aX + 4, fX), !0
+     const JD = "brv-styles",
+       OD = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
+       VD = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
+     class HD {
+       static create(CC, DC, lC, oC, aC, PC, AC, KC) {
+         if (!DC.some((CC => CC.type === MC.d.FullSnapshot))) return null;
+         const LC = function(CC, DC) {
+           const lC = {
+             sheets: tD(CC),
+             styleTextIds: BD(CC),
+             pointer: DC
+           };
+           return CC.map((CC => {
+             if (CC.type !== MC.d.FullSnapshot && CC.type !== MC.d.IncrementalSnapshot) return CC;
+             const DC = FD(CC.data, "data", lC);
+             return DC === CC.data ? CC : {
+ ... (78 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1171-L1178` → after: `L1280-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1280-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1280-L1305) · [Before (L1171-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1171-L1178)

```diff
- 
-     function EC(XX, RX, CX, fX, aX) {
-       const nX = XX.xd(457, RX, 16);
-       if (nX < 0) return !1;
-       const AX = XX.view;
-       for (let oX = 0; oX < 3; oX++) AX.setInt32(nX + 0 + 4 * oX, CX[oX], !0);
-       for (let oX = 0; oX < 3; oX++) AX.setInt8(nX + 12 + 1 * oX, fX[oX]);
-       return AX.setUint8(nX + 15, aX), !0
+     const WD = {
+       width: 1280,
+       height: 720
+     };
+     class mD {
+       constructor(CC, DC) {
+         this.root = CC, this.onViewportChanged = DC, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", CC.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
+           this.fit()
+         })), this.resizeObserver.observe(CC)
+       }
+       setViewport(CC) {
+         var DC;
+         null === CC || CC.width <= 0 || CC.height <= 0 || CC.width === (null === (DC = this.viewport) || void 0 === DC ? void 0 : DC.width) && CC.height === this.viewport.height || (this.viewport = CC, this.element.style.width = `${CC.width}px`, this.element.style.height = `${CC. … [truncated]
+       }
+       destroy() {
+         this.resizeObserver.disconnect(), this.element.remove()
+ ... (10 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1180-L1185` → after: `L1307-L1355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1307-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1307-L1355) · [Before (L1180-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1180-L1185)

```diff
- 
-     function tC(XX, RX, CX, fX) {
-       const aX = XX.xd(530, RX, 4 + fX.length);
-       if (aX < 0) return !1;
-       const nX = XX.view;
-       return nX.setUint8(aX + 0, CX), dC(nX).set(fX, nX.byteOffset + aX + 4), !0
+     class fD {
+       constructor(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
+           lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : YC;
+         this.urls = void 0, this.urls = new pC(CC, "video URLs", DC, lC)
+       }
+       reset(CC) {
+         this.urls.reset(CC.flatMap((CC => {
+           var DC;
+           return null !== (DC = function(CC) {
+             return "url" in CC ? null === CC.url ? null : {
+               sequence: CC.sequence,
+               url: CC.url
+             } : void 0 === CC.partUrls ? null : {
+               sequence: CC.sequence,
+               partUrls: CC.partUrls
+ ... (33 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1188-L1192` → after: `L1358-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1358-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1358-L1424) · [Before (L1188-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1188-L1192)

```diff
-     function rC(XX, RX, CX, fX, aX, nX) {
-       const AX = XX.xd(531, RX, 12 + nX.length);
-       if (AX < 0) return !1;
-       const oX = XX.view;
-       return oX.setFloat32(AX + 0, CX, !0), oX.setFloat32(AX + 4, fX, !0), oX.setUint32(AX + 8, aX, !0), dC(oX).set(nX, oX.byteOffset + AX + 12), !0
+     function gD(CC) {
+       const DC = [];
+       let lC = 0;
+       for (const bC of CC) DC.push(lC), lC += bC.byteLength;
+       let oC = 0;
+       const aC = lC => {
+           for (; DC[oC] > lC;) oC--;
+           for (; oC + 1 < DC.length && DC[oC + 1] <= lC;) oC++;
+           return CC[oC][lC - DC[oC]]
+         },
+         PC = CC => aC(CC) * 2 ** 24 + 65536 * aC(CC + 1) + 256 * aC(CC + 2) + aC(CC + 3);
+       let AC = 0,
+         KC = !1,
+         LC = !1,
+         vC = 0;
+       for (; AC + 8 <= lC;) {
+ ... (51 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1195-L1199` → after: `L1427-L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1427-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1427-L1428) · [Before (L1195-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1195-L1199)

```diff
-     function Xf(XX, RX, CX, fX, aX, nX) {
-       const AX = XX.xd(532, RX, 12 + nX.length);
-       if (AX < 0) return !1;
-       const oX = XX.view;
-       return oX.setInt32(AX + 0, CX, !0), oX.setInt32(AX + 4, fX, !0), oX.setUint32(AX + 8, aX, !0), dC(oX).set(nX, oX.byteOffset + AX + 12), !0
+     function ND(CC, DC) {
+       return `${CC}/${DC}`
```

#### 46. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1202-L1206` → after: `L1431-L1441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1431-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1431-L1441) · [Before (L1202-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1202-L1206)

```diff
-     function Rf(XX, RX, CX, fX, aX) {
-       const nX = XX.xd(533, RX, 8 + aX.length);
-       if (nX < 0) return !1;
-       const AX = XX.view;
-       return AX.setInt32(nX + 0, CX, !0), AX.setInt32(nX + 4, fX, !0), dC(AX).set(aX, AX.byteOffset + nX + 8), !0
+     function pD(CC) {
+       const DC = function(CC) {
+         return CC.map(((DC, lC) => {
+           const oC = CC[lC + 1];
+           return void 0 === oC ? DC.endMs : Math.min(DC.endMs, oC.startMs)
+         }))
+       }(CC);
+       return CC.map(((CC, lC) => ({
+         ...CC,
+         endMs: DC[lC]
+       }))).filter((CC => CC.endMs > CC.startMs))
```

#### 47. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1210` → after: `L1445-L1456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1445-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1445-L1456) · [Before (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1210)

```diff
-       return !(XX.xd(576, RX, 0) < 0)
+       let lC = 0,
+         oC = CC.length - 1;
+       for (; lC <= oC;) {
+         const aC = lC + oC >> 1,
+           PC = CC[aC];
+         if (DC < PC.startMs) oC = aC - 1;
+         else {
+           if (!(DC >= PC.endMs)) return PC;
+           lC = aC + 1
+         }
+       }
+       return null
```

#### 48. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1213-L1220` → after: `L1459-L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1459-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1459-L1460) · [Before (L1213-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1213-L1220)

```diff
-     function ff(XX, RX, CX, fX, aX, nX) {
-       const AX = XX.xd(577, RX, 36 + nX.length);
-       if (AX < 0) return !1;
-       const oX = XX.view;
-       oX.setUint8(AX + 0, CX);
-       for (let iX = 0; iX < 16; iX++) oX.setUint8(AX + 4 + 1 * iX, fX[iX]);
-       for (let iX = 0; iX < 16; iX++) oX.setUint8(AX + 20 + 1 * iX, aX[iX]);
-       return dC(oX).set(nX, oX.byteOffset + AX + 36), !0
+     function Dl(CC, DC) {
+       return (DC - CC.startMs) / 1e3
```

#### 49. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1223-L1227` → after: `L1463-L1464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1463-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1463-L1464) · [Before (L1223-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1223-L1227)

```diff
-     function af(XX, RX, CX, fX) {
-       const aX = XX.xd(578, RX, 4 + fX.length);
-       if (aX < 0) return !1;
-       const nX = XX.view;
-       return nX.setUint8(aX + 0, CX), dC(nX).set(fX, nX.byteOffset + aX + 4), !0
+     function ll(CC) {
+       return Math.max(.4, .1 * CC)
```

#### 50. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1230-L1234` → after: `L1467-L1468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1467-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1467-L1468) · [Before (L1230-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1230-L1234)

```diff
-     function nf(XX, RX, CX, fX, aX, nX, AX, oX) {
-       const iX = XX.xd(579, RX, 36);
-       if (iX < 0) return !1;
-       const LX = XX.view;
-       return LX.setFloat64(iX + 0, CX, !0), LX.setFloat64(iX + 8, fX, !0), LX.setFloat64(iX + 16, aX, !0), LX.setFloat64(iX + 24, nX, !0), LX.setUint16(iX + 32, AX, !0), LX.setUint8(iX + 34, oX), !0
+     function ol(CC) {
+       return Math.max(.0625, Math.min(16, CC))
```

#### 51. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1237-L1238` → after: `L1471-L1553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1471-L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1471-L1553) · [Before (L1237-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1237-L1238)

```diff
-       constructor(XX, RX) {
-         this.core = XX, this.afterCall = RX
+       constructor(CC, DC, lC, oC, aC, PC, AC) {
+         this.still = DC, this.clock = lC, this.frameDurationS = oC, this.wallNowMs = aC, this.onLoadFailed = AC, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
+         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new YD, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = pD(CC), this.segmentUrls = new fD(PC), this.segmentUrls.reset(this.segments), this … [truncated]
+           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
+         })), this.element.appendChild(this.stillImage)
+       }
+       get visible() {
+         return null !== this.shown || this.stillShown
+       }
+       getVideoSizeAt(CC) {
+         var DC, lC;
+ ... (67 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1240-L1242` → after: `L1555-L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1555-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1555-L1605) · [Before (L1240-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1240-L1242)

```diff
-       canModify(XX, RX, CX) {
-         const fX = this.core.cAX(XX, RX, CX);
-         return this.afterCall(), fX
+       sync(CC, DC) {
+         const {
+           video: lC
+         } = CC;
+         if (lC.seeking) return;
+         const {
+           playing: oC,
+           speed: aC
+         } = this.clock, PC = oC && aC < 16, AC = function(CC) {
+           let {
+             targetS: DC,
+             currentS: lC,
+             playing: oC,
+             speed: aC,
+             frameDurationS: PC
+           } = CC;
+ ... (35 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1244-L1246` → after: `L1607-L1632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1607-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1607-L1632) · [Before (L1244-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1244-L1246)

```diff
-       terrainBlocked(XX, RX, CX, fX, aX) {
-         const nX = this.core.foX(XX, RX, CX, fX, aX);
-         return this.afterCall(), nX
+       getSlot(CC) {
+         const DC = this.slots.get(CC.sequence);
+         if (void 0 !== DC) return DC;
+         const lC = "parts" in CC ? this.blobs.get(CC.sequence, CC.parts) : null,
+           oC = null === lC ? this.segmentUrls.get(CC.sequence) : null;
+         if ("pending" === oC) return null;
+         if ("failed" === oC) return this.failed.has(CC.sequence) || (console.error(`Replay video segment ${CC.sequence} has no URLs to load.`), this.markFailed(CC)), null;
+         const aC = document.createElement("video");
+         aC.className = "brv-video", aC.muted = !0, aC.playsInline = !0, aC.preload = "auto", aC.disablePictureInPicture = !0;
+         const PC = {
+           segment: CC,
+           video: aC,
+           seekStartedWallMs: null,
+           objectUrl: null,
+           abort: new AbortController
+         };
+ ... (10 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1248-L1250` → after: `L1634-L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1634-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1634-L1639) · [Before (L1248-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1248-L1250)

```diff
-       jU(XX, RX, CX, fX) {
-         const aX = this.core.mP(XX, RX, CX, fX);
-         return this.afterCall(), aX
+       loadParts(CC, DC) {
+         this.blobs.load(CC.segment.sequence, DC, CC.abort.signal).then((DC => {
+           if (this.slots.get(CC.segment.sequence) === CC) return null === DC ? (console.error(`Replay video segment ${CC.segment.sequence} has no playable parts.`), void this.markFailed(CC.segment)) : void this.playBlob(CC, DC)
+         }), (DC => {
+           this.slots.get(CC.segment.sequence) === CC && (console.error(`Replay video segment ${CC.segment.sequence} failed to load.`, DC), this.markFailed(CC.segment))
+         }))
```

#### 55. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1252-L1254` → after: `L1641-L1642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1641-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1641-L1642) · [Before (L1252-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1252-L1254)

```diff
-       blockData(XX, RX, CX) {
-         const fX = this.core.iAX(XX, RX, CX);
-         return this.afterCall(), fX
+       playBlob(CC, DC) {
+         CC.objectUrl = URL.createObjectURL(DC), CC.video.src = CC.objectUrl
```

#### 56. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1256-L1258` → after: `L1644-L1645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1644-L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1644-L1645) · [Before (L1256-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1256-L1258)

```diff
-       cameraSweep(XX, RX, CX, fX, aX, nX, AX) {
-         const oX = this.core.dnX(XX, RX, CX, fX, aX, nX, AX);
-         return this.afterCall(), oX
+       markFailed(CC) {
+         this.failed.add(CC.sequence), this.onLoadFailed()
```

#### 57. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1260-L1262` → after: `L1647-L1651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1647-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1647-L1651) · [Before (L1260-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1260-L1262)

```diff
-       hasServerTarget(XX) {
-         const RX = this.core.zAX(XX);
-         return this.afterCall(), RX
+       showStill(CC) {
+         const DC = null !== CC && CC.url !== this.failedStillUrl ? CC : null;
+         null !== DC && this.stillImage.getAttribute("src") !== DC.url && (this.stillImage.src = DC.url);
+         const lC = null !== DC && this.stillImage.complete && this.stillImage.naturalWidth > 0;
+         lC !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", lC), this.stillShown = lC)
```

#### 58. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1264-L1266` → after: `L1653-L1655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1653-L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1653-L1655) · [Before (L1264-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1264-L1266)

```diff
-       entityInteractable(XX) {
-         const RX = this.core.bAX(XX);
-         return this.afterCall(), RX
+       show(CC) {
+         var DC;
+         this.shown !== CC && (null === (DC = this.shown) || void 0 === DC || DC.video.classList.remove("brv-video-shown"), null === CC || void 0 === CC || CC.video.classList.add("brv-video-shown"), this.shown = CC)
```

#### 59. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1268-L1270` → after: `L1657-L1658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1657-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1657-L1658) · [Before (L1268-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1268-L1270)

```diff
-       entityCrouching(XX) {
-         const RX = this.core.eAX(XX);
-         return this.afterCall(), RX
+       evictExcept(CC) {
+         for (const [DC, lC] of this.slots) CC.includes(lC.segment) || (this.release(lC), this.slots.delete(DC))
```

#### 60. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1272-L1274` → after: `L1660-L1661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1660-L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1660-L1661) · [Before (L1272-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1272-L1274)

```diff
-       entityDrawn(XX) {
-         const RX = this.core.enX(XX);
-         return this.afterCall(), RX
+       release(CC) {
+         this.shown === CC && (this.shown = null), CC.abort.abort(), CC.video.pause(), CC.video.removeAttribute("src"), CC.video.load(), CC.video.remove(), null !== CC.objectUrl && URL.revokeObjectURL(CC.objectUrl)
```

#### 61. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1276-L1278` → after: `L1663-L1687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1663-L1687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1663-L1687) · [Before (L1276-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1276-L1278)

```diff
-       predictServerPosition(XX, RX, CX, fX) {
-         const aX = this.core.kAX(XX, RX, CX, fX);
-         return this.afterCall(), aX
+       watchFrames(CC) {
+         const {
+           video: DC
+         } = CC;
+         if ("function" !== typeof DC.requestVideoFrameCallback) return;
+         const lC = (oC, aC) => {
+           if (!this.slots.has(CC.segment.sequence)) return;
+           const PC = DC.ownerDocument.defaultView,
+             AC = null === PC ? 0 : PC.performance.timeOrigin - performance.timeOrigin,
+             KC = Dl(CC.segment, this.clock.timeAtWall(aC.expectedDisplayTime + AC)),
+             LC = this.lastPresented,
+             vC = this.wallNowMs() - this.lastSeekWallMs > 1e3;
+           if (null !== LC && LC.slot === CC && vC && this.clock.playing && aC.mediaTime > LC.mediaTimeS) {
+             const CC = Math.abs(function(CC, DC, lC) {
+               return lC < CC ? 1e3 * (lC - CC) : 1e3 * Math.max(0, lC - DC)
+             }(LC.mediaTimeS, aC.mediaTime, LC.clockMediaTimeS));
+ ... (9 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1280-L1282` → after: `L1689-L1729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1689-L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1689-L1729) · [Before (L1280-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1280-L1282)

```diff
-       setOtherEntitySetting(XX, RX, CX) {
-         const fX = this.core.NnX(XX, RX, CX);
-         return this.afterCall(), fX
+     }
+     const Pl = 1 / 30,
+       Al = ["#noa-canvas", "#noa-container"];
+     class Kl {
+       constructor(CC, DC) {
+         var lC, oC, aC, PC, AC, KC, LC, vC;
+         let bC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
+           this.frame = requestAnimationFrame(this.jc);
+           const CC = performance.now();
+           this.applySkips();
+           const DC = this.clock.timeMs();
+           this.annotations.update(DC, this.clock.speed), this.videoLayer.update(DC), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(DC)) : this.domLayer.update(DC, this.clock.playing, CC);
+           const lC = this.getState();
+           (null === this.lastState || function(CC, DC) {
+             return Object.keys(CC).some((lC => "positionMs" === lC ? Math.floor(CC.positionMs / 1e3) !== Math.floor(DC.positionMs / 1e3) : CC[lC] !== DC[lC]))
+ ... (25 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1284-L1286` → after: `L1731-L1732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1731-L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1731-L1732) · [Before (L1284-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1284-L1286)

```diff
-       entityInfoBatch(XX) {
-         const RX = this.core.TnX(XX);
-         return this.afterCall(), RX
+       get inactiveRanges() {
+         return this.annotations.inactiveRanges
```

#### 64. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1288-L1290` → after: `L1734-L1735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1734-L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1734-L1735) · [Before (L1288-L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1288-L1290)

```diff
-       entityName(XX) {
-         const RX = this.core.QAX(XX);
-         return this.afterCall(), RX
+       get videoGaps() {
+         return this.annotations.videoGaps
```

#### 65. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1292-L1294` → after: `L1737-L1738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1737-L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1737-L1738) · [Before (L1292-L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1292-L1294)

```diff
-       hasEffect(XX, RX) {
-         const CX = this.core.SAX(XX, RX);
-         return this.afterCall(), CX
+       get frames() {
+         return this.annotations.frames
```

#### 66. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1296-L1298` → after: `L1740-L1741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1740-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1740-L1741) · [Before (L1296-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1296-L1298)

```diff
-       scratchPtr() {
-         const XX = this.core.AnX();
-         return this.afterCall(), XX
+       get input() {
+         return this.annotations.input
```

#### 67. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1300-L1302` → after: `L1743-L1746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1743-L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1743-L1746) · [Before (L1300-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1300-L1302)

```diff
-       invSwap(XX, RX) {
-         const CX = this.core.VAX(XX, RX);
-         return this.afterCall(), CX
+       subscribe(CC) {
+         return this.listeners.add(CC), CC(this.getState()), () => {
+           this.listeners.delete(CC)
+         }
```

#### 68. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1304-L1306` → after: `L1748-L1759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1748-L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1748-L1759) · [Before (L1304-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1304-L1306)

```diff
-       invMove(XX, RX, CX) {
-         const fX = this.core.JAX(XX, RX, CX);
-         return this.afterCall(), fX
+       getState() {
+         const CC = this.clock.timeMs();
+         return {
+           positionMs: this.timeline.toPosition(CC),
+           durationMs: this.timeline.durationMs,
+           playing: this.clock.playing,
+           speed: this.clock.speed,
+           skipInactive: this.skipInactive,
+           ended: this.ended,
+           notice: this.getNotice(CC),
+           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
+         }
```

#### 69. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1308-L1310` → after: `L1761-L1762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1761-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1761-L1762) · [Before (L1308-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1308-L1310)

```diff
-       invQuickMove(XX, RX, CX, fX) {
-         const aX = this.core.pAX(XX, RX, CX, fX);
-         return this.afterCall(), aX
+       getPositionMs() {
+         return this.timeline.toPosition(this.clock.timeMs())
```

#### 70. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1312-L1314` → after: `L1764-L1765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1764-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1764-L1765) · [Before (L1312-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1312-L1314)

```diff
-       invRemove(XX, RX, CX) {
-         const fX = this.core.BAX(XX, RX, CX);
-         return this.afterCall(), fX
+       getSyncStats() {
+         return this.videoLayer.getSyncStats()
```

#### 71. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1316-L1318` → after: `L1767-L1768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1767-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1767-L1768) · [Before (L1316-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1316-L1318)

```diff
-       invEnchant(XX, RX, CX, fX, aX) {
-         const nX = this.core.ZAX(XX, RX, CX, fX, aX);
-         return this.afterCall(), nX
+       resetSyncStats() {
+         this.videoLayer.resetSyncStats()
```

#### 72. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1320-L1322` → after: `L1770-L1771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1770-L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1770-L1771) · [Before (L1320-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1320-L1322)

```diff
-       craft(XX, RX, CX) {
-         const fX = this.core.craft(XX, RX, CX);
-         return this.afterCall(), fX
+       play() {
+         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
```

#### 73. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1324-L1326` → after: `L1773-L1774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1773-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1773-L1774) · [Before (L1324-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1324-L1326)

```diff
-       salvage(XX, RX, CX) {
-         const fX = this.core.salvage(XX, RX, CX);
-         return this.afterCall(), fX
+       pause() {
+         this.clock.pause(), this.syncDom(), this.emit()
```

#### 74. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1328-L1330` → after: `L1776-L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1776-L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1776-L1777) · [Before (L1328-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1328-L1330)

```diff
-       selectSlot(XX) {
-         const RX = this.core.lAX(XX);
-         return this.afterCall(), RX
+       togglePlay() {
+         this.clock.playing ? this.pause() : this.play()
```

#### 75. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1332-L1334` → after: `L1779-L1780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1779-L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1779-L1780) · [Before (L1332-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1332-L1334)

```diff
-       closeChest() {
-         const XX = this.core.dAX();
-         return this.afterCall(), XX
+       seekToPosition(CC) {
+         this.seekToTime(this.timeline.toTime(CC))
```

#### 76. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1336-L1338` → after: `L1782-L1783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1782-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1782-L1783) · [Before (L1336-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1336-L1338)

```diff
-       itemAttributesBatch(XX) {
-         const RX = this.core.QnX(XX);
-         return this.afterCall(), RX
+       seekBy(CC) {
+         this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + CC)
```

#### 77. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1340-L1342` → after: `L1785-L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1785-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1785-L1786) · [Before (L1340-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1340-L1342)

```diff
-       itemNames() {
-         const XX = this.core.sV();
-         return this.afterCall(), XX
+       stepFrame(CC) {
+         this.clock.pause(), this.seekBy(CC * Pl * 1e3)
```

#### 78. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1344-L1346` → after: `L1788-L1790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1788-L1790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1788-L1790) · [Before (L1344-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1344-L1346)

```diff
-       blockProps() {
-         const XX = this.core.LAX();
-         return this.afterCall(), XX
+       setSpeed(CC) {
+         var DC;
+         this.clock.setSpeed(CC), null === (DC = this.domLayer) || void 0 === DC || DC.setSpeed(CC), this.emit()
```

#### 79. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1348-L1350` → after: `L1792-L1793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1792-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1792-L1793) · [Before (L1348-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1348-L1350)

```diff
-       itemProps() {
-         const XX = this.core.UAX();
-         return this.afterCall(), XX
+       setSkipInactive(CC) {
+         this.skipInactive = CC, this.emit()
```

#### 80. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1352-L1354` → after: `L1795-L1798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1795-L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1795-L1798) · [Before (L1352-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1352-L1354)

```diff
-       salvageRecipe(XX) {
-         const RX = this.core.jnX(XX);
-         return this.afterCall(), RX
+       goToChapter(CC) {
+         const DC = this.clock.timeMs(),
+           lC = 1 === CC ? this.chapters.find((CC => CC.startMs > DC + 500)) : this.chapters.findLast((CC => CC.startMs < DC - 2e3));
+         void 0 !== lC && this.seekToTime(lC.startMs)
```

#### 81. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1356-L1358` → after: `L1800-L1802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1800-L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1800-L1802) · [Before (L1356-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1356-L1358)

```diff
-       craftingView(XX, RX, CX) {
-         const fX = this.core.bnX(XX, RX, CX);
-         return this.afterCall(), fX
+       destroy() {
+         var CC;
+         cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (CC = this.domLayer) || void 0 === CC || CC.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
```

#### 82. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1360-L1362` → after: `L1804-L1805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1804-L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1804-L1805) · [Before (L1360-L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1360-L1362)

```diff
-       directorView() {
-         const XX = this.core.LnX();
-         return this.afterCall(), XX
+       getNotice(CC) {
+         return this.annotations.isHiddenAt(CC) ? "tabHidden" : this.videoLayer.failedAt(CC) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(CC) ? "videoGap" : null : "nothingToShow"
```

#### 83. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1364-L1366` → after: `L1807-L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1807-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1807-L1815) · [Before (L1364-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1364-L1366)

```diff
-       directorDefaultPose() {
-         const XX = this.core.hnX();
-         return this.afterCall(), XX
+       applySkips() {
+         var CC;
+         if (!this.clock.playing) return;
+         const DC = this.clock.timeMs(),
+           lC = this.timeline.nextPlayableTime(DC);
+         if (null === lC) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
+         const oC = this.skipInactive ? this.annotations.inactiveRanges.find((CC => lC >= CC.startMs && lC < CC.endMs - 500)) : void 0,
+           aC = null !== (CC = null === oC || void 0 === oC ? void 0 : oC.endMs) && void 0 !== CC ? CC : lC;
+         aC !== DC && this.seekToTime(aC)
```

#### 84. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1368-L1370` → after: `L1817-L1818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1817-L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1817-L1818) · [Before (L1368-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1368-L1370)

```diff
-       directorEntity(XX) {
-         const RX = this.core.cnX(XX);
-         return this.afterCall(), RX
+       seekToTime(CC) {
+         this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, CC))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
```

#### 85. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1372-L1374` → after: `L1820-L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1820-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1820-L1822) · [Before (L1372-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1372-L1374)

```diff
-       directorPose(XX, RX, CX, fX, aX, nX) {
-         const AX = this.core.PnX(XX, RX, CX, fX, aX, nX);
-         return this.afterCall(), AX
+       syncDom() {
+         var CC;
+         null === (CC = this.domLayer) || void 0 === CC || CC.sync(this.clock.timeMs(), this.clock.playing)
```

#### 86. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1376-L1378` → after: `L1824-L2536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR1824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L1824-L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L1824-L2536) · [Before (L1376-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1376-L1378)

```diff
-       passTimings(XX) {
-         const RX = this.core.yAX(XX);
-         return this.afterCall(), RX
+       emit() {
+         this.emitState(this.getState())
+       }
+       emitState(CC) {
+         this.lastState = CC;
+         for (const DC of this.listeners) DC(CC)
+       }
+     }
+     const Ll = 2500,
+       vl = 5;
+ 
+     function bl(CC) {
+       let {
+         label: DC,
+         eK: lC,
+         wide: oC = !1
+ ... (697 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L1380-L1382` → after: `L2538-L2543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR2538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L2538-L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/307.js#L2538-L2543) · [Before (L1380-L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/307.js#L1380-L1382)

```diff
-       drawCensus() {
-         const XX = this.core.NAX();
-         return this.afterCall(), XX
+ 
+       function MC(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         iC !== XC && (TC.current = iC), bC((lC => {
+           (0, jC.h)(lC, ul, iC), (0, jC.h)(lC, jl, (0, ZC.k)(CC)), DC && (0, jC.h)(lC, Sl, null)
+         }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (rsoc6a.fa9d956b → u1vbvt.471173eb)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (470 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 1. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L4)

```diff
-   53987: (XX, RX, CX) => {
+   43015: (CC, DC, lC) => {
```

#### 2. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L6-L9` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L7-L9) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L6-L9)

```diff
-       c: () => eX,
-       g: () => oX,
-       i: () => AX,
-       k: () => LX
+       d: () => ZA,
+       h: () => UA,
+       l: () => vL
```

#### 3. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L11-L13` → after: `L11-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L11-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L11-L39) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L11-L13)

```diff
-     var fX = CX(38657),
-       aX = CX(40311),
-       nX = CX(40308);
+     var oC, aC = Object.defineProperty,
+       PC = (CC, DC, lC) => ((CC, DC, lC) => DC in CC ? aC(CC, DC, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: lC
+       }) : CC[DC] = lC)(CC, "symbol" !== typeof DC ? DC + "" : DC, lC),
+       AC = Object.defineProperty,
+       KC = (CC, DC, lC) => ((CC, DC, lC) => DC in CC ? AC(CC, DC, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: lC
+       }) : CC[DC] = lC)(CC, "symbol" !== typeof DC ? DC + "" : DC, lC),
+       LC = (CC => (CC[CC.Document = 0] = "Document", CC[CC.DocumentType = 1] = "DocumentType", CC[CC.Element = 2] = "Element", CC[CC.Text = 3] = "Text", CC[CC.CDATA = 4] = "CDATA", CC[CC.Comment = 5] = "Comment", CC))(LC || {});
+     const vC = {
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L15-L24` → after: `L41-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L41-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L41-L66) · [Before (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L15-L24)

```diff
-     function AX(XX, RX, CX, fX) {
-       const aX = nX.r;
-       RX.fill(0), XX.gravity.toArray(RX, aX.gravity), XX.colorDead.toArray(RX, aX.colorDead), CX[aX.ramp] = XX.useRampGradients ? 1 : 0;
-       const AX = XX.getColorGradients(),
-         oX = hX(XX, AX, "colour", fX);
-       CX[aX.colorCount] = oX;
-       for (let nX = 0; nX < oX; nX++) {
-         var iX;
-         const XX = AX[PX(AX, nX)];
-         RX[aX.colorPositions + nX] = XX.gradient, XX.color1.toArray(RX, aX.color1 + 4 * nX), (null !== (iX = XX.color2) && void 0 !== iX ? iX : XX.color1).toArray(RX, aX.color2 + 4 * nX)
+     function kC(CC) {
+       if (cC[CC]) return cC[CC];
+       const DC = globalThis[CC],
+         lC = DC.prototype,
+         oC = CC in vC ? vC[CC] : void 0,
+         aC = Boolean(oC && oC.every((CC => {
+           var DC, oC;
+           return Boolean(null == (oC = null == (DC = Object.getOwnPropertyDescriptor(lC, CC)) ? void 0 : DC.get) ? void 0 : oC.toString().includes("[native code]"))
+         }))),
+         PC = CC in bC ? bC[CC] : void 0,
+         AC = Boolean(PC && PC.every((CC => {
+           var DC;
+           return "function" === typeof lC[CC] && (null == (DC = lC[CC]) ? void 0 : DC.toString().includes("[native code]"))
+         })));
+       if (aC && AC && !globalThis.Zone) return cC[CC] = DC.prototype, DC.prototype;
+       try {
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L36-L40` → after: `L71-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L71-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L71-L77) · [Before (L36-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L36-L40)

```diff
-     function oX() {
-       return {
-         key: [],
-         texels: new Uint8Array(4 * nX.h)
-       }
+     function rC(CC, DC, lC) {
+       var oC, aC;
+       const PC = null == (oC = QC[CC]) ? void 0 : oC[lC];
+       if (PC) return PC.call(DC);
+       const AC = kC(CC),
+         KC = null == (aC = Object.getOwnPropertyDescriptor(AC, lC)) ? void 0 : aC.get;
+       return KC ? ((QC[CC] || (QC[CC] = {}))[lC] = KC, KC.call(DC)) : DC[lC]
```

#### 6. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L42` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L79) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L42)

```diff
-     const iX = [];
+     const yC = {};
```

#### 7. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L44-L49` → after: `L81-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L81-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L81-L85) · [Before (L44-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L44-L49)

```diff
-     function LX(XX, RX) {
-       return cX(XX, iX), !bX(iX, RX.key) && (RX.key.length = 0, RX.key.push(...iX), RX.key.length > 0 && function(XX, RX) {
-         for (let CX = 0; CX < nX.h; CX++) aX.j.GetCurrentGradient(CX / nX.h, XX, ((XX, RX, CX) => {
-           fX.Color3.LerpToRef(XX.color, RX.color, CX, dX)
-         })), RX[4 * CX] = 255 * dX.r, RX[4 * CX + 1] = 255 * dX.g, RX[4 * CX + 2] = 255 * dX.b, RX[4 * CX + 3] = 255
-       }(XX.getRampGradients(), RX.texels), !0)
+     function iC(CC, DC, lC) {
+       const oC = `${CC}.${String(lC)}`;
+       if (yC[oC]) return yC[oC].bind(DC);
+       const aC = kC(CC)[lC];
+       return "function" !== typeof aC ? DC[lC] : (yC[oC] = aC, aC.bind(DC))
```

#### 8. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L51-L57` → after: `L87-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L87-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L87-L157) · [Before (L51-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L51-L57)

```diff
- 
-     function cX(XX, RX) {
-       RX.length = 0;
-       const CX = XX.useRampGradients ? XX.getRampGradients() : null;
-       if (null !== CX && void 0 !== CX && CX.length) {
-         RX.push(CX.length);
-         for (const XX of CX) RX.push(XX.gradient, XX.color.r, XX.color.g, XX.color.b)
+     let XC = Date.now;
+     /[1-9][0-9]{12}/.test(Date.now().toString()) || (XC = () => (new Date).getTime());
+     const RC = {
+       ownerDocument: function(CC) {
+         return rC("Node", CC, "ownerDocument")
+       },
+       childNodes: function(CC) {
+         return rC("Node", CC, "childNodes")
+       },
+       parentNode: function(CC) {
+         return rC("Node", CC, "parentNode")
+       },
+       parentElement: function(CC) {
+         return rC("Node", CC, "parentElement")
+       },
+       textContent: function(CC) {
+ ... (55 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L59-L64` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L159) · [Before (L59-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L59-L64)

```diff
-     }
-     const dX = new fX.Color3;
- 
-     function hX(XX, RX, CX, fX) {
-       return RX ? RX.length > nX.c ? (fX(`particleStops:${CX}`, `GPU particles use the first 2 and last ${nX.c-2} of more than ${nX.c} ${CX} gradient stops (${XX.name})`), nX.c) : RX.length : 0
-     }
+     };
```

#### 10. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L66-L67` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L161-L162) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L66-L67)

```diff
-     function PX(XX, RX) {
-       return RX < 2 || XX.length <= nX.c ? RX : XX.length - nX.c + RX
+     function EC(CC) {
+       return CC.nodeType === CC.ELEMENT_NODE
```

#### 11. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L72-L73` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L165-L167) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L72-L73)

```diff
-     function eX(XX, RX, CX) {
-       return AX(XX, GX, NX, CX), RX && bX(NX, RX) ? null : NX.slice()
+     function xC(CC) {
+       const DC = CC && "host" in CC && "mode" in CC && RC.host(CC) || null;
+       return Boolean(DC && "shadowRoot" in DC && RC.shadowRoot(DC) === CC)
```

#### 12. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L76-L80` → after: `L170-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L170-L171) · [Before (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L76-L80)

```diff
-     function bX(XX, RX) {
-       if (XX.length !== RX.length) return !1;
-       for (let CX = 0; CX < XX.length; CX++)
-         if (XX[CX] !== RX[CX]) return !1;
-       return !0
+     function nC(CC) {
+       return "[object ShadowRoot]" === Object.prototype.toString.call(CC)
```

#### 13. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L83-L109` → after: `L174-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L174-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L174-L183) · [Before (L83-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L83-L109)

```diff
-     function QX(XX, RX, CX) {
-       var fX;
-       XX[RX] = CX.gradient, XX[RX + 1] = CX.factor1, XX[RX + 2] = null !== (fX = CX.factor2) && void 0 !== fX ? fX : CX.factor1
-     }
-   },
-   43171: (XX, RX, CX) => {
-     function fX(XX, RX, CX) {
-       const fX = RX * RX * 4,
-         aX = XX[0].layers,
-         nX = aX * (XX.length - 1) + XX[XX.length - 1].layers,
-         AX = new Uint8Array(nX * fX);
-       XX.forEach(((RX, CX) => {
-         const nX = CX + 1 < XX.length ? Math.min(RX.layers, aX) : RX.layers;
-         AX.set(new Uint8Array(RX.pixels.buffer, RX.pixels.byteOffset, nX * fX), CX * aX * fX)
-       }));
-       const oX = Math.max(1, Math.min(nX, CX || nX));
- ... (11 more removed lines; see GitHub link above)
+     function wC(CC) {
+       try {
+         const lC = CC.rules || CC.cssRules;
+         if (!lC) return null;
+         let oC = CC.href;
+         !oC && CC.ownerNode && (oC = CC.ownerNode.baseURI);
+         const aC = Array.from(lC, (CC => uC(CC, oC))).join("");
+         return (DC = aC).includes(" background-clip: text;") && !DC.includes(" -webkit-background-clip: text;") && (DC = DC.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), DC
+       } catch (lC) {
+         return null
```

#### 14. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L111` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L185) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L111)

```diff
-       return iX
+       var DC
```

#### 15. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L119-L141` → after: `L188-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L188-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L188-L213) · [Before (L119-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L119-L141)

```diff
-     function nX(XX, RX, CX) {
-       var fX, nX;
-       const AX = null !== (fX = aX.get(XX)) && void 0 !== fX ? fX : new Map;
-       aX.set(XX, AX);
-       const oX = null !== (nX = AX.get(RX[0])) && void 0 !== nX ? nX : [];
-       AX.set(RX[0], oX);
-       const iX = oX.find((XX => XX.urls.length === RX.length && XX.urls.every(((XX, CX) => XX === RX[CX]))));
-       if (iX) return iX.built;
-       const LX = {
-         urls: [...RX],
-         built: CX()
-       };
-       return oX.push(LX), LX.built.catch((() => {
-         oX.splice(oX.indexOf(LX), 1)
-       })), LX.built
-     }
- ... (7 more removed lines; see GitHub link above)
+     function uC(CC, DC) {
+       if (function(CC) {
+           return "styleSheet" in CC
+         }(CC)) {
+         let DC;
+         try {
+           DC = wC(CC.styleSheet) || function(CC) {
+             const {
+               cssText: DC
+             } = CC;
+             if (DC.split('"').length < 3) return DC;
+             const lC = ["@import", `url(${JSON.stringify(CC.href)})`];
+             return "" === CC.layerName ? lC.push("layer") : CC.layerName && lC.push(`layer(${CC.layerName})`), CC.supportsText && lC.push(`supports(${CC.supportsText})`), CC.media.length && lC.push(CC.media.mediaText), lC.join(" ") + ";"
+           }(CC)
+         } catch (lC) {
+           DC = CC.cssText
+ ... (10 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L215-L220` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L217-L218) · [Before (L215-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L215-L220)

```diff
-       constructor(XX, RX) {
-         this.name = XX, this.fe = RX, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.vx = {
-           addOnce: XX => {
-             this.disposers.push(XX)
-           }
-         }, this.uniqueId = RX.getUniqueId()
+       constructor() {
+         KC(this, "idNodeMap", new Map), KC(this, "nodeMetaMap", new WeakMap)
```

#### 17. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L222-L223` → after: `L220-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L220-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L220-L223) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L222-L223)

```diff
-       get isFrozen() {
-         return this.checkReadyOnlyOnce
+       getId(CC) {
+         var DC;
+         if (!CC) return -1;
+         return (null == (DC = this.getMeta(CC)) ? void 0 : DC.id) ?? -1
```

#### 18. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L225-L226` → after: `L225-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L225-L226) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L225-L226)

```diff
-       Bx() {
-         return this.fe
+       naC(CC) {
+         return this.idNodeMap.get(CC) || null
```

#### 19. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L228-L229` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L228-L229) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L228-L229)

```diff
-       getClassName() {
-         return "LiteMaterial"
+       getIds() {
+         return Array.from(this.idNodeMap.keys())
```

#### 20. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L231-L232` → after: `L231-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L231-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L231-L232) · [Before (L231-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L231-L232)

```diff
-       freeze() {
-         this.checkReadyOnlyOnce = !0
+       getMeta(CC) {
+         return this.nodeMetaMap.get(CC) || null
```

#### 21. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L234-L235` → after: `L234-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L234-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L234-L236) · [Before (L234-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L234-L235)

```diff
-       unfreeze() {
-         this.checkReadyOnlyOnce = !1
+       removeNodeFromMap(CC) {
+         const DC = this.getId(CC);
+         this.idNodeMap.delete(DC), CC.childNodes && CC.childNodes.forEach((CC => this.removeNodeFromMap(CC)))
```

#### 22. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L237-L239` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L238-L239) · [Before (L237-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L237-L239)

```diff
-       markDirty() {}
-       get fillMode() {
-         return this.model.fillMode
+       has(CC) {
+         return this.idNodeMap.has(CC)
```

#### 23. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L241-L242` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L241-L242) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L241-L242)

```diff
-       needAlphaBlendingForMesh(XX) {
-         return (0, ZX.U)(this.model, XX.visibility, XX.hasVertexAlpha)
+       hasNode(CC) {
+         return this.nodeMetaMap.has(CC)
```

#### 24. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L244-L245` → after: `L244-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L244-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L244-L246) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L244-L245)

```diff
-       needAlphaTestingForMesh(XX) {
-         return (0, ZX.X)(this.model, XX.visibility, XX.hasVertexAlpha)
+       add(CC, DC) {
+         const lC = DC.id;
+         this.idNodeMap.set(lC, CC), this.nodeMetaMap.set(CC, DC)
```

#### 25. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L247-L249` → after: `L248-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L248-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L248-L254) · [Before (L247-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L247-L249)

```diff
-       dispose() {
-         (0, uX.k)(this);
-         for (const XX of this.disposers.splice(0)) XX()
+       replace(CC, DC) {
+         const lC = this.naC(CC);
+         if (lC) {
+           const CC = this.nodeMetaMap.get(lC);
+           CC && this.nodeMetaMap.set(DC, CC)
+         }
+         this.idNodeMap.set(CC, DC)
```

#### 26. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L251-L252` → after: `L256-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L256-L257) · [Before (L251-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L251-L252)

```diff
-       get model() {
-         return (0, ZX.cb)(this)
+       reset() {
+         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
```

#### 27. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L257-L258` → after: `L261-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L261-L262) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L257-L258)

```diff
-     function UX(XX) {
-       return MX.has(XX)
+     function SC() {
+       return new jC
```

#### 28. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L262-L352` → after: `L266-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L266-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L266-L275) · [Before (L262-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L262-L352)

```diff
-       MX.add(XX)
-     }
-     const xX = {
-       create: (XX, RX) => ((0, jX.r)(XX, new VX(XX.name, RX)), JX.b.defines()),
-       write: () => {},
-       addFeature: (XX, RX) => {
-         const CX = XX.mirror;
-         RX.feature === WX.g && RX.state.dirLightCount > 0 && (XX.disableLighting = !0, (0, ZX.bb)(XX)), "BLOXD_LIGHTING" in RX.defines && (0, uX.j)(CX), RX.feature === zX.k && ((0, TX.k)(RX.state, BX), function(XX, RX) {
-           const CX = XX.Bx().gG();
-           setTimeout((() => {
-             CX.atlasArrays(RX.sources).then((CX => {
-               (0, TX.c)(XX, RX, CX.map((XX => ({
-                 atlas: XX,
-                 layers: XX.layers
-               }))), CX[0].layerWidth, BX)
-             })).catch((XX => {
- ... (75 more removed lines; see GitHub link above)
+       let {
+         element: DC,
+         maskInputOptions: lC,
+         tagName: oC,
+         type: aC,
+         value: PC,
+         maskInputFn: AC
+       } = CC, KC = PC || "";
+       const LC = aC && sC(aC);
+       return (lC[oC.toLowerCase()] || LC && lC[LC]) && (KC = AC ? AC(KC, DC) : "*".repeat(KC.length)), KC
```

#### 29. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L355-L406` → after: `L278-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L278-L279) · [Before (L355-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L355-L406)

```diff
-     function vX() {
-       throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
-     }
-     const KX = {
-       mCX: vX,
-       FaX: (XX, RX) => {
-         const CX = new mX(XX.engine, fX.d.FromArray(RX.clearColor), fX.Color3.FromArray(RX.ambientColor));
-         (0, AX.c)(xX, CX), XX.fe = CX,
-           function(XX, RX) {
-             const CX = Object.assign((0, yX.i)(XX, "camera"), {
-               layerMask: 268435455
-             });
-             XX.model.nodes.setWorldSource(CX.row, XX.model.view.worldMatrix), XX.camera = RX.activeCamera = CX
-           }(XX, CX), (0, aX.h)(XX, ((XX, RX, CX) => (0, nX.i)(XX, RX, CX, oX.d)))
-       },
-       BaX: () => {},
- ... (36 more removed lines; see GitHub link above)
+     function sC(CC) {
+       return CC.toLowerCase()
```

#### 30. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L408-L409` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L281) · [Before (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L408-L409)

```diff
-     var IX = CX(43171),
-       wX = CX(40319);
+     const ZC = "__rrweb_original__";
```

#### 31. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L412` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L284-L285) · [Before (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L412)

```diff
-       return Math.max(4, 4 * Math.ceil(XX / 4))
+       const DC = CC.type;
+       return CC.hasAttribute("data-rr-is-password") ? "password" : DC ? sC(DC) : null
```

#### 32. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L415-L422` → after: `L288-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L288-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L288-L296) · [Before (L415-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L415-L422)

```diff
-     function sX(XX, RX, CX, fX) {
-       const aX = XX.createBuffer({
-         label: fX,
-         size: HX(RX.byteLength),
-         usage: CX,
-         mappedAtCreation: !0
-       });
-       return new Uint8Array(aX.getMappedRange(), 0, RX.byteLength).set(new Uint8Array(RX.buffer, RX.byteOffset, RX.byteLength)), aX.unmap(), aX
+     function TC(CC, DC) {
+       let lC;
+       try {
+         lC = new URL(CC, DC ?? window.location.href)
+       } catch (aC) {
+         return null
+       }
+       const oC = lC.pathname.match(/\.([0-9a-z]+)(?:$)/i);
+       return (null == oC ? void 0 : oC[1]) ?? null
```

#### 33. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L426` → after: `L304-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L304-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L304-L318) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L426)

```diff
-       return Math.floor(Math.log2(Math.max(XX, RX))) + 1
+       return (CC || "").replace(dC, ((CC, lC, oC, aC, PC, AC) => {
+         const KC = oC || PC || AC,
+           LC = lC || aC || "";
+         if (!KC) return CC;
+         if (MC.test(KC) || IC.test(KC)) return `url(${LC}${KC}${LC})`;
+         if (eC.test(KC)) return `url(${LC}${KC}${LC})`;
+         if ("/" === KC[0]) return `url(${LC}${function(CC){let DC="";return DC=CC.indexOf("//")>-1?CC.split("/").slice(0,3).join("/"):CC.split("/")[0],DC=DC.split("?")[0],DC}(DC)+KC}${LC})`;
+         const vC = KC.split("#")[0],
+           bC = KC.substring(vC.length),
+           cC = DC.split("#")[0].split("/"),
+           hC = vC.split("/");
+         cC.pop();
+         for (const DC of hC) "." !== DC && (".." === DC ? cC.pop() : cC.push(DC));
+         return `url(${LC}${cC.join("/")}${bC}${LC})`
+       }))
```

#### 34. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L429-L474` → after: `L324-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L324-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L324-L371) · [Before (L429-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L429-L474)

```diff
-     function gX(XX, RX, CX, fX, aX, nX) {
-       const AX = XX.createTexture({
-           label: nX,
-           size: {
-             width: CX,
-             height: fX,
-             depthOrArrayLayers: aX
-           },
-           format: "rgba8unorm",
-           mipLevelCount: OX(CX, fX),
-           usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
-         }),
-         oX = (RX, CX, fX, nX) => {
-           XX.queue.writeTexture({
-             texture: AX,
-             mipLevel: CX
- ... (30 more removed lines; see GitHub link above)
+     function OC(CC) {
+       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? CC.replace(JC, "") : CC.replace(FC, "$1")
+     }
+ 
+     function VC(CC, DC) {
+       return function(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const oC = Array.from(DC.childNodes),
+           aC = [];
+         let PC = 0;
+         if (oC.length > 1 && CC && "string" === typeof CC) {
+           let DC = OC(CC, lC);
+           const AC = DC.length / CC.length;
+           for (let KC = 1; KC < oC.length; KC++)
+             if (oC[KC].textContent && "string" === typeof oC[KC].textContent) {
+               const LC = OC(oC[KC].textContent, lC),
+ ... (32 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L478-L485` → after: `L375-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L375-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L375-L377) · [Before (L478-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L478-L485)

```diff
-             yield {
-               data: CX,
-               width: XX,
-               height: RX
-             }, aX = CX, nX = XX, AX = RX
-           }
-         }(RX, CX, fX, aX)) oX(LX.data, iX++, LX.width, LX.height);
-       return AX
+         }
+         return aC.push(CC), aC
+       }(CC, DC).join("/* rr_split */")
```

#### 36. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L487-L490` → after: `L379-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L379-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L379-L380) · [Before (L487-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L487-L490)

```diff
-     const EX = {
-       premultiplyAlpha: "none",
-       colorSpaceConversion: "none"
-     };
+     let HC = 1;
+     const WC = new RegExp("[^a-z0-9-_:]");
```

#### 37. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L492-L519` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L382-L383) · [Before (L492-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L492-L519)

```diff
-     function tX(XX) {
-       if (XX.startsWith("data:")) {
-         const RX = XX.search(/[;,]/);
-         return `data:${RX>5?XX.slice(5,RX):""} URL of ${XX.length} characters`
-       }
-       return XX.length > 80 ? `${XX.slice(0,80)}...` : XX
-     }
-     async function rX(XX) {
-       const RX = await fetch(XX);
-       if (!RX.ok) throw new Error(`${tX(XX)}: ${RX.status} ${RX.statusText}`);
-       return createImageBitmap(await RX.blob(), EX)
-     }
-     async function XR(XX) {
-       const RX = await rX(XX),
-         CX = new OffscreenCanvas(RX.width, RX.height),
-         fX = CX.getContext("2d", {
- ... (12 more removed lines; see GitHub link above)
+     function mC() {
+       return HC++
```

#### 38. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L523-L554` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L391) · [Before (L523-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L523-L554)

```diff
-       return (0, IX.g)(XX, RX.urls, (async () => {
-         const CX = await Promise.all(RX.urls.map((async (XX, CX) => {
-             var fX, aX, nX, AX, oX;
-             return null !== (AX = null !== (aX = null === (nX = RX.pixels) || void 0 === nX ? void 0 : nX[CX]) && void 0 !== aX ? aX : null, oX = RX.layerWidth, fX = null !== AX && void 0 !== AX && AX.byteLength && oX && AX.byteLength % (oX * oX * 4) === 0 ? {
-               pixels: AX,
-               layerWidth: oX,
-               layers: AX.byteLength / (oX * oX * 4)
-             } : null) && void 0 !== fX ? fX : await async function(XX) {
-               const {
-                 pixels: RX,
-                 width: CX
-               } = await XR(XX);
-               return {
-                 pixels: RX,
-                 layerWidth: CX,
-                 layers: RX.byteLength / (CX * CX * 4)
- ... (16 more removed lines; see GitHub link above)
+       return DC && "" !== DC.trim() ? CD(CC, DC) : DC
```

#### 39. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L588-L590` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L395) · [Before (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L588-L590)

```diff
-       for (const RX of (0, wX.l)(XX))
-         if (!fR.has((0, wX.h)(RX))) return !1;
-       return !0
+       return Boolean("svg" === CC.tagName || CC.ownerSVGElement)
```

#### 40. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L593-L601` → after: `L398-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L398-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L398-L403) · [Before (L593-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L593-L601)

```diff
-     function nR(XX) {
-       const RX = fR.get(XX);
-       if (!RX) return null;
-       const [CX, fX, aX] = RX;
-       return {
-         srcFactor: CR.get(CX),
-         dstFactor: CR.get(fX),
-         operation: aX
-       }
+     function CD(CC, DC) {
+       let lC = YC.get(CC);
+       if (lC || (lC = CC.createElement("a"), YC.set(CC, lC)), DC) {
+         if (DC.startsWith("blob:") || DC.startsWith("data:")) return DC
+       } else DC = "";
+       return lC.setAttribute("href", DC), lC.href
```

#### 41. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L605-L608` → after: `L406-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L406-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L406-L409) · [Before (L605-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L605-L608)

```diff
-     function oR(XX) {
-       AR = XX
-     }
-     const iR = new WeakSet;
+     function DD(CC, DC, lC, oC) {
+       return oC ? "src" === lC || "href" === lC && ("use" !== DC || "#" !== oC[0]) || "xlink:href" === lC && "#" !== oC[0] || "background" === lC && ["table", "td", "th"].includes(DC) ? NC(CC, oC) : "srcset" === lC ? function(CC, DC) {
+         if ("" === DC.trim()) return DC;
+         let lC = 0;
```

#### 42. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L610-L611` → after: `L411-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L411-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L411-L443) · [Before (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L610-L611)

```diff
-     function LR(XX) {
-       return iR.has(XX)
+         function oC(CC) {
+           let oC;
+           const aC = CC.exec(DC.substring(lC));
+           return aC ? (oC = aC[0], lC += oC.length, oC) : ""
+         }
+         const aC = [];
+         for (; oC(zC), !(lC >= DC.length);) {
+           let PC = oC(gC);
+           if ("," === PC.slice(-1)) PC = NC(CC, PC.substring(0, PC.length - 1)), aC.push(PC);
+           else {
+             let oC = "";
+             PC = NC(CC, PC);
+             let AC = !1;
+             for (;;) {
+               const CC = DC.charAt(lC);
+               if ("" === CC) {
+ ... (17 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L614-L617` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L446-L447) · [Before (L614-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L614-L617)

```diff
-     function cR(XX, RX, CX, fX) {
-       let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-       var nX;
-       LR(XX) || (null === (nX = AR) || void 0 === nX || nX(RX, CX, fX, aX))
+     function lD(CC, DC, lC) {
+       return ["video", "audio"].includes(CC) && "autoplay" === sC(DC)
```

#### 44. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L619-L632` → after: `L449-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L449-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L449-L455) · [Before (L619-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L619-L632)

```diff
-     class dR {
-       constructor(XX) {
-         this.resources = XX, this.matrixKey = {
-           dh: 0
-         }, this.attributesKey = {
-           dh: 0
-         }, this.inputs = Object.create(null);
-         for (let RX = 0; RX < 4; RX++) this.inputs[`world${RX}`] = new GR(this.matrixKey, 16 * RX, 64, 4)
-       }
-       release() {
-         this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
-       }
-       bind(XX, RX) {
-         this.resources.liveUploads.add(this), this.resources.vertexBufferCreated(this.matrixKey, XX, !0), RX && this.resources.vertexBufferCreated(this.attributesKey, RX, !0)
+ 
+     function oD(CC, DC, lC) {
+       if (!CC) return !1;
+       if (CC.nodeType !== CC.ELEMENT_NODE) return !!lC && oD(RC.parentNode(CC), DC, lC);
+       for (let oC = CC.classList.length; oC--;) {
+         const lC = CC.classList[oC];
+         if (DC.test(lC)) return !0
```

#### 45. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L758-L782` → after: `L460-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L460-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L460-L466) · [Before (L758-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L758-L782)

```diff
-     function QR(XX, RX, CX) {
-       var fX;
-       let aX = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-       const nX = null !== (fX = RX._colorFormat) && void 0 !== fX ? fX : "bgra8unorm",
-         AX = aX ? 15 : 0;
-       return CX ? {
-         ...XX,
-         targets: [{
-           format: nX,
-           blend: {
-             color: CX,
-             alpha: bR
-           },
-           writeMask: AX
-         }]
-       } : {
- ... (9 more removed lines; see GitHub link above)
+     function aD(CC, DC, lC, oC) {
+       let aC;
+       if (EC(CC)) {
+         if (aC = CC, !RC.childNodes(aC).length) return !1
+       } else {
+         if (null === RC.parentElement(CC)) return !1;
+         aC = RC.parentElement(CC)
```

#### 46. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L787-L796` → after: `L483-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L483-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L483-L694) · [Before (L787-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L787-L796)

```diff
-       XX._renderables.push(RX)
-     }
- 
-     function uR(XX) {
-       return XX._device
-     }
- 
-     function jR(XX) {
-       var RX, CX;
-       return null !== (RX = null === (CX = XX._frameGraph) || void 0 === CX ? void 0 : CX._tasks) && void 0 !== RX ? RX : []
+       const {
+         doc: lC,
+         mirror: oC,
+         blockClass: aC,
+         blockSelector: PC,
+         needsMask: AC,
+         inlineStylesheet: KC,
+         maskInputOptions: vC = {},
+         maskTextFn: bC,
+         maskInputFn: cC,
+         dataURLOptions: hC = {},
+         inlineImages: kC,
+         recordCanvas: QC,
+         keepIframeSrcFn: rC,
+         newlyAddedElement: yC = !1,
+         cssCaptured: iC = !1
+ ... (196 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L800` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L698) · [Before (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L800)

```diff
-       return XX._currentEncoder
+       return void 0 === CC || null === CC ? "" : CC.toLowerCase()
```

#### 48. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L804-L819` → after: `L702-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L702-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L702-L714) · [Before (L804-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L804-L819)

```diff
-       return XX.createBindGroupLayout({
-         label: "lite-scene-equivalent",
-         entries: [{
-           binding: 0,
-           visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
-           buffer: {
-             type: "uniform"
-           }
-         }, {
-           binding: 1,
-           visibility: GPUShaderStage.FRAGMENT,
-           buffer: {
-             type: "uniform"
-           }
-         }]
-       })
+       return !0 === CC || "all" === CC ? {
+         script: !0,
+         comment: !0,
+         headFavicon: !0,
+         headWhitespace: !0,
+         headMetaSocial: !0,
+         headMetaRobots: !0,
+         headMetaHttpEquiv: !0,
+         headMetaVerification: !0,
+         headMetaAuthorship: "all" === CC,
+         headMetaDescKeywords: "all" === CC,
+         headTitleMutations: "all" === CC
+       } : CC || {}
```

#### 49. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L827-L838` → after: `L718-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L718-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L718-L747) · [Before (L827-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L827-L838)

```diff
-       let CX = pR.get(XX);
-       if (!CX) {
-         CX = {
-           module: XX.createShaderModule({
-             label: "placeholder",
-             code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
-           }),
-           pipelines: new Map
-         }, pR.set(XX, CX)
-       }
-       const fX = `${RX._colorFormat}|${RX._depthStencilFormat}|${RX._sampleCount}`;
-       let aX = CX.pipelines.get(fX);
+       const {
+         doc: lC,
+         mirror: oC,
+         blockClass: aC,
+         blockSelector: PC,
+         maskTextClass: AC,
+         maskTextSelector: KC,
+         skipChild: vC = !1,
+         inlineStylesheet: bC = !0,
+         maskInputOptions: cC = {},
+         maskTextFn: hC,
+         maskInputFn: kC,
+         slimDOMOptions: QC,
+         dataURLOptions: rC = {},
+         inlineImages: yC = !1,
+         recordCanvas: iC = !1,
+ ... (14 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L840-L867` → after: `L749-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L749-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L749-L837) · [Before (L840-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L840-L867)

```diff
-         var nX;
-         const {
-           module: AX
-         } = CX;
-         aX = XX.createRenderPipeline({
-           label: `placeholder ${fX}`,
-           layout: XX.createPipelineLayout({
-             bindGroupLayouts: []
-           }),
-           vertex: {
-             module: AX,
-             entryPoint: "v"
-           },
-           fragment: {
-             module: AX,
-             entryPoint: "f",
- ... (12 more removed lines; see GitHub link above)
+         UC = aD(CC, AC, KC, void 0 === UC)
+       }
+       const MC = PD(CC, {
+         doc: lC,
+         mirror: oC,
+         blockClass: aC,
+         blockSelector: PC,
+         needsMask: UC,
+         inlineStylesheet: bC,
+         maskInputOptions: cC,
+         maskTextFn: hC,
+         maskInputFn: kC,
+         dataURLOptions: rC,
+         inlineImages: yC,
+         recordCanvas: iC,
+         keepIframeSrcFn: BC,
+ ... (73 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L871` → after: `L840-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L840-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L840-L934) · [Before (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L871)

```diff
-       return aX
+       const tC = RC.parentNode(CC);
+       return tC && xC(tC) && nC(tC) && (eC.isShadow = !0), eC.type === LC.Element && "iframe" === eC.tagName && function(CC, DC, lC) {
+         const oC = CC.contentWindow;
+         if (!oC) return;
+         let aC, PC = !1;
+         try {
+           aC = oC.document.readyState
+         } catch (KC) {
+           return
+         }
+         if ("complete" !== aC) {
+           const oC = setTimeout((() => {
+             PC || (DC(), PC = !0)
+           }), lC);
+           return void CC.addEventListener("load", (() => {
+             clearTimeout(oC), PC = !0, DC()
+ ... (79 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L874-L892` → after: `L960-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L960-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L960-L962) · [Before (L874-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L874-L892)

```diff
-     function VR(XX, RX, CX) {
-       const fX = RX.eye,
-         aX = RX.viewMatrix;
-       XX[0] = fX[0] + aX[2] * CX, XX[1] = fX[1] + aX[6] * CX, XX[2] = fX[2] + aX[10] * CX
-     }
-     var MR = CX(39483),
-       UR = CX(53980),
-       FR = CX(38684);
-     const xR = Math.PI,
-       yR = xR / 1.95,
-       kR = [5e-4 / 94, 125e-7, 5e-4 / 18],
-       mR = [
-         [68e-8, .686],
-         [55e-8, .678],
-         [45e-8, .666]
-       ].map((XX => {
- ... (3 more removed lines; see GitHub link above)
+     function hD(CC) {
+       return CC && CC.__esModule && Object.prototype.hasOwnProperty.call(CC, "default") ? CC.default : CC
+     }
```

#### 53. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L894-L910` → after: `L964-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L964-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L964-L983) · [Before (L894-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L894-L910)

```diff
-     function vR(XX, RX, CX) {
-       const {
-         up: fX,
-         mieDirectionalG: aX
-       } = XX, nX = 1 - lR(1 - Math.exp(RX[1] / 45e4), 0, 1), AX = XX.rayleigh - (1 - nX), oX = Math.hypot(RX[0], RX[1], RX[2]), iX = oX > 0 ? 1 / oX : 0, LX = CX.sunDir;
-       for (let PX = 0; PX < 3; PX++) LX[PX] = RX[PX] * iX;
-       const cX = LX[0] * fX[0] + LX[1] * fX[1] + LX[2] * fX[2],
-         dX = 1e3 * Math.max(0, 1 - Math.exp(-(yR - Math.acos(lR(cX, -1, 1))) / 1.5));
-       CX.sunE = dX;
-       const hX = .2 * XX.turbidity * 1e-17 * XX.mieCoefficient;
-       for (let PX = 0; PX < 3; PX++) {
-         const XX = kR[PX] * AX,
-           RX = mR[PX] * hX,
-           fX = dX / (XX + RX);
-         CX.inScatterR[PX] = XX * fX, CX.inScatterM[PX] = RX * fX, CX.extinctionBeta[PX] = 8400 * XX + 1250 * RX
-       }
- ... (1 more removed lines; see GitHub link above)
+     function kD(CC) {
+       if (CC.__esModule) return CC;
+       var DC = CC.default;
+       if ("function" == typeof DC) {
+         var lC = function CC() {
+           return this instanceof CC ? Reflect.construct(DC, arguments, this.constructor) : DC.apply(this, arguments)
+         };
+         lC.prototype = DC.prototype
+       } else lC = {};
+       return Object.defineProperty(lC, "__esModule", {
+         value: !0
+       }), Object.keys(CC).forEach((function(DC) {
+         var oC = Object.getOwnPropertyDescriptor(CC, DC);
+         Object.defineProperty(lC, DC, oC.get ? oC : {
+           enumerable: !0,
+           get: function() {
+ ... (4 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L912-L918` → after: `L985-L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L985-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L985-L986) · [Before (L912-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L912-L918)

```diff
-     const KR = {
-       A: .15,
-       B: .5,
-       C: .1,
-       D: .2,
-       E: .02,
-       F: .3
+     var QD, rD = {
+       exports: {}
```

#### 55. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L932-L933` → after: `L989-L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L989-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L989-L1023) · [Before (L932-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L932-L933)

```diff
-     function lR(XX, RX, CX) {
-       return Math.min(Math.max(XX, RX), CX)
+     function yD() {
+       if (QD) return rD.exports;
+       QD = 1;
+       var CC = String,
+         DC = function() {
+           return {
+             isColorSupported: !1,
+             reset: CC,
+             bold: CC,
+             dim: CC,
+             italic: CC,
+             underline: CC,
+             inverse: CC,
+             hidden: CC,
+             strikethrough: CC,
+             black: CC,
+ ... (19 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L935` → after: `L1025-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1025-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L1025-L1031) · [Before (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L935)

```diff
-     const YR = /^\s*#(ifdef|ifndef|if|elif|else|endif|define|undef)\b(.*)$/;
+     const iD = kD(Object.freeze(Object.defineProperty({
+       __proto__: null,
+       default: {}
+     }, Symbol.toStringTag, {
+       value: "Module"
+     })));
+     var XD, RD;
```

#### 57. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L937-L980` → after: `L1033-L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1033-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L1033-L1073) · [Before (L937-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L937-L980)

```diff
-     function DR(XX, RX) {
-       const CX = new Map(RX),
-         fX = [],
-         aX = [],
-         nX = () => 0 === aX.length || aX[aX.length - 1].active;
-       let AX = null;
-       const oX = () => {
-         const XX = [...CX].filter((XX => {
-             let [, RX] = XX;
-             return !0 !== RX
-           })),
-           RX = XX.map((XX => {
-             let [RX] = XX;
-             return RX
-           })).join("|");
-         AX = XX.length ? new RegExp(`\\b(${RX})\\b`, "g") : null
- ... (28 more removed lines; see GitHub link above)
+     function ED() {
+       if (RD) return XD;
+       RD = 1;
+       let CC = yD(),
+         DC = iD;
+       class lC extends Error {
+         constructor(CC, DC, oC, aC, PC, AC) {
+           super(CC), this.name = "CssSyntaxError", this.reason = CC, PC && (this.file = PC), aC && (this.source = aC), AC && (this.plugin = AC), "undefined" !== typeof DC && "undefined" !== typeof oC && ("number" === typeof DC ? (this.line = DC, this.column = oC) : (this.line = D … [truncated]
+         }
+         setMessage() {
+           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
+         }
+         showSourceCode(lC) {
+           if (!this.source) return "";
+           let oC = this.source;
+           null == lC && (lC = CC.isColorSupported), DC && lC && (oC = DC(oC));
+ ... (25 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L983-L984` → after: `L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L1076) · [Before (L983-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L983-L984)

```diff
-       if (aX.length) throw new Error("Unterminated #if");
-       return fX.join("\n")
+       return XD = lC, lC.default = lC, XD
```

#### 59. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L987-L991` → after: `L1080-L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1080-L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L1080-L1081) · [Before (L987-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L987-L991)

```diff
-     function IR(XX, RX, CX) {
-       return XX.replace(RX, (XX => {
-         const RX = CX.get(XX);
-         return "string" === typeof RX ? RX : XX
-       }))
+     function wl() {
+       return xD || (xD = 1, nl.isClean = Symbol("isClean"), nl.my = Symbol("my")), nl
```

#### 60. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L994-L1009` → after: `L1084-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1084-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L1084-L1111) · [Before (L994-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L994-L1009)

```diff
-     function wR(XX, RX) {
-       var CX;
-       const fX = null !== (CX = XX.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== CX ? CX : [];
-       let aX = 0;
-       const nX = () => fX[aX],
-         AX = () => fX[aX++],
-         oX = XX => {
-           const CX = /^\d/.test(XX) ? XX : RX.get(XX);
-           return "string" === typeof CX ? parseInt(CX) : Number.NaN
-         },
-         iX = () => {
-           const XX = AX();
-           if ("!" === XX) return !iX();
-           if ("(" === XX) {
-             const XX = cX();
-             return AX(), XX
+     function ul() {
+       if (wD) return nD;
+       wD = 1;
+       const CC = {
+         after: "\n",
+         beforeClose: "\n",
+         beforeComment: "\n",
+         beforeDecl: "\n",
+         beforeOpen: " ",
+         beforeRule: "\n",
+         colon: ": ",
+         commentLeft: " ",
+         commentRight: " ",
+         emptyBody: "",
+         indent: "    ",
+         semicolon: !1
+ ... (12 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1011-L1015` → after: `L1113-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1113-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L1113-L1123) · [Before (L1011-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1011-L1015)

```diff
-           if ("defined" === XX) {
-             const XX = "(" === nX();
-             XX && AX();
-             const CX = AX();
-             return XX && AX(), RX.has(CX)
+         }
+         beforeAfter(CC, DC) {
+           let lC;
+           lC = "decl" === CC.type ? this.raw(CC, null, "beforeDecl") : "comment" === CC.type ? this.raw(CC, null, "beforeComment") : "before" === DC ? this.raw(CC, null, "beforeRule") : this.raw(CC, null, "beforeClose");
+           let oC = CC.parent,
+             aC = 0;
+           for (; oC && "root" !== oC.type;) aC += 1, oC = oC.parent;
+           if (lC.includes("\n")) {
+             let DC = this.raw(CC, null, "indent");
+             if (DC.length)
+               for (let CC = 0; CC < aC; CC++) lC += DC
```

#### 62. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1017-L1036` → after: `L1125-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1125-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L1125-L1138) · [Before (L1017-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1017-L1036)

```diff
-           const CX = nX();
-           if ("==" === CX || "!=" === CX || ">" === CX || "<" === CX || ">=" === CX || "<=" === CX) {
-             AX();
-             const RX = oX(XX),
-               fX = oX(AX());
-             if (Number.isNaN(RX) || Number.isNaN(fX)) return !1;
-             switch (CX) {
-               case "==":
-                 return RX === fX;
-               case "!=":
-                 return RX !== fX;
-               case ">":
-                 return RX > fX;
-               case "<":
-                 return RX < fX;
-               case ">=":
- ... (4 more removed lines; see GitHub link above)
+           return lC
+         }
+         block(CC, DC) {
+           let lC, oC = this.raw(CC, "between", "beforeOpen");
+           this.builder(DC + oC + "{", CC, "start"), CC.nodes && CC.nodes.length ? (this.body(CC), lC = this.raw(CC, "after")) : lC = this.raw(CC, "after", "emptyBody"), lC && this.builder(lC), this.builder("}", CC, "end")
+         }
+         body(CC) {
+           let DC = CC.nodes.length - 1;
+           for (; DC > 0 && "comment" === CC.nodes[DC].type;) DC -= 1;
+           let lC = this.raw(CC, "semicolon");
+           for (let oC = 0; oC < CC.nodes.length; oC++) {
+             let aC = CC.nodes[oC],
+               PC = this.raw(aC, "before");
+             PC && this.builder(PC), this.stringify(aC, DC !== oC || lC)
```

#### 63. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1038-L1046` → after: `L1140-L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1140-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L1140-L1160) · [Before (L1038-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1038-L1046)

```diff
-           return RX.has(XX)
-         },
-         LX = () => {
-           let XX = iX();
-           for (;
-             "&&" === nX();) {
-             AX();
-             const RX = iX();
-             XX = XX && RX
+         }
+         comment(CC) {
+           let DC = this.raw(CC, "left", "commentLeft"),
+             lC = this.raw(CC, "right", "commentRight");
+           this.builder("/*" + DC + CC.text + lC + "*/", CC)
+         }
+         decl(CC, DC) {
+           let lC = this.raw(CC, "between", "colon"),
+             oC = CC.prop + lC + this.rawValue(CC, "value");
+           CC.important && (oC += CC.raws.important || " !important"), DC && (oC += ";"), this.builder(oC, CC)
+         }
+         document(CC) {
+           this.body(CC)
+         }
+         raw(DC, lC, oC) {
+           let aC;
+ ... (5 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1048-L1056` → after: `L1162-L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4...build/bloxd.io/u1vbvt.471173eb#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1162-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u1vbvt.471173eb/bundles/bloxd.io/chunks/js/308.js#L1162-L1170) · [Before (L1048-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8b7214d8b6d6b22aba59b2e4fabf78a161d3dba4/bundles/bloxd.io/chunks/js/308.js#L1048-L1056)

```diff
-           return XX
-         },
-         cX = () => {
-           let XX = LX();
-           for (;
-             "||" === nX();) {
-             AX();
-             const RX = LX();
-             XX = XX || RX
+           if (!PC) return CC[oC];
+           let AC = DC.root();
+           if (AC.rawCache || (AC.rawCache = {}), "undefined" !== typeof AC.rawCache[oC]) return AC.rawCache[oC];
+           if ("before" === oC || "after" === oC) return this.beforeAfter(DC, oC);
+           {
+             let CC = "raw" + ((KC = oC)[0].toUpperCase() + KC.slice(1));
+             this[CC] ? aC = this[CC](AC, DC) : AC.walk((CC => {
+               if (aC = CC.raws[lC], "undefined" !== typeof aC) return !1
+             }))
```
