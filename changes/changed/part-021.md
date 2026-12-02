# Changed — Bundle Modifications Report (Part 021 / 083)

- **Updated at**: `2026-12-03T00:33 JST`
- **Part**: `21 / 83` (**296** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 020](part-020.md) · [Part 022 →](part-022.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/303.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/303.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405)

#### 5. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L16-L52` → after: `L257-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L257-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L257-L290) · [Before (L16-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L16-L52)

```diff
-       get WK() {
-         return this._isDisposed
-       }
-       constructor(VV, XV, PV) {
-         let pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           fV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           SV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           gV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           jV = arguments.length > 7 ? arguments[7] : void 0,
-           ZV = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, IV.d)(), VV && VV.xJ ? this._engine = VV.xJ().QL() : this._engine = VV, this._updatable = PV, this._instanced = SV, this._divisor = jV || 1, this._label = ZV, XV instanceof tV.b ? (this._data = null, this._buffer = XV) … [truncated]
-       }
-       createVertexBuffer(VV, XV, PV, tV, pV) {
-         let fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           IV = arguments.length > 6 ? arguments[6] : void 0;
-         const SV = fV ? XV : XV * Float32Array.BYTES_PER_ELEMENT,
- ... (21 more removed lines; see GitHub link above)
+       constructor() {
+         this.pose = {
+           pos: [0, 0, 0],
+           yaw: 0,
+           mode: "flying",
+           seated: !1,
+           clip: void 0
+         }, this.HC = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
+       }
+       step(UU) {
+         var oU;
+         const {
+           feet: yU,
+           heading: qU,
+           tuning: RU
+         } = UU, DU = Math.min(Math.max(UU.dt, 0), .1), {
+ ... (18 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L54-L56` → after: `L292-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L292-L293) · [Before (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L54-L56)

```diff
-           if (!this._buffer) return;
-           if (this._buffer.yc > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.yc, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.yc, void 0, this._label));
-           pV.d.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
+           const UU = RU.followStiffness;
+           for (let oU = 0; oU < 3; oU++) kU[oU] += (UU * UU * (ZU[oU] - pU[oU]) - 2 * UU * kU[oU]) * DU, pU[oU] += kU[oU] * DU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L59-L67` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L299-L300) · [Before (L59-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L59-L67)

```diff
-       update(VV) {
-         this.create(VV)
-       }
-       updateDirectly(VV, XV, PV) {
-         let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, VV, tV ? XV : XV * Float32Array.BYTES_PER_ELEMENT, PV ? PV * this.byteStride : void 0), this._data = 0 === XV && void 0 === PV ? VV : null)
-       }
-       _increaseReferences() {
-         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
+       reset() {
+         this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L69-L70` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L302-L303) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L69-L70)

```diff
-       dispose() {
-         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
+       WU(UU) {
+         return "perched" === UU ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L73-L178` → after: `L306-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L306-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L306-L317) · [Before (L73-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L73-L178)

```diff
-     class gV {
-       get WK() {
-         return this._isDisposed
-       }
-       get instanceDivisor() {
-         return this._instanceDivisor
-       }
-       set instanceDivisor(VV) {
-         const XV = 0 != VV;
-         this._instanceDivisor = VV, XV !== this._instanced && (this._instanced = XV, this._computeHashCode())
-       }
-       get _maxVerticesCount() {
-         const VV = this.getData();
-         return VV ? Array.isArray(VV) ? VV.length / (this.byteStride / 4) - this.byteOffset / 4 : (VV.byteLength - this.byteOffset) / this.byteStride : 0
-       }
-       constructor(VV, XV, PV, tV, pV, IV, cV, bV, kV, LV) {
- ... (90 more removed lines; see GitHub link above)
+ 
+     function MU(UU, oU) {
+       return UU.bobAmplitude * Math.sin(2 * Math.PI * UU.bobHz * oU)
+     }
+ 
+     function ZU(UU, oU) {
+       let yU = DU.h;
+       for (const kU of VU) {
+         const VU = UU[kU];
+         if (void 0 === VU) continue;
+         const MU = (0, qU.e)(DU.d[kU], VU);
+         void 0 !== MU && MU > yU && !nU((0, qU.e)(RU.g[kU], VU), oU) && (yU = MU)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L180` → after: `L319-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L319-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L319-L348) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L180)

```diff
-       _alignBuffer() {}
+       return (yU - DU.h) / 64
+     }
+ 
+     function nU(UU, oU) {
+       var yU;
+       const qU = null !== (yU = null === UU || void 0 === UU ? void 0 : UU.attachments) && void 0 !== yU ? yU : [];
+       return qU.length > 0 && qU.every((UU => {
+         var yU, qU;
+         return null !== (yU = null === (qU = UU.hideOnArmourPartsEquip) || void 0 === qU ? void 0 : qU.some(oU)) && void 0 !== yU && yU
+       }))
+     }
+ 
+     function TU(UU, oU, yU, qU, RU) {
+       const [DU, VU, kU] = yU;
+       UU[0] = oU[0] + DU * RU + kU * qU, UU[1] = oU[1] + VU, UU[2] = oU[2] - DU * qU + kU * RU
+     }
+ ... (14 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L184-L204` → after: `L381-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L381-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L381-L435) · [Before (L184-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L184-L204)

```diff
-       switch (VV) {
-         case gV.UVKind:
-         case gV.UV2Kind:
-         case gV.UV3Kind:
-         case gV.UV4Kind:
-         case gV.UV5Kind:
-         case gV.UV6Kind:
-           return 2;
-         case gV.NormalKind:
-         case gV.PositionKind:
-           return 3;
-         case gV.ColorKind:
-         case gV.ColorInstanceKind:
-         case gV.MatricesIndicesKind:
-         case gV.MatricesIndicesExtraKind:
-         case gV.MatricesWeightsKind:
- ... (5 more removed lines; see GitHub link above)
+       var oU;
+       const yU = null !== (oU = nU.currentUrl.getSearchParam(UU)) && void 0 !== oU ? oU : pU.k.getItem(UU);
+       return null === yU || void 0 === yU || "" === yU ? null : "0" !== yU && "false" !== yU && !1 !== yU && 0 !== yU
+     }
+     async function eU(UU, oU) {
+       (0, DU.r)(null);
+       const yU = (0, VU.m)((0, VU.i)(oU.useWebGpu, !0));
+       (0, hU.setWebGpuRequested)("lite" === yU.requested && (0, hU.getWebGpuSupported)());
+       const kU = (0, VU.d)(yU.source);
+       null !== kU && console.info(`Renderer: ${yU.requested} from ${kU}`), null !== yU.fallbackReason && console.warn(`Renderer: ${yU.fallbackReason}`);
+       let nU = yU.fallbackReason;
+       if ("webgl2" !== yU.choice) {
+         const kU = await async function(UU, oU, yU, VU) {
+           const kU = await (0, hU.probeWebGpuAdapter)();
+           if ("usable" !== kU) return (0, hU.setWebGpuFallbackReason)(kU), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
+           if (yU && !0 !== pU.k.getItem(qU.kc)) {
+ ... (39 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L209` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L454) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L209)

```diff
-       return VV instanceof Int8Array ? gV.BYTE : VV instanceof Uint8Array ? gV.UNSIGNED_BYTE : VV instanceof Int16Array ? gV.SHORT : VV instanceof Uint16Array ? gV.UNSIGNED_SHORT : VV instanceof Int32Array ? gV.INT : VV instanceof Uint32Array ? gV.UNSIGNED_INT : gV.FLOAT
+       return "lite" === (0, VU.m)((0, VU.i)(UU, !1)).choice && (0, hU.getWebGpuSupported)() && !pU.k.getItem(wU.H)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L213` → after: `L458-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L458-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L458-L460) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L213)

```diff
-       return (0, fV.q)(VV)
+       aU(UU) || rU().catch((UU => {
+         console.warn("Failed to prefetch noa's Babylon backend.", UU)
+       }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L216-L218` → after: `L463-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L463-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L463-L467) · [Before (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L216-L218)

```diff
-     function bV(VV, XV, PV, tV, pV, IV, SV, gV) {
-       (0, fV.g)(VV, XV, PV, tV, pV, IV, SV, ((VV, XV) => {
-         for (let PV = 0; PV < tV; PV++) gV(VV[PV], XV + PV)
+     function JU(UU) {
+       (0, CU.f)((() => {
+         aU(UU) ? (0, DU.h)().load().catch((UU => {
+           console.warn("Failed to prefetch the Lite renderer.", UU)
+         })) : OU(UU)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L222-L223` → after: `L480-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L480-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L480-L482) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L222-L223)

```diff
-     function kV(VV, XV, PV, tV, pV, IV, SV, gV) {
-       return (0, fV.n)(VV, XV, PV, tV, pV, IV, SV, gV)
+     function VU(UU) {
+       var oU;
+       return null !== (oU = UU.parentElement) && void 0 !== oU ? oU : UU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L228-L229` → after: `L485-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L485-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L485-L489) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L228-L229)

```diff
-     function TV() {
-       LV || (LV = !0, gV.DeduceStride = jV, gV.GetDataType = ZV, gV.GetTypeByteLength = cV, gV.ForEach = bV, gV.GetFloatData = kV)
+     function kU(UU, oU) {
+       if (UU.clientWidth <= 0 || UU.clientHeight <= 0 || RU.d.isHeld()) return null;
+       const yU = (0, DU.l)(),
+         [VU, kU] = oU.size(yU);
+       return (0, DU.n)(VU, kU, yU, qU.e.get("clientEscMenuOptions").pixelScale)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L232` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L492) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L232)

```diff
-   43267: (VV, XV, PV) => {
+   41869: (UU, oU, yU) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L234` → after: `L494-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L494-L495) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L234)

```diff
-       b: () => tV
+       e: () => qU,
+       g: () => RU
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L236-L242` → after: `L497-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L497-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L497-L501) · [Before (L236-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L236-L242)

```diff
-     class tV {
-       get underlyingResource() {
-         return null
-       }
-       constructor() {
-         this.references = 0, this.yc = 0, this.is32Bits = !1, this.uniqueId = tV._Counter++
-       }
+     const qU = 2.2;
+ 
+     function RU(UU) {
+       let oU = 0;
+       return UU > 5 && (oU = .12 * Math.min(UU - 5, 15), UU > 20 && (oU += .01 * (UU - 20))), 1.4 + oU
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L246` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L504) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L246)

```diff
-   43476: (VV, XV, PV) => {
+   41862: (UU, oU, yU) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L248` → after: `L506-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L506-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L506-L513) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L248)

```diff
-       d: () => fV
+       b: () => VU,
+       f: () => kU,
+       g: () => DU,
+       k: () => PU,
+       n: () => MU,
+       r: () => nU,
+       v: () => ZU,
+       x: () => hU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L250-L309` → after: `L515-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L515-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L515-L586) · [Before (L250-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L250-L309)

```diff
-     var tV = PV(39969),
-       pV = PV(43483);
-     class fV {
-       constructor() {
-         this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this … [truncated]
-       }
-       getNormal() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!this.pickedMesh || XV && !this.pickedMesh.isVerticesDataPresent(pV.k.NormalKind)) return null;
-         let PV, fV = this.pickedMesh.EfV();
-         0 === fV?.length && (fV = null);
-         const IV = tV.l.hL[0],
-           SV = tV.l.hL[1],
-           gV = tV.l.hL[2];
-         if (XV) {
- ... (44 more removed lines; see GitHub link above)
+     var qU = yU(39972),
+       RU = yU(40246);
+     const DU = 0,
+       VU = 1,
+       kU = 18;
+ 
+     function MU(UU) {
+       return !1 !== UU && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
+     }
+ 
+     function ZU(UU, oU) {
+       return null !== UU && void 0 !== UU ? UU : oU
+     }
+ 
+     function nU(UU, oU, yU) {
+       return oU && !yU ? Math.max(1, UU / kU) : 1
+ ... (56 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L312` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L589) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L312)

```diff
-   43305: (VV, XV, PV) => {
+   41806: (UU, oU, yU) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L314` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L591) · [Before (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L314)

```diff
-       d: () => fV
+       c: () => hU
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L316-L317` → after: `L593-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L593-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L593-L597) · [Before (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L316-L317)

```diff
-     var tV = PV(43178);
-     let pV = !1;
+     var qU = yU(40098),
+       RU = yU(40218),
+       DU = yU(40202),
+       VU = yU(40111),
+       kU = yU(40100);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L319-L327` → after: `L599-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L599-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L599-L610) · [Before (L319-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L319-L327)

```diff
-     function fV() {
-       pV || (pV = !0, tV.ThinEngine.prototype.updateDynamicIndexBuffer = function(VV, XV) {
-         let PV;
-         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(VV), PV = VV.is32Bits ? XV instanceof Uint32Array ? XV : new Uint32Array(XV) : XV instanceof Uint16Array ? XV : new Uint16Array(XV), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, PV, … [truncated]
-       }, tV.ThinEngine.prototype.updateDynamicVertexBuffer = function(VV, XV, PV, tV) {
-         this.bindArrayBuffer(VV), void 0 === PV && (PV = 0);
-         const pV = XV.byteLength || XV.length;
-         void 0 === tV || tV >= pV && 0 === PV ? XV instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, PV, new Float32Array(XV)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, PV, XV) : XV instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, PV, new Floa … [truncated]
-       })
+     function MU(UU) {
+       return `\n\t\t\t\t${(0,kU.C)(UU,"mat2","rotate",[{name:"ang",type:"float"}],`\
+       n\ t\ t\ t\ t\ t$ {
+         (0, kU.F)(UU, "float", "s", "sin(ang)")
+       }\
+       n\ t\ t\ t\ t\ t$ {
+         (0, kU.F)(UU, "float", "c", "cos(ang)")
+       }\
+       n\ t\ t\ t\ t\ treturn $ {
+         (0, kU.p)(UU, "mat2", "c", "s", "-s", "c")
+       };\
+       n\ t\ t\ t\ t`)}\n\t\t\t`
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L330` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L666) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L330)

```diff
-   43280: (VV, XV, PV) => {
+   41689: (UU, oU, yU) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L332` → after: `L668-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L668-L669) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L332)

```diff
-       e: () => tV
+       e: () => nU,
+       h: () => TU
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L334-L357` → after: `L671-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L671-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L671-L704) · [Before (L334-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L334-L357)

```diff
-     class tV {
-       get underlyingResource() {
-         return this._webGLTexture
-       }
-       constructor() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           XV = arguments.length > 1 ? arguments[1] : void 0;
-         if (this._MSAARenderBuffers = null, this._context = XV, !VV && (VV = XV.createTexture(), !VV)) throw new Error("Unable to create webGL texture");
-         this.set(VV)
-       }
-       setUsage() {}
-       set(VV) {
-         this._webGLTexture = VV
-       }
-       reset() {
-         this._webGLTexture = null, this._MSAARenderBuffers = null
- ... (8 more removed lines; see GitHub link above)
+     var qU = yU(40098),
+       RU = yU(40202),
+       DU = yU(40100),
+       VU = yU(40111);
+     const kU = "bloxdTextLodBias",
+       MU = [{
+         name: kU,
+         type: "float"
+       }],
+       ZU = "bloxdTextSample",
+       nU = {
+         planes: -.5,
+         boards: -.5
+       },
+       TU = {
+         name: "TextSampler",
+ ... (18 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L359-L367` → after: `L706-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L706-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L706-L707) · [Before (L359-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L359-L367)

```diff
-       }
-       getMSAARenderBuffer() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return this._MSAARenderBuffers?.[VV] ?? null
-       }
-       release() {
-         this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
-       }
-     }
+       };
+     (0, VU.m)(TU)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L369` → after: `L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L709) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L369)

```diff
-   43238: (VV, XV, PV) => {
+   41733: (UU, oU, yU) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L371` → after: `L711-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L711-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L711-L713) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L371)

```diff
-       d: () => eV
+       c: () => ZU,
+       d: () => kU,
+       f: () => MU
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L373-L440` → after: `L715-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L715-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L715-L721) · [Before (L373-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L373-L440)

```diff
-     var tV = PV(39997),
-       pV = PV(43181),
-       fV = PV(39991),
-       IV = PV(41666),
-       SV = PV(39985),
-       gV = PV(43247);
-     class jV {
-       constructor() {
-         let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, VV && this.reset()
-       }
-       get isDirty() {
-         return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
-       }
-       get zOffset() {
-         return this._zOffset
- ... (52 more removed lines; see GitHub link above)
+     var qU = yU(40242),
+       RU = yU(40134);
+     const DU = new Set;
+     let VU = null;
+ 
+     function kU(UU) {
+       VU = UU
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L442-L9053` → after: `L723-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L723-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L723-L833) · [Before (L442-L9053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L442-L9053)

```diff
-     class ZV {
-       get isDirty() {
-         return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
-       }
-       get func() {
-         return this._func
-       }
-       set func(VV) {
-         this._func !== VV && (this._func = VV, this._isStencilFuncDirty = !0)
-       }
-       get backFunc() {
-         return this._func
-       }
-       set backFunc(VV) {
-         this._backFunc !== VV && (this._backFunc = VV, this._isStencilFuncDirty = !0)
-       }
- ... (8596 more removed lines; see GitHub link above)
+ 
+     function MU(UU) {
+       if (!VU) throw new Error("No SkyMaterial: WebGL2's backend installs it");
+       return new VU("sky", UU)
+     }
+ 
+     function ZU(UU, oU, yU) {
+       if (!(0, qU.d)(UU)) return void UU.material.forceCompilation(UU, oU);
+       const VU = () => {
+         if (UU.FQ()) return void DU.delete(UU);
+         const qU = (0, RU.fb)(UU.material);
+         if (![null === qU || void 0 === qU ? void 0 : qU.diffuseTexture, null === qU || void 0 === qU ? void 0 : qU.opacityTexture, null === qU || void 0 === qU ? void 0 : qU.emissiveTexture, null === qU || void 0 === qU ? void 0 : qU.reflectionTexture].every((UU => !UU || yU.pre … [truncated]
+         DU.delete(UU), oU()
+       };
+       VU()
+     }
+ ... (95 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9055-L9056` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L835) · [Before (L9055-L9056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L9055-L9056)

```diff
-             }
-             XV && VV && (XV.renderList.data = VV, XV.renderList.length = VV.length), tV.i.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
+             }]
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9058-L9064` → after: `L837-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L837-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L837-L841) · [Before (L9058-L9064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L9058-L9064)

```diff
-           if (this._cameraDrawRenderTargetStage.length > 0) {
-             const XV = this.getBoundingBoxRenderer?.();
-             XV && !VV && (VV = XV.renderList.length > 0 ? XV.renderList.data.slice() : [], VV.length = XV.renderList.length);
-             for (let VV = 0, PV = this._cameraDrawRenderTargetStage; VV < PV.length; VV++) {
-               fV = PV[VV].action(this.activeCamera) || fV
-             }
-             XV && VV && (XV.renderList.data = VV, XV.renderList.length = VV.length)
+           const qU = (0, YU.o)(UU.action, QU.e.get("isTouchScreen")),
+             RU = (0, YU.m)(UU.action);
+           null === qU && null === RU && console.warn(`No key binding found for action: ${UU.action}`), UU = {
+             str: null !== qU && void 0 !== qU ? qU : (0, YU.l)(RU),
+             style: UU.style
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9068-L9111` → after: `L844-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L844-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L844-L863) · [Before (L9068-L9111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L9068-L9111)

```diff
-         fV && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || VV._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
-         for (let tV = 0, SV = this._beforeCameraDrawStage; tV < SV.length; tV++) {
-           SV[tV].action(this.activeCamera)
-         }
-         this.onBeforeDrawPhaseObservable.notifyObservers(this);
-         const IV = pV.snapshotRendering && 1 === pV.snapshotRenderingMode;
-         IV && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !IV), this.onAfterDrawPhaseObservable.notifyObservers(this);
-         for (let tV = 0, SV = this._afterCameraDrawStage; tV < SV.length; tV++) {
-           SV[tV].action(this.activeCamera)
-         }
-         if (this.postProcessManager && !VV._multiviewTexture) {
-           const XV = VV.outputRenderTarget ? VV.outputRenderTarget.renderTarget : void 0;
-           this.postProcessManager._finalizeFrame(VV.isIntermediate, XV)
-         }
-         for (let tV = 0, SV = this._afterCameraPostProcessStage; tV < SV.length; tV++) {
-           SV[tV].action(this.activeCamera)
- ... (28 more removed lines; see GitHub link above)
+         let kU;
+         return kU = "string" !== typeof UU && "str" in UU ? UU : {
+             str: UU
+           }, null !== (yU = kU.style) && void 0 !== yU && yU.fontSize ? kU.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : kU.style ? kU.style.fontSize = `${oU}px` : kU.style = {
+             fontSize: `${oU}px`
+           },
+           function(UU) {
+             if ("object" !== typeof UU.str || !("translationKey" in UU.str)) return [UU];
+             const oU = RU.e.get().getCurrentLanguageCode(),
+               yU = (0, qU.q)(UU.str.params, OU.c.shown),
+               DU = (0, qU.y)(oU, UU.str.translationKey, yU);
+             if (DU.every((UU => "string" === typeof UU))) return [UU];
+             return DU.map((oU => "string" === typeof oU ? {
+               str: oU,
+               style: UU.style
+             } : {
+ ... (4 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9113-L9114` → after: `L865-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L865-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L865-L874) · [Before (L9113-L9114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L9113-L9114)

```diff
-             }
-         }
+             }))
+           }(kU)
+       }))
+     }
+ 
+     function dU(UU) {
+       const oU = Object.keys(UU).length;
+       return {
+         width: IU.EFFECT_ICON_SIZE * oU,
+         height: oU > 0 ? IU.EFFECT_ICON_SIZE : 0
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9116-L9131` → after: `L876-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L876-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L876-L912) · [Before (L9116-L9131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L9116-L9131)

```diff
-       _advancePhysicsEngineStep(VV) {}
-       _animate(VV) {}
-       animate() {
-         if (this._engine.isDeterministicLockStep()) {
-           let VV = Math.max(fP.MinDeltaTime, Math.min(this._engine.getDeltaTime(), fP.MaxDeltaTime)) + this._timeAccumulator;
-           const XV = this._engine.getTimeStep(),
-             PV = 1e3 / XV / 1e3;
-           let tV = 0;
-           const pV = this._engine.getLockstepMaxSteps();
-           let fV = Math.floor(VV / XV);
-           for (fV = Math.min(fV, pV); VV > 0 && tV < fV;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = XV * PV, this._animate(XV), this.onAfterAnimationsObservable.notifyObservers(this), this.WH && this._advancePhysicsEngineStep(XV), this.onAfterStepO … [truncated]
-           this._timeAccumulator = VV < 0 ? 0 : VV
-         } else {
-           const VV = this.useConstantAnimationDeltaTime ? 16 : Math.max(fP.MinDeltaTime, Math.min(this._engine.getDeltaTime(), fP.MaxDeltaTime));
-           this._animationRatio = .06 * VV, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.WH && this._advancePhysicsEngineStep(VV)
-         }
+     }
+ 
+     function uU(UU) {
+       return UU && void 0 !== UU.str
+     }
+ 
+     function XU(UU) {
+       return UU && "object" === typeof UU && "icon" in UU && !("mainRGB" in UU)
+     }
+ 
+     function EU(UU) {
+       return UU && "object" === typeof UU && "mainRGB" in UU
+     }
+ 
+     function WU(UU) {
+       var oU, yU;
+ ... (21 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9133-L9134` → after: `L914-L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L914-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L914-L926) · [Before (L9133-L9134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L9133-L9134)

```diff
-       _clear() {
-         (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
+       return "entityName" in UU.str ? (0, aU.h)(UU.str.entityName, OU.c.shown) : ""
+     }
+ 
+     function Uo(UU, oU) {
+       if ((0, rU.P)(UU) || 0 === UU.length) return {
+         width: 0,
+         height: 0,
+         sizeCache: []
+       };
+       let yU = 0;
+       for (const VU of UU) {
+         const UU = To(VU);
+         yU = Math.max(yU, UU)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9136-L9141` → after: `L928-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L928-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L928-L938) · [Before (L9136-L9141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L9136-L9141)

```diff
-       _checkCameraRenderTarget(VV) {
-         if (VV?.outputRenderTarget && !VV?.isRigCamera && (VV.outputRenderTarget._cleared = !1), VV?.rigCameras?.length)
-           for (let XV = 0; XV < VV.rigCameras.length; ++XV) {
-             const PV = VV.rigCameras[XV].outputRenderTarget;
-             PV && (PV._cleared = !1)
-           }
+       const qU = yU + IU.VERTICAL_PADDING,
+         RU = [];
+       let DU = 0;
+       DU += qo(void 0, UU[0]);
+       for (let VU = 0; VU < UU.length; VU++) {
+         const yU = UU[VU],
+           qU = {
+             x: DU,
+             width: 0
+           };
+         DU += oo(yU, oU), DU += qo(yU, UU[VU + 1]), qU.width = DU - qU.x, RU.push(qU)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9143-L9145` → after: `L940-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L940-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L940-L943) · [Before (L9143-L9145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L9143-L9145)

```diff
-       resetDrawCache(VV) {
-         if (this.meshes)
-           for (const XV of this.meshes) XV.resetDrawCache(VV)
+       return {
+         width: DU,
+         height: qU,
+         sizeCache: RU
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9147-L9159` → after: `L945-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L945-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L945-L983) · [Before (L9147-L9159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L9147-L9159)

```diff
-       _renderWithFrameGraph() {
-         let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           XV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.activeCamera = null, this.activeCameras = null, VV)
-           for (const PV of this.cameras)
-             if (PV.update(), 0 !== PV.cameraRigMode)
-               for (let VV = 0; VV < PV._rigCameras.length; VV++) PV._rigCameras[VV].update();
-         this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
-         try {
-           this._renderWithFrameGraphAfterBeforeRender(XV)
-         } finally {
-           this._renderingMeshEvaluationDepth--
-         }
+     }
+ 
+     function oo(UU, oU) {
+       if (XU(UU)) return To(UU);
+       if (EU(UU)) return UU.icon === VU.h ? kU.b + IU.HORIZONTAL_PADDING : function(UU) {
+         const oU = cU(UU);
+         if (!oU) return jU;
+         const [yU, qU] = oU.icon;
+         return jU * (yU / qU)
+       }(UU.icon) + IU.HORIZONTAL_PADDING;
+       const yU = WU(UU);
+       return function(UU, oU, yU) {
+         return yU.font = oU, yU.measureText(UU).width
+       }(fU(UU), yU, oU)
+     }
+ 
+ ... (23 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9161-L9169` → after: `L985-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L985-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L985-L1012) · [Before (L9161-L9169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L9161-L9169)

```diff
-       _renderWithFrameGraphAfterBeforeRender(VV) {
-         this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
-         const XV = this._frameGraph?.findMainCamera() ?? null;
-         if (this.renderTargetsEnabled) {
-           this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), tV.i.StartPerformanceCounter("Custom render targets", this._renderTarg … [truncated]
-           for (let VV = 0; VV < this._renderTargets.length; VV++) {
-             const PV = this._renderTargets.data[VV],
-               tV = PV.activeCamera || XV;
-             this._renderRenderTarget(PV, tV, !0, this.dumpNextRenderTargets)
+     }
+ 
+     function Mo(UU, oU, yU, qU, RU, MU) {
+       var PU;
+       let pU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Vo;
+       if (XU(UU)) {
+         const qU = To(UU);
+         return function(UU, oU, yU, qU, RU) {
+           var VU;
+           let kU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Vo;
+           const MU = (0, hU.j)(RU);
+           yU += IU.VERTICAL_PADDING / 2;
+           const PU = kU(),
+             pU = (0, AU.k)(UU.icon),
+             mU = (0, vU.e)(UU.icon);
+           if (mU) {
+ ... (12 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9171-L9202` → after: `L1014-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1014-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L1014-L1054) · [Before (L9171-L9202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L9171-L9202)

```diff
-           tV.i.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
-         }
-         this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
-         for (let PV = 0, tV = this._beforeClearStage; PV < tV.length; PV++) {
-           tV[PV].action()
-         }
-         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
-         else {
-           const XV = this.getActiveMeshCandidates(),
-             PV = XV.length;
-           if (this._activeMeshesFrozen) {
-             if (!this._skipEvaluateActiveMeshesCompletely)
-               for (let VV = 0; VV < PV; VV++) {
-                 const PV = XV.data[VV];
-                 PV._internalAbstractMeshDataInfo._wasActiveLastFrame && PV.computeWorldMatrix()
-               }
- ... (16 more removed lines; see GitHub link above)
+           const wU = UU => {
+             if (PU === kU())
+               if (MU.imageSmoothingEnabled = pU, pU && UU.width > UU.height) {
+                 const RU = qU * UU.height / UU.width;
+                 MU.drawImage(UU, oU, yU + (qU - RU) / 2, qU, RU)
+               } else MU.drawImage(UU, oU, yU, qU, qU)
+           };
+           if (LU[UU.icon]) return void wU(LU[UU.icon]);
+           if (gU[UU.icon]) {
+             const oU = gU[UU.icon];
+             if (oU.complete) return void wU(oU)
+           }
+           const KU = (0, HU.k)(UU.icon, qU);
+           if (KU) return void wU(KU);
+           const FU = function(UU) {
+               const oU = (0, AU.i)(UU);
+ ... (25 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9205-L9288` → after: `L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L1084) · [Before (L9205-L9288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L9205-L9288)

```diff
-         }
-         this.frameGraph?.execute()
-       }
-       _renderRenderTarget(VV, XV) {
-         let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         if (this._intermediateRendering = !0, VV._shouldRender()) {
-           if (this._renderId++, this.activeCamera = XV, !this.activeCamera) throw new Error("Active camera not set");
-           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), VV.render(PV, tV)
-         }
-         this._intermediateRendering = !1
-       }
-       render() {
-         let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this.WK) return;
- ... (68 more removed lines; see GitHub link above)
+         }(UU, oU, yU, qU, RU, pU), qU
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9290-L9322` → after: `L1086-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1086-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L1086-L1095) · [Before (L9290-L9322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L9290-L9322)

```diff
-       dispose() {
-         if (this.WK) return;
-         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
-           for (const VV of this._activeAnimatables) VV.onAnimationEndObservable.clear(), VV.onAnimationEnd = null;
-           this.stopAllAnimations()
-         }
-         this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSyste … [truncated]
-         const VV = this._activeRequests.slice();
-         for (const fV of VV) fV.abort();
-         this._activeRequests.length = 0;
-         try {
-           this.HJ.notifyObservers(this)
-         } catch (pV) {
-           VP.d.Error("An error occurred while calling onDisposeObservable!", pV)
-         }
-         this.detachControl();
- ... (17 more removed lines; see GitHub link above)
+       const mU = (0, hU.j)(RU);
+       if (EU(UU)) {
+         const RU = null !== MU && void 0 !== MU ? MU : oo(UU, mU);
+         return function(UU, oU, yU, qU, RU, DU) {
+           var MU, ZU;
+           if (UU.icon === VU.h) {
+             const UU = DU;
+             return void(0, kU.g)(UU, oU, yU, qU, RU, ((oU, yU, qU, RU, DU, VU) => {
+               NU(UU, oU, yU, qU, RU, DU, VU, IU.TEXT_SHADOW_WIDTH)
+             }))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9324-L9591` → after: `L1097-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1097-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L1097-L1109) · [Before (L9324-L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L9324-L9591)

```diff
-         }
-         tV = this._engine._virtualScenes.indexOf(this), tV > -1 && this._engine._virtualScenes.splice(tV, 1), this._engine.wipeCaches(!0), this.HJ.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clea … [truncated]
-       }
-       _disposeList(VV, XV) {
-         const PV = VV.slice(0);
-         XV = XV ?? (VV => VV.dispose());
-         for (const tV of PV) XV(tV);
-         VV.length = 0
-       }
-       get WK() {
-         return this._isDisposed
-       }
-       clearCachedVertexData() {
-         for (let VV = 0; VV < this.meshes.length; VV++) {
-           const XV = this.meshes[VV].geometry;
-           XV && XV.clearCachedData()
- ... (252 more removed lines; see GitHub link above)
+           DU.fillStyle = UU.mainRGB, DU.fillRect(oU, yU, qU, RU);
+           const nU = cU(UU.icon);
+           if (!nU) return;
+           const TU = (null === (MU = UU.nameTag) || void 0 === MU ? void 0 : MU.iconRGB) || "white",
+             hU = (null === (ZU = UU.nameTag) || void 0 === ZU ? void 0 : ZU.iconShadowRGB) || "black",
+             [PU, pU, , , mU] = nU.icon,
+             CU = "string" === typeof mU ? mU : mU.join(" "),
+             wU = jU / pU,
+             KU = oU + (qU - PU * wU) / 2,
+             FU = yU + (RU - jU) / 2,
+             eU = DU;
+           NU(eU, new Path2D(CU), KU, FU, wU, TU, hU, IU.TEXT_SHADOW_WIDTH)
+         }(UU, oU, yU, RU, qU, mU), RU
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9597-L9624` → after: `L1127-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1127-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L1127-L1136) · [Before (L9597-L9624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L9597-L9624)

```diff
-     function SP() {
-       IP || (IP = !0, (0, XP.g)("BABYLON.Scene", fP))
-     }(mV = fP.prototype).sortActiveAnimatables ?? (mV.sortActiveAnimatables = (0, UV.j)("Scene", "sortActiveAnimatables")), (VX = fP.prototype).beginWeightedAnimation ?? (VX.beginWeightedAnimation = (0, UV.j)("Scene", "beginWeightedAnimation")), (XX = fP.prototype).beginAnimation … [truncated]
-   },
-   43501: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => tV,
-       f: () => pV
-     });
-     class tV {}
-     tV.NAME_EFFECTLAYER = "EffectLayer", tV.NAME_LAYER = "Layer", tV.NAME_LENSFLARESYSTEM = "LensFlareSystem", tV.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", tV.NAME_PARTICLESYSTEM = "ParticleSystem", tV.NAME_GAMEPAD = "Gamepad", tV.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
-     class pV extends Array {
-       constructor(VV) {
-         super(...VV)
-       }
-       static Create() {
- ... (12 more removed lines; see GitHub link above)
+     function Zo(UU, oU, yU, qU, RU, DU) {
+       UU.font = RU, UU.fillStyle = DU, UU.fillText(oU, yU, qU)
+     }
+     const no = ["Gun"];
+ 
+     function To(UU) {
+       if (uU(UU) || XU(UU)) {
+         var oU, yU;
+         const qU = null !== (oU = null === (yU = UU.style) || void 0 === yU ? void 0 : yU.fontSize) && void 0 !== oU ? oU : `${IU.DEFAULT_FONT_SIZE}px`;
+         return Number(qU.replace("px", "")) || IU.DEFAULT_FONT_SIZE
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9626-L9627` → after: `L1138-L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1138-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L1138-L1188) · [Before (L9626-L9627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L9626-L9627)

```diff
-       clear() {
-         this.length = 0
+       return IU.DEFAULT_FONT_SIZE
+     }
+ 
+     function ho(UU, oU, yU) {
+       let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+         RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
+         DU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const VU = UU.bT.iW(),
+         kU = (0, eU.e)(UU, `${yU}Tex`, qU, RU, {
+           mipped: PU.h.nearestLinearMipLinear,
+           unmipped: PU.h.nearestLinearMipNearest
+         }),
+         MU = (0, pU.m)(UU.bT, yU, (0, mU.g)({
+           width: 1,
+           height: 1
+         }));
+ ... (35 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9631` → after: `L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L1199) · [Before (L9631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L9631)

```diff
-   43335: (VV, XV, PV) => {
+   41684: (UU, oU, yU) => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9633` → after: `L1201-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1201-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L1201-L1202) · [Before (L9633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L9633)

```diff
-       c: () => IV,
+       d: () => ZU,
+       e: () => VU,
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9635-L9637` → after: `L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L1204) · [Before (L9635-L9637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L9635-L9637)

```diff
-       j: () => tV,
-       k: () => pV,
-       m: () => fV
+       i: () => kU
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9640-L9663` → after: `L1210-L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1210-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L1210-L1221) · [Before (L9640-L9663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L9640-L9663)

```diff
-     function tV(VV, XV, PV, tV, pV, fV) {
-       function IV(VV) {
-         if (void 0 !== VV && "function" !== typeof VV) throw new TypeError("Function expected");
-         return VV
-       }
-       for (var SV, gV = tV.kind, jV = "getter" === gV ? "get" : "setter" === gV ? "set" : "value", ZV = !XV && VV ? tV.static ? VV : VV.prototype : null, cV = XV || (ZV ? Object.getOwnPropertyDescriptor(ZV, tV.name) : {}), bV = !1, kV = PV.length - 1; kV >= 0; kV--) {
-         var LV = {};
-         for (var TV in tV) LV[TV] = "access" === TV ? {} : tV[TV];
-         for (var TV in tV.access) LV.access[TV] = tV.access[TV];
-         LV.addInitializer = function(VV) {
-           if (bV) throw new TypeError("Cannot add initializers after decoration has completed");
-           fV.push(IV(VV || null))
-         };
-         var wV = (0, PV[kV])("accessor" === gV ? {
-           get: cV.get,
-           set: cV.set
- ... (8 more removed lines; see GitHub link above)
+     function VU(UU, oU, yU, RU, DU) {
+       const VU = function(UU) {
+           return !UU.bT.engine.needPOTTextures
+         }(UU),
+         kU = VU ? DU.mipped : DU.unmipped;
+       return (0, qU.k)(UU.bT.iW(), oU, {
+         width: yU,
+         height: RU,
+         mipmaps: VU,
+         samplingMode: kU,
+         hasAlpha: !0
+       })
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9666-L9668` → after: `L1224-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1224-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L1224-L1225) · [Before (L9666-L9668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L9666-L9668)

```diff
-     function pV(VV, XV, PV) {
-       for (var tV = arguments.length > 2, pV = 0; pV < XV.length; pV++) PV = tV ? XV[pV].call(VV, PV) : XV[pV].call(VV);
-       return tV ? PV : void 0
+     function kU(UU) {
+       (0, qU.U)(UU, !0, !UU.sampler.noMipmap)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9671-L9675` → after: `L1228-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1228-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L1228-L1236) · [Before (L9671-L9675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L9671-L9675)

```diff
-     function fV(VV, XV, PV) {
-       return "symbol" === typeof XV && (XV = XV.description ? "[".concat(XV.description, "]") : ""), Object.defineProperty(VV, "name", {
-         configurable: !0,
-         value: PV ? "".concat(PV, " ", XV) : XV
-       })
+     function MU(UU) {
+       return {
+         diffuseTexture: UU,
+         useAlphaFromDiffuseTexture: !0,
+         transparencyMode: RU.m.alphaTestAndBlend,
+         alphaCutOff: .05,
+         alphaMode: RU.b.premultiplied,
+         forceDepthWrite: !0
+       }
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9680-L9683` → after: `L1239-L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1239-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L1239-L1249) · [Before (L9680-L9683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L9680-L9683)

```diff
-     function IV(VV, XV, PV, tV) {
-       if ("a" === PV && !tV) throw new TypeError("Private accessor was defined without a getter");
-       if ("function" === typeof XV ? VV !== XV || !tV : !XV.has(VV)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
-       return "m" === PV ? tV : "a" === PV ? tV.call(VV) : tV ? tV.value : XV.get(VV)
+     function ZU(UU, oU) {
+       UU.diffuseTexture.sampler.noMipmap || (0, RU.o)(UU, DU.h, {
+         lodBias: DU.e[oU]
+       })
+     }
+   },
+   41749: (UU, oU, yU) => {
+     function qU(UU, oU) {
+       return "object" === typeof UU && null !== UU ? Object.assign(UU, {
+         startStep: oU
+       }) : UU
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9686-L9690` → after: `L1252-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L1252-L1253) · [Before (L9686-L9690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L9686-L9690)

```diff
-     function SV(VV, XV, PV, tV, pV) {
-       if ("m" === tV) throw new TypeError("Private method is not writable");
-       if ("a" === tV && !pV) throw new TypeError("Private accessor was defined without a setter");
-       if ("function" === typeof XV ? VV !== XV || !pV : !XV.has(VV)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
-       return "a" === tV ? pV.call(VV, PV) : pV ? pV.value = PV : XV.set(VV, PV), PV
+     function RU(UU) {
+       return "object" === typeof UU && null !== UU && "startStep" in UU ? UU.startStep : null
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L9692` → after: `L1255-L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1255-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/303.js#L1255-L1258) · [Before (L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/303.js#L9692)

```diff
-     "function" === typeof SuppressedError && SuppressedError
+     yU.d(oU, {
+       c: () => RU,
+       e: () => qU
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/304.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/304.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/304.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/304.js#L2)

```diff
- export const ids = [304, 689];
+ export const ids = [304];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L4` → after: `L4-L2201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L4-L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/304.js#L4-L2201) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/304.js#L4)

```diff
-   43189: (VV, XV, PV) => {
+   42715: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => Ly
+     });
+     var qU = yU(224);
+     const RU = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
+     var DU = yU(68),
+       VU = yU(3796),
+       kU = yU(1350),
+       MU = yU.n(kU),
+       ZU = yU(21),
+       nU = yU(1744),
+       TU = yU(38),
+       hU = yU(1440),
+       PU = yU(39430),
+       pU = yU(1793),
+ ... (2182 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L6` → after: `L2203-L2204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2203-L2204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/304.js#L2203-L2204) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/304.js#L6)

```diff
-       d: () => tV
+       b: () => qU,
+       e: () => DU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L9-L10` → after: `L2211-L2212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2211-L2212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/304.js#L2211-L2212) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/304.js#L9-L10)

```diff
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tV.ShadersRepository : tV.ShadersRepositoryWGSL
+       constructor(UU, oU, yU) {
+         this.style = UU, this.capacity = oU, this.half = yU, this.particles = null, this.lastFrame = -1
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L12-L13` → after: `L2214-L2248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2214-L2248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/304.js#L2214-L2248) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/304.js#L12-L13)

```diff
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tV.ShadersStore : tV.ShadersStoreWGSL
+       emit(UU, oU, yU) {
+         let DU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
+         return yU !== this.lastFrame && (this.lastFrame = yU, this.particles || (this.particles = UU.createParticles(function(UU, oU) {
+           const [
+             [yU, DU, VU],
+             [kU, MU, ZU]
+           ] = UU.colours;
+           return {
+             texture: UU.soft ? RU : "square_particle",
+             capacity: oU,
+             minLifeTime: UU.life[0] / qU,
+             maxLifeTime: UU.life[1] / qU,
+             minEmitPower: UU.power[0] * qU,
+             maxEmitPower: UU.power[1] * qU,
+             minSize: UU.size[0],
+             maxSize: UU.size[1],
+ ... (19 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L15-L16` → after: `L2250-L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2250-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/304.js#L2250-L2252) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/304.js#L15-L16)

```diff
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tV.IncludesShadersStore : tV.IncludesShadersStoreWGSL
+       dispose() {
+         var UU;
+         null === (UU = this.particles) || void 0 === UU || UU.stop(), this.particles = null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L21-L23` → after: `L2256-L2258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2256-L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/304.js#L2256-L2258) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/304.js#L21-L23)

```diff
-   65867: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       postprocessVertexShader: () => IV
+   41875: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => DU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L25-L31` → after: `L2260-L2264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2260-L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/304.js#L2260-L2264) · [Before (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/304.js#L25-L31)

```diff
-     var tV = PV(43189);
-     const pV = "postprocessVertexShader",
-       fV = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
-     tV.d.ShadersStore[pV] || (tV.d.ShadersStore[pV] = fV);
-     const IV = {
-       name: pV,
-       shader: fV
+     const qU = 1400,
+       RU = .45;
+ 
+     function DU(UU) {
+       return UU < qU ? Math.pow(qU / UU, RU) : 1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/305.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/305.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L4)

```diff
-   43405: (VV, XV, PV) => {
+   44254: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L6` → after: `L6-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L6-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L6-L29) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L6)

```diff
-       e: () => bV,
+       b: () => DU,
+       d: () => VU
+     });
+     var qU = yU(2351);
+     let RU = !1;
+ 
+     function DU() {
+       RU = !0
+     }
+ 
+     function VU() {
+       RU && (RU = !1, (0, qU.e)())
+     }
+   },
+   44093: (UU, oU, yU) => {
+     yU.d(oU, {
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L8-L9` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L31-L33) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L8-L9)

```diff
-       g: () => gV,
-       k: () => kV,
+       i: () => GU,
+       j: () => uU,
+       l: () => YU,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L12` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L37-L39) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L12)

```diff
-       r: () => ZV
+       u: () => NU,
+       v: () => xU,
+       z: () => WU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L14-L15` → after: `L41-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L41-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L41-L62) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L14-L15)

```diff
-     var tV = PV(41666),
-       pV = PV(43410);
+     var qU = yU(1744),
+       RU = yU(28),
+       DU = yU(1560),
+       VU = yU(3725),
+       kU = yU(6316),
+       MU = yU(6282),
+       ZU = yU(5311);
+     let nU, TU = !1,
+       hU = !1,
+       PU = !1,
+       pU = !1;
+     const mU = 1300,
+       CU = 3e3;
+     let wU = 0,
+       KU = !1,
+       FU = !1,
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L17-L45` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L64-L65) · [Before (L17-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L17-L45)

```diff
-     function fV(VV, XV, PV, tV) {
-       switch (XV) {
-         case 5120: {
-           let XV = VV.getInt8(PV);
-           return tV && (XV = Math.max(XV / 127, -1)), XV
-         }
-         case 5121: {
-           let XV = VV.getUint8(PV);
-           return tV && (XV /= 255), XV
-         }
-         case 5122: {
-           let XV = VV.getInt16(PV, !0);
-           return tV && (XV = Math.max(XV / 32767, -1)), XV
-         }
-         case 5123: {
-           let XV = VV.getUint16(PV, !0);
- ... (13 more removed lines; see GitHub link above)
+     function JU() {
+       return TU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L48-L76` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L68-L69) · [Before (L48-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L48-L76)

```diff
-     function IV(VV, XV, PV, tV, fV) {
-       switch (XV) {
-         case 5120:
-           tV && (fV = Math.round(127 * fV)), VV.setInt8(PV, fV);
-           break;
-         case 5121:
-           tV && (fV = Math.round(255 * fV)), VV.setUint8(PV, fV);
-           break;
-         case 5122:
-           tV && (fV = Math.round(32767 * fV)), VV.setInt16(PV, fV, !0);
-           break;
-         case 5123:
-           tV && (fV = Math.round(65535 * fV)), VV.setUint16(PV, fV, !0);
-           break;
-         case 5131:
-           VV.setUint16(PV, (0, pV.m)(fV), !0);
- ... (13 more removed lines; see GitHub link above)
+     function GU() {
+       return FU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L79-L94` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L72-L73) · [Before (L79-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L79-L94)

```diff
-     function SV(VV) {
-       switch (VV) {
-         case 5120:
-         case 5121:
-           return 1;
-         case 5122:
-         case 5123:
-         case 5131:
-           return 2;
-         case 5124:
-         case 5125:
-         case 5126:
-           return 4;
-         default:
-           throw new Error(`Invalid type '${VV}'`)
-       }
+     function YU() {
+       return rU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L97-L118` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L76-L77) · [Before (L97-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L97-L118)

```diff
-     function gV(VV, XV, PV, tV, pV, gV, jV, ZV) {
-       const cV = new Array(tV),
-         bV = new Array(tV);
-       if (VV instanceof Array) {
-         let pV = XV / 4;
-         const fV = PV / 4;
-         for (let XV = 0; XV < gV; XV += tV) {
-           for (let XV = 0; XV < tV; XV++) cV[XV] = bV[XV] = VV[pV + XV];
-           ZV(bV, XV);
-           for (let XV = 0; XV < tV; XV++) cV[XV] !== bV[XV] && (VV[pV + XV] = bV[XV]);
-           pV += fV
-         }
-       } else {
-         const kV = ArrayBuffer.isView(VV) ? new DataView(VV.buffer, VV.byteOffset, VV.byteLength) : new DataView(VV),
-           LV = SV(pV);
-         for (let VV = 0; VV < gV; VV += tV) {
- ... (6 more removed lines; see GitHub link above)
+     function QU() {
+       return (0, DU.v)() && !rU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L121-L139` → after: `L80-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L80-L85) · [Before (L121-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L121-L139)

```diff
-     function jV(VV, XV, PV, pV, fV, IV, jV, ZV) {
-       const cV = XV * SV(PV),
-         bV = jV * XV;
-       if (5126 !== PV || fV !== cV) {
-         const tV = new Float32Array(bV);
-         return gV(VV, pV, fV, XV, PV, bV, IV, ((VV, PV) => {
-           for (let pV = 0; pV < XV; pV++) tV[PV + pV] = VV[pV]
-         })), tV
-       }
-       if (!(VV instanceof Array || VV instanceof Float32Array) || 0 !== pV || VV.length !== bV) {
-         if (VV instanceof Array) {
-           const XV = pV / 4;
-           return VV.slice(XV, XV + bV)
-         }
-         if (ArrayBuffer.isView(VV)) {
-           const XV = VV.byteOffset + pV;
- ... (3 more removed lines; see GitHub link above)
+     function AU(UU) {
+       let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       if (UU !== rU) {
+         rU = UU;
+         for (const UU of [...OU]) UU(rU);
+         oU && jU()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L144-L193` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L89-L91) · [Before (L144-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L144-L193)

```diff
-     function ZV(VV, XV, PV, pV, fV, IV, jV) {
-       const ZV = SV(PV),
-         cV = function(VV) {
-           switch (VV) {
-             case 5120:
-               return Int8Array;
-             case 5121:
-               return Uint8Array;
-             case 5122:
-               return Int16Array;
-             case 5123:
-             case 5131:
-               return Uint16Array;
-             case 5124:
-               return Int32Array;
-             case 5125:
- ... (34 more removed lines; see GitHub link above)
+     function HU(UU) {
+       return OU.add(UU), () => {
+         OU.delete(UU)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L198-L216` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L95-L96) · [Before (L198-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L198-L216)

```diff
-     function cV(VV, XV, PV, pV, fV, IV, jV, ZV) {
-       const cV = XV * SV(PV),
-         bV = jV * XV;
-       if (ZV.length !== bV) throw new Error("Output length is not valid");
-       if (5126 === PV && fV === cV)
-         if (VV instanceof Array) {
-           const XV = pV / 4;
-           ZV.set(VV, XV)
-         } else if (ArrayBuffer.isView(VV)) {
-         const XV = VV.byteOffset + pV;
-         if (0 !== (3 & XV)) return tV.d.Warn("Float array must be aligned to 4-bytes border"), void ZV.set(new Float32Array(VV.buffer.slice(XV, XV + bV * Float32Array.BYTES_PER_ELEMENT)));
-         const PV = new Float32Array(VV.buffer, XV, bV);
-         ZV.set(PV)
-       } else {
-         const XV = new Float32Array(VV, pV, bV);
-         ZV.set(XV)
- ... (3 more removed lines; see GitHub link above)
+     function bU() {
+       (0, kU.k)(VU.x.Menu, (0, DU.v)() ? 0 : VU.x.Menu)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L219-L227` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L99-L100) · [Before (L219-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L219-L227)

```diff
-     function bV(VV, XV) {
-       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       if (Array.isArray(VV)) {
-         for (let pV = 0; pV < XV; pV++)
-           if (VV[PV + pV] - tV > 65535) return !0;
-         return !1
-       }
-       return 4 === VV.BYTES_PER_ELEMENT
+     function xU() {
+       FU = !1, eU = 0, bU(), jU()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L231-L274` → after: `L104-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L104-L105) · [Before (L231-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L231-L274)

```diff
-       const XV = VV.buffer;
-       if (XV instanceof ArrayBuffer) return VV;
-       const PV = new ArrayBuffer(VV.byteLength);
-       return new Uint8Array(PV).set(new Uint8Array(XV, VV.byteOffset, VV.byteLength)), PV
-     }
-   },
-   43224: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => EV,
-       f: () => CV,
-       j: () => lV,
-       h: () => aV,
-       m: () => iV
-     });
-     class tV {
-       constructor() {
- ... (28 more removed lines; see GitHub link above)
+       return aU.add(UU), () => {
+         aU.delete(UU)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L454` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L110) · [Before (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L454)

```diff
-       VV.processor && VV.processor.initializeShaders && VV.processor.initializeShaders(VV.processingContext)
+       hU = !1, UU !== TU && (TU = UU, pU = !1, clearTimeout(nU), PU = !TU && sU, TU ? (KU = !1, FU = !1, eU = 0) : QU() && !sU && (FU = !0), sU = !1, TU && !QU() && EU(), cU(), PU && jU())
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L457-L479` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L113-L114) · [Before (L457-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L457-L479)

```diff
-     function lV(VV, XV, PV, tV) {
-       XV.processor?.preProcessShaderCode && (VV = XV.processor.preProcessShaderCode(VV, XV.isFragment)), aV(VV, XV, (VV => {
-         XV.processCodeAfterIncludes && (VV = XV.processCodeAfterIncludes(XV.isFragment ? "fragment" : "vertex", VV, XV.defines));
-         const pV = function(VV, XV, PV) {
-           let tV = function(VV, XV) {
-             if (XV.processor?.noPrecision) return VV;
-             const PV = XV.shouldUseHighPrecisionShader; - 1 === VV.indexOf("precision highp float") ? VV = PV ? "precision highp float;\n" + VV : "precision mediump float;\n" + VV : PV || (VV = VV.replace("precision highp float", "precision mediump float"));
-             return VV
-           }(VV, XV);
-           if (!XV.processor) return tV;
-           if (0 === XV.processor.shaderLanguage && -1 !== tV.indexOf("#version 3") && (tV = tV.replace("#version 300 es", ""), !XV.processor.parseGLES3)) return tV;
-           const pV = XV.defines,
-             fV = dV(XV, PV);
-           XV.processor.preProcessor && (tV = XV.processor.preProcessor(tV, pV, fV, XV.isFragment, XV.processingContext));
-           const IV = {};
-           tV = WV(tV, fV, XV, IV), XV.processor.postProcessor && (tV = XV.processor.postProcessor(tV, pV, XV.isFragment, XV.processingContext, PV ? {
- ... (7 more removed lines; see GitHub link above)
+     function vU(UU) {
+       UU !== KU && (KU = UU, UU || jU())
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L482-L486` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L117-L118) · [Before (L482-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L482-L486)

```diff
-     function EV(VV, XV, PV) {
-       return PV.processor && PV.processor.finalizeShaders ? PV.processor.finalizeShaders(VV, XV, PV.processingContext) : {
-         vertexCode: VV,
-         fragmentCode: XV
-       }
+     function tU() {
+       hU = !1, pU || !0 !== (0, ZU.g)() || (pU = !0, clearTimeout(nU), nU = setTimeout(LU, mU))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L489-L500` → after: `L121-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L121-L122) · [Before (L489-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L489-L500)

```diff
-     function OV(VV) {
-       const XV = /defined\((.+)\)/.exec(VV);
-       if (XV && XV.length) return new gV(XV[1].trim(), "!" === VV[0]);
-       const PV = ["==", "!=", ">=", "<=", "<", ">"];
-       let tV = "",
-         pV = 0;
-       for (tV of PV)
-         if (pV = VV.indexOf(tV), pV > -1) break;
-       if (-1 === pV) return new gV(VV);
-       const fV = VV.substring(0, pV).trim(),
-         IV = VV.substring(pV + tV.length).trim();
-       return new cV(fV, tV, IV)
+     function gU() {
+       return (!hU || performance.now() - wU > CU) && (hU = (0, MU.I)().lockPointer(), wU = performance.now()), hU
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L503-L522` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L125-L126) · [Before (L503-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L503-L522)

```diff
-     function FV(VV, XV) {
-       const PV = new IV,
-         tV = VV.substring(0, XV);
-       let pV = VV.substring(XV);
-       return pV = pV.substring(0, (pV.indexOf("//") + 1 || pV.length + 1) - 1).trim(), PV.testExpression = "#ifdef" === tV ? new gV(pV) : "#ifndef" === tV ? new gV(pV, !0) : function(VV) {
-         VV = VV.replace(LV, "defined[$1]");
-         const XV = SV.infixToPostfix(VV),
-           PV = [];
-         for (const pV of XV)
-           if ("||" !== pV && "&&" !== pV) PV.push(pV);
-           else if (PV.length >= 2) {
-           let VV = PV[PV.length - 1],
-             XV = PV[PV.length - 2];
-           PV.length -= 2;
-           const tV = "&&" == pV ? new ZV : new jV;
-           "string" === typeof VV && (VV = VV.replace(TV, "defined($1)")), "string" === typeof XV && (XV = XV.replace(TV, "defined($1)")), tV.leftOperand = "string" === typeof XV ? OV(XV) : XV, tV.rightOperand = "string" === typeof VV ? OV(VV) : VV, PV.push(tV)
- ... (4 more removed lines; see GitHub link above)
+     function LU() {
+       IU() && BU() && gU()
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L525-L538` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L129-L130) · [Before (L525-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L525-L538)

```diff
-     function KV(VV, XV, PV, pV) {
-       let fV;
-       for (; rV(VV, PV, pV);) {
-         fV = VV.currentLine;
-         const IV = fV.substring(0, 5).toLowerCase();
-         if ("#else" === IV) {
-           const PV = new tV;
-           return XV.children.push(PV), void rV(VV, PV, pV)
-         }
-         if ("#elif" === IV) {
-           const VV = FV(fV, 5);
-           XV.children.push(VV), PV = VV
-         }
-       }
+     function IU() {
+       return QU() && !TU && !KU && !(0, qU.n)()
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L541-L584` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L133-L134) · [Before (L541-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L541-L584)

```diff
-     function rV(VV, XV, PV) {
-       for (; VV.canRead;) {
-         VV.lineIndex++;
-         const pV = VV.currentLine;
-         if (pV.indexOf("#") >= 0) {
-           const tV = UV.exec(pV);
-           if (tV && tV.length) {
-             switch (tV[0]) {
-               case "#ifdef": {
-                 const tV = new fV;
-                 XV.children.push(tV);
-                 const IV = FV(pV, 6);
-                 tV.children.push(IV), KV(VV, tV, IV, PV);
-                 break
-               }
-               case "#else":
- ... (28 more removed lines; see GitHub link above)
+     function BU() {
+       return PU && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, ZU.e)()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L587-L590` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L137-L138) · [Before (L587-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L587-L590)

```diff
-     function WV(VV, XV, PV, fV) {
-       const IV = new tV,
-         SV = new pV;
-       return SV.lineIndex = -1, SV.lines = VV.split("\n"), rV(SV, IV, fV), IV.process(XV, PV, fV)
+     function jU() {
+       QU() ? IU() && !FU && BU() && gU() : TU && !sU && EU()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L593-L600` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L141-L142) · [Before (L593-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L593-L600)

```diff
-     function dV(VV, XV) {
-       const PV = VV.defines,
-         tV = {};
-       for (const pV of PV) {
-         const VV = pV.replace("#define", "").replace(";", "").trim().split(" ");
-         tV[VV[0]] = VV.length > 1 ? VV[1] : ""
-       }
-       return 0 === VV.processor?.shaderLanguage && (tV.GL_ES = "true"), tV.__VERSION__ = VV.version, tV[VV.platformName] = "true", (0, kV.f)(tV, XV?.isNDCHalfZRange, XV?.UfV, XV?.useExactSrgbConversions), tV
+     function SU() {
+       FU ? (0, ZU.f)() ? XU() : eU = lU : jU()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L603-L647` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L145-L146) · [Before (L603-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L603-L647)

```diff
-     function aV(VV, XV, PV) {
-       let tV;
-       for (YV.length = 0; null !== (tV = wV.exec(VV));) YV.push(tV);
-       let pV = [VV],
-         fV = !1;
-       for (const SV of YV) {
-         let VV = SV[1];
-         if (-1 !== VV.indexOf("__decl__") && (VV = VV.replace(nV, ""), XV.supportsUniformBuffers && (VV = VV.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), VV += "Declaration"), !XV.includesShadersStore[VV]) {
-           const tV = XV.shadersRepository + "ShadersInclude/" + VV + ".fx";
-           return void iV.loadFile(tV, (tV => {
-             XV.includesShadersStore[VV] = tV, aV(pV.join(""), XV, PV)
-           }))
-         } {
-           let PV = XV.includesShadersStore[VV];
-           if (SV[2]) {
-             const VV = SV[3].split(",");
- ... (29 more removed lines; see GitHub link above)
+     function dU() {
+       eU > 0 && 0 === --eU && XU()
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L649-L652` → after: `L148-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L148-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L148-L150) · [Before (L649-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L649-L652)

```diff
-     const iV = {
-       loadFile: (VV, XV, PV, tV, pV, fV) => {
-         throw (0, bV.l)("FileTools")
-       }
+ 
+     function uU() {
+       eU = 0
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L666-L667` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L153-L154) · [Before (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L666-L667)

```diff
-     function fV(VV, XV) {
-       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (XV ? XV + "\n" : "") + VV
+     function XU() {
+       IU() && !0 === (0, ZU.g)() && gU()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L670-L673` → after: `L157-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L157-L158) · [Before (L670-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L670-L673)

```diff
-     function IV(VV, XV, PV, fV, IV, SV, gV) {
-       const jV = gV || pV.loadFile;
-       if (!jV) throw (0, tV.l)("FileTools");
-       return jV(VV, XV, PV, fV, IV, SV)
+     function EU() {
+       sU = !0, (0, MU.I)().unlockPointer()
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L676-L681` → after: `L161-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L161-L164) · [Before (L676-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L676-L681)

```diff
-     function SV(VV, XV, PV, tV) {
-       if (VV) return XV ? VV.IS_NDC_HALF_ZRANGE = "" : delete VV.IS_NDC_HALF_ZRANGE, PV ? VV.USE_REVERSE_DEPTHBUFFER = "" : delete VV.USE_REVERSE_DEPTHBUFFER, void(tV ? VV.USE_EXACT_SRGB_CONVERSIONS = "" : delete VV.USE_EXACT_SRGB_CONVERSIONS);
-       {
-         let VV = "";
-         return XV && (VV += "#define IS_NDC_HALF_ZRANGE"), PV && (VV && (VV += "\n"), VV += "#define USE_REVERSE_DEPTHBUFFER"), tV && (VV && (VV += "\n"), VV += "#define USE_EXACT_SRGB_CONVERSIONS"), VV
-       }
+     function WU() {
+       hU = !1, PU = !1, pU = !1, clearTimeout(nU), KU = !1, FU = !1, eU = 0, sU = !1;
+       const UU = TU;
+       TU = !1, UU && cU()
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L684-L727` → after: `L167-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L167-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L167-L169) · [Before (L684-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L684-L727)

```diff
-     function gV(VV, XV) {
-       let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         tV = arguments.length > 3 ? arguments[3] : void 0;
-       switch (VV) {
-         case 3: {
-           const VV = new Int8Array(XV);
-           return tV && VV.set(new Int8Array(tV)), VV
-         }
-         case 0: {
-           const VV = new Uint8Array(XV);
-           return tV && VV.set(new Uint8Array(tV)), VV
-         }
-         case 4: {
-           const VV = "number" !== typeof XV ? new Int16Array(XV) : new Int16Array(PV ? XV / 2 : XV);
-           return tV && VV.set(new Int16Array(tV)), VV
-         }
- ... (28 more removed lines; see GitHub link above)
+     function cU() {
+       for (const UU of [...aU]) UU(TU);
+       RU.m.MT("pointerLockUpdate", TU)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L730` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L172) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L730)

```diff
-   43221: (VV, XV, PV) => {
+   44071: (UU, oU, yU) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L733-L735` → after: `L175-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L175-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L175-L180) · [Before (L733-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L733-L735)

```diff
-       g: () => ZV,
-       j: () => gV,
-       l: () => pV
+       e: () => kU,
+       i: () => TU,
+       m: () => ZU,
+       q: () => VU,
+       u: () => nU,
+       x: () => MU
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L737` → after: `L182-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L182-L184) · [Before (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L737)

```diff
-     const tV = {};
+     let qU = null,
+       RU = null,
+       DU = null;
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L740` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L187) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L740)

```diff
-       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !tV[VV]) return tV[VV] = !0, `${VV} needs to be imported before as it contains a side-effect required by your code.`
+       qU = UU
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L746-L754` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L190-L191) · [Before (L746-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L746-L754)

```diff
-     function gV(VV, XV) {
-       let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const tV = function() {
-         if ((PV || IV) && 0 === SV) {
-           const PV = `${VV}.${XV}`;
-           fV[PV] || (fV[PV] = !0, console.warn(`[Babylon.js] ${PV}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
-         }
-       };
-       return tV.__isSideEffectStub = !0, tV
+     function kU() {
+       return qU
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L758` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L195) · [Before (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L758)

```diff
-       return !!VV && !VV.__isSideEffectStub
+       RU = UU
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L779` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L199) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L779)

```diff
-       return "undefined" !== typeof window
+       return RU
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L782-L783` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L202-L203) · [Before (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L782-L783)

```diff
-     function pV() {
-       return "undefined" !== typeof navigator
+     function nU(UU) {
+       DU = UU
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L787` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L207) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L787)

```diff
-       return "undefined" !== typeof document
+       return DU
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L790-L794` → after: `L210-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L210-L212) · [Before (L790-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L790-L794)

```diff
-     function IV(VV) {
-       let XV = "",
-         PV = VV.firstChild;
-       for (; PV;) 3 === PV.nodeType && (XV += PV.textContent), PV = PV.nextSibling;
-       return XV
+     function hU() {
+       var UU, oU;
+       return !0 === (null === (UU = RU) || void 0 === UU || null === (oU = UU.currentViewer) || void 0 === oU ? void 0 : oU.inPlayback)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L803` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L215) · [Before (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L803)

```diff
-   43391: (VV, XV, PV) => {
+   44251: (UU, oU, yU) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L806-L807` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L218-L219) · [Before (L806-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L806-L807)

```diff
-       f: () => pV,
-       j: () => fV
+       i: () => DU,
+       l: () => kU
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L809-L822` → after: `L221-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L221-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L221-L253) · [Before (L809-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L809-L822)

```diff
-     class tV extends Error {}
-     tV._setPrototypeOf = Object.setPrototypeOf || ((VV, XV) => (VV.__proto__ = XV, VV));
-     const pV = {
-       MeshInvalidPositionsError: 0,
-       UnsupportedTextureError: 1e3,
-       GLTFLoaderUnexpectedMagicError: 2e3,
-       SceneLoaderError: 3e3,
-       LoadFileError: 4e3,
-       RequestFileError: 4001,
-       ReadFileError: 4002
-     };
-     class fV extends tV {
-       constructor(VV, XV, PV) {
-         super(VV), this.errorCode = XV, this.innerError = PV, this.name = "RuntimeError", tV._setPrototypeOf(this, fV.prototype)
+     var qU = yU(43959),
+       RU = yU(38958);
+ 
+     function DU(UU) {
+       if (UU.queries.drawCensus() < qU.ub.BYTES) return null;
+       const oU = UU.memoryData(UU.scratch(), qU.ub.BYTES, 4, "the draw census");
+       return null === oU ? null : {
+         terrainOpaque: qU.ub.terrainOpaque(oU, 0),
+         terrainTransparent: qU.ub.terrainTransparent(oU, 0),
+         terrainPack: qU.ub.terrainPack(oU, 0),
+         earthSky: qU.ub.earthSky(oU, 0),
+         skyMeshes: qU.ub.skyMeshes(oU, 0),
+         regular: qU.ub.regular(oU, 0),
+         thin: qU.ub.thin(oU, 0),
+         line: qU.ub.line(oU, 0),
+         text: qU.ub.text(oU, 0),
+ ... (17 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L826` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L308) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L826)

```diff
-   43377: (VV, XV, PV) => {
+   44226: (UU, oU, yU) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L828` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L310) · [Before (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L828)

```diff
-       d: () => dV,
+       b: () => pU,
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L830-L837` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L312) · [Before (L830-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L830-L837)

```diff
-       h: () => FV,
-       j: () => rV,
-       n: () => EV,
-       o: () => CV,
-       p: () => lV,
-       s: () => vV,
-       u: () => OV,
-       v: () => YV
+       g: () => PU
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L839-L856` → after: `L314-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L314-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L314-L325) · [Before (L839-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L839-L856)

```diff
-     var tV = PV(43386),
-       pV = PV(43203),
-       fV = PV(39997);
-     class IV {}
-     IV.FilesToLoad = {};
-     var SV = PV(43391),
-       gV = PV(43399),
-       jV = PV(39991),
-       ZV = PV(43212),
-       cV = PV(43224),
-       bV = PV(41666),
-       kV = PV(43232),
-       LV = PV(43405);
-     const TV = new RegExp(/^data:([^,]+\/[^,]+)?;base64,/i);
-     class wV extends SV.j {
-       constructor(VV, XV) {
- ... (2 more removed lines; see GitHub link above)
+     var qU = yU(2354),
+       RU = yU(1567),
+       DU = yU(38958),
+       VU = yU(43980),
+       kU = yU(43989),
+       MU = yU(44010);
+     const ZU = new RU.c;
+     let nU = !1;
+ 
+     function TU(UU) {
+       const oU = (0, DU.j)();
+       return null !== oU && +UU === oU.api.localId
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L858-L861` → after: `L327-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L327-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L327-L347) · [Before (L858-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L858-L861)

```diff
-     class nV extends SV.j {
-       constructor(VV, XV) {
-         super(VV, SV.f.RequestFileError), this.request = XV, this.name = "RequestFileError", SV.e._setPrototypeOf(this, nV.prototype)
-       }
+ 
+     function hU() {
+       nU || (nU = !0, (0, MU.n)(VU.n, (UU => {
+         var oU, yU;
+         const qU = (0, kU.h)(VU.n, UU);
+         if (!(0, kU.d)(qU)) return;
+         const RU = qU;
+         TU(RU.Tq) && PU(RU.hq, {
+           icon: RU.mq,
+           level: RU.wq,
+           displayName: null !== (oU = RU.Pq) && void 0 !== oU ? oU : null,
+           durationMs: null !== (yU = RU.Cq) && void 0 !== yU ? yU : null
+         })
+       })), (0, MU.n)(VU.W, (UU => {
+         const oU = (0, kU.h)(VU.W, UU);
+         if (!(0, kU.d)(oU)) return;
+ ... (5 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L863-L866` → after: `L349-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L349-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L349-L353) · [Before (L863-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L863-L866)

```diff
-     class eV extends SV.j {
-       constructor(VV, XV) {
-         super(VV, SV.f.ReadFileError), this.file = XV, this.name = "ReadFileError", SV.e._setPrototypeOf(this, eV.prototype)
-       }
+ 
+     function PU(UU, oU) {
+       qU.d.update(UU, oU), ZU.forEach((oU => {
+         oU(UU)
+       }))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L869-L1181` → after: `L356-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L356-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L356-L382) · [Before (L869-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L869-L1181)

```diff
-         DefaultRetryStrategy: class {
-           static ExponentialBackoff() {
-             let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
-               XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
-             return (PV, tV, pV) => 0 !== tV.status || pV >= VV || -1 !== PV.indexOf("file:") ? -1 : Math.pow(2, pV) * XV
-           }
-         }.ExponentialBackoff(),
-         BaseUrl: "",
-         CorsBehavior: "anonymous",
-         PreprocessUrl: VV => VV,
-         ScriptBaseUrl: "",
-         ScriptPreprocessUrl: VV => VV,
-         CleanUrl: VV => VV = VV.replace(/#/gm, "%23")
-       },
-       YV = (VV, XV) => {
-         if ((!VV || 0 !== VV.indexOf("data:")) && sV.CorsBehavior)
- ... (297 more removed lines; see GitHub link above)
+       localEffectUpdated: {
+         watch: UU => ZU.add(UU)
+       }
+     }
+   },
+   44235: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => nU
+     });
+     var qU = yU(6298),
+       RU = yU(6296),
+       DU = yU(43998),
+       VU = yU(44010);
+     const kU = new Set(qU.T),
+       MU = qU.T.map((UU => (new TextEncoder).encode(UU))),
+       ZU = new Map;
+ ... (11 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1183` → after: `L384-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L384-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L384-L414) · [Before (L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L1183)

```diff
-       };
+         return !1
+       }(UU.payload, oU))) && function(UU) {
+         if (null === UU || "object" !== typeof UU || null === UU.settings || "object" !== typeof UU.settings) return;
+         const oU = String(UU.eId),
+           yU = UU.settings;
+         let qU = ZU.get(oU);
+         for (const RU in yU) {
+           if (!kU.has(RU)) continue;
+           const UU = yU[RU];
+           null === UU || void 0 === UU ? qU && delete qU[RU] : (qU ??= {}, qU[RU] = UU)
+         }
+         qU && ZU.set(oU, qU)
+       }((0, DU.d)(UU.payload))
+     })), (0, VU.g)((() => {
+       ZU.clear()
+     }))
+ ... (15 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1186` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L417) · [Before (L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L1186)

```diff
-       return (0, gV.b)(VV.split(",")[1])
+       return nU[UU]
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1188-L1235` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L419) · [Before (L1188-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L1188-L1235)

```diff
-     const aV = VV => (0, gV.e)(VV.split(",")[1]);
-     let iV;
-     const zV = (VV, XV, PV, tV, pV, fV, IV, SV, gV, jV) => {
-       iV = {
-         DecodeBase64UrlToBinary: VV,
-         DecodeBase64UrlToString: XV,
-         DefaultRetryStrategy: PV.DefaultRetryStrategy,
-         BaseUrl: PV.BaseUrl,
-         CorsBehavior: PV.CorsBehavior,
-         PreprocessUrl: PV.PreprocessUrl,
-         IsBase64DataUrl: tV,
-         IsFileURL: pV,
-         LoadFile: fV,
-         LoadImage: IV,
-         ReadFile: SV,
-         RequestFile: gV,
- ... (32 more removed lines; see GitHub link above)
+     const hU = new DU.c;
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1237-L1238` → after: `L421-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L421-L422) · [Before (L1237-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L1237-L1238)

```diff
-     function vV() {
-       uV || (uV = !0, zV(dV, aV, sV, rV, KV, EV, CV, lV, OV, YV), ZV.d.loadFile = EV, ZV.d.loadImage = CV, cV.m.loadFile = EV)
+     function PU(UU) {
+       return hU.add(UU)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1241` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L486) · [Before (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L1241)

```diff
-   43410: (VV, XV, PV) => {
+   44244: (UU, oU, yU) => {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1245` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L491) · [Before (L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L1245)

```diff
-       m: () => IV
+       l: () => bU
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1247` → after: `L493-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L493-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L493-L503) · [Before (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L1247)

```diff
-     let tV = null;
+     var qU = yU(1521),
+       RU = yU(727),
+       DU = yU(99),
+       VU = yU(6298),
+       kU = yU(43959),
+       MU = yU(43976),
+       ZU = yU(38958),
+       nU = yU(44235),
+       TU = yU(44218),
+       hU = yU(43989),
+       PU = yU(44010);
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1249-L1267` → after: `L505-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L505-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L505-L522) · [Before (L1249-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L1249-L1267)

```diff
-     function pV() {
-       if (tV) return tV;
-       const VV = new ArrayBuffer(4),
-         XV = new Float32Array(VV),
-         PV = new Uint32Array(VV),
-         pV = new Uint32Array(512),
-         fV = new Uint32Array(512);
-       for (let tV = 0; tV < 256; ++tV) {
-         const VV = tV - 127;
-         VV < -24 ? (pV[tV] = 0, pV[256 | tV] = 32768, fV[tV] = 24, fV[256 | tV] = 24) : VV < -14 ? (pV[tV] = 1024 >> -VV - 14, pV[256 | tV] = 1024 >> -VV - 14 | 32768, fV[tV] = -VV - 1, fV[256 | tV] = -VV - 1) : VV <= 15 ? (pV[tV] = VV + 15 << 10, pV[256 | tV] = VV + 15 << 10 | 3 … [truncated]
-       }
-       const IV = new Uint32Array(2048),
-         SV = new Uint32Array(64),
-         gV = new Uint32Array(64);
-       for (let tV = 1; tV < 1024; ++tV) {
-         let VV = tV << 13,
- ... (3 more removed lines; see GitHub link above)
+     function pU(UU) {
+       let {
+         deadEId: oU,
+         killerEId: yU,
+         killerLifeformType: qU,
+         withItem: RU,
+         killstreak: DU
+       } = UU;
+       return {
+         killer: eU({
+           eId: yU,
+           lifeformType: qU
+         }),
+         victim: eU({
+           eId: oU
+         }),
+ ... (2 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1288-L1292` → after: `L527-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L527-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L527-L537) · [Before (L1288-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L1288-L1292)

```diff
-       const XV = pV();
-       XV.floatView[0] = VV;
-       const PV = XV.uint32View[0],
-         tV = PV >> 23 & 511;
-       return XV.baseTable[tV] + ((8388607 & PV) >> XV.shiftTable[tV])
+       let {
+         killer: oU,
+         victim: yU,
+         withItem: qU
+       } = UU;
+       return {
+         killer: eU(oU),
+         victim: eU(yU),
+         withItem: qU,
+         killstreak: 0
+       }
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1296-L1297` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L541) · [Before (L1296-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L1296-L1297)

```diff
-       const XV = pV();
-       return XV.uint32View[0] = XV.mantissaTable[XV.offsetTable[VV >> 10] + (1023 & VV)] + XV.exponentTable[VV >> 10], XV.floatView[0]
+       aU && JU((() => "killed" === UU.kind ? pU(UU.body) : mU(UU.body)))
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1299-L1338` → after: `L543-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L543-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L543-L548) · [Before (L1299-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L1299-L1338)

```diff
-   },
-   43399: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => fV,
-       e: () => pV,
-       g: () => tV
-     });
-     const tV = VV => {
-         const XV = ArrayBuffer.isView(VV) ? new Uint8Array(VV.buffer, VV.byteOffset, VV.byteLength) : new Uint8Array(VV);
-         return "function" === typeof XV.toBase64 ? XV.toBase64() : function(VV) {
-           const XV = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
-           let PV, tV, pV, fV, IV, SV, gV, jV = "",
-             ZV = 0;
-           for (; ZV < VV.length;) PV = VV[ZV++], tV = ZV < VV.length ? VV[ZV++] : Number.NaN, pV = ZV < VV.length ? VV[ZV++] : Number.NaN, fV = PV >> 2, IV = (3 & PV) << 4 | tV >> 4, SV = (15 & tV) << 2 | pV >> 6, gV = 63 & pV, isNaN(tV) ? SV = gV = 64 : isNaN(pV) && (gV = 64), j … [truncated]
-           return jV
-         }(XV)
- ... (24 more removed lines; see GitHub link above)
+     const wU = "#2727f1",
+       KU = "#912c2c";
+ 
+     function FU(UU, oU) {
+       var yU;
+       return TU.f.has(UU) ? null === (yU = TU.f.getSettings(UU)) || void 0 === yU ? void 0 : yU[oU] : (0, nU.e)(UU, oU)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1341-L1345` → after: `L551-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L551-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L551-L587) · [Before (L1341-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L1341-L1345)

```diff
-     function fV(VV, XV, PV) {
-       try {
-         if (VV()) return XV(), !0
-       } catch (tV) {
-         return PV?.(tV), !0
+     function eU(UU) {
+       var oU, yU, VU, kU, nU;
+       let {
+         eId: hU,
+         name: PU,
+         colour: pU,
+         lifeformType: mU
+       } = UU;
+       if (void 0 === hU || null === hU || "" === hU) {
+         const UU = PU || null;
+         return {
+           id: null,
+           shownName: UU,
+           lifeformType: null === UU && null !== mU && void 0 !== mU ? mU : null,
+           colour: pU || null,
+           local: !1,
+ ... (21 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1349-L1357` → after: `L590-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L590-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L590-L597) · [Before (L1349-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L1349-L1357)

```diff
-     const IV = function(VV, XV, PV) {
-       let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
-         pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
-         IV = arguments.length > 6 ? arguments[6] : void 0;
-       if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && fV(VV, XV, PV)) return null;
-       const SV = setInterval((() => {
-         fV(VV, XV, PV) ? clearInterval(SV) : (pV -= tV, pV < 0 && (clearInterval(SV), PV?.(new Error("Operation timed out after maximum retries. " + (IV || "")), !0)))
-       }), tV);
-       return () => clearInterval(SV)
+     const lU = 32;
+     let sU = [],
+       rU = null,
+       aU = !1,
+       OU = !1;
+ 
+     function JU(UU) {
+       null === rU ? (sU.length === lU && sU.shift(), sU.push(UU)) : rU(UU())
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1360` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L651) · [Before (L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L1360)

```diff
-   43386: (VV, XV, PV) => {
+   42001: (UU, oU, yU) => {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1366-L1372` → after: `L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L657) · [Before (L1366-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L1366-L1372)

```diff
-         this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
-       }
-       static get IsCustomRequestAvailable() {
-         return Object.keys(tV.CustomRequestHeaders).length > 0 || tV.CustomRequestModifiers.length > 0
-       }
-       static _CleanUrl(VV) {
-         return VV = (VV = VV.replace("file:http:", "http:")).replace("file:https:", "https:")
+         this.members = new Map
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1374-L1377` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L659) · [Before (L1374-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L1374-L1377)

```diff
-       static _ShouldSkipRequestModifications(VV) {
-         return tV.SkipRequestModificationForBabylonCDN && (VV.includes("preview.babylonjs.com") || VV.includes("cdn.babylonjs.com"))
-       }
-       static _CollectCustomizations(VV) {
+       apply(UU) {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1379-L1383` → after: `L661-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L661-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L661-L663) · [Before (L1379-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L1379-L1383)

```diff
-           ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
-         };
-         if (tV._ShouldSkipRequestModifications(VV)) return {
-           url: VV,
-           headers: XV
+           added: [],
+           removed: [],
+           settingChanges: []
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1385-L1391` → after: `L665-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L665-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L665-L677) · [Before (L1385-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L1385-L1391)

```diff
-         for (const pV in tV.CustomRequestHeaders) {
-           const VV = tV.CustomRequestHeaders[pV];
-           VV && (XV[pV] = VV)
-         }
-         const PV = {
-           setRequestHeader: (VV, PV) => {
-             XV[VV] = PV
+         for (const qU of UU.UU) {
+           let UU = this.members.get(qU.oU);
+           if (UU || (UU = {
+               name: null,
+               settings: {}
+             }, this.members.set(qU.oU, UU), oU.added.push(qU.oU)), null !== qU.yU && (UU.name = qU.yU), null !== qU.qU || qU.RU.length > 0) {
+             const yU = null === qU.qU ? {} : JSON.parse(qU.qU);
+             Object.assign(UU.settings, yU);
+             for (const oU of qU.RU) delete UU.settings[oU], yU[oU] = void 0;
+             oU.settingChanges.push({
+               playerId: qU.oU,
+               settings: yU
+             })
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1403-L1415` → after: `L680-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L680-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L680-L685) · [Before (L1403-L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L1403-L1415)

```diff
-       }
-       static async FetchAsync(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const PV = XV.method ?? "GET";
-         if ("undefined" !== typeof fetch) {
-           const {
-             url: pV,
-             headers: fV
-           } = tV._CollectCustomizations(tV._CleanUrl(VV), XV.headers ?? {});
-           return await fetch(pV, {
-             method: PV,
-             headers: fV,
-             body: XV.body ?? void 0
+         for (const qU of UU.DU) {
+           const UU = this.members.get(qU);
+           var yU;
+           if (UU) this.members.delete(qU), oU.removed.push({
+             playerId: qU,
+             name: null !== (yU = UU.name) && void 0 !== yU ? yU : void 0
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1418-L1482` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L688) · [Before (L1418-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L1418-L1482)

```diff
-         return await new Promise(((pV, fV) => {
-           const IV = new tV;
-           IV.responseType = "arraybuffer", IV.addEventListener("readystatechange", (() => {
-             if (4 === IV.readyState)
-               if (IV.status >= 200 && IV.status < 300) {
-                 const VV = "undefined" !== typeof Headers ? new Headers : void 0,
-                   XV = IV.getResponseHeader("Content-Type");
-                 XV && VV && VV.set("Content-Type", XV), "undefined" !== typeof Response ? pV(new Response(IV.response, {
-                   status: IV.status,
-                   statusText: IV.statusText,
-                   headers: VV
-                 })) : pV({
-                   ok: !0,
-                   status: IV.status,
-                   statusText: IV.statusText,
-                   headers: {
- ... (49 more removed lines; see GitHub link above)
+         return oU
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1484-L1485` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L690-L691) · [Before (L1484-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L1484-L1485)

```diff
-       removeEventListener(VV, XV, PV) {
-         this._xhr.removeEventListener(VV, XV, PV)
+       has(UU) {
+         return this.members.has(UU)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1487-L1488` → after: `L693-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L693-L694) · [Before (L1487-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L1487-L1488)

```diff
-       abort() {
-         this._xhr.abort()
+       ids() {
+         return [...this.members.keys()]
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1490-L1491` → after: `L696-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L696-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L696-L698) · [Before (L1490-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L1490-L1491)

```diff
-       send(VV) {
-         this._xhr.send(VV)
+       getName(UU) {
+         var oU, yU;
+         return null !== (oU = null === (yU = this.members.get(UU)) || void 0 === yU ? void 0 : yU.name) && void 0 !== oU ? oU : void 0
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1493-L1499` → after: `L700-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L700-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L700-L702) · [Before (L1493-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L1493-L1499)

```diff
-       open(VV, XV, PV) {
-         const {
-           url: pV,
-           headers: fV
-         } = tV._CollectCustomizations(XV, PV);
-         this._requestURL = tV._CleanUrl(pV), this._xhr.open(VV, this._requestURL, !0);
-         for (const tV in fV) this._xhr.setRequestHeader(tV, fV[tV])
+       getSettings(UU) {
+         var oU;
+         return null === (oU = this.members.get(UU)) || void 0 === oU ? void 0 : oU.settings
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1501-L1502` → after: `L704-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L704-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L704-L706) · [Before (L1501-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L1501-L1502)

```diff
-       setRequestHeader(VV, XV) {
-         this._xhr.setRequestHeader(VV, XV)
+       getSetting(UU, oU) {
+         var yU;
+         return null === (yU = this.members.get(UU)) || void 0 === yU ? void 0 : yU.settings[oU]
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1504-L1505` → after: `L708-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L708-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/305.js#L708-L709) · [Before (L1504-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/305.js#L1504-L1505)

```diff
-       getResponseHeader(VV) {
-         return this._xhr.getResponseHeader(VV)
+       clear() {
+         this.members.clear()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/306.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/306.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L4)

```diff
-   43446: (VV, XV, PV) => {
+   42283: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L6)

```diff
-       e: () => fV
+       b: () => RU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L8-L22` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L8-L13) · [Before (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L8-L22)

```diff
-     var tV = PV(41666),
-       pV = PV(40011);
-     class fV {
-       static Instantiate(VV) {
-         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[VV]) return this.RegisteredExternalClasses[VV];
-         const XV = (0, pV.d)(VV);
-         if (XV) return XV;
-         tV.d.Warn(VV + " not found, you may have missed an import.");
-         const PV = VV.split(".");
-         let fV = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
-         for (let tV = 0, pV = PV.length; tV < pV; tV++) fV = fV[PV[tV]];
-         return "function" !== typeof fV ? null : fV
-       }
-     }
-     fV.RegisteredExternalClasses = {}
+     const qU = 1e3;
+ 
+     function RU(UU, oU) {
+       const yU = performance.now() + UU;
+       return 0 !== oU && Math.abs(yU - oU) < qU ? oU : yU
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L24` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L15) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L24)

```diff
-   43247: (VV, XV, PV) => {
+   42275: (UU, oU, yU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L26` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L17-L18) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L26)

```diff
-       d: () => pV
+       b: () => DU,
+       e: () => VU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L28` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L20-L21) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L28)

```diff
-     var tV = PV(43203);
+     var qU = yU(28),
+       RU = yU(1747);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L30-L31` → after: `L23-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L23-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L23-L37) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L30-L31)

```diff
-       static get Now() {
-         return (0, tV.k)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
+       constructor(UU, oU) {
+         this.sliceEvent = UU, this.slices = oU, this.seq = 0
+       }
+       get(UU) {
+         return this.slices[UU]
+       }
+       set(UU, oU) {
+         this.slices[UU] = oU, qU.m.MT(this.sliceEvent(UU), oU, !0)
+       }
+       entry(UU) {
+         return {
+           seq: ++this.seq,
+           at: performance.now(),
+           wire: UU
+         }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L35` → after: `L45-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L45-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L45-L88) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L35)

```diff
-   43274: (VV, XV, PV) => {
+   42717: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => So
+     });
+     var qU = yU(68);
+     const RU = "shootingLobby",
+       DU = {
+         Red: "#fc6464",
+         Blue: "#4f94f1"
+       };
+     var VU = yU(3796),
+       kU = yU(42549),
+       MU = yU(42543),
+       ZU = yU(42258),
+       nU = yU(1350),
+       TU = yU.n(nU),
+ ... (28 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L37-L41` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L90) · [Before (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L37-L41)

```diff
-       let XV = 1;
-       do {
-         XV *= 2
-       } while (XV < VV);
-       return XV === VV
+       return Object.hasOwn(DU, UU)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L44-L45` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L99-L100) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L44-L45)

```diff
-     function pV(VV, XV, PV) {
-       return VV * (1 - PV) + XV * PV
+     function OU(UU) {
+       return aU[UU]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L49-L51` → after: `L112-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L112-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L112-L157) · [Before (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L49-L51)

```diff
-       const XV = IV(VV),
-         PV = SV(VV);
-       return XV - VV > VV - PV ? PV : XV
+       var oU;
+       let {
+         store: yU,
+         variation: qU
+       } = UU;
+       const {
+         t: RU
+       } = (0, pU.J)(), DU = (0, JU.e)(yU, "leaderboard"), VU = (0, JU.e)(yU, "hud"), [, kU = "lobby", , MU = "normal", , , ZU = "", , , nU = null] = null !== (oU = VU.wire) && void 0 !== oU ? oU : [], wU = (0, PU.m)("match" === kU ? VU.endsAt : 0), FU = (0, CU.j)(), eU = "tdm" == … [truncated]
+       return (0, GU.jsxs)(mU.j, {
+         titleId: "shootingBoardTitle",
+         title: RU(eU ? `${KU}teamDeathmatch` : `${KU}freeForAll`),
+         className: TU()({
+           ShootingBoardFfa: !eU
+         }),
+         meta: (0, GU.jsxs)(GU.Fragment, {
+           children: [rU && (0, GU.jsx)("span", {
+ ... (30 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L55` → after: `L161-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L161-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L161-L535) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L55)

```diff
-       return VV--, VV |= VV >> 1, VV |= VV >> 2, VV |= VV >> 4, VV |= VV >> 8, VV |= VV >> 16, ++VV
+       let {
+         title: oU,
+         team: yU,
+         rows: qU,
+         localId: RU
+       } = UU;
+       const {
+         t: DU
+       } = (0, pU.J)(), VU = (0, CU.p)(), kU = [{
+         key: "name",
+         header: (0, GU.jsxs)("span", {
+           className: "MatchBoardTeam",
+           children: [(0, GU.jsxs)("span", {
+             children: [oU, (null === yU || void 0 === yU ? void 0 : yU.mine) && (0, GU.jsxs)("span", {
+               className: "MatchBoardYou",
+               children: [" \xb7 ", DU(`${KU}you`)]
+ ... (359 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L59` → after: `L539-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L539-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L539-L793) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L59)

```diff
-       return VV |= VV >> 1, VV |= VV >> 2, VV |= VV >> 4, VV |= VV >> 8, (VV |= VV >> 16) - (VV >> 1)
+       var oU;
+       const {
+         t: yU
+       } = (0, pU.J)(), qU = (0, CU.p)(), RU = null !== (oU = UU.second) && void 0 !== oU ? oU : UU.spectating || UU.playerCount > 1 ? UU.leader : null;
+       return (0, GU.jsxs)(GU.Fragment, {
+         children: [!UU.spectating && (0, GU.jsxs)("div", {
+           className: TU()("CubeWarfareSide", "Left", "Mine", "Ffa"),
+           style: {
+             "--team": (0, wU.Jb)(UU.myTeam)
+           },
+           children: [(0, GU.jsx)("span", {
+             className: "CubeWarfareYouTag",
+             children: yU("shootingOverlays:you")
+           }), (0, GU.jsxs)("div", {
+             className: "CubeWarfareSideText",
+             children: [(0, GU.jsx)("div", {
+ ... (239 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L63-L70` → after: `L797-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L797-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L797-L1126) · [Before (L63-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L63-L70)

```diff
-       let PV;
-       switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
-         case 1:
-           PV = SV(VV);
-           break;
-         case 2:
-           PV = fV(VV);
-           break;
+       return (0, yo.c)(UU ? UU.at + oU : 0), UU && performance.now() - UU.at < oU ? UU : null
+     }
+     var Zo = yU(3761);
+ 
+     function no() {
+       var UU, oU;
+       const yU = null === (UU = (0, Zo.g)("currencyAmounts")) || void 0 === UU || null === (oU = UU.gold) || void 0 === oU ? void 0 : oU.amount,
+         [RU, DU] = (0, qU.useState)(0),
+         VU = (0, qU.useRef)(yU);
+       return (0, qU.useEffect)((() => {
+         void 0 !== yU && void 0 !== VU.current && yU > VU.current && DU((UU => UU + 1)), VU.current = yU
+       }), [yU]), void 0 === yU ? null : (0, GU.jsx)(fU.d, {
+         placement: "statBars",
+         children: (0, GU.jsxs)("div", {
+           className: TU()("CubeWarfareWallet SmallTextBold", {
+             Bump: RU > 0
+ ... (314 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L72` → after: `L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L1128) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L72)

```diff
-           PV = IV(VV)
+           return "respawnPage:youDied"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L77-L82` → after: `L1401-L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1401-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L1401-L1428) · [Before (L77-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L77-L82)

```diff
-       b: () => SV,
-       c: () => gV,
-       d: () => tV,
-       f: () => pV,
-       j: () => fV
-     })
+       e: () => kU
+     });
+     var qU = yU(1350),
+       RU = yU.n(qU),
+       DU = yU(39550),
+       VU = yU(1548);
+ 
+     function kU(UU) {
+       let {
+         place: oU,
+         hidden: yU = !1,
+         children: qU
+       } = UU;
+       return "OverHotbar" !== oU ? (0, VU.jsx)("div", {
+         className: RU()("ClientGameCentreSlot", oU, {
+           Hidden: yU
+ ... (12 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L84` → after: `L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L1430) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L84)

```diff
-   43439: (VV, XV, PV) => {
+   42549: (UU, oU, yU) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L86-L89` → after: `L1432-L1456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1432-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L1432-L1456) · [Before (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L86-L89)

```diff
-       d: () => sV,
-       h: () => UV,
-       i: () => nV,
-       l: () => eV
+       d: () => DU
+     });
+     var qU = yU(68),
+       RU = yU(1548);
+     const DU = (0, qU.memo)((function(UU) {
+       let {
+         controller: oU
+       } = UU;
+       return (0, RU.jsxs)("div", {
+         className: "DamageFeedback",
+         ref: oU.bindElement,
+         children: [(0, RU.jsx)("div", {
+           className: "DamageFeedbackLow",
+           children: (0, RU.jsx)("div", {
+             className: "DamageFeedbackShade"
+           })
+ ... (9 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L91-L103` → after: `L1458-L1461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1458-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L1458-L1461) · [Before (L91-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L91-L103)

```diff
-     var tV, pV = PV(39997),
-       fV = PV(43203),
-       IV = PV(41666),
-       SV = PV(41663),
-       gV = PV(43247),
-       jV = PV(43221),
-       ZV = PV(43386),
-       cV = PV(39991),
-       bV = PV(43377),
-       kV = PV(43232),
-       LV = PV(43446),
-       TV = PV(40790),
-       wV = PV(43274);
+     var qU = yU(28);
+     const RU = "DamageFeedbackArcsShown",
+       DU = .45,
+       VU = .2;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L105-L243` → after: `L1463-L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1463-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L1463-L1520) · [Before (L105-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L105-L243)

```diff
-       static get BaseUrl() {
-         return bV.e.BaseUrl
-       }
-       static set BaseUrl(VV) {
-         bV.e.BaseUrl = VV
-       }
-       static get CleanUrl() {
-         return bV.e.CleanUrl
-       }
-       static set CleanUrl(VV) {
-         bV.e.CleanUrl = VV
-       }
-       static IsAbsoluteUrl(VV) {
-         return 0 === VV.indexOf("//") || -1 !== VV.indexOf("://") && (-1 !== VV.indexOf(".") && (-1 !== VV.indexOf("/") && (!(VV.indexOf(":") > VV.indexOf("/")) && (VV.indexOf("://") < VV.indexOf(".") || (0 === VV.indexOf("data:") || 0 === VV.indexOf("blob:"))))))
-       }
-       static set ScriptBaseUrl(VV) {
- ... (123 more removed lines; see GitHub link above)
+       constructor(UU, oU) {
+         let {
+           arcs: yU = !0,
+           edgeGlow: RU = !0,
+           lowHealthShade: DU = !0,
+           enabled: VU = !0
+         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.api = UU, this.localPlayerId = oU, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
+           frac: 0,
+           at: -1 / 0
+         }, this.maxHealth = null, this.Jq = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = UU => {
+           var oU, yU;
+           this.clearHits(), this.root = UU, this.lowLayer = null !== (oU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".DamageFeedbackLow")) && void 0 !== oU ? oU : null, this.arcLayer = null !== (yU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".Damag … [truncated]
+         }, this.parts = {
+           arcs: yU,
+           edgeGlow: RU,
+ ... (42 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L245-L255` → after: `L1522-L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1522-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L1522-L1559) · [Before (L245-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L245-L255)

```diff
-         return VV
-       }
-       static GetBabylonScriptURL(VV, XV) {
-         if (!VV) return "";
-         if (VV.startsWith(tV._DefaultCdnUrl))
-           if (tV.ScriptBaseUrl) {
-             const XV = tV.ScriptBaseUrl.endsWith("/") ? tV.ScriptBaseUrl.slice(0, -1) : tV.ScriptBaseUrl;
-             VV = VV.replace(tV._DefaultCdnUrl, XV)
-           } else if (tV._CdnVersion) {
-           const XV = `${tV._DefaultCdnUrl}/v${tV._CdnVersion}`;
-           VV.startsWith(XV) || (VV = VV.replace(tV._DefaultCdnUrl, XV))
+         this.dead = UU <= 0, this.dead && this.clearHits(), this.lastHealthPool = qU, this.maxHealth = yU, this.Jq = UU > 0 ? UU / yU : 1, this.drawLow()
+       }
+       onHurt(UU, oU) {
+         if (this.syncHealth(), this.dead || !this.enabled) return;
+         const yU = Math.min(1, this.takeDamageFrac(oU) / .3);
+         null !== UU && this.parts.arcs && this.showArc(UU, yU), this.parts.edgeGlow && this.flashEdge(null === UU ? null : UU - this.cameraHeading, .4 + .6 * yU)
+       }
+       takeDamageFrac(UU) {
+         if (void 0 !== UU && this.maxHealth) return UU / this.maxHealth;
+         if (performance.now() - this.lastDrop.at >= 300) return .12;
+         const {
+           frac: oU
+         } = this.lastDrop;
+         return this.lastDrop = {
+           frac: 0,
+           at: -1 / 0
+ ... (22 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L257-L269` → after: `L1561-L1591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1561-L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L1561-L1591) · [Before (L257-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L257-L269)

```diff
-         return VV = tV.ScriptPreprocessUrl(VV), XV && !tV.IsAbsoluteUrl(VV) && (VV = tV.GetAbsoluteUrl(VV)), VV
-       }
-       static LoadBabylonScript(VV, XV, PV, pV) {
-         VV = tV.GetBabylonScriptURL(VV), tV.LoadScript(VV, XV, PV)
-       }
-       static async LoadBabylonScriptAsync(VV) {
-         return VV = tV.GetBabylonScriptURL(VV), await tV.LoadScriptAsync(VV)
-       }
-       static _LoadScriptNative(VV, XV, PV, pV) {
-         if (_native) {
-           if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
-             const VV = "Loading a script as an ES module is not supported in Babylon Native";
-             return void PV?.(VV, new Error(VV))
+         RU.direction = UU, this.drawArcAngle(RU);
+         const DU = RU.fade ? Number(getComputedStyle(RU.element).opacity) : 0;
+         null === (yU = RU.fade) || void 0 === yU || yU.cancel(), null === (qU = RU.pop) || void 0 === qU || qU.cancel(), RU.element.style.opacity = "1";
+         const VU = RU.element.animate([{
+           opacity: DU
+         }, {
+           opacity: 1
+         }], 144);
+         RU.fade = VU, RU.pop = RU.element.animate([{
+           scale: 1.1 + (1.16 - 1.1) * oU
+         }, {
+           scale: 1
+         }], {
+           duration: 160,
+           easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
+         });
+ ... (15 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L282-L290` → after: `L1595-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1595-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L1595-L1613) · [Before (L282-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L282-L290)

```diff
-       static _LoadScriptWeb(VV, XV, PV, tV) {
-         let pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         if ("function" === typeof importScripts) {
-           try {
-             importScripts(VV), XV && XV()
-           } catch (gV) {
-             PV?.(`Unable to load script '${VV}' in worker`, gV)
-           }
-           return
+       drawArcAngle(UU) {
+         const oU = UU.direction - this.cameraHeading;
+         (null === UU.drawnAngle || Math.abs(oU - UU.drawnAngle) > .005) && (UU.drawnAngle = oU, UU.element.style.rotate = `${oU}rad`)
+       }
+       flashEdge(UU, oU) {
+         var yU, qU, RU;
+         if (!this.root) return;
+         let DU = this.flashes.find((oU => null === oU.angle || null === UU ? oU.angle === UU : MU(oU.angle, UU) < .5));
+         if (!DU) {
+           const oU = document.createElement("div");
+           oU.className = "DamageFeedbackFlash";
+           const yU = oU.appendChild(document.createElement("div"));
+           yU.className = "DamageFeedbackFlashGlow", this.root.insertBefore(oU, this.arcLayer), DU = {
+             element: oU,
+             glow: yU,
+             angle: UU,
+ ... (3 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L292-L314` → after: `L1615-L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1615-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L1615-L1630) · [Before (L292-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L292-L314)

```diff
-         if (!(0, fV.k)()) return void PV?.(`Cannot load script '${VV}' outside of a window or a worker`);
-         const IV = document.getElementsByTagName("head")[0],
-           SV = document.createElement("script");
-         pV ? (SV.setAttribute("type", "module"), SV.innerText = VV) : (SV.setAttribute("type", "text/javascript"), SV.setAttribute("src", VV)), tV && (SV.id = tV), SV.onload = () => {
-           XV && XV()
-         }, SV.onerror = XV => {
-           PV && PV(`Unable to load script '${VV}'`, XV)
-         }, IV.appendChild(SV)
-       }
-       static async LoadScriptAsync(VV, XV) {
-         return await new Promise(((PV, tV) => {
-           this.LoadScript(VV, (() => {
-             PV()
-           }), ((VV, XV) => {
-             tV(XV || new Error(VV))
-           }), XV)
- ... (7 more removed lines; see GitHub link above)
+         const VU = null === (yU = DU.animation) || void 0 === yU || null === (qU = yU.effect) || void 0 === qU ? void 0 : qU.getComputedTiming().progress,
+           kU = null === VU || void 0 === VU ? 0 : DU.level * (1 - VU);
+         DU.level = Math.min(1, Math.max(oU, kU + .6 * oU)), DU.angle = UU;
+         const {
+           x: ZU,
+           y: TU,
+           rx: hU,
+           ry: PU
+         } = function(UU, oU) {
+           const yU = window.innerWidth,
+             qU = window.innerHeight;
+           if (null === UU) return {
+             x: yU / 2,
+             y: qU / 2,
+             rx: 0,
+             ry: 0
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L316-L347` → after: `L1632-L1675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1632-L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L1632-L1675) · [Before (L316-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L316-L347)

```diff
-         return tV.onloadend = () => {
-           fV.onCompleteObservable.notifyObservers(fV)
-         }, tV.onload = VV => {
-           XV(VV.target.result)
-         }, tV.onprogress = PV, tV.readAsDataURL(VV), fV
-       }
-       static ReadFile(VV, XV, PV, tV, pV) {
-         return (0, bV.p)(VV, XV, PV, tV, pV)
-       }
-       static FileAsURL(VV) {
-         const XV = new Blob([VV]);
-         return window.URL.createObjectURL(XV)
-       }
-       static Format(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
-         return VV.toFixed(XV)
- ... (16 more removed lines; see GitHub link above)
+           const RU = Math.sin(UU),
+             DU = -Math.cos(UU),
+             VU = yU / 2 / Math.max(1e-6, Math.abs(RU)),
+             kU = qU / 2 / Math.max(1e-6, Math.abs(DU)),
+             MU = Math.min(VU, kU),
+             ZU = Math.round(yU / 2 + RU * MU),
+             nU = Math.round(qU / 2 + DU * MU),
+             TU = qU / 100 * (.85 + .25 * oU),
+             hU = VU <= kU,
+             PU = Math.round((hU ? 30 : 74) * TU),
+             pU = Math.round((hU ? 58 : 26) * TU);
+           return {
+             x: ZU,
+             y: nU,
+             rx: PU,
+             ry: pU
+ ... (28 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L350-L356` → after: `L1678-L1681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1678-L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L1678-L1681) · [Before (L350-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L350-L356)

```diff
-       static UnregisterTopRootEvents(VV, XV) {
-         for (let tV = 0; tV < XV.length; tV++) {
-           const pV = XV[tV];
-           VV.removeEventListener(pV.name, pV.handler);
-           try {
-             VV.parent && VV.parent.removeEventListener(pV.name, pV.handler)
-           } catch (PV) {}
+       clearHits() {
+         for (const qU of this.arcs) {
+           var UU, oU;
+           null === (UU = qU.fade) || void 0 === UU || UU.cancel(), qU.fade = null, null === (oU = qU.pop) || void 0 === oU || oU.cancel(), qU.element.remove()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L358-L403` → after: `L1683-L1686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1683-L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L1683-L1686) · [Before (L358-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L358-L403)

```diff
-       }
-       static async DumpFramebuffer(VV, XV, PV, tV) {
-         throw (0, jV.l)("DumpTools")
-       }
-       static DumpData(VV, XV, PV, tV) {
-         throw (0, jV.l)("DumpTools")
-       }
-       static async DumpDataAsync(VV, XV, PV) {
-         throw (0, jV.l)("DumpTools")
-       }
-       static _IsOffScreenCanvas(VV) {
-         return void 0 !== VV.convertToBlob
-       }
-       static ToBlob(VV, XV) {
-         let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
-           pV = arguments.length > 3 ? arguments[3] : void 0;
- ... (30 more removed lines; see GitHub link above)
+         this.arcs.length = 0;
+         for (const qU of this.flashes) {
+           var yU;
+           null === (yU = qU.animation) || void 0 === yU || yU.cancel(), qU.element.remove()
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L406-L491` → after: `L1690-L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1690-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L1690-L1885) · [Before (L406-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L406-L491)

```diff
-       static EncodeScreenshotCanvasData(VV, XV) {
-         let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
-           pV = arguments.length > 3 ? arguments[3] : void 0,
-           fV = arguments.length > 4 ? arguments[4] : void 0;
-         if ("string" !== typeof pV && XV) {
-           if (XV) {
-             if (tV._IsOffScreenCanvas(VV)) return void VV.convertToBlob({
-               type: PV,
-               quality: fV
-             }).then((VV => {
-               const PV = new FileReader;
-               PV.readAsDataURL(VV), PV.onloadend = () => {
-                 const VV = PV.result;
-                 XV(VV)
-               }
-             }));
- ... (70 more removed lines; see GitHub link above)
+     }
+ 
+     function MU(UU, oU) {
+       return Math.abs(Math.atan2(Math.sin(UU - oU), Math.cos(UU - oU)))
+     }
+ 
+     function ZU(UU) {
+       return Math.max(0, Math.min(1, UU))
+     }
+ 
+     function nU(UU, oU) {
+       const yU = UU.indexOf(oU); - 1 !== yU && UU.splice(yU, 1)
+     }
+   },
+   42287: (UU, oU, yU) => {
+     yU.d(oU, {
+ ... (180 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L495-L500` → after: `L1888-L1903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1888-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L1888-L1903) · [Before (L495-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L495-L500)

```diff
-       static _EndUserMark(VV) {
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && tV._Performance.mark && (tV._Performance.mark(VV + "-End"), tV._Performance.measure(VV, VV + "-Begin", VV + "-End"))
-       }
-       static _StartPerformanceConsole(VV) {
-         let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         XV && (tV._StartUserMark(VV, XV), console.time && console.time(VV))
+       getView() {
+         return this.view
+       }
+       onCards(UU) {
+         const oU = UU.map((UU => UU[0])).join("\n");
+         if (oU !== this.cardsKey) return this.cardsKey = oU, this.unsent = !1, void this.set({
+           hidden: !1,
+           pending: null
+         });
+         const yU = this.view.pending;
+         if (null === yU) return;
+         const qU = UU.find((UU => UU[0] === yU));
+         (!qU || qU[6] && !this.unsent) && (this.unsent = !1, this.set({
+           ...this.view,
+           pending: null
+         }))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L502-L504` → after: `L1905-L1906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1905-L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L1905-L1906) · [Before (L502-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L502-L504)

```diff
-       static _EndPerformanceConsole(VV) {
-         let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         XV && (tV._EndUserMark(VV, XV), console.timeEnd(VV))
+       dispose() {
+         this.clearPendingTimer(), null !== this.spacingTimer && (clearTimeout(this.spacingTimer), this.spacingTimer = null)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L506-L512` → after: `L1908-L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1908-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L1908-L1919) · [Before (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L506-L512)

```diff
-       static _StartMarkNative(VV) {
-         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
-           if (tV._NativePerformanceCounterHandles.has(VV)) tV.Warn(`Performance counter with name ${VV} is already started.`);
-           else {
-             const XV = _native.startPerformanceCounter(VV);
-             tV._NativePerformanceCounterHandles.set(VV, XV)
-           }
+       flush() {
+         const UU = this.view.pending;
+         this.unsent && null !== UU && null === this.spacingTimer && (this.unsent = !1, this.api.sendMessageToServer(qU.b, {
+           lobbyMapKey: UU
+         }), this.spacingTimer = setTimeout((() => {
+           this.spacingTimer = null, this.flush()
+         }), 1e3), this.clearPendingTimer(), this.pendingTimer = setTimeout((() => {
+           this.pendingTimer = null, this.unsent || this.view.pending !== UU || this.set({
+             ...this.view,
+             pending: null
+           })
+         }), RU.b))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L514-L518` → after: `L1921-L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1921-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L1921-L1922) · [Before (L514-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L514-L518)

```diff
-       static _EndMarkNative(VV) {
-         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
-           const XV = tV._NativePerformanceCounterHandles.get(VV);
-           XV ? (_native.endPerformanceCounter(XV), tV._NativePerformanceCounterHandles.delete(VV)) : tV.Warn(`Performance counter with name ${VV} was not started.`)
-         }
+       clearPendingTimer() {
+         null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L520-L521` → after: `L1924-L1925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1924-L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L1924-L1925) · [Before (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L520-L521)

```diff
-       static get Now() {
-         return gV.d.Now
+       set(UU) {
+         this.view = UU, this.MT(UU)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L523-L531` → after: `L1927-L2001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1927-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L1927-L2001) · [Before (L523-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L523-L531)

```diff
-       static GetClassName(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           PV = null;
-         if (!XV && VV.getClassName) PV = VV.getClassName();
-         else {
-           if (VV instanceof Object) {
-             PV = (XV ? VV : Object.getPrototypeOf(VV)).constructor.__bjsclassName__
-           }
-           PV || (PV = typeof VV)
+     }
+ 
+     function MU(UU) {
+       return new kU((UU => {
+         DU.m.MT(VU, UU, !0)
+       }), UU)
+     }
+   },
+   42298: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => HU
+     });
+     var qU = yU(68),
+       RU = yU(1350),
+       DU = yU.n(RU),
+       VU = yU(42265),
+ ... (59 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L533-L550` → after: `L2003-L2005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2003-L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L2003-L2005) · [Before (L533-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L533-L550)

```diff
-         return PV
-       }
-       static First(VV, XV) {
-         for (const PV of VV)
-           if (XV(PV)) return PV;
-         return null
-       }
-       static getFullClassName(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           PV = null,
-           tV = null;
-         if (!XV && VV.getClassName) PV = VV.getClassName();
-         else {
-           if (VV instanceof Object) {
-             const pV = XV ? VV : Object.getPrototypeOf(VV);
-             PV = pV.constructor.__bjsclassName__, tV = pV.constructor.__bjsmoduleName__
- ... (2 more removed lines; see GitHub link above)
+       }), [EU, AU]), (0, qU.useEffect)((() => {
+         if (!LU.hidden && !IU) return document.body.classList.add(YU), () => {
+           document.body.classList.remove(YU)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L552-L558` → after: `L2007-L2183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2007-L2183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L2007-L2183) · [Before (L552-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L552-L558)

```diff
-         return PV ? (null != tV ? tV + "." : "") + PV : null
-       }
-       static async DelayAsync(VV) {
-         await new Promise((XV => {
-           setTimeout((() => {
-             XV()
-           }), VV)
+       }), [LU.hidden, IU]);
+       const WU = null !== (oU = null !== (yU = LU.pending) && void 0 !== yU ? yU : null === (RU = mU.find((UU => UU[6]))) || void 0 === RU ? void 0 : RU[0]) && void 0 !== oU ? oU : null,
+         cU = null !== (kU = null === (pU = mU.find((UU => UU[0] === WU))) || void 0 === pU ? void 0 : pU[1]) && void 0 !== kU ? kU : null;
+       return SU ? null : LU.hidden ? (0, GU.jsxs)("button", {
+         type: "button",
+         className: "MapVoteChip",
+         "data-over-keys": "",
+         ...(0, OU.e)((() => {
+           AU.setHidden(!1)
+         }), "pointerup"),
+         children: [(0, GU.jsx)("span", {
+           className: "MapVoteChipLabel",
+           children: zU("clientGameLobby:mapVote")
+         }), (0, GU.jsx)("span", {
+           className: "MapVoteChipVote",
+           children: null !== cU && void 0 !== cU ? cU : zU("clientGameLobby:notVoted")
+ ... (161 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L560-L563` → after: `L2185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L2185) · [Before (L560-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L560-L563)

```diff
-       }
-       static IsSafari() {
-         return !!(0, fV.h)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
-       }
+       })
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L566-L569` → after: `L2204-L2245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2204-L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L2204-L2245) · [Before (L566-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L566-L569)

```diff
-     function eV(VV, XV) {
-       return PV => {
-         PV.__bjsclassName__ = VV, PV.__bjsmoduleName__ = null != XV ? XV : null
-       }
+     function hU(UU) {
+       let {
+         titleId: oU,
+         title: yU,
+         meta: qU,
+         className: MU,
+         children: nU,
+         footer: hU
+       } = UU;
+       return (0, TU.jsx)(kU.e, {
+         close: ZU.r,
+         togglePointerLock: !1,
+         className: "MatchBoardOverlay",
+         children: (0, TU.jsxs)("section", {
+           className: RU()("MatchBoard", MU),
+           role: "dialog",
+ ... (26 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L571-L607` → after: `L2247-L2269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2247-L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L2247-L2269) · [Before (L571-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L571-L607)

```diff
-     tV = nV, nV.AssetBaseUrl = "", nV.UseCustomRequestHeaders = !1, nV.CustomRequestHeaders = ZV.e.CustomRequestHeaders, nV.GetDOMTextContent = fV.d, nV._DefaultCdnUrl = "https://cdn.babylonjs.com", nV._CdnVersion = "9.28.0", nV._DefaultAssetsUrl = "https://assets.babylonjs.com/c … [truncated]
-       const XV = document.createElement("a");
-       return XV.href = VV, XV.href
-     } : "function" === typeof URL && "object" === typeof location ? VV => new URL(VV, location.origin).href : () => {
-       throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
-     }, nV.NoneLogLevel = IV.d.NoneLogLevel, nV.MessageLogLevel = IV.d.MessageLogLevel, nV.WarningLogLevel = IV.d.WarningLogLevel, nV.ErrorLogLevel = IV.d.ErrorLogLevel, nV.AllLogLevel = IV.d.AllLogLevel, nV.IsWindowObjectExist = fV.k, nV.PerformanceNoneLogLevel = 0, nV.Performanc … [truncated]
-     class sV {
-       constructor(VV, XV, PV) {
-         let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.iterations = VV, this.index = tV - 1, this._done = !1, this._fn = XV, this._successCallback = PV
-       }
-       executeNext() {
-         this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
-       }
-       breakLoop() {
-         this._done = !0, this._successCallback()
- ... (21 more removed lines; see GitHub link above)
+ 
+     function PU(UU) {
+       let {
+         columns: oU,
+         teamStyle: yU,
+         rows: qU,
+         getRowKey: DU,
+         renderRow: VU,
+         className: kU
+       } = UU;
+       return (0, TU.jsx)("div", {
+         className: RU()("MatchBoardColumn", kU),
+         style: yU,
+         children: (0, TU.jsx)(MU.e, {
+           className: RU()("MatchBoardTable", {
+             Team: void 0 !== yU
+ ... (7 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L609` → after: `L2271-L2417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2271-L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L2271-L2417) · [Before (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L609)

```diff
-     let YV = !1;
+ 
+     function pU(UU) {
+       let {
+         playerId: oU,
+         name: yU,
+         mine: qU,
+         dead: DU,
+         values: VU,
+         lead: kU,
+         note: MU,
+         style: ZU
+       } = UU;
+       return (0, TU.jsxs)("tr", {
+         className: RU()({
+           Mine: qU,
+           Dead: DU
+ ... (131 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L612` → after: `L2420-L2571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2420-L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/306.js#L2420-L2571) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/306.js#L612)

```diff
-       YV || (YV = !0, nV.Mix = wV.f, nV.IsExponentOfTwo = wV.d, cV.c.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAE … [truncated]
+       const UU = (0, VU.i)("hiddenPlayerNames");
+       return (0, qU.useCallback)((oU => "" === oU ? "" : (0, MU.h)(oU, UU)), [UU])
+     }
+ 
+     function TU(UU) {
+       var oU;
+       let {
+         playerId: yU
+       } = UU;
+       const qU = null === (oU = (0, VU.i)("players").byId[yU]) || void 0 === oU ? void 0 : oU.cosmetics;
+       return (0, ZU.jsx)(kU.b, {
+         cosmetics: null !== qU && void 0 !== qU ? qU : {}
+       })
+     }
+ 
+     function hU() {
+ ... (136 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/307.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/307.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710)

#### 1. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L4-L6)

```diff
-   43751: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => tV
+   42728: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => so
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L8-L20` → after: `L8-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L8-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L8-L42) · [Before (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L8-L20)

```diff
-     let tV = !1
-   },
-   43328: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => LV
-     });
-     var tV = PV(43335),
-       pV = PV(43343),
-       fV = PV(39997),
-       IV = PV(39969),
-       SV = PV(39991),
-       gV = PV(40790),
-       jV = PV(43355);
+     const qU = 2.5,
+       RU = 1500,
+       DU = {
+         jingle: 3,
+         scatter: 2,
+         reindeer: 0,
+         mistletoe: 0
+       };
+     var VU = yU(68),
+       kU = yU(3796),
+       MU = yU(1350),
+       ZU = yU.n(MU),
+       nU = yU(39550),
+       TU = yU(1440),
+       hU = yU(1793);
+ 
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L22-L35` → after: `L44-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L44-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L44-L70) · [Before (L22-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L22-L35)

```diff
-       get wrapU() {
-         return this._wrapU
-       }
-       set wrapU(VV) {
-         this._wrapU = VV
-       }
-       get wrapV() {
-         return this._wrapV
-       }
-       set wrapV(VV) {
-         this._wrapV = VV
-       }
-       get coordinatesMode() {
-         return 0
+       constructor() {
+         this.round = {
+           wire: ["none"],
+           endsAt: 0
+         }, this.self = {
+           reloadEndsAt: 0,
+           reloadMs: 1,
+           frozenEndsAt: 0,
+           frozenMs: 1,
+           thawing: !1,
+           protectedEndsAt: 0,
+           frost: 0,
+           frostMax: 1
+         }, this.toasts = {
+           plate: null,
+           big: null,
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L37-L62` → after: `L72-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L72-L78) · [Before (L37-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L37-L62)

```diff
-       get isCube() {
-         return !!this._texture && this._texture.isCube
-       }
-       set isCube(VV) {
-         this._texture && (this._texture.isCube = VV)
-       }
-       get is3D() {
-         return !!this._texture && this._texture.is3D
-       }
-       set is3D(VV) {
-         this._texture && (this._texture.is3D = VV)
-       }
-       get is2DArray() {
-         return !!this._texture && this._texture.is2DArray
-       }
-       set is2DArray(VV) {
- ... (10 more removed lines; see GitHub link above)
+       receiveRound(UU) {
+         let oU = "round" === UU[0] && "starting" !== UU[5] ? performance.now() + UU[4] : 0;
+         const yU = this.round.endsAt;
+         0 !== oU && 0 !== yU && Math.abs(oU - yU) < 1e3 && (oU = yU), this.round = {
+           wire: UU,
+           endsAt: oU
+         }, "round" === UU[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), mU.m.MT(CU, this.round, !0)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L64-L65` → after: `L80-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L80-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L80-L93) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L64-L65)

```diff
-       isReady() {
-         return 4 === this.delayLoadState ? (this.delayLoad(), !1) : !!this._texture && this._texture.isReady
+       receiveSelf(UU) {
+         let [oU, yU, qU, RU, DU, VU, kU] = UU;
+         const MU = performance.now(),
+           ZU = this.self.frozenEndsAt > MU;
+         this.self = {
+           reloadEndsAt: MU + oU,
+           reloadMs: Math.max(1, yU),
+           frozenEndsAt: qU > 0 ? MU + qU : 0,
+           frozenMs: qU > 0 ? ZU ? this.self.frozenMs : qU : 1,
+           thawing: RU,
+           protectedEndsAt: DU > 0 ? MU + DU : 0,
+           frost: VU,
+           frostMax: Math.max(1, kU)
+         }, mU.m.MT(wU, this.self, !0)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L67-L69` → after: `L95-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L95-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L95-L103) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L67-L69)

```diff
-       delayLoad() {}
-       getInternalTexture() {
-         return this._texture
+       receiveToast(UU) {
+         this.toasts = {
+           ...this.toasts,
+           [UU[0]]: {
+             wire: UU,
+             key: ++this.toastKey,
+             until: performance.now() + UU[4]
+           }
+         }, mU.m.MT(KU, this.toasts, !0)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L71-L76` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L105-L106) · [Before (L71-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L71-L76)

```diff
-       getSize() {
-         if (this._texture) {
-           if (this._texture.width) return this._cachedSize.width = this._texture.width, this._cachedSize.height = this._texture.height, this._cachedSize;
-           if (this._texture._size) return this._cachedSize.width = this._texture._size, this._cachedSize.height = this._texture._size, this._cachedSize
-         }
-         return this._cachedSize
+       receiveMarkers(UU) {
+         this.markers = UU, this.markersAt = performance.now(), mU.m.MT(FU, this.markers, !0)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L78-L79` → after: `L108-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L108-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L108-L114) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L78-L79)

```diff
-       getBaseSize() {
-         return this.isReady() && this._texture ? this._texture._size ? (this._cachedBaseSize.width = this._texture._size, this._cachedBaseSize.height = this._texture._size, this._cachedBaseSize) : (this._cachedBaseSize.width = this._texture.baseWidth, this._cachedBaseSize.height  … [truncated]
+       receiveRoundEnd(UU) {
+         const oU = "roundEnd" === UU[0] ? performance.now() + UU[6] : 0;
+         this.roundEnd = {
+           wire: UU,
+           key: this.roundEnd.key + 1,
+           nextAt: oU
+         }, mU.m.MT(eU, this.roundEnd, !0)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L81-L82` → after: `L116-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L116-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L116-L123) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L81-L82)

```diff
-       get samplingMode() {
-         return this._texture ? this._texture.samplingMode : this._initialSamplingMode
+       receiveItem(UU) {
+         let [oU, yU, qU, RU] = UU;
+         this.item = {
+           item: oU,
+           charges: yU,
+           endsAt: performance.now() + qU,
+           ms: Math.max(1, RU)
+         }, mU.m.MT(sU, this.item, !0)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L84-L86` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L125-L126) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L84-L86)

```diff
-       updateSamplingMode(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this._texture && this._engine && this._engine.updateTextureSamplingMode(VV, this._texture, this._texture.generateMipMaps && XV)
+       receiveBoard(UU) {
+         this.board = UU, mU.m.MT(rU, this.board, !0)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L88-L89` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L128-L129) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L88-L89)

```diff
-       releaseInternalTexture() {
-         this._texture && (this._texture.dispose(), this._texture = null)
+       receiveFrozenBy(UU) {
+         this.frozenBy = UU, mU.m.MT(lU, this.frozenBy, !0)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L91-L92` → after: `L131-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L131-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L131-L537) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L91-L92)

```diff
-       dispose() {
-         this._texture && (this.releaseInternalTexture(), this._engine = null)
+     }
+     var OU = yU(1548);
+ 
+     function JU(UU) {
+       let {
+         className: oU
+       } = UU;
+       return (0, OU.jsx)("svg", {
+         className: oU,
+         viewBox: "-12 -12 24 24",
+         "aria-hidden": !0,
+         children: (0, OU.jsx)("g", {
+           stroke: "currentColor",
+           strokeWidth: "2.2",
+           strokeLinecap: "round",
+           fill: "none",
+ ... (391 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L95-L361` → after: `L556-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L556-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L556-L569) · [Before (L95-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L95-L361)

```diff
-     var cV, bV = PV(43358),
-       kV = PV(43221);
-     let LV = (() => {
-       var VV;
-       let XV, PV, jV, cV, kV, LV, TV, wV, nV, eV, sV, YV, UV, CV, lV, EV, OV, FV, KV, rV, WV, dV, aV, iV, zV, uV = ZV,
-         vV = [],
-         DV = [],
-         BV = [],
-         QV = [],
-         oV = [],
-         hV = [],
-         qV = [],
-         GV = [],
-         JV = [],
-         NV = [],
-         RV = [],
- ... (251 more removed lines; see GitHub link above)
+     var bU = yU(36608);
+ 
+     function xU(UU) {
+       const [oU, yU] = (0, VU.useState)(null);
+       return (0, VU.useLayoutEffect)((() => {
+         if (!UU) return;
+         const oU = [bU.e, bU.h].map((UU => document.querySelector(`.${UU}`))).filter((UU => null !== UU)),
+           qU = () => {
+             const qU = UU.getBoundingClientRect();
+             let RU = null;
+             for (const UU of oU) {
+               const oU = UU.getBoundingClientRect();
+               var DU;
+               if (oU.width > 0 && qU.left < oU.right + bU.d && qU.right > oU.left - bU.d) RU = Math.max(null !== (DU = RU) && void 0 !== DU ? DU : 0, Math.ceil(oU.bottom) + bU.d / 2)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L363-L370` → after: `L571-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L571-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L571-L578) · [Before (L363-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L363-L370)

```diff
-           }
-           this.HJ.notifyObservers(this), this.HJ.clear(), this.metadata = null, super.dispose()
-         }
-         serialize() {
-           let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (!this.name && !VV) return null;
-           const XV = bV.b.Serialize(this);
-           return bV.b.AppendSerializedAnimations(this, XV), XV
+             yU(RU)
+           };
+         qU();
+         const RU = new ResizeObserver(qU);
+         RU.observe(UU);
+         for (const UU of oU) RU.observe(UU);
+         return window.addEventListener("resize", qU), () => {
+           RU.disconnect(), window.removeEventListener("resize", qU)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L372-L387` → after: `L580-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L580-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L580-L594) · [Before (L372-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L372-L387)

```diff
-         static WhenAllReady(VV, XV) {
-           let PV = VV.length;
-           if (0 !== PV)
-             for (let tV = 0; tV < VV.length; tV++) {
-               const pV = VV[tV];
-               if (pV.isReady()) 0 === --PV && XV();
-               else {
-                 const VV = pV.onLoadObservable;
-                 VV ? VV.addOnce((() => {
-                   0 === --PV && XV()
-                 })) : 0 === --PV && XV()
-               }
-             } else XV()
-         }
-         static _IsScene(VV) {
-           return "Scene" === VV.getClassName()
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

#### 16. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L389-L711` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L596) · [Before (L389-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L389-L711)

```diff
-       }, (() => {
-         const fV = "function" === typeof Symbol && Symbol.metadata ? Object.create(uV[Symbol.metadata] ?? null) : void 0;
-         XV = [(0, pV.K)()], PV = [(0, pV.K)()], jV = [(0, pV.K)()], cV = [(0, pV.K)()], kV = [(0, pV.K)("hasAlpha")], LV = [(0, pV.K)("getAlphaFromRGB")], TV = [(0, pV.K)()], wV = [(0, pV.K)("coordinatesIndex")], nV = [(0, pV.K)()], eV = [(0, pV.K)("coordinatesMode")], sV = [(0,  … [truncated]
-           kind: "getter",
-           name: "wrapU",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "wrapU" in VV,
-             get: VV => VV.wrapU
-           },
-           metadata: fV
-         }, null, vV), (0, tV.j)(VV, null, YV, {
-           kind: "getter",
-           name: "wrapV",
-           static: !1,
- ... (307 more removed lines; see GitHub link above)
+       };
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L713-L737` → after: `L598-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L598-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L598-L653) · [Before (L713-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L713-L737)

```diff
-     function LV(VV, XV) {
-       let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const tV = XV.width,
-         pV = XV.height;
-       if (VV instanceof Float32Array) {
-         let XV = VV.byteLength / VV.BYTES_PER_ELEMENT;
-         const PV = new Uint8Array(XV);
-         for (; --XV >= 0;) {
-           let tV = VV[XV];
-           tV < 0 ? tV = 0 : tV > 1 && (tV = 1), PV[XV] = 255 * tV
-         }
-         VV = PV
-       }
-       const fV = document.createElement("canvas");
-       fV.width = tV, fV.height = pV;
-       const IV = fV.getContext("2d");
- ... (9 more removed lines; see GitHub link above)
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
+           }), yU);
+           return () => {
+ ... (40 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L741-L754` → after: `L657-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L657-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L657-L669) · [Before (L741-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L741-L754)

```diff
-       let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const tV = VV.getInternalTexture();
-       if (!tV) return null;
-       const pV = VV._readPixelsSync(XV, PV);
-       return pV ? LV(pV, VV.getSize(), tV.invertY) : null
-     }
-     async function wV(VV) {
-       let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const tV = VV.getInternalTexture();
-       if (!tV) return null;
-       const pV = await VV.readPixels(XV, PV);
-       return pV ? LV(pV, VV.getSize(), tV.invertY) : null
+       let {
+         icon: oU,
+         text: yU
+       } = UU;
+       return (0, OU.jsxs)("div", {
+         className: "FortsStep",
+         children: [(0, OU.jsx)(HU, {
+           icon: oU,
+           className: "FortsStepBadge"
+         }), (0, OU.jsx)("span", {
+           children: yU
+         })]
+       })
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L756-L842` → after: `L671-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L671-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L671-L703) · [Before (L756-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L756-L842)

```diff
-     var nV = PV(43751),
-       eV = PV(43358);
-     let sV = (() => {
-         var VV;
-         let XV, PV, LV, sV, YV, UV, CV, lV, EV, OV, FV, KV, rV, WV = SV.b,
-           dV = [],
-           aV = [],
-           iV = [],
-           zV = [],
-           uV = [],
-           vV = [],
-           DV = [],
-           BV = [],
-           QV = [],
-           oV = [],
-           hV = [],
- ... (71 more removed lines; see GitHub link above)
+     const gU = (0, VU.memo)((function(UU) {
+       let {
+         store: oU
+       } = UU;
+       const {
+         t: yU
+       } = (0, TU.J)(), qU = (0, hU.l)(eU, oU.roundEnd), RU = Math.max(0, Math.ceil((0, pU.i)(qU.nextAt))), DU = "roundEnd" === qU.wire[0];
+       if (PU("FortsStateRoundOver", DU), !DU) return null;
+       const [, VU, kU, MU, nU, mU, , CU] = qU.wire;
+       return (0, OU.jsxs)("div", {
+         className: ZU()("FortsRoundEnd", `Result-${VU}`, kU && `Winner-${kU}`),
+         children: [(0, OU.jsx)("div", {
+           className: "FortsRibbonWrap",
+           children: (0, OU.jsx)("div", {
+             className: "FortsRibbon",
+             children: (0, OU.jsx)("span", {
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L844-L849` → after: `L705-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L705-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L705-L707) · [Before (L844-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L844-L849)

```diff
-             else if (lV && lV.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = OV, this._delayedOnError = FV;
-             else {
-               try {
-                 this._texture = EV.createTexture(this.url, SV, this._invertY, lV, gV, OV, FV, this._buffer, void 0, this._format, this._forcedExtension, TV, wV, eV, YV)
-               } catch (KV) {
-                 throw FV("error loading", KV), KV
+             }), (0, OU.jsx)("b", {
+               style: {
+                 left: MU / nU * 100 + "%"
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L851-L900` → after: `L709-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L709-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L709-L834) · [Before (L851-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L851-L900)

```diff
-               kV && (this._buffer = null)
-             }
-           }
-           updateURL(VV) {
-             let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-               PV = arguments.length > 2 ? arguments[2] : void 0,
-               tV = arguments.length > 3 ? arguments[3] : void 0;
-             this.url && (this.releaseInternalTexture(), this.xJ().markAllMaterialsAsDirty(1, (VV => VV.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = VV), this.url = VV, this._buffer = XV, this._forcedExtension = tV, this.delayLoadState = 4;
-             const pV = this._delayedOnLoad;
-             this._delayedOnLoad = () => {
-               pV ? pV() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), PV && PV()
-             }, this.delayLoad()
-           }
-           delayLoad() {
-             if (4 !== this.delayLoadState) return;
-             const VV = this.xJ();
- ... (34 more removed lines; see GitHub link above)
+             })]
+           }), (0, OU.jsx)(GU, {
+             className: "FortsRoundEndCrest Snow"
+           })]
+         }), mU.length > 0 && (0, OU.jsx)("div", {
+           className: "FortsAwards",
+           children: mU.map((UU => {
+             let [oU, qU, RU, DU] = UU;
+             return (0, OU.jsxs)("div", {
+               className: ZU()("FortsAward", `Team-${DU}`),
+               children: [(0, OU.jsx)("div", {
+                 className: "FortsAwardTitle",
+                 children: yU(zU[oU].title)
+               }), (0, OU.jsx)("div", {
+                 className: ZU()("FortsAwardName", {
+                   Long: qU.length > 14
+ ... (110 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L902-L920` → after: `L836-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L836-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L836-L930) · [Before (L902-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L902-L920)

```diff
-               default:
-                 IV.b.IdentityToRef(this._cachedReflectionTextureMatrix)
-             }
-             return PV && XV.markAllMaterialsAsDirty(1, (VV => VV.hasTexture(this))), this._cachedReflectionTextureMatrix
-           }
-           clone() {
-             const XV = {
-               noMipmap: this._noMipmap,
-               invertY: this._invertY,
-               samplingMode: this.samplingMode,
-               onLoad: void 0,
-               onError: void 0,
-               buffer: this._texture ? this._texture._buffer : void 0,
-               deleteBuffer: this._deleteBuffer,
-               format: this.textureFormat,
-               mimeType: this.mimeType,
- ... (3 more removed lines; see GitHub link above)
+             })
+           })]
+         })]
+       }, `${qU.item}${qU.endsAt}`)
+     }
+     const SU = (0, VU.forwardRef)((function(UU, oU) {
+         let {
+           item: yU
+         } = UU;
+         const {
+           t: qU
+         } = (0, TU.J)(), {
+           Icon: RU,
+           fill: DU
+         } = AU[yU && yU in AU ? yU : "crate"];
+         return (0, OU.jsxs)("div", {
+ ... (79 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L922-L935` → after: `L932-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L932-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L932-L935) · [Before (L922-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L922-L935)

```diff
-             return eV.b.Clone((() => new VV(this._texture ? this._texture.url : null, this.xJ(), XV)), this)
-           }
-           serialize() {
-             const XV = this.name;
-             VV.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
-             const PV = super.serialize(VV._SerializeInternalTextureUniqueId);
-             if (!PV) return null;
-             if (VV.SerializeBuffers || VV.ForceSerializeBuffers)
-               if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) PV.base64String = this._buffer, PV.name = PV.name.replace("data:", "");
-               else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
-               const VV = this.mimeType || "image/png";
-               PV.base64String = `data:${VV};base64,${(0,kV.g)(this._buffer)}`
-             } else(VV.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (PV.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? TV(this) : wV(this));
-             return PV.invertY = this._invertY, PV.samplingMode = this.samplingMode, PV._creationFlags = this._creationFlags, PV._useSRGBBuffer = this._useSRGBBuffer, VV._SerializeInternalTextureUniqueId && (PV.internalTextureUniqueId = this._texture?.uniqueId), PV.internalTexture … [truncated]
+           oU();
+           const qU = new ResizeObserver(oU);
+           return qU.observe(RU), UU && qU.observe(UU), () => {
+             qU.disconnect(), yU.setTopBarBottom(0)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L937-L946` → after: `L937-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L937-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L937-L959) · [Before (L937-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L937-L946)

```diff
-           getClassName() {
-             return "Texture"
-           }
-           dispose() {
-             super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
-           }
-           static Parse(XV, PV, tV) {
-             if (XV.customType) {
-               const VV = cV.e.Instantiate(XV.customType).Parse(XV, PV, tV);
-               return XV.samplingMode && VV.updateSamplingMode && VV._samplingMode && VV._samplingMode !== XV.samplingMode && VV.updateSamplingMode(XV.samplingMode), VV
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

#### 25. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L948-L958` → after: `L961-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L961-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L961-L964) · [Before (L948-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L948-L958)

```diff
-             if (XV.isCube && !XV.isRenderTarget) return VV._CubeTextureParser(XV, PV, tV);
-             const pV = void 0 !== XV.internalTextureUniqueId;
-             if (!XV.name && !XV.isRenderTarget && !pV) return null;
-             let fV;
-             if (pV) {
-               const VV = PV.QL().getLoadedTexturesCache();
-               for (const PV of VV)
-                 if (PV.uniqueId === XV.internalTextureUniqueId) {
-                   fV = PV;
-                   break
-                 }
+           }), (0, OU.jsx)("div", {
+             className: "FortsTrackLine",
+             style: {
+               left: `${mU}%`
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L960-L1024` → after: `L966-L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L966-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L966-L1110) · [Before (L960-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L960-L1024)

```diff
-             const IV = VV => {
-               if (VV && VV._texture && (VV._texture._cachedWrapU = null, VV._texture._cachedWrapV = null, VV._texture._cachedWrapR = null), XV.samplingMode) {
-                 const PV = XV.samplingMode;
-                 VV && VV.samplingMode !== PV && VV.updateSamplingMode(PV)
-               }
-               if (VV && XV.animations)
-                 for (let PV = 0; PV < XV.animations.length; PV++) {
-                   const tV = XV.animations[PV],
-                     pV = (0, gV.d)("BABYLON.Animation");
-                   pV && VV.animations.push(pV.Parse(tV))
-                 }
-               VV && VV._texture && (pV && !fV && VV._texture._setUniqueId(XV.internalTextureUniqueId), VV._texture.label = XV.internalTextureLabel)
-             };
-             return eV.b.Parse((() => {
-               let pV = !0;
-               if (XV.noMipmap && (pV = !1), XV.mirrorPlane) {
- ... (49 more removed lines; see GitHub link above)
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
+ ... (129 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1026-L1028` → after: `L1112-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1112-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L1112-L1240) · [Before (L1026-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L1026-L1028)

```diff
-                 return SV
-               }
-             }), XV, PV)
+               }, oU.frozenEndsAt)
+             }), (0, OU.jsx)("b", {
+               className: "FortsFrozenSeconds",
+               children: Math.ceil(DU)
+             })]
+           }), (0, OU.jsx)("div", {
+             className: "FortsFrozenHint",
+             children: oU.thawing ? RU("snowballFortsHud:thawing") : RU("snowballFortsHud:friendCanThawFaster")
+           })]
+         })]
+       }) : kU ? (0, OU.jsx)("div", {
+         className: "FortsSafe",
+         children: RU("snowballFortsHud:safe")
+       }) : null
+     }
+     const Uo = (0, VU.memo)((function(UU) {
+ ... (113 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1030-L1032` → after: `L1242-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1242-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L1242-L1365) · [Before (L1030-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L1030-L1032)

```diff
-           static CreateFromBase64String(XV, PV, tV, pV, fV) {
-             let IV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : VV.TRILINEAR_SAMPLINGMODE;
-             return new VV("data:" + PV, tV, pV, fV, IV, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, XV, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0 … [truncated]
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

#### 29. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1034-L1044` → after: `L1367-L1372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1367-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L1367-L1372) · [Before (L1034-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L1034-L1044)

```diff
-           static LoadFromDataString(XV, PV, tV) {
-             let pV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-               fV = arguments.length > 4 ? arguments[4] : void 0,
-               IV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-               SV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : VV.TRILINEAR_SAMPLINGMODE,
-               gV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-               jV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-               ZV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
-               cV = arguments.length > 10 ? arguments[10] : void 0,
-               bV = arguments.length > 11 ? arguments[11] : void 0;
-             return "data:" !== XV.substring(0, 5) && (XV = "data:" + XV), new VV(XV, tV, fV, IV, SV, gV, jV, PV, pV, ZV, void 0, void 0, cV, bV)
+           FU || this.spreadOnScreen(KU);
+           const eU = !FU && Math.hypot((KU.x - 50) / 100 * this.viewport.width, (KU.y - 50) / 100 * this.viewport.height) < MU;
+           if (this.showFlags(nU, mU.marker, FU, eU), (0, qo.c)(mU.marker, Math.round(100 * KU.x) / 100, Math.round(100 * KU.y) / 100), "frozenFriend" === oU) {
+             const oU = RU && !VU ? Math.hypot(RU[0] - ZU, RU[2] - hU) : 1 / 0,
+               yU = this.runThaw(nU, mU, oU <= qU, PU, pU, DU);
+             oU <= qU && (kU = Math.max(kU, yU)), this.drawRing(nU, UU, ZU, TU, hU, oU)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1046-L1231` → after: `L1374-L1468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1374-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L1374-L1468) · [Before (L1046-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L1046-L1231)

```diff
-         }, (() => {
-           const fV = "function" === typeof Symbol && Symbol.metadata ? Object.create(WV[Symbol.metadata] ?? null) : void 0;
-           XV = [(0, pV.K)()], PV = [(0, pV.K)()], LV = [(0, pV.K)()], sV = [(0, pV.K)()], YV = [(0, pV.K)()], UV = [(0, pV.K)()], CV = [(0, pV.K)()], lV = [(0, pV.K)()], EV = [(0, pV.K)()], OV = [(0, pV.K)()], FV = [(0, pV.K)()], KV = [(0, pV.K)()], rV = [(0, pV.K)()], (0, tV.j)( … [truncated]
-             kind: "getter",
-             name: "isBlocking",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "isBlocking" in VV,
-               get: VV => VV.isBlocking
-             },
-             metadata: fV
-           }, null, dV), (0, tV.j)(null, null, XV, {
-             kind: "field",
-             name: "url",
-             static: !1,
- ... (170 more removed lines; see GitHub link above)
+         }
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
+ ... (79 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1233-L1237` → after: `L1470-L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1470-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L1470-L1472) · [Before (L1233-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L1233-L1237)

```diff
-   },
-   43355: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => tV
-     });
+     const ko = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
+       Mo = UU => `${Math.max(0,(100-UU)/100*1.5).toFixed(1)}s`,
+       Zo = "FortsHudActive";
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1239-L1240` → after: `L1474-L1479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1474-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L1474-L1479) · [Before (L1239-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L1239-L1240)

```diff
-       constructor(VV, XV) {
-         this.width = VV, this.height = XV
+       constructor(UU, oU, yU) {
+         this.api = UU, this.localPlayerId = oU, this.store = yU, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = UU => {
+           this.element = UU, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
+         }, this.bindFrost = UU => {
+           this.frostElement = UU
+         }, document.body.classList.add(Zo)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1242-L1243` → after: `L1481-L1495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1481-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L1481-L1495) · [Before (L1242-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L1242-L1243)

```diff
-       toString() {
-         return `{W: ${this.width}, H: ${this.height}}`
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

#### 34. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1245-L1246` → after: `L1497-L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1497-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L1497-L1500) · [Before (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L1245-L1246)

```diff
-       getClassName() {
-         return "Size"
+       hit(UU) {
+         let [, oU, yU, qU] = UU;
+         if (this.flash("Chip", 250), oU) return this.flash("Hit", 450), void this.showTargetFrost(qU, qU);
+         this.api.playSound(this.localPlayerId, "exp_collect", .7, .9 + .3 * yU), this.showTargetFrost(yU, qU)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1248-L1250` → after: `L1502-L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1502-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L1502-L1509) · [Before (L1248-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L1248-L1250)

```diff
-       getHashCode() {
-         let VV = 0 | this.width;
-         return VV = 397 * VV ^ this.height, VV
+       showTargetFrost(UU, oU) {
+         const yU = this.frostElement;
+         yU && (yU.replaceChildren(...Array.from({
+           length: oU
+         }, ((oU, yU) => {
+           const qU = document.createElement("span");
+           return qU.className = yU < UU ? "Filled" : "", qU
+         }))), yU.classList.toggle("Full", UU >= oU), this.flash("ShowFrost", 1200))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1252-L1253` → after: `L1511-L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1511-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L1511-L1520) · [Before (L1252-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L1252-L1253)

```diff
-       oB(VV) {
-         this.width = VV.width, this.height = VV.height
+       tapped() {
+         const {
+           reloadEndsAt: UU,
+           frozenEndsAt: oU
+         } = this.store.self, yU = performance.now();
+         UU <= yU || oU > yU || "round" !== this.store.round.wire[0] || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
+       }
+       dispose() {
+         for (const UU of this.timers.values()) window.clearTimeout(UU);
+         document.body.classList.remove(Zo), this.element = null
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1255-L1256` → after: `L1522-L1526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1522-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L1522-L1526) · [Before (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L1255-L1256)

```diff
-       IPV(VV, XV) {
-         return this.width = VV, this.height = XV, this
+       flash(UU, oU) {
+         const yU = this.element;
+         yU && (yU.classList.remove(UU), yU.offsetWidth, yU.classList.add(UU), window.clearTimeout(this.timers.get(UU)), this.timers.set(UU, window.setTimeout((() => {
+           yU.classList.remove(UU)
+         }), oU)))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1258-L1259` → after: `L1528-L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1528-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L1528-L1545) · [Before (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L1258-L1259)

```diff
-       set(VV, XV) {
-         return this.IPV(VV, XV)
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
+ ... (2 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1261-L1262` → after: `L1547-L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1547-L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L1547-L1559) · [Before (L1261-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L1261-L1262)

```diff
-       multiplyByFloats(VV, XV) {
-         return new tV(this.width * VV, this.height * XV)
+       onAfterRender(UU, oU) {
+         var yU;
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
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1264-L1265` → after: `L1561-L1563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1561-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L1561-L1563) · [Before (L1264-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L1264-L1265)

```diff
-       clone() {
-         return new tV(this.width, this.height)
+       dispose() {
+         var UU;
+         null === (UU = this.system) || void 0 === UU || UU.dispose(), this.system = null
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1267-L1268` → after: `L1565-L1567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1565-L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L1565-L1567) · [Before (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L1267-L1268)

```diff
-       equals(VV) {
-         return !!VV && (this.width === VV.width && this.height === VV.height)
+       perS() {
+         const UU = this.store.round.wire;
+         return "round" !== UU[0] ? 0 : "blizzard" === UU[5] || "suddenDeath" === UU[5] ? this.tier.heavy : this.tier.light
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1270-L1271` → after: `L1569-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1569-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L1569-L1600) · [Before (L1270-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L1270-L1271)

```diff
-       get surface() {
-         return this.width * this.height
+       create(UU) {
+         return this.system = UU.createParticles({
+           texture: "square_particle",
+           capacity: Math.ceil(this.tier.heavy * po[1]),
+           minLifeTime: po[0] / Co,
+           maxLifeTime: po[1] / Co,
+           minEmitPower: 2 * Co,
+           maxEmitPower: 2 * Co * 1.3,
+           minSize: .07,
+           maxSize: .15,
+           emitRate: 0,
+           gravity: [0, 0, 0],
+           dir1: [-.35, -1, -.35],
+           dir2: [mo, -1, mo],
+           colorGradients: [{
+             timeFraction: 0,
+ ... (16 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1273-L1274` → after: `L1602-L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1602-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L1602-L1605) · [Before (L1273-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L1273-L1274)

```diff
-       static Zero() {
-         return new tV(0, 0)
+     }
+     class eo {
+       constructor(UU) {
+         this.api = UU, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1276-L1277` → after: `L1607-L1623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1607-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L1607-L1623) · [Before (L1276-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L1276-L1277)

```diff
-       add(VV) {
-         return new tV(this.width + VV.width, this.height + VV.height)
+       add(UU, oU, yU) {
+         const qU = document.createElement("div");
+         qU.className = yU ? "FortsSplat Froze" : "FortsSplat", qU.hidden = !0;
+         for (let RU = 0; RU < 8; RU++) {
+           const UU = document.createElement("i");
+           UU.style.rotate = 45 * RU + "deg", qU.append(UU)
+         }
+         if (yU) {
+           const UU = document.createElement("b");
+           UU.textContent = "FROZEN!", qU.append(UU)
+         }
+         this.root.append(qU), this.splats.push({
+           element: qU,
+           victimId: UU,
+           feet: oU,
+           until: performance.now() + (yU ? 800 : 450)
+ ... (1 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1279-L1280` → after: `L1625-L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1625-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L1625-L1635) · [Before (L1279-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L1279-L1280)

```diff
-       subtract(VV) {
-         return new tV(this.width - VV.width, this.height - VV.height)
+       frame(UU) {
+         if (0 === this.splats.length) return;
+         const oU = performance.now();
+         this.splats = this.splats.filter((yU => {
+           var qU;
+           if (oU >= yU.until) return yU.element.remove(), !1;
+           const RU = null !== (qU = this.api.getPositionView(yU.victimId)) && void 0 !== qU ? qU : yU.feet;
+           this.target[0] = RU[0], this.target[1] = RU[1] + 1.1, this.target[2] = RU[2];
+           const DU = UU.projectWorldPosToViewport(this.target);
+           return (0, qo.d)(yU.element, !DU), DU && (0, qo.c)(yU.element, DU.x, DU.y), !0
+         }))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1282-L1283` → after: `L1637-L1638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1637-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L1637-L1638) · [Before (L1282-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L1282-L1283)

```diff
-       scale(VV) {
-         return new tV(this.width * VV, this.height * VV)
+       dispose() {
+         this.root.remove(), this.splats = []
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1285-L1288` → after: `L1640-L1704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R1640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L1640-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/307.js#L1640-L1704) · [Before (L1285-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/307.js#L1285-L1288)

```diff
-       static Lerp(VV, XV, PV) {
-         const pV = VV.width + (XV.width - VV.width) * PV,
-           fV = VV.height + (XV.height - VV.height) * PV;
-         return new tV(pV, fV)
+     }
+     const so = function(UU, oU, yU, qU) {
+       let {
+         localPlayerId: RU
+       } = qU;
+       const DU = new aU;
+       let MU = null,
+         ZU = null,
+         nU = null;
+       const TU = new Fo(DU);
+       let hU = null,
+         PU = null;
+       return {
+         onCreate: UU => {
+           hU = UU, MU = new no(UU, RU, DU), ZU = new Vo(UU, RU, DU), nU = new eo(UU), PU = (0, kU.T)((0, VU.createElement)(XU, {
+             store: DU,
+ ... (49 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/308.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/308.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L4)

```diff
-   43565: (VV, XV, PV) => {
+   42911: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L6-L7)

```diff
-       d: () => IV,
-       h: () => SV
+       c: () => ZU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L9-L12` → after: `L8-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L8-L40) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L9-L12)

```diff
-     var tV = PV(41666),
-       pV = PV(43358),
-       fV = PV(43544),
-       IV = {};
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
+ ... (17 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L14-L15` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L42-L43) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L14-L15)

```diff
-       constructor(VV) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = VV, this.checkInputs = () => {}
+       constructor() {
+         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L17-L19` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L45-L46) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L17-L19)

```diff
-       add(VV) {
-         const XV = VV.getSimpleName();
-         this.attached[XV] ? tV.d.Warn("camera input of type " + XV + " already exists on camera") : (this.attached[XV] = VV, VV.camera = this.camera, VV.checkInputs && (this.checkInputs = this._addCheckInputs(VV.checkInputs.bind(VV))), this.attachedToElement && VV.attachControl(t … [truncated]
+       get working() {
+         return !this.failed
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L21-L24` → after: `L48-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L48-L52) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L21-L24)

```diff
-       remove(VV) {
-         for (const XV in this.attached) {
-           const PV = this.attached[XV];
-           if (PV === VV) return PV.detachControl(), PV.camera = null, delete this.attached[XV], void this.rebuildInputCheck()
+       static get supported() {
+         try {
+           return "undefined" !== typeof indexedDB
+         } catch {
+           return !1
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L27-L30` → after: `L55-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L55-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L55-L158) · [Before (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L27-L30)

```diff
-       removeByType(VV) {
-         for (const XV in this.attached) {
-           const PV = this.attached[XV];
-           PV.getClassName() === VV && (PV.detachControl(), PV.camera = null, delete this.attached[XV], this.rebuildInputCheck())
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
+         this.write(["videoHeaders", "videoChunks"], (yU => {
+ ... (88 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L33-L36` → after: `L161-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L161-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L161-L210) · [Before (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L33-L36)

```diff
-       _addCheckInputs(VV) {
-         const XV = this.checkInputs;
-         return () => {
-           XV(), VV()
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
+         for (const RU of oU.domTailChunks) yU.objectStore("domTail").delete(MU(qU, RU));
+ ... (34 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L39-L40` → after: `L213-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L213-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L213-L247) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L39-L40)

```diff
-       attachInput(VV) {
-         this.attachedToElement && VV.attachControl(this.noPreventDefault)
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
+             })), UU.oldVersion < 2 && oU.createObjectStore("videoProgress", {
+ ... (19 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L42-L46` → after: `L249-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L249-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L249-L292) · [Before (L42-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L42-L46)

```diff
-       attachElement() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           VV = !fV.e.ForceAttachControlToAlwaysPreventDefault && VV, this.attachedToElement = !0, this.noPreventDefault = VV;
-           for (const XV in this.attached) this.attached[XV].attachControl(VV)
+     }
+   },
+   42888: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => MU,
+       h: () => DU,
+       j: () => kU
+     });
+     var qU = yU(42875);
+     const RU = new TextEncoder;
+ 
+     function DU(UU, oU) {
+       return new Blob([RU.encode(`${JSON.stringify(UU)}\n`), oU], {
+         type: "text/plain"
+       })
+     }
+ ... (28 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L49-L52` → after: `L296-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L296-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L296-L303) · [Before (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L49-L52)

```diff
-       detachElement() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const XV in this.attached) this.attached[XV].detachControl(), VV && (this.attached[XV].camera = null);
-         this.attachedToElement = !1
+       beacon(UU, oU, yU, qU) {
+         if (this.goesDirect(oU, yU)) return null;
+         const RU = DU({
+           token: this.token,
+           contentType: yU,
+           target: UU
+         }, oU);
+         return qU.sendUploadBeacon(this.relay.url, RU, RU.size)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L54-L59` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L305-L306) · [Before (L54-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L54-L59)

```diff
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const VV in this.attached) {
-           const XV = this.attached[VV];
-           XV.checkInputs && (this.checkInputs = this._addCheckInputs(XV.checkInputs.bind(XV)))
-         }
+       goesDirect(UU, oU) {
+         return this.refused || this.nowMs() < this.skipUntilMs || UU.byteLength > this.relay.maxBytes || "video/mp4" === oU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L61-L62` → after: `L308-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L308-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L308-L315) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L61-L62)

```diff
-       clear() {
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+     }
+ 
+     function kU(UU) {
+       return void 0 === (null === UU || void 0 === UU ? void 0 : UU.relay) ? null : new VU(UU.token, UU.relay)
+     }
+     class MU {
+       constructor() {
+         this.relays = new Map
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L64-L92` → after: `L317-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L317-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L317-L319) · [Before (L64-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L64-L92)

```diff
-       serialize(VV) {
-         const XV = {};
-         for (const PV in this.attached) {
-           const VV = this.attached[PV],
-             tV = pV.b.Serialize(VV);
-           XV[VV.getClassName()] = tV
-         }
-         VV.inputsmgr = XV
-       }
-       parse(VV) {
-         const XV = VV.inputsmgr;
-         if (XV) {
-           this.clear();
-           for (const VV in XV) {
-             const PV = IV[VV];
-             if (PV) {
- ... (13 more removed lines; see GitHub link above)
+       for (UU) {
+         let oU = this.relays.get(UU.recordingId);
+         return void 0 === oU && (oU = kU(UU.partJoiner), this.relays.set(UU.recordingId, oU)), oU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L96` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L323) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L96)

```diff
-   44238: (VV, XV, PV) => {
+   42899: (UU, oU, yU) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L98` → after: `L325-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L325-L327) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L98)

```diff
-       d: () => sV
+       b: () => pU,
+       e: () => PU,
+       i: () => MU
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L100-L436` → after: `L329-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L329-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L329-L332) · [Before (L100-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L100-L436)

```diff
-     var tV = PV(43335),
-       pV = PV(43343),
-       fV = PV(43232),
-       IV = PV(39969),
-       SV = PV(43328),
-       gV = PV(43789),
-       jV = PV(40011),
-       ZV = PV(39997),
-       cV = PV(43358),
-       bV = PV(43171),
-       kV = PV(41666),
-       LV = PV(43377),
-       TV = PV(40790),
-       wV = PV(43426);
-     var nV = PV(43238);
-     let eV = !1;
- ... (321 more removed lines; see GitHub link above)
+     var qU = yU(42875),
+       RU = yU(1460),
+       DU = yU(42894);
+     const VU = 1024;
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L438-L441` → after: `L334-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L334-L335) · [Before (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L438-L441)

```diff
-     function UV(VV, XV, PV) {
-       let tV = "";
-       for (const pV of VV) tV += pV;
-       return new sV(tV, XV, null, PV, VV)
+     function kU(UU) {
+       return 6e4 + Math.ceil(UU / 16384 * 1e3)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L444-L450` → after: `L338-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L338-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L338-L347) · [Before (L444-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L444-L450)

```diff
-     function CV(VV, XV) {
-       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-         tV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-       const pV = XV.useDelayedTextureLoading;
-       XV.useDelayedTextureLoading = !1;
-       const fV = new sV(VV, XV, null, !1, null, null, null, void 0, !0, PV, tV);
-       return XV.useDelayedTextureLoading = pV, fV
+     function MU(UU, oU, yU) {
+       const RU = new FormData;
+       let DU = oU.byteLength + VU;
+       for (const [VU, kU] of Object.entries(UU.fields)) RU.append(VU, kU), DU += (0, qU.f)(VU) + (0, qU.f)(kU);
+       return RU.append("file", new Blob([oU], {
+         type: yU
+       })), {
+         form: RU,
+         byteLength: DU
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L454-L464` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L351) · [Before (L454-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L454-L464)

```diff
-       const tV = cV.b.Parse((() => {
-         let tV = !1;
-         return VV.prefiltered && (tV = VV.prefiltered), new sV(PV + (VV.url ?? VV.name), XV, VV.extensions, !1, VV.files || null, null, null, void 0, tV, VV.forcedExtension)
-       }), VV, XV);
-       if (VV.boundingBoxPosition && (tV.boundingBoxPosition = IV.o.FromArray(VV.boundingBoxPosition)), VV.boundingBoxSize && (tV.boundingBoxSize = IV.o.FromArray(VV.boundingBoxSize)), VV.animations)
-         for (let pV = 0; pV < VV.animations.length; pV++) {
-           const XV = VV.animations[pV],
-             PV = (0, jV.d)("BABYLON.Animation");
-           PV && tV.animations.push(PV.Parse(XV))
-         }
-       return tV
+       return new DU.e(`Segment ${UU} failed with ${oU}${null===yU?"":` (${yU})`}`, oU, yU)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L466-L514` → after: `L353-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L353-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L353-L439) · [Before (L466-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L466-L514)

```diff
-     YV || (YV = !0, sV.CreateFromImages = UV, sV.CreateFromPrefilteredData = CV, sV.Parse = lV, gV.g._CubeTextureParser = lV, (0, jV.g)("BABYLON.CubeTexture", sV))
-   },
-   44273: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => jV
-     });
-     var tV = PV(41666),
-       pV = PV(43789),
-       fV = PV(43274),
-       IV = PV(43178),
-       SV = PV(43171);
-     let gV = !1;
-     class jV extends pV.g {
-       constructor(VV, XV, PV) {
-         let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           jV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
- ... (33 more removed lines; see GitHub link above)
+ 
+     function nU(UU) {
+       if (UU < 200 || UU > 299) throw ZU("POST", UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
+     }
+ 
+     function TU(UU, oU) {
+       if ((UU < 200 || UU > 299) && (!oU || 412 !== UU)) throw ZU("PUT", UU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     }
+     async function hU(UU) {
+       var oU, yU;
+       if (UU.ok) return null;
+       let qU;
+       try {
+         qU = await UU.text()
+       } catch (RU) {
+         return console.warn("Session replay couldn't read storage's error answer", RU), null
+ ... (71 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L516-L517` → after: `L441-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L441-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L441-L447) · [Before (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L516-L517)

```diff
-       get canRescale() {
-         return !0
+     }
+     class pU {
+       async requestPutUrl(UU) {
+         return {
+           uploadUrl: "",
+           ifNoneMatch: !1
+         }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L519-L520` → after: `L449-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L449-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L449-L458) · [Before (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L519-L520)

```diff
-       _recreate(VV) {
-         this._canvas.width = VV.width, this._canvas.height = VV.height, this.releaseInternalTexture(), this._texture = this._getEngine().createDynamicTexture(VV.width, VV.height, this._generateMipMaps, this.samplingMode)
+       async requestPostTargets(UU) {
+         return {
+           targets: Array.from({
+             length: UU.parts.count
+           }, (() => ({
+             url: "",
+             fields: {}
+           }))),
+           expiresInSecs: 900
+         }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L522-L524` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L460-L461) · [Before (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L522-L524)

```diff
-       scale(VV) {
-         const XV = this.getSize();
-         XV.width *= VV, XV.height *= VV, this._recreate(XV)
+       put() {
+         return Promise.resolve()
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L526-L528` → after: `L463-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L463-L464) · [Before (L526-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L526-L528)

```diff
-       scaleTo(VV, XV) {
-         const PV = this.getSize();
-         PV.width = VV, PV.height = XV, this._recreate(PV)
+       post() {
+         return Promise.resolve()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L530-L531` → after: `L466-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L466-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L466-L549) · [Before (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L530-L531)

```diff
-       getContext() {
-         return this._context
+     }
+   },
+   42853: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU
+     });
+     var qU = yU(38577),
+       RU = yU.n(qU);
+ 
+     function DU() {
+       return RU()('(()=>{var UU={11:(UU,oU,yU)=>{function qU(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function RU(UU){return UU instanceof Uint8Array&&(!qU()||!Buffer.isBuffer(UU))}function DU(UU){return UU  … [truncated]
+     }
+     class VU {
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = UU, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+ ... (68 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L533-L535` → after: `L551-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L551-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L551-L563) · [Before (L533-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L533-L535)

```diff
-       clear(VV) {
-         const XV = this.getSize();
-         VV && (this._context.fillStyle = VV), this._context.clearRect(0, 0, XV.width, XV.height)
+     }
+   },
+   42840: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => RU
+     });
+     var qU = yU(42847);
+ 
+     function RU(UU) {
+       const oU = (new TextEncoder).encode(UU);
+       return {
+         bytes: (0, qU.e)(oU),
+         inflatedBytes: oU.byteLength
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L537-L540` → after: `L565-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L565-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L565-L590) · [Before (L537-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L537-L540)

```diff
-       update(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this._texture && this._getEngine().updateDynamicTexture(this._texture, this._canvas, void 0 === VV || VV, XV, this._format || void 0, void 0, PV)
+     }
+   },
+   42860: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => DU
+     });
+     const qU = 20;
+     let RU = Date.now() - performance.now();
+ 
+     function DU() {
+       const UU = performance.now(),
+         oU = Date.now();
+       return Math.abs(oU - (UU + RU)) > qU && (RU = oU - UU), UU + RU
+     }
+   },
+   42865: (UU, oU, yU) => {
+ ... (10 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L542-L551` → after: `L592-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L592-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L592-L624) · [Before (L542-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L542-L551)

```diff
-       drawText(VV, XV, PV, tV, pV, fV, IV) {
-         let SV = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7];
-         const gV = this.getSize();
-         if (fV && (this._context.fillStyle = fV, this._context.fillRect(0, 0, gV.width, gV.height)), this._context.font = tV, null === XV || void 0 === XV) {
-           const PV = this._context.measureText(VV);
-           XV = (gV.width - PV.width) / 2
-         }
-         if (null === PV || void 0 === PV) {
-           const VV = parseInt(tV.replace(/\D/g, ""));
-           PV = gV.height / 2 + VV / 3.65
+     }
+   },
+   42875: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => qU,
+       d: () => DU,
+       f: () => RU
+     });
+     const qU = 32768;
+ 
+     function RU(UU) {
+       return (new TextEncoder).encode(UU).byteLength
+     }
+     const DU = new class {
+       constructor() {
+         this.inFlightBytes = 0, this.inFlightLabels = new Map
+ ... (17 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L553` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L626) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L553)

```diff
-         this._context.fillStyle = pV || "", this._context.fillText(VV, XV, PV), SV && this.update(IV)
+         return RU(), DU
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L555-L556` → after: `L628-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L628-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L628-L630) · [Before (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L555-L556)

```diff
-       dispose() {
-         super.dispose(), this._ownCanvas && this._canvas?.remove?.(), this._canvas = null, this._context = null
+       isInFlight(UU) {
+         var oU;
+         return (null !== (oU = this.inFlightLabels.get(UU)) && void 0 !== oU ? oU : 0) > 0
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L558-L563` → after: `L632-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L632-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L632-L636) · [Before (L558-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L558-L563)

```diff
-       clone() {
-         const VV = this.xJ();
-         if (!VV) return this;
-         const XV = this.getSize(),
-           PV = new jV(this.name, XV, VV, this._generateMipMaps);
-         return PV.hasAlpha = this.hasAlpha, PV.level = this.level, PV.wrapU = this.wrapU, PV.wrapV = this.wrapV, PV
+       sendBeacon(UU, oU) {
+         const yU = RU(oU);
+         return !(this.inFlightBytes + yU > 57344) && this.beaconSent(navigator.sendBeacon(UU, new Blob([oU], {
+           type: "text/plain"
+         })), yU)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L565-L569` → after: `L638-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L638-L639) · [Before (L565-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L565-L569)

```diff
-       serialize() {
-         const VV = this.xJ();
-         VV && !VV.isReady() && tV.d.Warn("The scene must be ready before serializing the dynamic texture");
-         const XV = super.serialize();
-         return jV._IsCanvasElement(this._canvas) && (XV.base64String = this._canvas.toDataURL()), XV.invertY = this._invertY, XV.samplingMode = this.samplingMode, XV
+       sendUploadBeacon(UU, oU, yU) {
+         return !(this.inFlightBytes + yU > 40960) && this.beaconSent(navigator.sendBeacon(UU, oU), yU)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L571-L572` → after: `L641-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L641-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L641-L643) · [Before (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L571-L572)

```diff
-       static _IsCanvasElement(VV) {
-         return void 0 !== VV.toDataURL
+       countLabel(UU, oU) {
+         var yU;
+         void 0 !== UU && this.inFlightLabels.set(UU, (null !== (yU = this.inFlightLabels.get(UU)) && void 0 !== yU ? yU : 0) + oU)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L574-L575` → after: `L645-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L645-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L645-L648) · [Before (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L574-L575)

```diff
-       _rebuild() {
-         this.update()
+       beaconSent(UU, oU) {
+         return UU && (this.inFlightBytes += oU, setTimeout((() => {
+           this.inFlightBytes -= oU
+         }), 1e4)), UU
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L579` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L652) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L579)

```diff
-   44247: (VV, XV, PV) => {
+   42877: (UU, oU, yU) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L581` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L654) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L581)

```diff
-       b: () => pV
+       d: () => VU
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L583-L604` → after: `L656-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L656-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L656-L676) · [Before (L583-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L583-L604)

```diff
-     var tV = PV(43789);
-     class pV extends tV.g {
-       get depth() {
-         return this._depth
-       }
-       constructor(VV, XV, PV, pV, fV, IV) {
-         let SV = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-           gV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-           jV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : tV.g.TRILINEAR_SAMPLINGMODE,
-           ZV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
-           cV = arguments.length > 10 ? arguments[10] : void 0,
-           bV = arguments.length > 11 ? arguments[11] : void 0;
-         super(null, IV, !SV, gV), this.format = fV, this._texture = IV.QL().createRawTexture2DArray(VV, XV, PV, pV, fV, SV, gV, jV, null, ZV, cV ?? 0, bV), this._depth = pV, this.is2DArray = !0
-       }
-       update(VV) {
-         this.updateMipLevel(VV, 0)
- ... (6 more removed lines; see GitHub link above)
+     var qU = yU(42875),
+       RU = yU(1460);
+     const DU = 6e4;
+     async function VU(UU, oU) {
+       const yU = JSON.stringify(oU);
+       try {
+         const oU = await qU.d.fetch(UU, {
+           method: "POST",
+           headers: {
+             "Content-Type": "text/plain"
+           },
+           body: yU,
+           signal: (0, RU.y)(DU)
+         }, (0, qU.f)(yU));
+         return await async function(UU) {
+           if (!UU.ok) return 413 === UU.status ? "refused" : "retryLater";
+ ... (5 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L608` → after: `L680-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L680-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L680-L754) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L608)

```diff
-   44245: (VV, XV, PV) => {
+   42881: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => kU,
+       e: () => MU
+     });
+     var qU = yU(42875);
+     const RU = 16384,
+       DU = 100,
+       VU = (0, qU.f)(',"domSegments":[]');
+ 
+     function kU(UU, oU) {
+       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : RU;
+       const {
+         domSegments: kU,
+         ...MU
+       } = UU.manifest, ZU = () => ({
+ ... (59 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L610` → after: `L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L756) · [Before (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L610)

```diff
-       e: () => tV.c
+       e: () => qU
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L612-L613` → after: `L758-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L758-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L758-L763) · [Before (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L612-L613)

```diff
-     var tV = PV(43675);
-     (0, tV.d)()
+     class qU extends Error {
+       constructor(UU, oU) {
+         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         super(UU), this.status = oU, this.storageCode = yU
+       }
+     }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L615` → after: `L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L765) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L615)

```diff
-   43428: (VV, XV, PV) => {
+   42868: (UU, oU, yU) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L617` → after: `L767-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L767-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L767-L772) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L617)

```diff
-       c: () => tV.f
+       e: () => kU,
+       h: () => MU,
+       k: () => RU,
+       o: () => DU,
+       q: () => qU,
+       t: () => VU
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L619-L620` → after: `L774-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L774-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/308.js#L774-L785) · [Before (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/308.js#L619-L620)

```diff
-     var tV = PV(43431);
-     (0, tV.d)()
+     const qU = "/index/replay/segment-upload-url",
+       RU = "/index/replay/manifest";
+     const DU = 65536;
+ 
+     function VU(UU) {
+       return {
+         count: Math.ceil(UU.segmentDurationMs / UU.partDurationMs) + 1,
+         maxBytes: Math.ceil(1.5 * UU.bitrate / 8 * (UU.partDurationMs / 1e3)) + 32768
+       }
+     }
+     const kU = 24576,
+       MU = (Math.ceil(kU / 3), 432e5)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/309.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/309.js` (80 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L4)

```diff
-   43537: (VV, XV, PV) => {
+   42928: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L6)

```diff
-       b: () => FV
+       b: () => KZ,
+       d: () => XP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L8-L15` → after: `L9-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L9-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L9-L143) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L8-L15)

```diff
-     var tV = PV(43335),
-       pV = PV(43343),
-       fV = PV(39969),
-       IV = PV(43542),
-       SV = PV(43565),
-       gV = PV(43512),
-       jV = PV(43439);
-     let ZV = (() => {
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
+ ... (119 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L17-L51` → after: `L145-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L145-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L145-L828) · [Before (L17-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L17-L51)

```diff
-       let XV, PV, IV, SV, ZV, cV, bV, kV, LV, TV, wV, nV = [],
-         eV = [],
-         sV = [],
-         YV = [],
-         UV = [],
-         CV = [],
-         lV = [],
-         EV = [],
-         OV = [],
-         FV = [],
-         KV = [],
-         rV = [],
-         WV = [],
-         dV = [],
-         aV = [],
-         iV = [],
- ... (19 more removed lines; see GitHub link above)
+       const yU = [];
+       return null !== (oU = JSON.stringify(UU, (function(UU, oU) {
+         if ("bigint" == typeof oU) return oU.toString();
+         if ("function" != typeof oU && "symbol" != typeof oU) {
+           if (oU instanceof Error) return {
+             name: oU.name,
+             message: oU.message,
+             stack: oU.stack
+           };
+           if (oU && "object" == typeof oU) {
+             for (; yU.length > 0 && yU[yU.length - 1] !== this;) yU.pop();
+             if (yU.includes(oU)) return "[Circular]";
+             yU.push(oU)
+           }
+           return oU
+         }
+ ... (668 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L53-L55` → after: `L830-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L830-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L830-L842) · [Before (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L53-L55)

```diff
-               } else if (-1 !== this.keysUp.indexOf(PV.keyCode) || -1 !== this.keysDown.indexOf(PV.keyCode) || -1 !== this.keysLeft.indexOf(PV.keyCode) || -1 !== this.keysRight.indexOf(PV.keyCode) || -1 !== this.keysUpward.indexOf(PV.keyCode) || -1 !== this.keysDownward.indexOf(P … [truncated]
-               const XV = this._keys.indexOf(PV.keyCode);
-               XV >= 0 && this._keys.splice(XV, 1), VV || PV.preventDefault()
+               }, qU > 4 || qU > 0 && -1 !== MU.indexOf(UU)) return yU.coerceFallback(nU);
+             const PU = "object" == typeof UU && null !== UU || "function" == typeof UU;
+             if (0 === qU && RU >= 50 || PU && kU.has(UU)) return;
+             PU && kU.add(UU), 0 === qU && RU++;
+             const pU = yU.getAggregateErrors(UU);
+             let mU, CU;
+             VU || (VU = !!pU);
+             try {
+               if (mU = yU.applyCoercers(UU, nU), !mU) throw ZU
+             } catch (UU) {
+               if (UU === ZU) return void(0 === qU && RU--);
+               if (!VU) throw UU;
+               mU = yU.coerceFallback(nU)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L57` → after: `L844-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L844-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L844-L1080) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L57)

```diff
-           })))
+             if (!pU || RU >= 50) return mU;
+             try {
+               CU = pU.length
+             } catch (UU) {
+               return mU
+             }
+             if (!Number.isInteger(CU) || 0 > CU || CU > 4294967295) return mU;
+             const wU = [];
+             for (let VU = 0; 50 > RU && 1e3 > DU && CU > VU; VU++) {
+               let qU;
+               DU++;
+               try {
+                 qU = nU.next(pU[VU])
+               } catch (UU) {
+                 RU++, qU = yU.coerceFallback(TU(oU + 1))
+               }
+ ... (221 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L59-L60` → after: `L1082-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L1082-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L1082-L1087) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L59-L60)

```diff
-         detachControl() {
-           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         _buildLocationStack(UU) {
+           var oU, yU;
+           const qU = UU,
+             RU = null !== (oU = qU.lineno) && void 0 !== oU ? oU : 0,
+             DU = null !== (yU = qU.colno) && void 0 !== yU ? yU : 0;
+           if (Jy(qU.filename) && 0 !== qU.filename.length && 0 !== RU) return `Error\n    at ${qU.filename}:${RU}:${DU}`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L62-L71` → after: `L1089-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L1089-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L1089-L1167) · [Before (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L62-L71)

```diff
-         checkInputs() {
-           if (this._onKeyboardObserver) {
-             const VV = this.camera,
-               XV = VV.movement.input,
-               PV = XV.getEntry("keyboard", "translate"),
-               tV = XV.getEntry("keyboard", "rotate"),
-               pV = tV?.sensitivity ?? 1,
-               IV = VV._localDirection.IPV(0, 0, 0);
-             for (let fV = 0; fV < this._keys.length; fV++) {
-               const XV = this._keys[fV]; - 1 !== this.keysLeft.indexOf(XV) ? IV.x -= 1 : -1 !== this.keysUp.indexOf(XV) ? IV.z += 1 : -1 !== this.keysRight.indexOf(XV) ? IV.x += 1 : -1 !== this.keysDown.indexOf(XV) ? IV.z -= 1 : -1 !== this.keysUpward.indexOf(XV) ? IV.y += 1 : -1 … [truncated]
+       };
+     const fR = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
+     var UD = class {
+       match(UU) {
+         return "string" == typeof UU
+       }
+       coerce(UU, oU) {
+         var yU;
+         const [qU, RU] = this.getInfos(UU);
+         return {
+           type: null != qU ? qU : "Error",
+           value: null != RU ? RU : UU,
+           stack: null === (yU = oU.syntheticException) || void 0 === yU ? void 0 : yU.stack,
+           synthetic: !0
+         }
+       }
+ ... (63 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L73-L75` → after: `L1169-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L1169-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L1169-L1279) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L73-L75)

```diff
-             if (PV && (0 !== IV.x || 0 !== IV.y || 0 !== IV.z)) {
-               const XV = VV._computeLocalCameraSpeed() * (PV.sensitivity ?? 1);
-               IV.normalize().scaleInPlace(XV), VV.xJ().useRightHandedSystem && (IV.z *= -1), VV.getViewMatrix().invertToRef(VV._cameraTransformMatrix), fV.o.TransformNormalToRef(IV, VV._cameraTransformMatrix, VV._transformedDirection), VV.cameraDirection.addInPlace(VV._transforme … [truncated]
+         }
+         getObjectClassName(UU) {
+           try {
+             const oU = Object.getPrototypeOf(UU);
+             return oU ? oU.constructor.name : void 0
+           } catch (UU) {
+             return
+           }
+         }
+       },
+       RD = class {
+         match(UU) {
+           return gy(UU)
+         }
+         coerce(UU, oU) {
+           var yU;
+ ... (95 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L79-L80` → after: `L1515-L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L1515-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L1515-L1647) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L79-L80)

```diff
-         getClassName() {
-           return "FreeCameraKeyboardMoveInput"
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
+ ... (117 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L82-L83` → after: `L1649-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR1649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L1649-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L1649-L1666) · [Before (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L82-L83)

```diff
-         _onLostFocus() {
-           this._keys.length = 0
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

#### 12. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L85-L86` → after: `L1668-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L1668-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L1668-L1669) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L85-L86)

```diff
-         getSimpleName() {
-           return "keyboard"
+         return {
+           doubleValue: UU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L88-L90` → after: `L1671-L1693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR1671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L1671-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L1671-L1693) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L88-L90)

```diff
-         _getLocalRotation() {
-           const VV = this.camera._calculateHandednessMultiplier();
-           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * VV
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

#### 14. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L92-L103` → after: `L1695-L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L1695-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L1695-L1703) · [Before (L92-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L92-L103)

```diff
-       }, (() => {
-         const fV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         XV = [(0, pV.K)()], PV = [(0, pV.K)()], IV = [(0, pV.K)()], SV = [(0, pV.K)()], ZV = [(0, pV.K)()], cV = [(0, pV.K)()], bV = [(0, pV.K)()], kV = [(0, pV.K)()], LV = [(0, pV.K)()], TV = [(0, pV.K)()], wV = [(0, pV.K)()], (0, tV.j)(null, null, XV, {
-           kind: "field",
-           name: "keysUp",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "keysUp" in VV,
-             get: VV => VV.keysUp,
-             set: (VV, XV) => {
-               VV.keysUp = XV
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

#### 15. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L105-L116` → after: `L1705-L1707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L1705-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L1705-L1707) · [Before (L105-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L105-L116)

```diff
-           },
-           metadata: fV
-         }, nV, eV), (0, tV.j)(null, null, PV, {
-           kind: "field",
-           name: "keysUpward",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "keysUpward" in VV,
-             get: VV => VV.keysUpward,
-             set: (VV, XV) => {
-               VV.keysUpward = XV
+           } : {
+             kvlistValue: {
+               values: wV(UU, oU, yU, qU + 1)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L119-L129` → after: `L1896-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L1896-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L1896-L2014) · [Before (L119-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L119-L129)

```diff
-           metadata: fV
-         }, sV, YV), (0, tV.j)(null, null, IV, {
-           kind: "field",
-           name: "keysDown",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "keysDown" in VV,
-             get: VV => VV.keysDown,
-             set: (VV, XV) => {
-               VV.keysDown = XV
+           scopeLogs: [{
+             scope: {
+               name: yU,
+               version: qU
+             },
+             logRecords: UU
+           }]
+         }]
+       }
+     }
+     var YV = class {
+       constructor(UU) {
+         this._onFire = UU, this._firesAt = 0
+       }
+       get pending() {
+         return !!this._timer
+ ... (103 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L131-L142` → after: `L2016-L11580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR2016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L2016-L11580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L2016-L11580) · [Before (L131-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L131-L142)

```diff
-           },
-           metadata: fV
-         }, UV, CV), (0, tV.j)(null, null, SV, {
-           kind: "field",
-           name: "keysDownward",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "keysDownward" in VV,
-             get: VV => VV.keysDownward,
-             set: (VV, XV) => {
-               VV.keysDownward = XV
+           }
+         }))()
+       }
+       _persistQueueAdvance(UU) {
+         var oU = this;
+         return dy((function*() {
+           var yU;
+           const qU = Math.max(0, UU - oU._evictedSinceAdvance),
+             RU = null !== (yU = oU._instance.getPersistedProperty(ny.LogsQueue)) && void 0 !== yU ? yU : [];
+           oU._instance.setPersistedProperty(ny.LogsQueue, RU.slice(qU)), yield oU._waitForStoragePersist()
+         }))()
+       }
+       _buildResourceAttributes() {
+         return JV(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
+       }
+       _enqueue(UU) {
+ ... (9549 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L144-L155` → after: `L11582-L11590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR11582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L11582-L11590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L11582-L11590) · [Before (L144-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L144-L155)

```diff
-           },
-           metadata: fV
-         }, lV, EV), (0, tV.j)(null, null, ZV, {
-           kind: "field",
-           name: "keysLeft",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "keysLeft" in VV,
-             get: VV => VV.keysLeft,
-             set: (VV, XV) => {
-               VV.keysLeft = XV
+           }
+           _addBufferedExceptionSteps(UU) {
+             try {
+               const oU = this._exceptionStepsBuffer.getAttachable();
+               return 0 === oU.length ? UU : eR(eR({}, UU), {}, {
+                 $exception_steps: oU
+               })
+             } catch (RU) {
+               return ih.error("Failed to read buffered exception steps. Capturing exception without steps.", RU), UU
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L157-L168` → after: `L11592-L11630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR11592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L11592-L11630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L11592-L11630) · [Before (L157-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L157-L168)

```diff
-           },
-           metadata: fV
-         }, OV, FV), (0, tV.j)(null, null, cV, {
-           kind: "field",
-           name: "keysRight",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "keysRight" in VV,
-             get: VV => VV.keysRight,
-             set: (VV, XV) => {
-               VV.keysRight = XV
+           }
+           _addDroppedExceptionStep(UU) {
+             this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
+               [kD]: UU,
+               [MD]: (new Date).toISOString()
+             })
+           }
+           _coerceExceptionStepProperties(UU) {
+             return ry(UU) ? eR({}, UU) : {}
+           }
+           _getExceptionStepsConfig() {
+             var UU, oU;
+             return null !== (UU = null === (oU = this._instance.config.error_tracking) || void 0 === oU ? void 0 : oU.exception_steps) && void 0 !== UU ? UU : {}
+           }
+           _matchesSuppressionRule(UU) {
+             if (0 === UU.length) return !1;
+ ... (23 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L170-L181` → after: `L11632-L11682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR11632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L11632-L11682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L11632-L11682) · [Before (L170-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L170-L181)

```diff
-           },
-           metadata: fV
-         }, KV, rV), (0, tV.j)(null, null, bV, {
-           kind: "field",
-           name: "rotationSpeed",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "rotationSpeed" in VV,
-             get: VV => VV.rotationSpeed,
-             set: (VV, XV) => {
-               VV.rotationSpeed = XV
+           }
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
+ ... (35 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L183-L194` → after: `L11684-L11710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR11684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L11684-L11710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L11684-L11710) · [Before (L183-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L183-L194)

```diff
-           },
-           metadata: fV
-         }, WV, dV), (0, tV.j)(null, null, kV, {
-           kind: "field",
-           name: "keysRotateLeft",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "keysRotateLeft" in VV,
-             get: VV => VV.keysRotateLeft,
-             set: (VV, XV) => {
-               VV.keysRotateLeft = XV
+             return !1
+           }
+           _isExceptionList(UU) {
+             return !Qy(UU) && ly(UU)
+           }
+         }
+       },
+       vP = eR({
+         productTours: class {
+           get _persistence() {
+             return this._instance.persistence
+           }
+           constructor(UU) {
+             this._productTourManager = null, this._cachedTours = null, this._instance = UU
+           }
+           initialize() {
+ ... (11 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L196-L207` → after: `L11712-L11736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR11712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L11712-L11736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L11712-L11736) · [Before (L196-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L196-L207)

```diff
-           },
-           metadata: fV
-         }, aV, iV), (0, tV.j)(null, null, LV, {
-           kind: "field",
-           name: "keysRotateRight",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "keysRotateRight" in VV,
-             get: VV => VV.keysRotateRight,
-             set: (VV, XV) => {
-               VV.keysRotateRight = XV
+           }
+           loadIfEnabled() {
+             !this._productTourManager && lh(this._instance) && this._loadScript((() => this._startProductTours()))
+           }
+           _loadScript(UU) {
+             var oU, yU, qU;
+             (null === (oU = Zy.__PosthogExtensions__) || void 0 === oU ? void 0 : oU.generateProductTours) ? UU(): null === (yU = Zy.__PosthogExtensions__) || void 0 === yU || null === (qU = yU.loadExternalDependency) || void 0 === qU || qU.call(yU, this._instance, "product-tours … [truncated]
+               oU ? eh.error("Could not load product tours script", oU) : UU()
+             }))
+           }
+           _startProductTours() {
+             var UU;
+             !this._productTourManager && (null === (UU = Zy.__PosthogExtensions__) || void 0 === UU ? void 0 : UU.generateProductTours) && (this._productTourManager = Zy.__PosthogExtensions__.generateProductTours(this._instance, !0))
+           }
+           getProductTours(UU) {
+             let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+ ... (9 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L209-L220` → after: `L11738-L11831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR11738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L11738-L11831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L11738-L11831) · [Before (L209-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L209-L220)

```diff
-           },
-           metadata: fV
-         }, zV, uV), (0, tV.j)(null, null, TV, {
-           kind: "field",
-           name: "keysRotateUp",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "keysRotateUp" in VV,
-             get: VV => VV.keysRotateUp,
-             set: (VV, XV) => {
-               VV.keysRotateUp = XV
+             this._instance._send_request({
+               url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
+               method: "GET",
+               timestampMode: "query",
+               callback: oU => {
+                 if (!lh(this._instance)) return void UU([], {
+                   isLoaded: !0
+                 });
+                 const qU = oU.statusCode;
+                 if (200 !== qU || !oU.json) {
+                   const yU = `Product Tours API could not be loaded, status: ${qU}`;
+                   return 0 === qU ? oU.error || eh.warn(yU) : eh.error(yU), void UU([], {
+                     isLoaded: !1,
+                     error: yU
+                   })
+                 }
+ ... (78 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L222-L233` → after: `L11833-L11862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR11833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L11833-L11862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L11833-L11862) · [Before (L222-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L222-L233)

```diff
-           },
-           metadata: fV
-         }, vV, DV), (0, tV.j)(null, null, wV, {
-           kind: "field",
-           name: "keysRotateDown",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "keysRotateDown" in VV,
-             get: VV => VV.keysRotateDown,
-             set: (VV, XV) => {
-               VV.keysRotateDown = XV
+           }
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
+ ... (14 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L235-L342` → after: `L11864-L11933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR11864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L11864-L11933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L11864-L11933) · [Before (L235-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L235-L342)

```diff
-           },
-           metadata: fV
-         }, BV, QV), fV && Object.defineProperty(VV, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: fV
-         })
-       })(), VV
-     })();
-     SV.d.FreeCameraKeyboardMoveInput = ZV;
-     var cV = PV(39997),
-       bV = PV(43506);
-     let kV = (() => {
-       var VV;
-       let XV, PV, fV = [],
- ... (92 more removed lines; see GitHub link above)
+           }
+           _prepareElementForSiteApp(UU) {
+             var oU;
+             const yU = null === (oU = UU.tagName) || void 0 === oU ? void 0 : oU.toLowerCase();
+             return "style" === yU && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(UU) || (rh.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === yU && this._instance.con … [truncated]
+           }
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
+ ... (54 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L344-L355` → after: `L11935-L11943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR11935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L11935-L11943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/309.js#L11935-L11943) · [Before (L344-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/309.js#L344-L355)

```diff
-           },
-           metadata: jV
-         }, fV, IV), (0, tV.j)(null, null, PV, {
-           kind: "field",
-           name: "angularSensibility",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "angularSensibility" in VV,
-             get: VV => VV.angularSensibility,
-             set: (VV, XV) => {
-               VV.angularSensibility = XV
+           }
+           _runWithPreparedSiteAppElements(UU) {
+             let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+             const yU = this._patchSiteAppElementInsertionMethods();
+             try {
+               const qU = UU(yU);
+               return oU && yU(), qU
+             } catch (UU) {
+               throw yU(), UU
```
