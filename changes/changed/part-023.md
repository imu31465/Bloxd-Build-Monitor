# Changed — Bundle Modifications Report (Part 023 / 076)

- **Updated at**: `2026-12-11T01:35 JST`
- **Part**: `23 / 76` (**268** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 022](part-022.md) · [Part 024 →](part-024.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/333.js` (8wx45.6e265ffb → u5xdw.1043d2f9 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/333.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a)

#### 4. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L295-L473` → after: `L26-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/333.js#L26-L31) · [Before (L295-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/333.js#L295-L473)

```diff
-           return pt
-         }
-         _reorderLightsInScene() {
-           const tt = this.bJ();
-           0 != this._renderPriority && (tt.requireLightSorting = !0), this.bJ().sortLightsByPriority()
-         }
-         areLightTexturesReady() {
-           return !0
-         }
-         _isReady() {
-           return !0
-         }
-       }, pt = new WeakMap, (() => {
-         const pt = "function" === typeof Symbol && Symbol.metadata ? Object.create(Dt[Symbol.metadata] ?? null) : void 0;
-         ht = [(0, Rt.m)()], Tt = [(0, Rt.m)()], Ot = [(0, Rt.I)()], rt = [(0, Rt.I)()], ft = [(0, Rt.I)()], Kt = [(0, Rt.I)()], it = [(0, Rt.I)()], qt = [(0, Rt.I)()], ot = [(0, Rt.g)("_reorderLightsInScene")], It = [(0, Rt.I)("shadowEnabled")], Qt = [(0, Rt.I)("excludeWithLayerM … [truncated]
-           kind: "getter",
- ... (163 more removed lines; see GitHub link above)
+         Zr._setCubeMapTextureParams(Wr, Rr, gr), Wr.isReady = !0, Wr.onLoadedObservable.notifyObservers(Wr), Wr.onLoadedObservable.clear(), Vr && Vr({
+           isDDS: !0,
+           width: Wr.width,
+           info: dr,
+           data: rr,
+           texture: Wr
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L475-L476` → after: `L33-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L33-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/333.js#L33-L41) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/333.js#L475-L476)

```diff
-       })(), tt.FALLOFF_DEFAULT = kt.b.FALLOFF_DEFAULT, tt.FALLOFF_PHYSICAL = kt.b.FALLOFF_PHYSICAL, tt.FALLOFF_GLTF = kt.b.FALLOFF_GLTF, tt.FALLOFF_STANDARD = kt.b.FALLOFF_STANDARD, tt.LIGHTMAP_DEFAULT = kt.b.LIGHTMAP_DEFAULT, tt.LIGHTMAP_SPECULAR = kt.b.LIGHTMAP_SPECULAR, tt.LIG … [truncated]
-     })()
+       }
+       loadData(rr, Wr, or) {
+         const mr = xr.DDSTools.GetDDSInfo(rr),
+           Vr = (mr.isRGB || mr.isLuminance || mr.mipmapCount > 1) && Wr.generateMipMaps && Math.max(mr.width, mr.height) >> mr.mipmapCount - 1 === 1;
+         or(mr.width, mr.height, Vr, mr.isFourCC, (() => {
+           xr.DDSTools.UploadDDSLevels(Wr.pD(), Wr, rr, mr, Vr, 1)
+         }))
+       }
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L478` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/333.js#L43) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/333.js#L478)

```diff
-   45047: (tt, pt, ht) => {
+   53788: (rr, Wr, or) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L480` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/333.js#L45) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/333.js#L480)

```diff
-       c: () => mt
+       b: () => gr
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L482-L488` → after: `L47-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/333.js#L47-L51) · [Before (L482-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/333.js#L482-L488)

```diff
-     var Lt = ht(44827),
-       Rt = ht(41225),
-       At = ht(44835),
-       bt = ht(41258),
-       Ut = ht(41251),
-       Gt = ht(44716),
-       et = ht(44854);
+     var mr = or(41374),
+       xr = or(41396),
+       Vr = or(41368),
+       Zr = or(41379),
+       dr = or(41457);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L490-L491` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/333.js#L53-L54) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/333.js#L490-L491)

```diff
-       constructor() {
-         this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new bt.c, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedO … [truncated]
+       constructor(rr, Wr, or, mr) {
+         this.name = rr, this.worldAxisForNormal = Wr, this.worldAxisForFileX = or, this.worldAxisForFileY = mr
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L494-L562` → after: `L57-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L57-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/333.js#L57-L123) · [Before (L494-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/333.js#L494-L562)

```diff
-     let mt = (() => {
-       var tt;
-       let pt, ht, mt, Tt, Ot, rt = [],
-         ft = [],
-         Kt = [],
-         it = [],
-         qt = [],
-         ot = [],
-         It = [],
-         Qt = [],
-         Yt = [],
-         Bt = [];
-       return tt = class {
-         static AddNodeConstructor(tt, pt) {
-           this._NodeConstructors[tt] = pt
-         }
- ... (53 more removed lines; see GitHub link above)
+     class gr {
+       static _NearestPow2Floor(rr) {
+         return rr <= 1 ? 1 : 1 << Math.floor(Math.log2(rr))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(rr) {
+         if (!rr.isCube) return null;
+         rr.U_()?.pD().flushFramebuffer();
+         const Wr = rr.getSize().width,
+           or = rr._sphericalPolynomialTargetSize,
+           mr = or > 0 ? this._NearestPow2Floor(or) : 0,
+           xr = !rr.noMipmap && !0 === rr._texture?.generateMipMaps,
+           Vr = mr > 0 && mr < Wr && xr,
+           Zr = Vr ? Math.max(0, Math.round(Math.log2(Wr / mr))) : 0,
+           dr = Vr ? Math.max(1, Math.floor(Wr / Math.pow(2, Zr))) : Wr,
+           Rr = rr.readPixels(0, Zr, void 0, !1),
+           gr = rr.readPixels(1, Zr, void 0, !1);
+ ... (51 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L565-L667` → after: `L126-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L126-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/333.js#L126-L142) · [Before (L565-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/333.js#L565-L667)

```diff
-         get animationPropertiesOverride() {
-           return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
-         }
-         set animationPropertiesOverride(tt) {
-           this._animationPropertiesOverride = tt
-         }
-         getClassName() {
-           return "Node"
-         }
-         set onDispose(tt) {
-           this._onDisposeObserver && this.iJ.remove(this._onDisposeObserver), this._onDisposeObserver = this.iJ.add(tt)
-         }
-         get onEnabledStateChangedObservable() {
-           return this._nodeDataStorage._onEnabledStateChangedObservable
-         }
-         get onEffectiveEnabledStateChangedObservable() {
- ... (87 more removed lines; see GitHub link above)
+         if (rr instanceof Float32Array) return Zr;
+         const gr = new(0, rr.constructor)(Vr);
+         for (let Xr = 0; Xr < Vr; Xr++) gr[Xr] = Zr[Xr] + .5 | 0;
+         return gr
+       }
+       static ConvertCubeMapToSphericalPolynomial(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const or = Wr > 0 ? this._NearestPow2Floor(Wr) : 0;
+         if (or > 0 && rr.size > or) {
+           const Wr = 5 === rr.format ? 4 : 3,
+             mr = ["right", "left", "up", "down", "front", "back"],
+             xr = {};
+           for (const Vr of mr) xr[Vr] = this._DownsampleFace(rr[Vr], rr.size, or, Wr);
+           rr = {
+             ...rr,
+             ...xr,
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L670-L676` → after: `L145-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L145-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/333.js#L145-L177) · [Before (L670-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/333.js#L670-L676)

```diff
-         RD(tt) {
-           if (this._nodeDataStorage._isEnabled === tt) return;
-           const pt = this._hasEffectiveEnabledStateObservers(),
-             ht = pt ? this.isEnabled() : null;
-           if (this._nodeDataStorage._isEnabled = tt, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(tt), pt) {
-             const tt = this.isEnabled();
-             tt !== ht && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(tt)
+         const mr = new Vr.c;
+         let Rr = 0;
+         const gr = 2 / rr.size,
+           Xr = gr,
+           nr = .5 * gr,
+           Sr = nr - 1;
+         for (let Vr = 0; Vr < 6; Vr++) {
+           const Wr = this._FileFaces[Vr],
+             or = rr[Wr.name];
+           let Er = Sr;
+           const Br = 5 === rr.format ? 4 : 3;
+           for (let Vr = 0; Vr < rr.size; Vr++) {
+             let Nr = Sr;
+             for (let Xr = 0; Xr < rr.size; Xr++) {
+               const Sr = Wr.worldAxisForFileX.scale(Nr).add(Wr.worldAxisForFileY.scale(Er)).add(Wr.worldAxisForNormal);
+               Sr.normalize();
+ ... (17 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L679-L688` → after: `L180-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L180-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/333.js#L180-L227) · [Before (L679-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/333.js#L679-L688)

```diff
-         isDescendantOf(tt) {
-           return !!this.parent && (this.parent === tt || this.parent.isDescendantOf(tt))
-         }
-         _getDescendants(tt) {
-           let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-             ht = arguments.length > 2 ? arguments[2] : void 0;
-           if (this._children)
-             for (let Lt = 0; Lt < this._children.length; Lt++) {
-               const Rt = this._children[Lt];
-               ht && !ht(Rt) || tt.push(Rt), pt || Rt._getDescendants(tt, !1, ht)
+         const Er = 6 * (4 * Math.PI) / 6 / Rr;
+         return mr.scaleInPlace(Er), mr.convertIncidentRadianceToIrradiance(), mr.convertIrradianceToLambertianRadiance(), Vr.d.FromHarmonics(mr)
+       }
+     }
+     gr._FileFaces = [new Rr("right", new mr.j(1, 0, 0), new mr.j(0, 0, -1), new mr.j(0, -1, 0)), new Rr("left", new mr.j(-1, 0, 0), new mr.j(0, 0, 1), new mr.j(0, -1, 0)), new Rr("up", new mr.j(0, 1, 0), new mr.j(1, 0, 0), new mr.j(0, 0, 1)), new Rr("down", new mr.j(0, -1, 0), ne … [truncated]
+   },
+   53783: (rr, Wr, or) => {
+     or.d(Wr, {
+       DDSTools: () => Br
+     });
+     var mr = or(41396),
+       xr = or(41230),
+       Vr = or(53788),
+       Zr = or(41488);
+     const dr = 131072,
+       Rr = 131072;
+ ... (32 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L691-L711` → after: `L230-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L230-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/333.js#L230-L240) · [Before (L691-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/333.js#L691-L711)

```diff
-         getDescendants(tt, pt) {
-           const ht = [];
-           return this._getDescendants(ht, tt, pt), ht
-         }
-         getChildMeshes(tt, pt) {
-           const ht = [];
-           return this._getDescendants(ht, tt, (tt => (!pt || pt(tt)) && void 0 !== tt.cullingStrategy)), ht
-         }
-         getChildren(tt) {
-           let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-           return this.getDescendants(pt, tt)
-         }
-         _setReady(tt) {
-           tt !== this._nodeDataStorage._isReady && (tt ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
-         }
-         getAnimationByName(tt) {
- ... (5 more removed lines; see GitHub link above)
+         return {
+           width: Wr[4],
+           height: Wr[3],
+           mipmapCount: mr,
+           isFourCC: 4 === (4 & Wr[20]),
+           isRGB: 64 === (64 & Wr[20]),
+           isLuminance: (Wr[20] & Rr) === Rr,
+           isCube: 512 === (512 & Wr[28]),
+           isCompressed: xr === Xr || xr === nr || xr === Sr,
+           dxgiFormat: Vr,
+           textureType: Zr
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L713-L716` → after: `L242-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L242-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/333.js#L242-L250) · [Before (L713-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/333.js#L713-L716)

```diff
-         createAnimationRange(pt, ht, Lt) {
-           if (!this._ranges[pt]) {
-             this._ranges[pt] = tt._AnimationRangeFactory(pt, ht, Lt);
-             for (let tt = 0, Rt = this.animations.length; tt < Rt; tt++) this.animations[tt] && this.animations[tt].createRange(pt, ht, Lt)
+       }
+       static _GetHalfFloatAsFloatRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr) {
+         const dr = new Float32Array(mr),
+           Rr = new Uint16Array(xr, or);
+         let gr = 0;
+         for (let Xr = 0; Xr < Wr; Xr++)
+           for (let Wr = 0; Wr < rr; Wr++) {
+             const or = 4 * (Wr + Xr * rr);
+             dr[gr] = (0, Zr.b)(Rr[or]), dr[gr + 1] = (0, Zr.b)(Rr[or + 1]), dr[gr + 2] = (0, Zr.b)(Rr[or + 2]), Br.StoreLODInAlphaChannel ? dr[gr + 3] = Vr : dr[gr + 3] = (0, Zr.b)(Rr[or + 3]), gr += 4
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L718-L733` → after: `L252-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L252-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/333.js#L252-L262) · [Before (L718-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/333.js#L718-L733)

```diff
-         }
-         deleteAnimationRange(tt) {
-           let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-           for (let ht = 0, Lt = this.animations.length; ht < Lt; ht++) this.animations[ht] && this.animations[ht].deleteRange(tt, pt);
-           this._ranges[tt] = null
-         }
-         getAnimationRange(tt) {
-           return this._ranges[tt] || null
-         }
-         clone(pt, ht, Lt) {
-           const Rt = et.d.Clone((() => new tt(pt, this.bJ())), this);
-           if (ht && (Rt.parent = ht), !Lt) {
-             const tt = this.getDescendants(!0);
-             for (let ht = 0; ht < tt.length; ht++) {
-               const Lt = tt[ht];
-               Lt.clone(pt + "." + Lt.name, Rt)
+         return dr
+       }
+       static _GetHalfFloatRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr) {
+         if (Br.StoreLODInAlphaChannel) {
+           const dr = new Uint16Array(mr),
+             Rr = new Uint16Array(xr, or);
+           let gr = 0;
+           for (let or = 0; or < Wr; or++)
+             for (let Wr = 0; Wr < rr; Wr++) {
+               const mr = 4 * (Wr + or * rr);
+               dr[gr] = Rr[mr], dr[gr + 1] = Rr[mr + 1], dr[gr + 2] = Rr[mr + 2], dr[gr + 3] = (0, Zr.d)(Vr), gr += 4
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L738-L741` → after: `L266-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L266-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/333.js#L266-L277) · [Before (L738-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/333.js#L738-L741)

```diff
-         getAnimationRanges() {
-           const tt = [];
-           let pt;
-           for (pt in this._ranges) tt.push(this._ranges[pt]);
+         return new Uint16Array(xr, or, mr)
+       }
+       static _GetFloatRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr) {
+         if (Br.StoreLODInAlphaChannel) {
+           const Zr = new Float32Array(mr),
+             dr = new Float32Array(xr, or);
+           let Rr = 0;
+           for (let or = 0; or < Wr; or++)
+             for (let Wr = 0; Wr < rr; Wr++) {
+               const mr = 4 * (Wr + or * rr);
+               Zr[Rr] = dr[mr], Zr[Rr + 1] = dr[mr + 1], Zr[Rr + 2] = dr[mr + 2], Zr[Rr + 3] = Vr, Rr += 4
+             }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L744-L754` → after: `L280-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L280-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/333.js#L280-L297) · [Before (L744-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/333.js#L744-L754)

```diff
-         beginAnimation(tt, pt, ht, Lt) {
-           const Rt = this.getAnimationRange(tt);
-           return Rt ? this._scene.beginAnimation(this, Rt.from, Rt.to, pt, ht, Lt) : null
-         }
-         serializeAnimationRanges() {
-           const tt = [];
-           for (const pt in this._ranges) {
-             const ht = this._ranges[pt];
-             if (!ht) continue;
-             const Lt = {};
-             Lt.name = pt, Lt.from = ht.from, Lt.to = ht.to, tt.push(Lt)
+         return new Float32Array(xr, or, mr)
+       }
+       static _GetFloatAsHalfFloatRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr) {
+         const dr = new Uint16Array(mr),
+           Rr = new Float32Array(xr, or);
+         let gr = 0;
+         for (let Xr = 0; Xr < Wr; Xr++)
+           for (let Wr = 0; Wr < rr; Wr++) dr[gr] = (0, Zr.d)(Rr[gr]), dr[gr + 1] = (0, Zr.d)(Rr[gr + 1]), dr[gr + 2] = (0, Zr.d)(Rr[gr + 2]), Br.StoreLODInAlphaChannel ? dr[gr + 3] = (0, Zr.d)(Vr) : dr[gr + 3] = (0, Zr.d)(Rr[gr + 3]), gr += 4;
+         return dr
+       }
+       static _GetFloatAsUIntRGBAArrayBuffer(rr, Wr, or, xr, Vr, Zr) {
+         const dr = new Uint8Array(xr),
+           Rr = new Float32Array(Vr, or);
+         let gr = 0;
+         for (let Xr = 0; Xr < Wr; Xr++)
+           for (let Wr = 0; Wr < rr; Wr++) {
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L756-L765` → after: `L299-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L299-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/333.js#L299-L308) · [Before (L756-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/333.js#L756-L765)

```diff
-           return tt
-         }
-         computeWorldMatrix(tt) {
-           return this._worldMatrix || (this._worldMatrix = Rt.c.Identity()), this._worldMatrix
-         }
-         dispose(tt) {
-           let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this._nodeDataStorage._isDisposed = !0, !tt) {
-             const ht = this.getDescendants(!0);
-             for (const Lt of ht) Lt.dispose(tt, pt)
+         return dr
+       }
+       static _GetHalfFloatAsUIntRGBAArrayBuffer(rr, Wr, or, xr, Vr, dr) {
+         const Rr = new Uint8Array(xr),
+           gr = new Uint16Array(Vr, or);
+         let Xr = 0;
+         for (let nr = 0; nr < Wr; nr++)
+           for (let Wr = 0; Wr < rr; Wr++) {
+             const or = 4 * (Wr + nr * rr);
+             Rr[Xr] = 255 * (0, mr.d)((0, Zr.b)(gr[or])), Rr[Xr + 1] = 255 * (0, mr.d)((0, Zr.b)(gr[or + 1])), Rr[Xr + 2] = 255 * (0, mr.d)((0, Zr.b)(gr[or + 2])), Br.StoreLODInAlphaChannel ? Rr[Xr + 3] = dr : Rr[Xr + 3] = 255 * (0, mr.d)((0, Zr.b)(gr[or + 3])), Xr += 4
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L767-L797` → after: `L310-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L310-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/333.js#L310-L319) · [Before (L767-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/333.js#L767-L797)

```diff
-           this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.iJ.notifyObservers(this), this.iJ.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
-           for (const ht of this._behaviors) ht.detach();
-           this._behaviors.length = 0, this.metadata = null
-         }
-         static ParseAnimationRanges(tt, pt, ht) {
-           if (pt.CK)
-             for (let Lt = 0; Lt < pt.CK.length; Lt++) {
-               const ht = pt.CK[Lt];
-               tt.createAnimationRange(ht.name, ht.from, ht.to)
-             }
-         }
-         getHierarchyBoundingVectors() {
-           let tt, pt, ht = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-             Lt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           this.bJ().incrementRenderId(), this.computeWorldMatrix(!0);
-           const At = this;
- ... (15 more removed lines; see GitHub link above)
+         return Rr
+       }
+       static _GetRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
+         const gr = new Uint8Array(mr),
+           Xr = new Uint8Array(xr, or);
+         let nr = 0;
+         for (let Sr = 0; Sr < Wr; Sr++)
+           for (let Wr = 0; Wr < rr; Wr++) {
+             const or = 4 * (Wr + Sr * rr);
+             gr[nr] = Xr[or + Vr], gr[nr + 1] = Xr[or + Zr], gr[nr + 2] = Xr[or + dr], gr[nr + 3] = Xr[or + Rr], nr += 4
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L799-L801` → after: `L321-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L321-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/333.js#L321-L333) · [Before (L799-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/333.js#L799-L801)

```diff
-           return {
-             min: tt,
-             max: pt
+         return gr
+       }
+       static _ExtractLongWordOrder(rr) {
+         return 0 === rr || 255 === rr || -16777216 === rr ? 0 : 1 + Br._ExtractLongWordOrder(rr >> 8)
+       }
+       static _GetRGBArrayBuffer(rr, Wr, or, mr, xr, Vr, Zr, dr) {
+         const Rr = new Uint8Array(mr),
+           gr = new Uint8Array(xr, or);
+         let Xr = 0;
+         for (let nr = 0; nr < Wr; nr++)
+           for (let Wr = 0; Wr < rr; Wr++) {
+             const or = 3 * (Wr + nr * rr);
+             Rr[Xr] = gr[or + Vr], Rr[Xr + 1] = gr[or + Zr], Rr[Xr + 2] = gr[or + dr], Xr += 3
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L803-L854` → after: `L335-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L335-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/333.js#L335-L393) · [Before (L803-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/333.js#L803-L854)

```diff
-         }
-       }, (() => {
-         const Rt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         pt = [(0, At.I)()], ht = [(0, At.I)()], mt = [(0, At.I)()], Tt = [(0, At.I)()], Ot = [(0, At.I)()], (0, Lt.h)(null, null, pt, {
-           kind: "field",
-           name: "name",
-           static: !1,
-           private: !1,
-           access: {
-             has: tt => "name" in tt,
-             get: tt => tt.name,
-             set: (tt, pt) => {
-               tt.name = pt
-             }
-           },
-           metadata: Rt
- ... (36 more removed lines; see GitHub link above)
+         return Rr
+       }
+       static _GetLuminanceArrayBuffer(rr, Wr, or, mr, xr) {
+         const Vr = new Uint8Array(mr),
+           Zr = new Uint8Array(xr, or);
+         let dr = 0;
+         for (let Rr = 0; Rr < Wr; Rr++)
+           for (let Wr = 0; Wr < rr; Wr++) {
+             const or = Wr + Rr * rr;
+             Vr[dr] = Zr[or], dr++
+           }
+         return Vr
+       }
+       static UploadDDSLevels(rr, Wr, or, mr, Zr, Rr) {
+         let gr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
+           Nr = arguments.length > 7 ? arguments[7] : void 0,
+ ... (43 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L856-L867` → after: `L395-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L395-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/333.js#L395-L448) · [Before (L856-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/333.js#L856-L867)

```diff
-           },
-           metadata: Rt
-         }, It, Qt), (0, Lt.h)(null, null, Ot, {
-           kind: "field",
-           name: "metadata",
-           static: !1,
-           private: !1,
-           access: {
-             has: tt => "metadata" in tt,
-             get: tt => tt.metadata,
-             set: (tt, pt) => {
-               tt.metadata = pt
+             if (rr) break
+           }
+           default:
+             return void xr.c.Error(["Unsupported FourCC code:", (hr = Kr, String.fromCharCode(255 & hr, hr >> 8 & 255, hr >> 16 & 255, hr >> 24 & 255))])
+         }
+         var hr;
+         const cr = Br._ExtractLongWordOrder(pr[23]),
+           br = Br._ExtractLongWordOrder(pr[24]),
+           Gr = Br._ExtractLongWordOrder(pr[25]),
+           tr = Br._ExtractLongWordOrder(pr[26]);
+         kr && (fr = rr._getRGBABufferInternalSizedFormat(mr.textureType)), ar = 1, pr[2] & dr && !1 !== Zr && (ar = Math.max(1, pr[7]));
+         const er = Nr || 0,
+           Ir = rr.getCaps();
+         for (let xr = er; xr < Rr; xr++) {
+           for (Lr = pr[4], lr = pr[3], Cr = 0; Cr < ar; ++Cr) {
+             if (-1 === gr || gr === Cr) {
+ ... (38 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/333.js` (Changed code · before: `L869-L880` → after: `L450-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8aR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a87760de83c7145690a7d4bfd010d95353ce54b816fa9a6ebf01546dd0098c8a) · [After (L450-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/333.js#L450-L468) · [Before (L869-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/333.js#L869-L880)

```diff
-           },
-           metadata: Rt
-         }, Yt, Bt), Rt && Object.defineProperty(tt, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: Rt
-         })
-       })(), tt._AnimationRangeFactory = (tt, pt, ht) => {
-         throw (0, Gt.k)("AnimationRange")
-       }, tt._NodeConstructors = {}, tt
-     })()
+             Qr += Or ? Lr * lr * (Or / 8) : Ar, Lr *= .5, lr *= .5, Lr = Math.max(1, Lr), lr = Math.max(1, lr)
+           }
+           if (void 0 !== Nr) break
+         }
+         zr && zr.length > 0 ? mr.sphericalPolynomial = Vr.b.ConvertCubeMapToSphericalPolynomial({
+           size: pr[4],
+           right: zr[0],
+           left: zr[1],
+           up: zr[2],
+           down: zr[3],
+           front: zr[4],
+           back: zr[5],
+           format: 5,
+           type: 1,
+           gammaSpace: !1
+         }) : mr.sphericalPolynomial = void 0
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/334.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/334.js` (100 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae)

#### 1. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L4-L6)

```diff
-   45880: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => Zt
+   53814: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       _ENVTextureLoader: () => jr
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L8-L358` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L8-L22) · [Before (L8-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L8-L358)

```diff
-     var Lt = ht(44827),
-       Rt = ht(44835),
-       At = ht(41258),
-       bt = ht(41225),
-       Ut = ht(41267),
-       Gt = ht(45047),
-       et = ht(45242),
-       kt = ht(45013),
-       mt = ht(44747),
-       Tt = ht(41232);
-     class Ot {
-       constructor() {
-         this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / … [truncated]
-       }
-       get name() {
-         return "AutoRotation"
- ... (335 more removed lines; see GitHub link above)
+     var mr = or(41317),
+       xr = or(41374),
+       Vr = or(41396),
+       Zr = or(41368),
+       dr = or(41200),
+       Rr = or(41405),
+       gr = (or(41510), or(41414)),
+       Xr = or(41527),
+       nr = or(41203),
+       Sr = or(41222),
+       Er = or(41421),
+       Br = or(41440),
+       Nr = or(41402),
+       Ur = or(41277),
+       zr = or(53821);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L361` → after: `L25-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L25-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L25-L52) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L361)

```diff
-         let pt, ht = [],
+         let Wr, Vr, Zr, dr, Rr, Sr, Ur, Dr, pr, Lr, lr, Qr, Fr, ar, Cr, Ar, fr = [],
+           wr = [],
+           Or = [],
+           kr = [],
+           hr = [],
+           cr = [],
+           br = [],
+           Gr = [],
+           tr = [],
+           er = [],
+           Ir = [],
+           vr = [],
+           Mr = [],
+           Jr = [],
+           qr = [],
+           Hr = [],
+ ... (12 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L364-L371` → after: `L55-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L55-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L55-L133) · [Before (L364-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L364-L371)

```diff
-           constructor() {
-             this._currentMousePointerIdDown = -1, this.buttons = (0, Lt.l)(this, ht, [0, 1, 2]), this._pointerInput = (0, Lt.l)(this, At)
-           }
-           attachControl(tt) {
-             tt = Qt.j.BackCompatCameraNoPreventDefault(arguments);
-             const pt = this.camera.Vr(),
-               ht = pt.getInputElement();
-             let Lt = 0,
+           static get ForceGLSL() {
+             return zr.h.ForceGLSL
+           }
+           static set ForceGLSL(rr) {
+             zr.h.ForceGLSL = rr
+           }
+           static RegisterShaderCodeProcessing(rr, Wr) {
+             zr.h.RegisterShaderCodeProcessing(rr, Wr)
+           }
+           get name() {
+             return this._effectWrapper.name
+           }
+           set name(rr) {
+             this._effectWrapper.name = rr
+           }
+           get alphaMode() {
+ ... (63 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L373-L432` → after: `L135-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L135-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L135-L219) · [Before (L373-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L373-L432)

```diff
-             this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = At => {
-               const bt = At.event,
-                 Ut = "touch" === bt.pointerType;
-               if (At.type !== kt.b.POINTERMOVE && -1 === this.buttons.indexOf(bt.button)) return;
-               const Gt = bt.target;
-               if (this._altKey = bt.altKey, this._ctrlKey = bt.ctrlKey, this._metaKey = bt.metaKey, this._shiftKey = bt.shiftKey, this._buttonsPressed = bt.buttons, pt.isPointerLock) {
-                 const tt = bt.movementX,
-                   pt = bt.movementY;
-                 this.onTouch(null, tt, pt), this._pointA = null, this._pointB = null
-               } else {
-                 if (At.type !== kt.b.POINTERDOWN && At.type !== kt.b.POINTERDOUBLETAP && Ut && this._pointA?.pointerId !== bt.pointerId && this._pointB?.pointerId !== bt.pointerId) return;
-                 if (At.type !== kt.b.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !Ut)
-                   if (At.type === kt.b.POINTERDOUBLETAP) this.onDoubleTap(bt.pointerType, bt);
-                   else if (At.type !== kt.b.POINTERUP || this._currentMousePointerIdDown !== bt.pointerId && !Ut) {
-                   if (At.type === kt.b.POINTERMOVE)
-                     if (tt || bt.preventDefault(), this._pointA && null === this._pointB) {
- ... (44 more removed lines; see GitHub link above)
+             if (mr && !Array.isArray(mr)) {
+               const rr = mr;
+               mr = rr.uniforms ?? null, Vr = rr.samplers ?? null, ar = rr.size ?? 1, dr = rr.camera ?? null, Rr = rr.samplingMode ?? 1, Sr = rr.engine, Er = rr.reusable, Br = Array.isArray(rr.defines) ? rr.defines.join("\n") : rr.defines ?? null, Nr = rr.textureType ?? 0, Ur = rr … [truncated]
+             } else Zr && (ar = "number" === typeof Zr ? Zr : {
+               width: Zr.width,
+               height: Zr.height
+             });
+             if (this._useExistingThinPostProcess = !!Fr, this._effectWrapper = Fr ?? new zr.h({
+                 name: Wr,
+                 useShaderStore: !0,
+                 useAsPostProcess: !0,
+                 fragmentShader: or,
+                 engine: Sr || dr?.U_().pD(),
+                 uniforms: mr,
+                 samplers: Vr,
+                 uniformBuffers: Cr,
+ ... (69 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L434-L449` → after: `L221-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L221-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L221-L260) · [Before (L434-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L434-L449)

```diff
-             }, this._observer = this.camera.bJ()._inputManager._addCameraPointerObserver(this._pointerInput, kt.b.POINTERDOWN | kt.b.POINTERUP | kt.b.POINTERMOVE | kt.b.POINTERDOUBLETAP), this._onLostFocus = () => {
-               this._pointA = this._pointB = null, Lt = 0, Rt = null, this.onLostFocus()
-             }, this._contextMenuBind = tt => this.onContextMenu(tt), ht && ht.addEventListener("contextmenu", this._contextMenuBind, !1);
-             const At = this.camera.bJ().Vr().getHostWindow();
-             At && Qt.j.RegisterTopRootEvents(At, [{
-               name: "blur",
-               handler: this._onLostFocus
-             }])
-           }
-           detachControl() {
-             if (this._onLostFocus) {
-               const tt = this.camera.bJ().Vr().getHostWindow();
-               tt && Qt.j.UnregisterTopRootEvents(tt, [{
-                 name: "blur",
-                 handler: this._onLostFocus
-               }])
+           }
+           resize(rr, Wr) {
+             let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+               mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+               xr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+             this._textures.length > 0 && this._textures.reset(), this.width = rr, this.height = Wr;
+             let Vr = null;
+             if (or)
+               for (let Rr = 0; Rr < or._postProcesses.length; Rr++)
+                 if (null !== or._postProcesses[Rr]) {
+                   Vr = or._postProcesses[Rr];
+                   break
+                 } const Zr = {
+                 width: this.width,
+                 height: this.height
+               },
+ ... (24 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L451-L454` → after: `L262-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L262-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L262-L316) · [Before (L451-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L451-L454)

```diff
-             if (this._observer) {
-               if (this.camera.bJ()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
-                 const tt = this.camera.bJ().Vr().getInputElement();
-                 tt && tt.removeEventListener("contextmenu", this._contextMenuBind)
+             return rr
+           }
+           activate(rr) {
+             let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+               or = arguments.length > 2 ? arguments[2] : void 0;
+             const xr = null === rr || void 0 !== rr.cameraRigMode ? rr || this.yor : null,
+               Vr = xr?.U_() ?? rr,
+               Zr = Vr.pD(),
+               dr = Zr.getCaps().maxTextureSize,
+               Rr = (Wr ? Wr.width : this._engine.getRenderWidth(!0)) * this._options | 0,
+               gr = (Wr ? Wr.height : this._engine.getRenderHeight(!0)) * this._options | 0;
+             let Xr = this._options.width || Rr,
+               nr = this._options.height || gr;
+             const Sr = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
+             let Er = null;
+             if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
+ ... (39 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L456` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L318) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L456)

```diff
-               this._onLostFocus = null
+               this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L460-L461` → after: `L321-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L321-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L321-L324) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L460-L461)

```diff
-           getClassName() {
-             return "BaseCameraPointersInput"
+           serialize() {
+             const rr = Br.c.Serialize(this),
+               Wr = this.getCamera() || this._scene && this._scene.activeCamera;
+             return rr.customType = "BABYLON." + this.getClassName(), rr.cameraId = Wr ? Wr.id : null, rr.reusable = this._reusable, rr.textureType = this._textureType, rr.fragmentUrl = this._fragmentUrl, rr.parameters = this._parameters, rr.samplers = this._samplers, rr.uniformBu … [truncated]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L463-L464` → after: `L326-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L326-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L326-L330) · [Before (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L463-L464)

```diff
-           getSimpleName() {
-             return "pointers"
+           clone() {
+             const Wr = this.serialize();
+             Wr._engine = this._engine, Wr.cameraId = null;
+             const or = rr.Parse(Wr, this._scene, "");
+             return or ? (or.onActivateObservable = this.onActivateObservable.clone(), or.onSizeChangedObservable = this.onSizeChangedObservable.clone(), or.onApplyObservable = this.onApplyObservable.clone(), or.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), or. … [truncated]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L466-L470` → after: `L332-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L332-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L332-L339) · [Before (L466-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L466-L470)

```diff
-           onDoubleTap(tt, pt) {}
-           onTouch(tt, pt, ht) {}
-           onMultiTouch(tt, pt, ht, Lt, Rt, At) {}
-           onContextMenu(tt) {
-             tt.preventDefault()
+           static Parse(rr, Wr, or) {
+             const mr = (0, Nr.d)(rr.customType);
+             if (!mr || !mr._Parse) return null;
+             const xr = Wr ? Wr.getCameraById(rr.cameraId) : null;
+             return mr._Parse(rr, xr, Wr, or)
+           }
+           static _Parse(Wr, or, mr, xr) {
+             return Br.c.Parse((() => new rr(Wr.name, Wr.fragmentUrl, Wr.parameters, Wr.samplers, Wr.options, or, Wr.renderTargetSamplingMode, Wr._engine, Wr.reusable, Wr.defines, Wr.textureType, Wr.vertexUrl, Wr.indexParameters, !1, Wr.textureFormat)), Wr, mr, xr)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L477` → after: `L343-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L343-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L343-L363) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L477)

```diff
-           pt = [(0, Rt.I)()], (0, Lt.h)(null, null, pt, {
+           Wr = [(0, Er.G)()], Vr = [(0, Er.G)()], Zr = [(0, Er.G)()], dr = [(0, Er.G)()], Rr = [(0, Er.G)()], Sr = [(0, Er.k)()], Ur = [(0, Er.G)()], Dr = [(0, Er.G)()], pr = [(0, Er.G)()], Lr = [(0, Er.G)()], lr = [(0, Er.G)()], Qr = [(0, Er.G)()], Fr = [(0, Er.G)()], ar = [(0,  … [truncated]
+             kind: "getter",
+             name: "name",
+             static: !1,
+             private: !1,
+             access: {
+               has: rr => "name" in rr,
+               get: rr => rr.name
+             },
+             metadata: or
+           }, null, fr), (0, gr.g)(rr, null, pr, {
+             kind: "getter",
+             name: "alphaMode",
+             static: !1,
+             private: !1,
+             access: {
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L479` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L365) · [Before (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L479)

```diff
-             name: "buttons",
+             name: "uniqueId",
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L483-L484` → after: `L369-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L369-L370) · [Before (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L483-L484)

```diff
-               has: tt => "buttons" in tt,
-               get: tt => tt.buttons,
+               has: rr => "uniqueId" in rr,
+               get: rr => rr.uniqueId,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L486` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L372) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L486)

```diff
-                 tt.buttons = pt
+                 rr.uniqueId = Wr
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L490-L524` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L376) · [Before (L490-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L490-L524)

```diff
-           }, ht, At), bt && Object.defineProperty(tt, Symbol.metadata, {
-             enumerable: !0,
-             configurable: !0,
-             writable: !0,
-             value: bt
-           })
-         })(), tt
-       })(),
-       Bt = (() => {
-         var tt;
-         let pt, ht, At, bt = Yt,
-           Ut = [],
-           Gt = [],
-           et = [],
-           kt = [],
-           mt = [],
- ... (19 more removed lines; see GitHub link above)
+           }, wr, Or), (0, gr.g)(null, null, Zr, {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L526` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L378) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L526)

```diff
-             name: "pinchZoom",
+             name: "width",
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L530-L531` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L382-L383) · [Before (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L530-L531)

```diff
-               has: tt => "pinchZoom" in tt,
-               get: tt => tt.pinchZoom,
+               has: rr => "width" in rr,
+               get: rr => rr.width,
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L533` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L385) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L533)

```diff
-                 tt.pinchZoom = pt
+                 rr.width = Wr
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L537` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L389) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L537)

```diff
-           }, Ut, Gt), (0, Lt.h)(null, null, ht, {
+           }, kr, hr), (0, gr.g)(null, null, dr, {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L539` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L391) · [Before (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L539)

```diff
-             name: "multiTouchPanning",
+             name: "height",
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L543-L544` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L395-L396) · [Before (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L543-L544)

```diff
-               has: tt => "multiTouchPanning" in tt,
-               get: tt => tt.multiTouchPanning,
+               has: rr => "height" in rr,
+               get: rr => rr.height,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L546` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L398) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L546)

```diff
-                 tt.multiTouchPanning = pt
+                 rr.height = Wr
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L550` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L402) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L550)

```diff
-           }, et, kt), (0, Lt.h)(null, null, At, {
+           }, cr, br), (0, gr.g)(null, null, Rr, {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L552` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L404) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L552)

```diff
-             name: "multiTouchPanAndZoom",
+             name: "renderTargetSamplingMode",
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L556-L557` → after: `L408-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L408-L409) · [Before (L556-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L556-L557)

```diff
-               has: tt => "multiTouchPanAndZoom" in tt,
-               get: tt => tt.multiTouchPanAndZoom,
+               has: rr => "renderTargetSamplingMode" in rr,
+               get: rr => rr.renderTargetSamplingMode,
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L559` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L411) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L559)

```diff
-                 tt.multiTouchPanAndZoom = pt
+                 rr.renderTargetSamplingMode = Wr
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L563-L653` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L415) · [Before (L563-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L563-L653)

```diff
-           }, mt, Tt), Ot && Object.defineProperty(tt, Symbol.metadata, {
-             enumerable: !0,
-             configurable: !0,
-             writable: !0,
-             value: Ot
-           })
-         })(), tt
-       })(),
-       Dt = (() => {
-         var tt;
-         let pt, ht, At, bt, Ut, Gt, et, kt = Bt,
-           mt = [],
-           Tt = [],
-           Ot = [],
-           rt = [],
-           ft = [],
- ... (75 more removed lines; see GitHub link above)
+           }, Gr, tr), (0, gr.g)(null, null, Sr, {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L655` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L417) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L655)

```diff
-             name: "buttons",
+             name: "clearColor",
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L659-L660` → after: `L421-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L421-L422) · [Before (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L659-L660)

```diff
-               has: tt => "buttons" in tt,
-               get: tt => tt.buttons,
+               has: rr => "clearColor" in rr,
+               get: rr => rr.clearColor,
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L662` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L424) · [Before (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L662)

```diff
-                 tt.buttons = pt
+                 rr.clearColor = Wr
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L666` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L428) · [Before (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L666)

```diff
-           }, mt, Tt), (0, Lt.h)(null, null, ht, {
+           }, er, Ir), (0, gr.g)(null, null, Ur, {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L668` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L430) · [Before (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L668)

```diff
-             name: "angularSensibilityX",
+             name: "autoClear",
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L672-L673` → after: `L434-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L434-L435) · [Before (L672-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L672-L673)

```diff
-               has: tt => "angularSensibilityX" in tt,
-               get: tt => tt.angularSensibilityX,
+               has: rr => "autoClear" in rr,
+               get: rr => rr.autoClear,
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L675` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L437) · [Before (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L675)

```diff
-                 tt.angularSensibilityX = pt
+                 rr.autoClear = Wr
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L679` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L441) · [Before (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L679)

```diff
-           }, Ot, rt), (0, Lt.h)(null, null, At, {
+           }, vr, Mr), (0, gr.g)(null, null, Dr, {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L681` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L443) · [Before (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L681)

```diff
-             name: "angularSensibilityY",
+             name: "forceAutoClearInAlphaMode",
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L685-L686` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L447-L448) · [Before (L685-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L685-L686)

```diff
-               has: tt => "angularSensibilityY" in tt,
-               get: tt => tt.angularSensibilityY,
+               has: rr => "forceAutoClearInAlphaMode" in rr,
+               get: rr => rr.forceAutoClearInAlphaMode,
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L688` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L450) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L688)

```diff
-                 tt.angularSensibilityY = pt
+                 rr.forceAutoClearInAlphaMode = Wr
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L692` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L454) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L692)

```diff
-           }, ft, Kt), (0, Lt.h)(null, null, bt, {
+           }, Jr, qr), (0, gr.g)(null, null, Lr, {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L694` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L456) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L694)

```diff
-             name: "pinchPrecision",
+             name: "alphaConstants",
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L698-L699` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L460-L461) · [Before (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L698-L699)

```diff
-               has: tt => "pinchPrecision" in tt,
-               get: tt => tt.pinchPrecision,
+               has: rr => "alphaConstants" in rr,
+               get: rr => rr.alphaConstants,
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L701` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L463) · [Before (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L701)

```diff
-                 tt.pinchPrecision = pt
+                 rr.alphaConstants = Wr
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L705` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L467) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L705)

```diff
-           }, it, qt), (0, Lt.h)(null, null, Ut, {
+           }, Hr, ur), (0, gr.g)(null, null, lr, {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L707` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L469) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L707)

```diff
-             name: "pinchDeltaPercentage",
+             name: "enablePixelPerfectMode",
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L711-L712` → after: `L473-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L473-L474) · [Before (L711-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L711-L712)

```diff
-               has: tt => "pinchDeltaPercentage" in tt,
-               get: tt => tt.pinchDeltaPercentage,
+               has: rr => "enablePixelPerfectMode" in rr,
+               get: rr => rr.enablePixelPerfectMode,
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L714` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L476) · [Before (L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L714)

```diff
-                 tt.pinchDeltaPercentage = pt
+                 rr.enablePixelPerfectMode = Wr
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L718` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L480) · [Before (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L718)

```diff
-           }, ot, It), (0, Lt.h)(null, null, Gt, {
+           }, Tr, Yr), (0, gr.g)(null, null, Qr, {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L720` → after: `L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L482) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L720)

```diff
-             name: "useNaturalPinchZoom",
+             name: "forceFullscreenViewport",
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L724-L725` → after: `L486-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L486-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L486-L487) · [Before (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L724-L725)

```diff
-               has: tt => "useNaturalPinchZoom" in tt,
-               get: tt => tt.useNaturalPinchZoom,
+               has: rr => "forceFullscreenViewport" in rr,
+               get: rr => rr.forceFullscreenViewport,
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L727` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L489) · [Before (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L727)

```diff
-                 tt.useNaturalPinchZoom = pt
+                 rr.forceFullscreenViewport = Wr
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L731` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L493) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L731)

```diff
-           }, Qt, Yt), (0, Lt.h)(null, null, et, {
+           }, sr, yr), (0, gr.g)(null, null, Fr, {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L733` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L495) · [Before (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L733)

```diff
-             name: "panningSensibility",
+             name: "scaleMode",
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L737-L738` → after: `L499-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L499-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L499-L500) · [Before (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L737-L738)

```diff
-               has: tt => "panningSensibility" in tt,
-               get: tt => tt.panningSensibility,
+               has: rr => "scaleMode" in rr,
+               get: rr => rr.scaleMode,
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L740` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L502) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L740)

```diff
-                 tt.panningSensibility = pt
+                 rr.scaleMode = Wr
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L744-L797` → after: `L506-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L506-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L506-L541) · [Before (L744-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L744-L797)

```diff
-           }, Dt, Mt), Bt && Object.defineProperty(tt, Symbol.metadata, {
-             enumerable: !0,
-             configurable: !0,
-             writable: !0,
-             value: Bt
-           })
-         })(), tt.MinimumRadiusForPinch = .001, tt
-       })();
-     It.e.ArcRotateCameraPointersInput = Dt;
-     var Mt = ht(45017);
-     let Ct = (() => {
-       var tt;
-       let pt, ht, At, Ut, Gt, et, kt, mt, Tt, Ot, rt, ft = [],
-         Kt = [],
-         it = [],
-         qt = [],
- ... (38 more removed lines; see GitHub link above)
+           }, ir, Pr), (0, gr.g)(null, null, ar, {
+             kind: "field",
+             name: "alwaysForcePOT",
+             static: !1,
+             private: !1,
+             access: {
+               has: rr => "alwaysForcePOT" in rr,
+               get: rr => rr.alwaysForcePOT,
+               set: (rr, Wr) => {
+                 rr.alwaysForcePOT = Wr
+               }
+             },
+             metadata: or
+           }, jr, rW), (0, gr.g)(null, null, Cr, {
+             kind: "field",
+             name: "_samples",
+ ... (20 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L805` → after: `L544-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L544-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L544-L549) · [Before (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L805)

```diff
-             interaction: "zoom"
+             metadata: or
+           }, mW, xW), or && Object.defineProperty(rr, Symbol.metadata, {
+             enumerable: !0,
+             configurable: !0,
+             writable: !0,
+             value: or
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L807-L820` → after: `L551-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L551-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L551-L604) · [Before (L807-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L807-L820)

```diff
-         }
-         attachControl(tt) {
-           tt = Qt.j.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.bJ(), this._engine = this._scene.Vr(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
-             this._keys.length = 0
-           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((pt => {
-             const ht = pt.event;
-             if (!ht.metaKey)
-               if (pt.type === Mt.d.KEYDOWN) {
-                 if (this._ctrlPressed = ht.ctrlKey, this._altPressed = ht.altKey, -1 !== this.keysUp.indexOf(ht.keyCode) || -1 !== this.keysDown.indexOf(ht.keyCode) || -1 !== this.keysLeft.indexOf(ht.keyCode) || -1 !== this.keysRight.indexOf(ht.keyCode) || -1 !== this.keysReset.i … [truncated]
-                   -1 === this._keys.indexOf(ht.keyCode) && this._keys.push(ht.keyCode), ht.preventDefault && (tt || ht.preventDefault())
-                 }
-               } else if (-1 !== this.keysUp.indexOf(ht.keyCode) || -1 !== this.keysDown.indexOf(ht.keyCode) || -1 !== this.keysLeft.indexOf(ht.keyCode) || -1 !== this.keysRight.indexOf(ht.keyCode) || -1 !== this.keysReset.indexOf(ht.keyCode) || -1 !== this.keysZoomIn.indexOf(ht.k … [truncated]
-               const pt = this._keys.indexOf(ht.keyCode);
-               pt >= 0 && this._keys.splice(pt, 1), ht.preventDefault && (tt || ht.preventDefault())
+         })(), rr
+       })(),
+       pr = !1;
+ 
+     function Kr() {
+       pr || (pr = !0, Ur.b.prototype.setTextureFromPostProcess = function(rr, Wr, or) {
+         let mr = null;
+         Wr && (Wr._forcedOutputTexture ? mr = Wr._forcedOutputTexture : Wr._textures.data[Wr._currentRenderTextureInd] && (mr = Wr._textures.data[Wr._currentRenderTextureInd])), this._bindTexture(rr, mr?.texture ?? null, or)
+       }, Ur.b.prototype.setTextureFromPostProcessOutput = function(rr, Wr, or) {
+         this._bindTexture(rr, Wr?._outputTexture?.texture ?? null, or)
+       }, Sr.b.prototype.setTextureFromPostProcess = function(rr, Wr) {
+         this._engine.setTextureFromPostProcess(this._samplers[rr], Wr, rr)
+       }, Sr.b.prototype.setTextureFromPostProcessOutput = function(rr, Wr) {
+         this._engine.setTextureFromPostProcessOutput(this._samplers[rr], Wr, rr)
+       }, (0, Nr.f)("BABYLON.PostProcess", Dr))
+     }
+ ... (38 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L827-L845` → after: `L607-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L607-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L607-L703) · [Before (L827-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L827-L845)

```diff
-         checkInputs() {
-           if (this._onKeyboardObserver) {
-             const tt = this.camera,
-               pt = tt.movement.input;
-             this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
-             const ht = this._rotateDirection.set(0, 0),
-               Lt = this._panDirection.set(0, 0);
-             let Rt = 0,
-               At = 0;
-             for (let bt = 0; bt < this._keys.length; bt++) {
-               const Ut = this._keys[bt];
-               if (this._keyboardConditions.key = Ut, -1 === this.keysReset.indexOf(Ut)) {
-                 const tt = pt.resolveInteraction("keyboard", this._keyboardConditions);
-                 if (tt)
-                   if ("pan" === tt.interaction) At = Math.max(At, tt.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(Ut) ? Lt.x -= 1 : -1 !== this.keysRight.indexOf(Ut) ? Lt.x += 1 : -1 !== this.keysUp.indexOf(Ut) ? Lt.y += 1 : -1 !== this.keysDown.index … [truncated]
-                   else if ("zoom" === tt.interaction) {
- ... (3 more removed lines; see GitHub link above)
+       }
+       get renderPassIds() {
+         return this._renderPassIds
+       }
+       get currentRefreshId() {
+         return this._currentRefreshId
+       }
+       getActiveMeshes() {
+         return this._activeMeshes
+       }
+       setMaterialForRendering(rr, Wr) {
+         let or;
+         or = Array.isArray(rr) ? rr : [rr];
+         for (let mr = 0; mr < or.length; ++mr)
+           for (let rr = 0; rr < this.options.numPasses; ++rr) {
+             let xr = or[mr];
+ ... (81 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L850-L851` → after: `L708-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L708-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L708-L714) · [Before (L850-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L850-L851)

```diff
-         getClassName() {
-           return "ArcRotateCameraKeyboardMoveInput"
+         if (this.renderListPredicate) {
+           this.renderList ? this.renderList.length = 0 : this.renderList = [];
+           const rr = this._scene.meshes;
+           for (let Wr = 0; Wr < rr.length; Wr++) {
+             const or = rr[Wr];
+             this.renderListPredicate(or) && this.renderList.push(or)
+           }
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L853-L854` → after: `L716-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L716-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L716-L736) · [Before (L853-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L853-L854)

```diff
-         getSimpleName() {
-           return "keyboard"
+         this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
+       }
+       initRender(rr, Wr) {
+         const or = this.activeCamera ?? this._scene.activeCamera;
+         this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers … [truncated]
+       }
+       finishRender() {
+         const rr = this._scene;
+         this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (rr.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), rr._activeCamera = this._currentSceneCamera, this._currentSceneCamera  … [truncated]
+       }
+       render() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const or = this._engine.currentRenderPassId;
+         this._engine.currentRenderPassId = this._renderPassIds[rr], this.onBeforeRenderObservable.notifyObservers(rr);
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(rr);
+ ... (5 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L856-L994` → after: `L738-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L738-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L738-L763) · [Before (L856-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L856-L994)

```diff
-       }, (() => {
-         const bt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         pt = [(0, Rt.I)()], ht = [(0, Rt.I)()], At = [(0, Rt.I)()], Ut = [(0, Rt.I)()], Gt = [(0, Rt.I)()], et = [(0, Rt.I)()], kt = [(0, Rt.I)()], mt = [(0, Rt.I)()], Tt = [(0, Rt.I)()], Ot = [(0, Rt.I)()], rt = [(0, Rt.I)()], (0, Lt.h)(tt, null, rt, {
-           kind: "getter",
-           name: "useAltToZoom",
-           static: !1,
-           private: !1,
-           access: {
-             has: tt => "useAltToZoom" in tt,
-             get: tt => tt.useAltToZoom
-           },
-           metadata: bt
-         }, null, ft), (0, Lt.h)(null, null, pt, {
-           kind: "field",
-           name: "keysUp",
-           static: !1,
- ... (123 more removed lines; see GitHub link above)
+         Wr || this.onAfterRenderObservable.notifyObservers(rr), this._engine.currentRenderPassId = or
+       }
+       _checkReadiness() {
+         const rr = this._scene,
+           Wr = this._engine.currentRenderPassId;
+         let or = !0;
+         rr.getViewMatrix() || rr.updateTransformMatrix();
+         const mr = this.options.numPasses;
+         for (let xr = 0; xr < mr && or; xr++) {
+           const Wr = this.renderList ? this.renderList : rr.frameGraph ? rr.meshes : rr.getActiveMeshes().data,
+             Vr = this.renderList || rr.frameGraph ? Wr.length : rr.getActiveMeshes().length;
+           this._engine.currentRenderPassId = this._renderPassIds[xr], this.onBeforeRenderObservable.notifyObservers(xr);
+           let Zr = null,
+             dr = Vr;
+           this.getCustomRenderList && (Zr = this.getCustomRenderList(xr, Wr, Vr), Zr && (dr = Zr.length)), Zr || (Zr = Wr), this.options.doNotChangeAspectRatio || rr.updateTransformMatrix(!0);
+           for (let rr = 0; rr < dr && or; ++rr) {
+ ... (10 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L996-L1019` → after: `L765-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L765-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L765-L782) · [Before (L996-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L996-L1019)

```diff
-           },
-           metadata: bt
-         }, Ft, nt), bt && Object.defineProperty(tt, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: bt
-         })
-       })(), tt
-     })();
-     It.e.ArcRotateCameraKeyboardMoveInput = Ct;
-     var jt = ht(41957),
-       lt = ht(45023);
-     let Xt = (() => {
-       var tt;
-       let pt, ht, At, Gt = [],
- ... (8 more removed lines; see GitHub link above)
+             let mr = Wr._edgesRenderer,
+               xr = Wr.hasThinInstances;
+             if (Wr.jor) {
+               const rr = Wr.rmr;
+               rr.edgesShareWithInstances && rr._edgesRenderer?.isEnabled && (mr = rr._edgesRenderer, xr = !0)
+             } else Wr.Wmr && Wr.edgesShareWithInstances && (xr = !0);
+             !this.customRenderFunction && this.renderOpaqueMeshes && mr?.isEnabled && (mr.isReady(xr) || (or = !1))
+           }
+           if (this.renderParticles && rr.particlesEnabled) {
+             const Wr = this.particleSystemList || rr.Gw;
+             for (const rr of Wr) rr.isReady() || (or = !1)
+           }
+           if (this.renderSprites && rr.spritesEnabled) {
+             const Wr = this.spriteManagerList || rr.spriteManagers;
+             if (Wr)
+               for (const mr of Wr) rr.activeCamera && 0 === (mr.layerMask & rr.activeCamera.layerMask) || mr.isReady && !mr.isReady() && (or = !1)
+ ... (2 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1021-L1024` → after: `L784-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L784-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L784-L796) · [Before (L1021-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1021-L1024)

```diff
-         _computeDeltaFromMouseWheelLegacyEvent(tt, pt) {
-           let ht;
-           const Lt = .01 * tt * this.wheelDeltaPercentage * pt;
-           return ht = tt > 0 ? Lt / (1 + this.wheelDeltaPercentage) : Lt * (1 + this.wheelDeltaPercentage), ht
+         return this._engine.currentRenderPassId = Wr, or
+       }
+       _prepareRenderingManager() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const or = this._scene;
+         let mr, xr, Vr = null;
+         const Zr = this.renderList ? this.renderList : or.frameGraph ? or.meshes : or.getActiveMeshes().data,
+           dr = this.renderList || or.frameGraph ? Zr.length : or.getActiveMeshes().length;
+         if (this.getCustomRenderList && (Vr = this.getCustomRenderList(rr, Zr, dr)), Vr) mr = Vr.length, xr = this.forceLayerMaskCheck;
+         else {
+           if (this._defaultRenderListPrepared && !Wr && !this._engine.isWebGPU) return Zr;
+           this._defaultRenderListPrepared = !0, Vr = Zr, mr = dr, xr = !this.renderList || this.forceLayerMaskCheck
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1026-L1040` → after: `L798-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L798-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L798-L840) · [Before (L1026-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1026-L1040)

```diff
-         attachControl(tt) {
-           tt = Qt.j.BackCompatCameraNoPreventDefault(arguments), this._wheel = pt => {
-             if (pt.type !== kt.b.POINTERWHEEL) return;
-             const ht = pt.event;
-             let Lt;
-             const Rt = ht.deltaMode === lt.c.DOM_DELTA_LINE ? 40 : 1,
-               At = -ht.deltaY * Rt;
-             if (this.customComputeDeltaFromMouseWheel) Lt = this.customComputeDeltaFromMouseWheel(At, this, ht);
-             else if (this.wheelDeltaPercentage) {
-               if (Lt = this._computeDeltaFromMouseWheelLegacyEvent(At, this.camera.radius), Lt > 0) {
-                 const tt = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
-                 let pt = this.camera.radius,
-                   ht = tt + Lt;
-                 for (let Lt = 0; Lt < 20 && !(pt <= ht) && !(Math.abs(ht * this.camera.inertia) < .001); Lt++) pt -= ht, ht *= this.camera.inertia;
-                 pt = (0, Ut.Clamp)(pt, 0, Number.MAX_VALUE), Lt = this._computeDeltaFromMouseWheelLegacyEvent(At, pt)
+         const Rr = or.activeCamera,
+           gr = this.cameraForLOD ?? Rr,
+           Xr = or.getBoundingBoxRenderer?.();
+         if (or._activeMeshesFrozen && this._isFrozen) {
+           if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && Xr) {
+             Xr.reset();
+             for (let rr = 0; rr < this._activeBoundingBoxes.length; rr++) {
+               const Wr = this._activeBoundingBoxes.data[rr];
+               Xr.renderList.push(Wr)
+             }
+           }
+           return Vr
+         }
+         if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), Xr && Xr.reset(), this.renderMeshes) {
+           const rr = or.getRenderId(),
+             Wr = or.getFrameId();
+ ... (27 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1046-L1047` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L843) · [Before (L1046-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1046-L1047)

```diff
-             Lt && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(Lt)) : this.camera.movement.zoomAccumulatedPixels += Lt), ht.preventDefault && (tt || ht.preventDefault())
-           }, this._observer = this.camera.bJ()._inputManager._addCameraPointerObserver(this._wheel, kt.b.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.Eht(0)
+           }
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1049-L1050` → after: `L845-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L845-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L845-L858) · [Before (L1049-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1049-L1050)

```diff
-         detachControl() {
-           this._observer && (this.camera.bJ()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
+         if (this.enableBoundingBoxRendering && Xr && Wr)
+           for (let nr = 0; nr < Xr.renderList.length; nr++) {
+             const rr = Xr.renderList.data[nr];
+             this._activeBoundingBoxes.push(rr)
+           }
+         if (this._scene.particlesEnabled && this.renderParticles) {
+           this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
+           const rr = this.particleSystemList || or.Gw;
+           for (let Wr = 0; Wr < rr.length; Wr++) {
+             const or = rr[Wr],
+               mr = or.emitter;
+             or.isStarted() && mr && (!mr.position || mr.isEnabled()) && this._renderingManager.dispatchParticles(or)
+           }
+           this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1052-L1059` → after: `L860-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L860-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L860-L885) · [Before (L1052-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1052-L1059)

```diff
-         checkInputs() {
-           if (!this.zoomToMouseLocation) return;
-           const tt = this.camera;
-           if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(tt.inertialAlphaOffset) + Math.abs(tt.inertialBetaOffset) + Math.abs(tt.inertialRadiusOffset)) {
-             this._updateHitPlane(), tt.target.addInPlace(this._inertialPanning), tt.radius -= this._zoomToMouseRadiusOffset;
-             const pt = tt.movement.getFrameIndependentDecay(tt.inertia);
-             this._inertialPanning.scaleInPlace(pt), this._zoomToMouseRadiusOffset *= pt, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < Tt.d && (this._zoomToMouseRadiusOffset = 0)
-           }
+         return Vr
+       }
+       get renderingManager() {
+         return this._renderingManager
+       }
+       setRenderingOrder(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._renderingManager.setRenderingOrder(rr, Wr, or, mr)
+       }
+       setRenderingAutoClearDepthStencil(rr, Wr) {
+         let or = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           mr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._renderingManager.setRenderingAutoClearDepthStencil(rr, Wr, or, mr), this._renderingManager._useSceneAutoClearSetup = !1
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1061-L1062` → after: `L887-L1356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L887-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L887-L1356) · [Before (L1061-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1061-L1062)

```diff
-         getClassName() {
-           return "ArcRotateCameraMouseWheelInput"
+         if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(),  … [truncated]
+           for (const or of this._sceneUBOs) or.dispose();
+         this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
+       }
+       _rebuild() {
+         this.refreshRate === wr.REFRESHRATE_RENDER_ONCE && (this.refreshRate = wr.REFRESHRATE_RENDER_ONCE)
+       }
+       freeRenderingGroups() {
+         this._renderingManager && this._renderingManager.freeRenderingGroups()
+       }
+     }
+     wr.REFRESHRATE_RENDER_ONCE = 0, wr.REFRESHRATE_RENDER_ONEVERYFRAME = 1, wr.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
+     var Or = or(41263);
+     class kr extends lr.h {
+       get renderListPredicate() {
+         return this._objectRenderer.renderListPredicate
+ ... (454 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1064-L1065` → after: `L1358-L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1358-L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L1358-L1367) · [Before (L1064-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1064-L1065)

```diff
-         getSimpleName() {
-           return "mousewheel"
+       }
+     }
+     br.FragmentUrl = "passCube";
+     (() => {
+       var rr;
+       let Wr, or = Dr,
+         mr = [];
+       rr = class extends or {
+         get face() {
+           return this._effectWrapper.face
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1067-L1070` → after: `L1369-L1370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1369-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L1369-L1370) · [Before (L1067-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1067-L1070)

```diff
-         _updateHitPlane() {
-           const tt = this.camera,
-             pt = tt.target.subtract(tt.position);
-           this._hitPlane = jt.d.FromPositionAndNormal(tt.target, pt)
+         set face(rr) {
+           this._effectWrapper.face = rr
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1072-L1078` → after: `L1372-L1373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1372-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L1372-L1373) · [Before (L1072-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1072-L1078)

```diff
-         _getPosition() {
-           const tt = this.camera,
-             pt = tt.bJ(),
-             ht = pt.createPickingRay(pt.pointerX, pt.pointerY, bt.c.Identity(), tt, !1);
-           0 === tt.targetScreenOffset.x && 0 === tt.targetScreenOffset.y || (this._viewOffset.set(tt.targetScreenOffset.x, tt.targetScreenOffset.y, 0), tt.getViewMatrix().invertToRef(tt._cameraTransformMatrix), this._globalOffset = bt.s.TransformNormal(this._viewOffset, tt._camer … [truncated]
-           let Lt = 0;
-           return this._hitPlane && (Lt = ht.intersectsPlane(this._hitPlane) ?? 0), ht.origin.addInPlace(ht.direction.scaleInPlace(Lt))
+         getClassName() {
+           return "PassCubePostProcess"
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1080-L1095` → after: `L1375-L1390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1375-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L1375-L1390) · [Before (L1080-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1080-L1095)

```diff
-         _zoomToMouse(tt) {
-           const pt = this.camera,
-             ht = 1 - pt.inertia,
-             Lt = pt.movement.getFrameIndependentInputScale(pt.inertia);
-           if (pt.lowerRadiusLimit) {
-             const Rt = pt.lowerRadiusLimit ?? 0;
-             pt.radius - (this._zoomToMouseRadiusOffset + tt * Lt) / ht < Rt && (tt = ((pt.radius - Rt) * ht - this._zoomToMouseRadiusOffset) / Lt)
-           }
-           if (pt.upperRadiusLimit) {
-             const Rt = pt.upperRadiusLimit ?? 0;
-             pt.radius - (this._zoomToMouseRadiusOffset + tt * Lt) / ht > Rt && (tt = ((pt.radius - Rt) * ht - this._zoomToMouseRadiusOffset) / Lt)
-           }
-           const Rt = tt / ht / pt.radius,
-             At = this._getPosition(),
-             Ut = bt.n.ar[6];
-           At.subtractToRef(pt.target, Ut), Ut.scaleInPlace(Rt), Ut.scaleInPlace(ht), Ut.scaleInPlace(Lt), this._inertialPanning.addInPlace(Ut), this._zoomToMouseRadiusOffset += tt * Lt
+         constructor(rr, Wr) {
+           let or = arguments.length > 4 ? arguments[4] : void 0;
+           const xr = {
+             size: "number" === typeof Wr ? Wr : void 0,
+             camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+             samplingMode: arguments.length > 3 ? arguments[3] : void 0,
+             engine: or,
+             reusable: arguments.length > 5 ? arguments[5] : void 0,
+             textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
+             blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+             ...Wr
+           };
+           super(rr, cr.FragmentUrl, {
+             effectWrapper: "number" !== typeof Wr && Wr.effectWrapper ? void 0 : new br(rr, or, xr),
+             ...xr
+           }), (0, gr.k)(this, mr)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1097-L1098` → after: `L1392-L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1392-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L1392-L1393) · [Before (L1097-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1097-L1098)

```diff
-         _zeroIfClose(tt) {
-           Math.abs(tt.x) < Tt.d && (tt.x = 0), Math.abs(tt.y) < Tt.d && (tt.y = 0), Math.abs(tt.z) < Tt.d && (tt.z = 0)
+         static _Parse(Wr, or, mr, xr) {
+           return Br.c.Parse((() => new rr(Wr.name, Wr.options, or, Wr.renderTargetSamplingMode, Wr._engine, Wr.reusable)), Wr, mr, xr)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1101-L1117` → after: `L1396-L1399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1396-L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L1396-L1399) · [Before (L1101-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1101-L1117)

```diff
-         const bt = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         pt = [(0, Rt.I)()], ht = [(0, Rt.I)()], At = [(0, Rt.I)()], (0, Lt.h)(null, null, pt, {
-           kind: "field",
-           name: "wheelPrecision",
-           static: !1,
-           private: !1,
-           access: {
-             has: tt => "wheelPrecision" in tt,
-             get: tt => tt.wheelPrecision,
-             set: (tt, pt) => {
-               tt.wheelPrecision = pt
-             }
-           },
-           metadata: bt
-         }, Gt, et), (0, Lt.h)(null, null, ht, {
-           kind: "field",
- ... (1 more removed lines; see GitHub link above)
+         const xr = "function" === typeof Symbol && Symbol.metadata ? Object.create(or[Symbol.metadata] ?? null) : void 0;
+         Wr = [(0, Er.G)()], (0, gr.g)(rr, null, Wr, {
+           kind: "getter",
+           name: "face",
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1121-L1125` → after: `L1403-L1404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1403-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L1403-L1404) · [Before (L1121-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1121-L1125)

```diff
-             has: tt => "zoomToMouseLocation" in tt,
-             get: tt => tt.zoomToMouseLocation,
-             set: (tt, pt) => {
-               tt.zoomToMouseLocation = pt
-             }
+             has: rr => "face" in rr,
+             get: rr => rr.face
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1128-L1141` → after: `L1407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L1407) · [Before (L1128-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1128-L1141)

```diff
-         }, mt, Ot), (0, Lt.h)(null, null, At, {
-           kind: "field",
-           name: "wheelDeltaPercentage",
-           static: !1,
-           private: !1,
-           access: {
-             has: tt => "wheelDeltaPercentage" in tt,
-             get: tt => tt.wheelDeltaPercentage,
-             set: (tt, pt) => {
-               tt.wheelDeltaPercentage = pt
-             }
-           },
-           metadata: bt
-         }, rt, ft), bt && Object.defineProperty(tt, Symbol.metadata, {
+         }, null, mr), xr && Object.defineProperty(rr, Symbol.metadata, {
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1147` → after: `L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L1413) · [Before (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1147)

```diff
-       })(), tt
+       })()
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1149-L1153` → after: `L1415-L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1415-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L1415-L1438) · [Before (L1149-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1149-L1153)

```diff
-     It.e.ArcRotateCameraMouseWheelInput = Xt;
-     var st, dt, Wt = ht(44716);
-     class ut extends It.g {
-       constructor(tt) {
-         super(tt)
+     var Gr = or(41488);
+     Gr.d, Gr.b;
+     or(53825);
+     var tr = or(41481);
+     const er = "image/png",
+       Ir = [134, 22, 135, 150, 246, 214, 150, 54];
+ 
+     function vr(rr) {
+       const Wr = new DataView(rr.buffer, rr.byteOffset, rr.byteLength);
+       let or = 0;
+       for (let Zr = 0; Zr < Ir.length; Zr++)
+         if (Wr.getUint8(or++) !== Ir[Zr]) return Lr.c.Error("Not a babylon environment map"), null;
+       let mr, xr = "";
+       for (; mr = Wr.getUint8(or++);) xr += String.fromCharCode(mr);
+       let Vr = JSON.parse(xr);
+       return Vr = Mr(Vr), Vr.binaryDataPosition = or, Vr.specular && (Vr.specular.lodGenerationScale = Vr.specular.lodGenerationScale || .8), Vr
+ ... (8 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1155-L1156` → after: `L1440-L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1440-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L1440-L1452) · [Before (L1155-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1155-L1156)

```diff
-       addMouseWheel() {
-         return this.add(new Xt), this
+     }
+ 
+     function Jr(rr, Wr) {
+       const or = (Wr = Mr(Wr)).specular;
+       let mr = Math.log2(Wr.width);
+       if (mr = Math.round(mr) + 1, or.mipmaps.length !== 6 * mr) throw new Error(`Unsupported specular mipmaps number "${or.mipmaps.length}"`);
+       const xr = new Array(mr);
+       for (let Vr = 0; Vr < mr; Vr++) {
+         xr[Vr] = new Array(6);
+         for (let mr = 0; mr < 6; mr++) {
+           const Zr = or.mipmaps[6 * Vr + mr];
+           xr[Vr][mr] = new Uint8Array(rr.buffer, rr.byteOffset + Wr.binaryDataPosition + Zr.position, Zr.length)
+         }
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1158-L1159` → after: `L1454-L1466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1454-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L1454-L1466) · [Before (L1158-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1158-L1159)

```diff
-       addPointers() {
-         return this.add(new Dt), this
+       return xr
+     }
+ 
+     function qr(rr, Wr) {
+       Wr = Mr(Wr);
+       const or = new Array(6),
+         mr = Wr.irradiance?.irradianceTexture;
+       if (mr) {
+         if (6 !== mr.faces.length) throw new Error(`Incorrect irradiance texture faces number "${mr.faces.length}"`);
+         for (let xr = 0; xr < 6; xr++) {
+           const Vr = mr.faces[xr];
+           or[xr] = new Uint8Array(rr.buffer, rr.byteOffset + Wr.binaryDataPosition + Vr.position, Vr.length)
+         }
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1161-L1162` → after: `L1468-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1468-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L1468-L1564) · [Before (L1161-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1161-L1162)

```diff
-       addKeyboard() {
-         return this.add(new Ct), this
+       return or
+     }
+ 
+     function Hr(rr, Wr, or) {
+       const mr = (or = Mr(or)).specular;
+       if (!mr) return Promise.resolve([]);
+       rr._lodGenerationScale = mr.lodGenerationScale;
+       const Vr = [],
+         Zr = Jr(Wr, or);
+       Vr.push(Tr(rr, Zr, or.imageType));
+       const dr = or.irradiance?.irradianceTexture;
+       if (dr) {
+         const mr = qr(Wr, or);
+         let Zr = null;
+         or.irradiance?.irradianceTexture?.dominantDirection && (Zr = xr.j.FromArray(or.irradiance.irradianceTexture.dominantDirection)), Vr.push(Yr(rr, mr, dr.size, or.imageType, Zr))
+       }
+ ... (81 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1164-L1178` → after: `L1566-L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1566-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L1566-L1590) · [Before (L1164-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1164-L1178)

```diff
-     }(st = ut.prototype).addVRDeviceOrientation ?? (st.addVRDeviceOrientation = (0, Wt.j)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (dt = ut.prototype).addGamepad ?? (dt.addGamepad = (0, Wt.j)("ArcRotateCameraInputsManager", "addGamepad"));
-     var Pt = ht(41278),
-       gt = ht(45057),
-       Ft = ht(45063);
-     class nt extends gt.e {
-       constructor(tt, pt, ht) {
-         super(tt, pt, ht), this.input = new Ft.e({
-           pan: (tt, pt) => {
-             this.panAccumulatedPixels.x += tt, this.panAccumulatedPixels.y += pt
-           },
-           rotate: (tt, pt) => {
-             this.rotationAccumulatedPixels.x += tt, this.rotationAccumulatedPixels.y += pt
-           },
-           zoom: tt => {
-             this.zoomAccumulatedPixels += tt
+       const pr = [];
+       for (let or = 0; or < Wr.length; or++)
+         for (let mr = 0; mr < 6; mr++) {
+           const xr = Wr[or][mr],
+             Vr = (0, tr.j)(xr),
+             dr = new Blob([Vr], {
+               type: Zr
+             }),
+             Rr = URL.createObjectURL(dr);
+           let gr;
+           if (Xr._features.forceBitmapOverHTMLImageElement) gr = Xr.createImageBitmap(dr, {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none"
+           }).then((async Wr => await ur(Wr, Xr, nr, Er, Rr, mr, or, Sr, Nr, Br, rr)));
+           else {
+             const Wr = new Image;
+ ... (9 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1180` → after: `L1592-L1609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1592-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L1592-L1609) · [Before (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1180)

```diff
-         }, (() => this._createDefaultInputMap()))
+           pr.push(gr)
+         }
+       if (await Promise.all(pr), Wr.length < gr) {
+         let or;
+         const mr = Math.pow(2, gr - 1 - Wr.length),
+           xr = mr * mr * 4;
+         switch (rr.type) {
+           case 0:
+             or = new Uint8Array(xr);
+             break;
+           case 2:
+             or = new Uint16Array(xr);
+             break;
+           case 1:
+             or = new Float32Array(xr)
+         }
+ ... (2 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1182-L1220` → after: `L1611-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1611-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L1611-L1613) · [Before (L1182-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1182-L1220)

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
- ... (23 more removed lines; see GitHub link above)
+       if (Br) {
+         const Wr = rr._irradianceTexture;
+         rr._irradianceTexture = null, Xr._releaseTexture(rr), Br._swapAndDie(rr), rr._irradianceTexture = Wr
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1225` → after: `L1619-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1619-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L1619-L1622) · [Before (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1225)

```diff
-       return isNaN(tt) ? pt : tt
+       const or = (Wr = Mr(Wr)).irradiance;
+       if (!or) return;
+       const mr = new Zr.d;
+       xr.j.FromArrayToRef(or.x, 0, mr.x), xr.j.FromArrayToRef(or.y, 0, mr.y), xr.j.FromArrayToRef(or.z, 0, mr.z), xr.j.FromArrayToRef(or.xx, 0, mr.xx), xr.j.FromArrayToRef(or.yy, 0, mr.yy), xr.j.FromArrayToRef(or.zz, 0, mr.zz), xr.j.FromArrayToRef(or.yz, 0, mr.yz), xr.j.FromArray … [truncated]
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1227-L1459` → after: `L1624-L1644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1624-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L1624-L1644) · [Before (L1227-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1227-L1459)

```diff
-     let Zt = (() => {
-         var tt;
-         let pt, ht, Gt, kt, mt, rt, ft, It, Yt, Bt, Dt, Mt, Ct, jt, lt, Xt, st, dt, Wt, Pt, gt, Ft, Zt, yt, Nt, wt, xt, Ht, Vt = ot.i,
-           ct = [],
-           zt = [],
-           Et = [],
-           St = [],
-           Jt = [],
-           tp = [],
-           pp = [],
-           hp = [],
-           Lp = [],
-           Rp = [],
-           Ap = [],
-           bp = [],
-           Up = [],
- ... (217 more removed lines; see GitHub link above)
+     var ir = or(53788);
+     let Pr = !1;
+     class jr {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData(rr, Wr, or, mr, xr) {
+         if (Array.isArray(rr)) return;
+         const Vr = vr(rr);
+         if (Vr) {
+           Wr.width = Vr.width, Wr.height = Vr.width;
+           try {
+             Pr || (Pr = !0, Rr.b.prototype._sphericalPolynomialTargetSize = 0, Rr.b.prototype.forceSphericalPolynomialsRecompute = function() {
+               this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+             }, Object.defineProperty(Rr.b.prototype, "sphericalPolynomial", {
+               get: function() {
+ ... (5 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1461-L1465` → after: `L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L1646) · [Before (L1461-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1461-L1465)

```diff
-               });
-             !tt && ht ? pt.inputMap.splice(pt.inputMap.indexOf(ht), 1) : tt && !ht && pt.addEntry({
-               source: "keyboard",
-               modifiers: {
-                 ctrl: !0
+                 return null
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1467-L1478` → after: `L1648-L1649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1648-L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L1648-L1649) · [Before (L1467-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1467-L1478)

```diff
-               interaction: "pan"
-             });
-             const Lt = pt.getEntry("pointer", "pan", {
-               modifiers: {
-                 ctrl: !0
-               }
-             });
-             !tt && Lt ? pt.inputMap.splice(pt.inputMap.indexOf(Lt), 1) : tt && !Lt && pt.addEntry({
-               source: "pointer",
-               button: 0,
-               modifiers: {
-                 ctrl: !0
+               set: function(rr) {
+                 this._texture && (this._texture._sphericalPolynomial = rr)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1480-L1500` → after: `L1651-L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1651-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L1651-L1659) · [Before (L1480-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1480-L1500)

```diff
-               interaction: "pan"
-             })
-           }
-           get _panningMouseButton() {
-             return this._panningMouseButtonInternal
-           }
-           set _panningMouseButton(tt) {
-             this._panningMouseButtonInternal = tt;
-             const pt = this.movement.input.getEntry("pointer", "pan", {
-               modifiers: {}
-             });
-             pt && (pt.button = tt)
-           }
-           get isInterpolating() {
-             return this._isInterpolating
-           }
- ... (5 more removed lines; see GitHub link above)
+               enumerable: !0,
+               configurable: !0
+             })), yr(Wr, Vr), Hr(Wr, rr, Vr).then((() => {
+               Wr.isReady = !0, Wr.onLoadedObservable.notifyObservers(Wr), Wr.onLoadedObservable.clear(), mr && mr()
+             }), (rr => {
+               xr?.("Can not upload environment levels", rr)
+             }))
+           } catch (Zr) {
+             xr?.("Can not upload environment file", Zr)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1502-L1521` → after: `L1661-L1693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1661-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L1661-L1693) · [Before (L1502-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1502-L1521)

```diff
-           set useBouncingBehavior(tt) {
-             tt !== this.useBouncingBehavior && (tt ? (this._bouncingBehavior = new Kt, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
-           }
-           get framingBehavior() {
-             return this._framingBehavior
-           }
-           get useFramingBehavior() {
-             return null != this._framingBehavior
-           }
-           set useFramingBehavior(tt) {
-             tt !== this.useFramingBehavior && (tt ? (this._framingBehavior = new it, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
-           }
-           get autoRotationBehavior() {
-             return this._autoRotationBehavior
-           }
-           get useAutoRotationBehavior() {
- ... (4 more removed lines; see GitHub link above)
+         } else xr && xr("Can not parse the environment file", null)
+       }
+       loadData() {
+         throw ".env not supported in 2d."
+       }
+     }
+   },
+   53821: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => gr,
+       h: () => Xr
+     });
+     var mr = or(41544),
+       xr = or(41637),
+       Vr = or(41203),
+       Zr = or(41222),
+ ... (17 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1523-L1549` → after: `L1695-L1898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1695-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L1695-L1898) · [Before (L1523-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1523-L1549)

```diff
-           constructor(tt, pt, ht, Rt, Ut, Gt) {
-             var et;
-             let kt = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
-             super(tt, bt.s.Zero(), Gt, kt), et = this, this.alpha = ((0, Lt.l)(this, ct), (0, Lt.l)(this, zt, void 0)), this.beta = ((0, Lt.l)(this, Et), (0, Lt.l)(this, St, void 0)), this.radius = ((0, Lt.l)(this, Jt), (0, Lt.l)(this, tp, void 0)), this.overrideCloneAlphaBetaRad … [truncated]
-               let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-               ht ? (et.setPosition(pt), et.NT && et.NT(ht)) : et._previousPosition.Jw(et._position);
-               const Lt = Math.cos(et.alpha),
-                 Rt = Math.sin(et.alpha),
-                 At = Math.cos(et.beta);
-               let bt = Math.sin(et.beta);
-               0 === bt && (bt = 1e-4);
-               const Ut = et._getTargetPosition();
-               et._computationVector.MLt(et.radius * Lt * bt, et.radius * At, et.radius * Rt * bt), Ut.addToRef(et._computationVector, et._newPosition), et._position.Jw(et._newPosition);
-               let Gt = et.upVector;
-               et.allowUpsideDown && et.beta < 0 && (Gt = Gt.clone(), Gt = Gt.Of()), et._computeViewMatrix(et._position, Ut, Gt), et._viewMatrix.addAtIndex(12, et.targetScreenOffset.x), et._viewMatrix.addAtIndex(13, et.targetScreenOffset.y), et._collisionTriggered = !1
-             }, this.gm = bt.s.Zero(), Ut && this.setTarget(Ut), this.alpha = pt, this.beta = ht, this.radius = Rt, this.getViewMatrix(), this.inputs = new ut(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new nt(this.bJ(), this._position), this.mo … [truncated]
- ... (11 more removed lines; see GitHub link above)
+         }))
+       }
+       setViewport() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
+         this.engine.setViewport(rr)
+       }
+       bindBuffers(rr) {
+         this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, rr)
+       }
+       applyEffectWrapper(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         this.engine.setState(!0), this.engine.depthCullingState.depthTest = Wr, this.engine.stencilState.stencilTest = or, this.engine.enableEffect(rr.drawWrapper), this.bindBuffers(rr.effect), rr.onApplyObservable.notifyObservers({})
+       }
+       saveStates() {
+         this._savedStateDepthTest = this.engine.depthCullingState.depthTest, this._savedStateStencilTest = this.engine.stencilState.stencilTest
+ ... (188 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1551-L1580` → after: `L1900-L1936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1900-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L1900-L1936) · [Before (L1551-L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1551-L1580)

```diff
-             const tt = this._getLockedTargetPosition();
-             return tt || this.gm
-           }
-           storeState() {
-             return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
-           }
-           _restoreStateValues() {
-             return this.hasStateStored() && this.restoreStateInterpolationFactor > Tt.d && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreState … [truncated]
-           }
-           stopInterpolation() {
-             this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
-           }
-           interpolateTo() {
-             let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
-               pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
-               ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
- ... (14 more removed lines; see GitHub link above)
+             const Sr = {
+               size: nr,
+               right: Vr,
+               left: xr,
+               up: Zr,
+               down: Rr,
+               front: gr,
+               back: Xr,
+               format: 5,
+               type: xr instanceof Float32Array ? 1 : 0,
+               gammaSpace: Br
+             };
+             rr(this.ConvertCubeMapToSphericalPolynomial(Sr))
+           }))
+         }))
+       }
+ ... (21 more added lines; see GitHub link above)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1583-L1608` → after: `L1939-L1956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1939-L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L1939-L1956) · [Before (L1583-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1583-L1608)

```diff
-           detachControl() {
-             this.inputs.detachElement(), this._reset && this._reset()
-           }
-           _applyRotationAndZoomDelta(tt, pt, ht) {
-             const Lt = this.invertRotation ? -1 : 1;
-             let Rt = tt * this._calculateHandednessMultiplier();
-             this.beta < 0 && (Rt *= -1), this.alpha += Rt * Lt, this.beta += pt * Lt, this.radius -= ht
-           }
-           _applyPanDelta(tt, pt) {
-             const ht = bt.n.ar[0].MLt(tt, pt, pt);
-             if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), ht.multiplyInPlace(this.panningAxis), bt.s.TransformNormalToRef(ht, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
-               const tt = this.upVector,
-                 pt = bt.s.CrossToRef(this._transformedDirection, tt, this._transformedDirection);
-               bt.s.CrossToRef(tt, pt, this._transformedDirection)
-             } else this.panningAxis.y || (this._transformedDirection.y = 0);
-             if (!this._targetHost)
- ... (10 more removed lines; see GitHub link above)
+         }
+         if (rr instanceof Float32Array) return Zr;
+         const gr = new(0, rr.constructor)(Vr);
+         for (let Xr = 0; Xr < Vr; Xr++) gr[Xr] = Zr[Xr] + .5 | 0;
+         return gr
+       }
+       static ConvertCubeMapToSphericalPolynomial(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const or = Wr > 0 ? this._NearestPow2Floor(Wr) : 0;
+         if (or > 0 && rr.size > or) {
+           const Wr = 5 === rr.format ? 4 : 3,
+             mr = ["right", "left", "up", "down", "front", "back"],
+             xr = {};
+           for (const Vr of mr) xr[Vr] = this._DownsampleFace(rr[Vr], rr.size, or, Wr);
+           rr = {
+             ...rr,
+ ... (2 more added lines; see GitHub link above)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1610-L1754` → after: `L1958-L1989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1958-L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L1958-L1989) · [Before (L1610-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1610-L1754)

```diff
-           _checkInputs() {
-             if (this._collisionTriggered) return;
-             this.inputs.checkInputs();
-             let tt = !1;
-             this.movement.computeCurrentFrameDeltas();
-             const pt = this.movement.rotationDeltaCurrentFrame,
-               ht = this.movement.zoomDeltaCurrentFrame,
-               Lt = this.movement.panDeltaCurrentFrame;
-             if (0 === pt.x && 0 === pt.y && 0 === ht && 0 === Lt.x && 0 === Lt.y || (tt = !0, 0 === pt.x && 0 === pt.y && 0 === ht || this._applyRotationAndZoomDelta(pt.x, pt.y, ht), 0 === Lt.x && 0 === Lt.y || this._applyPanDelta(Lt.x, Lt.y)), 0 === this._inertialAlphaOffset &&  … [truncated]
-               this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
-               const pt = this._panningEpsilon;
-               Math.abs(this.inertialPanningX) < pt && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < pt && (this.inertialPanningY = 0), tt = !0
-             }
-             if (tt) this.stopInterpolation();
-             else if (this._isInterpolating) {
-               let tt = !1;
- ... (129 more removed lines; see GitHub link above)
+         }
+         const mr = new Vr.c;
+         let Rr = 0;
+         const gr = 2 / rr.size,
+           Xr = gr,
+           nr = .5 * gr,
+           Sr = nr - 1;
+         for (let Vr = 0; Vr < 6; Vr++) {
+           const Wr = this._FileFaces[Vr],
+             or = rr[Wr.name];
+           let Er = Sr;
+           const Br = 5 === rr.format ? 4 : 3;
+           for (let Vr = 0; Vr < rr.size; Vr++) {
+             let Nr = Sr;
+             for (let Xr = 0; Xr < rr.size; Xr++) {
+               const Sr = Wr.worldAxisForFileX.scale(Nr).add(Wr.worldAxisForFileY.scale(Er)).add(Wr.worldAxisForNormal);
+ ... (16 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1756-L1770` → after: `L1991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L1991) · [Before (L1756-L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1756-L1770)

```diff
-             super._updateRigCameras()
-           }
-           _calculateLowerRadiusFromModelBoundingSphere(tt, pt) {
-             let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-             const Lt = bt.s.Distance(tt, pt),
-               Rt = this.bJ().Vr().getAspectRatio(this),
-               At = Math.tan(this.fov / 2),
-               Ut = At * Rt,
-               Gt = .5 * Lt * ht,
-               et = Gt * Math.sqrt(1 + 1 / (Ut * Ut)),
-               kt = Gt * Math.sqrt(1 + 1 / (At * At));
-             return Math.max(et, kt)
-           }
-           dispose() {
-             this.inputs.clear(), super.dispose()
+             Er += Xr
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1772-L1773` → after: `L1993-L2054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L1993-L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L1993-L2054) · [Before (L1772-L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1772-L1773)

```diff
-           getClassName() {
-             return "ArcRotateCamera"
+         }
+         const Er = 6 * (4 * Math.PI) / 6 / Rr;
+         return mr.scaleInPlace(Er), mr.convertIncidentRadianceToIrradiance(), mr.convertIrradianceToLambertianRadiance(), Vr.d.FromHarmonics(mr)
+       }
+     }
+     gr._FileFaces = [new Rr("right", new mr.j(1, 0, 0), new mr.j(0, 0, -1), new mr.j(0, -1, 0)), new Rr("left", new mr.j(-1, 0, 0), new mr.j(0, 0, 1), new mr.j(0, -1, 0)), new Rr("up", new mr.j(0, 1, 0), new mr.j(1, 0, 0), new mr.j(0, 0, 1)), new Rr("down", new mr.j(0, -1, 0), ne … [truncated]
+   },
+   53825: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       Dispose: () => Dr,
+       DumpData: () => zr,
+       DumpDataAsync: () => Ur,
+       DumpFramebuffer: () => Nr,
+       DumpTools: () => pr,
+       EncodeImageAsync: () => Br,
+       RegisterDumpTools: () => Lr
+ ... (46 more added lines; see GitHub link above)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L1775-L2155` → after: `L2056-L2058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR2056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L2056-L2058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L2056-L2058) · [Before (L1775-L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L1775-L2155)

```diff
-         }, (() => {
-           const At = "function" === typeof Symbol && Symbol.metadata ? Object.create(Vt[Symbol.metadata] ?? null) : void 0;
-           pt = [(0, Rt.I)()], ht = [(0, Rt.I)()], Gt = [(0, Rt.I)()], kt = [(0, Rt.I)()], mt = [(0, Rt.H)("target")], rt = [(0, Rt.u)("targetHost")], ft = [(0, Rt.I)()], It = [(0, Rt.I)()], Yt = [(0, Rt.I)()], Bt = [(0, Rt.I)()], Dt = [(0, Rt.I)()], Mt = [(0, Rt.I)()], Ct = [(0,  … [truncated]
-             kind: "getter",
-             name: "inertialAlphaOffset",
-             static: !1,
-             private: !1,
-             access: {
-               has: tt => "inertialAlphaOffset" in tt,
-               get: tt => tt.inertialAlphaOffset
-             },
-             metadata: At
-           }, null, ct), (0, Lt.h)(tt, null, It, {
-             kind: "getter",
-             name: "inertialBetaOffset",
-             static: !1,
- ... (365 more removed lines; see GitHub link above)
+         }
+       }()), await nr
+     }
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L2157-L2232` → after: `L2060-L2141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR2060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L2060-L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L2060-L2141) · [Before (L2157-L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L2157-L2232)

```diff
-         var tt;
-         let pt, ht, Gt = Ut.d,
-           et = [],
-           kt = [],
-           mt = [],
-           Tt = [];
-         return tt = class extends Gt {
-           constructor(tt, pt, ht, Rt) {
-             super(tt, ht, Rt), this.groundColor = (0, Lt.l)(this, et, new bt.c(0, 0, 0)), this.direction = ((0, Lt.l)(this, kt), (0, Lt.l)(this, mt, void 0)), (0, Lt.l)(this, Tt), this.direction = pt || At.s.Up()
-           }
-           _buildUniformLayout() {
-             this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniform … [truncated]
-           }
-           getClassName() {
-             return "HemisphericLight"
-           }
- ... (60 more removed lines; see GitHub link above)
+       var rr;
+       let Wr, or = [];
+       return rr = class {
+         static async EncodeImageAsync(rr, Wr, or, mr, xr, Zr) {
+           const dr = await Sr(),
+             Rr = dr.dumpEngine;
+           Rr.engine.setSize(Wr, or, !0);
+           const gr = Rr.engine.createRawTexture(rr, Wr, or, 5, !1, !xr, 1);
+           return Rr.renderer.setViewport(), Rr.renderer.applyEffectWrapper(Rr.wrapper), Rr.wrapper.effect._bindTexture("textureSampler", gr), Rr.renderer.draw(), gr.dispose(), await new Promise(((rr, Wr) => {
+             Vr.g.ToBlob(dr.canvas, (or => {
+               or ? rr(or) : Wr(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
+             }), mr, Zr)
+           }))
+         }
+       }, (() => {
+         const xr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+ ... (66 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/334.js` (Changed code · before: `L2235` → after: `L2144-L2146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04aeR2144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1c8e2895090360fd578b5a4e73ed718ccd68256e4dd844867179aa87a14c04ae) · [After (L2144-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/334.js#L2144-L2146) · [Before (L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/334.js#L2235)

```diff
-       mt || (mt = !0, Gt.c.AddNodeConstructor("Light_Type_3", ((tt, pt) => () => new kt(tt, At.s.Zero(), pt))), (0, et.e)("BABYLON.HemisphericLight", kt))
+       if (Kr) return;
+       Kr = !0;
+       Vr.g.DumpData = zr, Vr.g.DumpDataAsync = Ur, Vr.g.DumpFramebuffer = Nr
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/335.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/335.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/335.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/335.js#L4-L6)

```diff
-   45230: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Rt
+   53795: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       _IESTextureLoader: () => dr
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/335.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/335.js#L8)

```diff
-     var Lt = ht(44840);
+     var mr = or(41396);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L11-L78` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/335.js#L11) · [Before (L11-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/335.js#L11-L78)

```diff
-       return class extends tt {
-         constructor() {
-           super(...arguments);
-           const tt = new.target;
-           if (!tt[Symbol.metadata]) {
-             const pt = Object.getPrototypeOf(tt)?.[Symbol.metadata];
-             tt[Symbol.metadata] = pt ? Object.create(pt) : {}
-           }
-           const pt = (0, Lt.b)(tt[Symbol.metadata]);
-           pt._imageProcessingConfiguration || (pt._imageProcessingConfiguration = {
-             type: 9,
-             sourceName: void 0
-           })
-         }
-         get imageProcessingConfiguration() {
-           return this._imageProcessingConfiguration
- ... (52 more removed lines; see GitHub link above)
+       return rr.split(" ").filter((rr => "" !== rr)).map((rr => parseFloat(rr)))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L88-L114` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/335.js#L14-L17) · [Before (L88-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/335.js#L88-L114)

```diff
-     function Rt(tt) {
-       return class extends tt {
-         constructor() {
-           super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING … [truncated]
-         }
-       }
-     }
-     class At extends Lt.d {
-       constructor() {
-         super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this. … [truncated]
-       }
-     }
-   },
-   45192: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => mt
- ... (11 more removed lines; see GitHub link above)
+     function Vr(rr, Wr, or) {
+       for (; or.length !== Wr;) {
+         const Wr = xr(rr.lines[rr.index++]);
+         or.push(...Wr)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L403-L407` → after: `L21-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L21-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/335.js#L21-L44) · [Before (L403-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/335.js#L403-L407)

```diff
-     function At(tt, pt) {
-       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
-       const Lt = pt(tt);
-       if (!Number.isInteger(Lt) || Lt < 0 || Lt > ht) throw new Error(`Invalid geometry object ID ${Lt} for mesh "${tt.name}". Object IDs must be integers between 0 and 0x${ht.toString(16).toUpperCase()}.`);
-       return Lt
+     function Zr(rr, Wr, or) {
+       let xr = 0,
+         Vr = 0,
+         Zr = 0,
+         dr = 0,
+         Rr = 0,
+         gr = 0;
+       for (let mr = 0; mr < rr.numberOfHorizontalAngles - 1; mr++)
+         if (or < rr.horizontalAngles[mr + 1] || mr === rr.numberOfHorizontalAngles - 2) {
+           Vr = mr, Zr = rr.horizontalAngles[mr], dr = rr.horizontalAngles[mr + 1];
+           break
+         } for (let mr = 0; mr < rr.numberOfVerticalAngles - 1; mr++)
+         if (Wr < rr.verticalAngles[mr + 1] || mr === rr.numberOfVerticalAngles - 2) {
+           xr = mr, Rr = rr.verticalAngles[mr], gr = rr.verticalAngles[mr + 1];
+           break
+         } const Xr = dr - Zr,
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L982-L1332` → after: `L48-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L48-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/335.js#L48-L88) · [Before (L982-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/335.js#L982-L1332)

```diff
-         this.previousWorldMatrices = {}, this.previousBones = {}
-       }
-       static AddUniforms(tt) {
-         tt.push("previousWorld", "previousViewProjection", "mPreviousBones")
-       }
-       static AddSamplers(tt) {}
-       bindForSubMesh(tt, pt, ht, Lt, Rt) {
-         if (pt.prePassRenderer && pt.prePassRenderer.enabled && pt.prePassRenderer.currentRTisSceneRT && (-1 !== pt.prePassRenderer.getIndex(2) || -1 !== pt.prePassRenderer.getIndex(11))) {
-           this.previousWorldMatrices[ht.uniqueId] || (this.previousWorldMatrices[ht.uniqueId] = Lt.clone()), this.previousViewProjection || (this.previousViewProjection = pt.getTransformMatrix().clone(), this.currentViewProjection = pt.getTransformMatrix().clone());
-           const Rt = pt.Vr();
-           this.currentViewProjection.updateFlag !== pt.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = Rt.frameId, this.previousViewProjection.Jw(this.currentViewProjection), this.currentViewProjection.Jw(pt.getTransformMatrix())) : this._lastUpdateFrameId !== Rt.fra … [truncated]
-         }
-       }
-     }
-   },
-   45224: (tt, pt, ht) => {
- ... (335 more removed lines; see GitHub link above)
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".ies not supported in Cube."
+       }
+       loadData(rr, Wr, or) {
+         const mr = function(rr) {
+           const Wr = {
+               lines: new TextDecoder("utf-8").decode(rr).split("\n"),
+               index: 0
+             },
+             or = {
+               version: Wr.lines[0],
+               candelaValues: [],
+               horizontalAngles: [],
+               verticalAngles: [],
+ ... (25 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/335.js` (Changed code · before: `L1334-L2728` → after: `L90-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdcR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-33f8e056e154c3c17a241e6f5fec775e11bcfb9a3c849faad03bf098b9c8acdc) · [After (L90-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/335.js#L90-L99) · [Before (L1334-L2728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/335.js#L1334-L2728)

```diff
-           get opacityFresnelParameters() {
-             return (0, Lt.c)(this, Vt, "f")
-           }
-           set opacityFresnelParameters(tt) {
-             (0, Lt.e)(this, Vt, tt, "f")
-           }
-           get reflectionFresnelParameters() {
-             return (0, Lt.c)(this, ct, "f")
-           }
-           set reflectionFresnelParameters(tt) {
-             (0, Lt.e)(this, ct, tt, "f")
-           }
-           get refractionFresnelParameters() {
-             return (0, Lt.c)(this, zt, "f")
-           }
-           set refractionFresnelParameters(tt) {
- ... (1379 more removed lines; see GitHub link above)
+           return {
+             width: 180,
+             height: 1,
+             data: Xr
+           }
+         }(new Uint8Array(rr.buffer, rr.byteOffset, rr.byteLength));
+         or(mr.width, mr.height, !!Wr.useMipMaps, !1, (() => {
+           const rr = Wr.pD();
+           Wr.type = 1, Wr.format = 6, Wr._gammaSpace = !1, rr._uploadDataToTextureDirectly(Wr, mr.data)
+         }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/336.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/336.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/336.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/336.js#L4-L6)

```diff
-   45136: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Lt
+   53807: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       _BasisTextureLoader: () => Dr
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L8-L2029` → after: `L8-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/336.js#L8-L28) · [Before (L8-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/336.js#L8-L2029)

```diff
-     class Lt {
-       constructor(tt, pt, ht) {
-         this.bu = tt, this.bv = pt, this.LO = ht, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
-       }
-     }
-   },
-   45146: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => bt
-     });
-     var Lt = ht(41239),
-       Rt = ht(41225),
-       At = ht(41232);
-     class bt {
-       constructor(tt, pt, ht) {
-         this.vectors = (0, Lt.c)(8, Rt.s.Zero), this.center = Rt.s.Zero(), this.centerWorld = Rt.s.Zero(), this.extendSize = Rt.s.Zero(), this.extendSizeWorld = Rt.s.Zero(), this.directions = (0, Lt.c)(3, Rt.s.Zero), this.vectorsWorld = (0, Lt.c)(8, Rt.s.Zero), this.minimumWorld  … [truncated]
- ... (2006 more removed lines; see GitHub link above)
+     var mr, xr = or(41513),
+       Vr = or(41230),
+       Zr = or(43383),
+       dr = or(41200);
+ 
+     function Rr() {
+       const rr = 0,
+         Wr = 1,
+         or = 2,
+         mr = 3,
+         xr = 6,
+         Vr = 8,
+         Zr = 9,
+         dr = 10,
+         Rr = 14;
+       let gr = null;
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2031-L2032` → after: `L30-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L30-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/336.js#L30-L46) · [Before (L2031-L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/336.js#L2031-L2032)

```diff
-           const tt = pt.getShadowMap();
-           tt && tt.renderList && tt.renderList.length > 0 && (Ut.shadowEnabled = !0, pt.prepareDefines(Rt, Lt))
+           Zr = function(rr, Wr, or, mr) {
+             const xr = new Uint16Array(4),
+               Vr = new Uint16Array(or * mr),
+               Zr = or / 4,
+               dr = mr / 4;
+             for (let Rr = 0; Rr < dr; Rr++)
+               for (let mr = 0; mr < Zr; mr++) {
+                 const dr = Wr + 8 * (Rr * Zr + mr);
+                 xr[0] = rr[dr] | rr[dr + 1] << 8, xr[1] = rr[dr + 2] | rr[dr + 3] << 8, xr[2] = (2 * (31 & xr[0]) + 1 * (31 & xr[1])) / 3 | (2 * (2016 & xr[0]) + 1 * (2016 & xr[1])) / 3 & 2016 | (2 * (63488 & xr[0]) + 1 * (63488 & xr[1])) / 3 & 63488, xr[3] = (2 * (31 & xr[1]) +  … [truncated]
+                 for (let Wr = 0; Wr < 4; Wr++) {
+                   const Zr = rr[dr + 4 + Wr];
+                   let gr = (4 * Rr + Wr) * or + 4 * mr;
+                   Vr[gr++] = xr[3 & Zr], Vr[gr++] = xr[Zr >> 2 & 3], Vr[gr++] = xr[Zr >> 4 & 3], Vr[gr] = xr[Zr >> 6 & 3]
+                 }
+               }
+             return Vr
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2035-L2048` → after: `L50-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L50-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/336.js#L50-L58) · [Before (L2035-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/336.js#L2035-L2048)

```diff
-       ht.lightmapMode != At.b.LIGHTMAP_DEFAULT ? (Ut.lightmapMode = !0, Rt["LIGHTMAPEXCLUDED" + Lt] = !0, Rt["LIGHTMAPNOSPECULAR" + Lt] = ht.lightmapMode == At.b.LIGHTMAP_SHADOWSONLY) : (Rt["LIGHTMAPEXCLUDED" + Lt] = !1, Rt["LIGHTMAPNOSPECULAR" + Lt] = !1)
-     }
- 
-     function gt(tt, pt, ht, Lt, Rt) {
-       let At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-         Ut = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         Gt = function(tt, pt) {
-           let ht = !1;
-           if (tt.activeCamera) {
-             const Lt = pt.CAMERA_ORTHOGRAPHIC ? 1 : 0,
-               Rt = pt.CAMERA_PERSPECTIVE ? 1 : 0,
-               At = 1 === tt.activeCamera.mode ? 1 : 0,
-               bt = 0 === tt.activeCamera.mode ? 1 : 0;
-             (Lt ^ At || Rt ^ bt) && (pt.CAMERA_ORTHOGRAPHIC = 1 === At, pt.CAMERA_PERSPECTIVE = 1 === bt, ht = !0)
+       onmessage = nr => {
+         if ("init" === nr.data.action) {
+           if (nr.data.url) try {
+             importScripts(nr.data.url)
+           } catch (Sr) {
+             postMessage({
+               action: "error",
+               error: Sr
+             })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2050-L2092` → after: `L60-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L60-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/336.js#L60-L116) · [Before (L2050-L2092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/336.js#L2050-L2092)

```diff
-           return ht
-         }(tt, Lt);
-       !1 !== At && (Gt = (0, bt.m)(ht, tt, Lt)), Lt.DEPTHPREPASS !== !pt.getColorWrite() && (Lt.DEPTHPREPASS = !Lt.DEPTHPREPASS, Gt = !0), Lt.INSTANCES !== Rt && (Lt.INSTANCES = Rt, Gt = !0), Lt.THIN_INSTANCES !== Ut && (Lt.THIN_INSTANCES = Ut, Gt = !0), Gt && Lt.markAsUnprocesse … [truncated]
-     }
-     const Ft = 40,
-       nt = 64,
-       vt = new WeakMap,
-       Zt = new WeakSet;
- 
-     function yt(tt, pt, ht, Rt) {
-       let At = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-         bt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-         Ut = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
-       if (!pt._areAttributesDirty && pt._needNormals === pt._normals && pt._needUVs === pt._uvs) return !1;
-       pt._normals = pt._needNormals, pt._uvs = pt._needUVs, pt.NORMAL = pt._needNormals && tt.isVerticesDataPresent("normal"), pt._needNormals && tt.isVerticesDataPresent("tangent") && (pt.TANGENT = !0);
-       for (let Lt = 1; Lt <= 6; ++Lt) pt["UV" + Lt] = !!pt._needUVs && tt.isVerticesDataPresent(`uv${1===Lt?"":Lt}`);
- ... (27 more removed lines; see GitHub link above)
+           gr || (gr = BASIS({
+             wasmBinary: nr.data.wasmBinary
+           })), null !== gr && gr.then((rr => {
+             BASIS = rr, rr.initializeBasis(), postMessage({
+               action: "init"
+             })
+           }))
+         } else if ("transcode" === nr.data.action) {
+           const gr = nr.data.config,
+             Sr = nr.data.imageData,
+             Er = new BASIS.BasisFile(Sr),
+             Br = function(rr) {
+               const Wr = rr.getHasAlpha(),
+                 or = rr.getNumImages(),
+                 mr = [];
+               for (let xr = 0; xr < or; xr++) {
+ ... (41 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2096-L2293` → after: `L120-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L120-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/336.js#L120-L129) · [Before (L2096-L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/336.js#L2096-L2293)

```diff
-         } else pt.NUM_BONE_INFLUENCERS = 0, pt.BonesPerMesh = 0, void 0 !== pt.BONETEXTURE && (pt.BONETEXTURE = !1)
-       }(tt, pt), At && function(tt, pt) {
-         const ht = tt.morphTargetManager;
-         ht ? (pt.MORPHTARGETS_UV = ht.supportsUVs && pt.UV1, pt.MORPHTARGETS_UV2 = ht.supportsUV2s && pt.UV2, pt.MORPHTARGETS_TANGENT = ht.supportsTangents && pt.TANGENT, pt.MORPHTARGETS_NORMAL = ht.supportsNormals && pt.NORMAL, pt.MORPHTARGETS_POSITION = ht.supportsPositions, pt … [truncated]
-       }(tt, pt), Ut && function(tt, pt) {
-         const ht = tt.bakedVertexAnimationManager;
-         pt.BAKED_VERTEX_ANIMATION_TEXTURE = !(!ht || !ht.isEnabled)
-       }(tt, pt), !0
-     }
- 
-     function Nt(tt, pt) {
-       if (tt.activeCamera) {
-         const ht = pt.MULTIVIEW;
-         pt.MULTIVIEW = null !== tt.activeCamera.outputRenderTarget && tt.activeCamera.outputRenderTarget.getViewCount() > 1, pt.MULTIVIEW != ht && pt.markAsUnprocessed()
-       }
-     }
- ... (182 more removed lines; see GitHub link above)
+           Er.close(), Er.delete(), Ur && (Nr = -1), zr ? postMessage({
+             action: "transcode",
+             success: zr,
+             id: nr.data.id,
+             fileInfo: Br,
+             format: Nr
+           }, Dr) : postMessage({
+             action: "transcode",
+             success: zr,
+             id: nr.data.id
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2297-L2303` → after: `L133-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L133-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/336.js#L133-L181) · [Before (L2297-L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/336.js#L2297-L2303)

```diff
-       return ht
-     }
- 
-     function At(tt, pt) {
-       pt.forEach(((pt, ht) => {
-         const Lt = `vp_${ht}_info`;
-         tt.setFloat4(Lt, pt.offset, pt.stride, pt.type, pt.normalized ? 1 : 0)
+     }! function(rr) {
+       rr[rr.cTFETC1 = 0] = "cTFETC1", rr[rr.cTFETC2 = 1] = "cTFETC2", rr[rr.cTFBC1 = 2] = "cTFBC1", rr[rr.cTFBC3 = 3] = "cTFBC3", rr[rr.cTFBC4 = 4] = "cTFBC4", rr[rr.cTFBC5 = 5] = "cTFBC5", rr[rr.cTFBC7 = 6] = "cTFBC7", rr[rr.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", rr[rr.cTFPVR … [truncated]
+     }(mr || (mr = {}));
+     const gr = {
+       JSModuleURL: `${xr.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
+       WasmModuleURL: `${xr.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
+     };
+     let Xr = null,
+       nr = null,
+       Sr = 0;
+     const Er = async () => (Xr || (Xr = new Promise(((rr, Wr) => {
+       nr ? rr(nr) : xr.g.LoadFileAsync(xr.g.GetBabylonScriptURL(gr.WasmModuleURL)).then((or => {
+         if ("function" !== typeof URL) return Wr("Basis transcoder requires an environment with a URL constructor");
+         const mr = URL.createObjectURL(new Blob([`(${Rr})()`], {
+           type: "application/javascript"
+         }));
+ ... (33 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2305-L2333` → after: `L183-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L183-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/336.js#L183-L196) · [Before (L2305-L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/336.js#L2305-L2333)

```diff
-     }
-   },
-   45153: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Ut,
-       e: () => Gt
-     });
-     var Lt = ht(44827),
-       Rt = ht(41225),
-       At = ht(44835);
-     let bt = (() => {
-       var tt;
-       let pt, ht, Rt = [];
-       return tt = class {
-         static extractMinAndMaxIndexed(tt, pt, ht, Lt, Rt, At) {
-           for (let bt = ht; bt < ht + Lt; bt++) {
- ... (13 more removed lines; see GitHub link above)
+     }, Nr = (rr, Wr) => {
+       let or = Wr._gl?.TEXTURE_2D;
+       rr.isCube && (or = Wr._gl?.TEXTURE_CUBE_MAP), Wr._bindTextureDirectly(or, rr, !0)
+     }, Ur = (rr, Wr) => {
+       const or = rr.pD();
+       for (let xr = 0; xr < Wr.fileInfo.images.length; xr++) {
+         const Rr = Wr.fileInfo.images[xr].levels[0];
+         if (rr._invertVScale = rr.invertY, -1 === Wr.format || Wr.format === mr.cTFRGB565)
+           if (rr.type = 10, rr.format = 4, !or._features.basisNeedsPOT || Math.log2(Rr.width) % 1 === 0 && Math.log2(Rr.height) % 1 === 0) rr._invertVScale = !rr.invertY, rr.width = Rr.width + 3 & -4, rr.height = Rr.height + 3 & -4, rr.samplingMode = 2, Nr(rr, or), or._uploadData … [truncated]
+           else {
+             const Wr = new dr.e(or, 2);
+             rr._invertVScale = rr.invertY, Wr.type = 10, Wr.format = 4, Wr.width = Rr.width + 3 & -4, Wr.height = Rr.height + 3 & -4, Nr(Wr, or), or._uploadDataToTextureDirectly(Wr, new Uint16Array(Rr.transcodedPixels.buffer), xr, 0, 4, !0), or._rescaleTexture(Wr, rr, or.scenes[0 … [truncated]
+               or._releaseTexture(Wr), Nr(rr, or)
+             }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2490-L2494` → after: `L209-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L209-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/336.js#L209-L212) · [Before (L2490-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/336.js#L2490-L2494)

```diff
-       refreshBoundingInfo() {
-         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
-         if (tt || (tt = this._renderingMesh.getVerticesData(Rt.l.PositionKind)), !tt) return this._boundingInfo = this._mesh.I6(), this;
-         const pt = this._renderingMesh.UUt();
+     }, zr = {
+       JSModuleURL: gr.JSModuleURL,
+       WasmModuleURL: gr.WasmModuleURL,
+       GetInternalFormatFromBasisFormat: (rr, Wr) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2496-L2624` → after: `L214-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L214-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/336.js#L214-L231) · [Before (L2496-L2624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/336.js#L2496-L2624)

```diff
-         if (0 === this.indexStart && this.indexCount === pt.length) {
-           const tt = this._renderingMesh.I6();
-           ht = {
-             minimum: tt.minimum.clone(),
-             maximum: tt.maximum.clone()
-           }
-         } else ht = (0, Ut.d)(tt, pt, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
-         return this._boundingInfo ? this._boundingInfo.reConstruct(ht.minimum, ht.maximum) : this._boundingInfo = new bt.b(ht.minimum, ht.maximum), this
-       }
-       _checkCollision(tt) {
-         return this.I6()._checkCollision(tt)
-       }
-       updateBoundingInfo(tt) {
-         let pt = this.I6();
-         return pt || (this.refreshBoundingInfo(), pt = this.I6()), pt && pt.update(tt), this
-       }
- ... (113 more removed lines; see GitHub link above)
+         switch (rr) {
+           case mr.cTFETC1:
+             or = 36196;
+             break;
+           case mr.cTFBC1:
+             or = 33776;
+             break;
+           case mr.cTFBC4:
+             or = 33779;
+             break;
+           case mr.cTFASTC_4x4:
+             or = 37808;
+             break;
+           case mr.cTFETC2:
+             or = 37496;
+             break;
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2628-L2646` → after: `L243-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L243-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/336.js#L243-L283) · [Before (L2628-L2646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/336.js#L2628-L2646)

```diff
-       dispose() {
-         let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         this._linesIndexBuffer && (this._mesh.bJ().Vr()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
-         const pt = this._mesh.FX.indexOf(this);
-         this._mesh.FX.splice(pt, 1), this.resetDrawCache(void 0, tt)
-       }
-       getClassName() {
-         return "SubMesh"
-       }
-       static CreateFromIndices(tt, pt, ht, Lt, Rt) {
-         let At = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           bt = Number.MAX_VALUE,
-           Ut = -Number.MAX_VALUE;
-         const Gt = (Rt || Lt).UUt();
-         for (let et = pt; et < pt + ht; et++) {
-           const tt = Gt[et];
- ... (3 more removed lines; see GitHub link above)
+       loadCubeData(rr, Wr, or, mr, Vr) {
+         if (Array.isArray(rr)) return;
+         const Zr = Wr.pD().getCaps(),
+           dr = {
+             supportedCompressionFormats: {
+               etc1: !!Zr.etc1,
+               s3tc: !!Zr.s3tc,
+               pvrtc: !!Zr.pvrtc,
+               etc2: !!Zr.etc2,
+               astc: !!Zr.astc,
+               bc7: !!Zr.bptc
+             }
+           };
+         Br(rr, dr).then((rr => {
+           const or = rr.fileInfo.images[0].levels.length > 1 && Wr.generateMipMaps;
+           Ur(Wr, rr), Wr.pD()._setCubeMapTextureParams(Wr, or), Wr.isReady = !0, Wr.onLoadedObservable.notifyObservers(Wr), Wr.onLoadedObservable.clear(), mr && mr()
+ ... (25 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/336.js` (Changed code · before: `L2648` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-43db237545a4c352269e9d573308dff97b645a1b4de239e4f0b6eac3444957e4) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/336.js#L285) · [Before (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/336.js#L2648)

```diff
-     }(Lt = kt.prototype).projectToRef ?? (Lt.projectToRef = (0, et.j)("SubMesh", "projectToRef"))
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/337.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/337.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/337.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/337.js#L4-L6)

```diff
-   57762: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Lt
+   53834: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       _HDRTextureLoader: () => Xr
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L8-L26` → after: `L8-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/337.js#L8-L28) · [Before (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/337.js#L8-L26)

```diff
-     class Lt {}
-     Lt.AUTOSAMPLERSUFFIX = "Sampler", Lt.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", Lt.ALPHA_DISABLE = 0, Lt.ALPHA_ADD = 1, Lt.ALPHA_COMBINE = 2, Lt.ALPHA_SUBTRACT = 3, Lt.ALPHA_MULTIPLY = 4, Lt.ALPHA_MAXIMIZED = 5, Lt.ALPHA_ONEONE = 6, Lt.ALPHA_PREMULTIPLIED = 7, Lt.ALPH … [truncated]
-   },
-   57741: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Gt
-     });
-     var Lt = ht(44827),
-       Rt = ht(44835),
-       At = ht(41225),
-       bt = ht(45084),
-       Ut = ht(45055);
-     let Gt = (() => {
-       var tt;
-       let pt, ht, Gt, et, kt = bt.d,
-         mt = [];
- ... (3 more removed lines; see GitHub link above)
+     var mr = or(41374);
+     class xr {
+       static ConvertPanoramaToCubemap(rr, Wr, or, mr) {
+         let xr, Vr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           Zr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!rr) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (rr.length != Wr * or * 3) {
+           if (rr.length != Wr * or * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           xr = 4
+         } else xr = 3;
+         return {
+           front: this.CreateCubemapTexture(mr, this.FACE_FRONT, rr, Wr, or, Vr, Zr, xr),
+           back: this.CreateCubemapTexture(mr, this.FACE_BACK, rr, Wr, or, Vr, Zr, xr),
+           left: this.CreateCubemapTexture(mr, this.FACE_LEFT, rr, Wr, or, Vr, Zr, xr),
+           right: this.CreateCubemapTexture(mr, this.FACE_RIGHT, rr, Wr, or, Vr, Zr, xr),
+           up: this.CreateCubemapTexture(mr, this.FACE_UP, rr, Wr, or, Vr, Zr, xr),
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L28-L29` → after: `L30-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L30-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/337.js#L30-L72) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/337.js#L28-L29)

```diff
-         _setPosition(tt) {
-           this._position = tt
+       }
+       static CreateCubemapTexture(rr, Wr, or, mr, xr, Vr, Zr, dr) {
+         const Rr = new ArrayBuffer(rr * rr * 4 * 3),
+           gr = new Float32Array(Rr),
+           Xr = Vr ? Math.max(1, Math.round(mr / 4 / rr)) : 1,
+           nr = 1 / Xr,
+           Sr = nr * nr,
+           Er = Wr[1].subtract(Wr[0]).scale(nr / rr),
+           Br = Wr[3].subtract(Wr[2]).scale(nr / rr),
+           Nr = 1 / rr;
+         let Ur = 0;
+         for (let zr = 0; zr < rr; zr++)
+           for (let Vr = 0; Vr < Xr; Vr++) {
+             let Vr = Wr[0],
+               Rr = Wr[2];
+             for (let Wr = 0; Wr < rr; Wr++)
+ ... (27 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L232-L261` → after: `L76-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L76-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/337.js#L76-L108) · [Before (L232-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/337.js#L232-L261)

```diff
-   },
-   57798: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Lt.e
-     });
-     var Lt = ht(45280);
-     (0, Lt.g)()
-   },
-   57743: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Lt.b
-     });
-     var Lt = ht(45304);
-     (0, Lt.e)()
-   },
-   45304: (tt, pt, ht) => {
- ... (14 more removed lines; see GitHub link above)
+ 
+     function Vr(rr, Wr, or, mr, xr, Vr) {
+       xr > 0 ? (xr = function(rr, Wr) {
+         return Wr > 1023 ? rr * Math.pow(2, 1023) * Math.pow(2, Wr - 1023) : Wr < -1074 ? rr * Math.pow(2, -1074) * Math.pow(2, Wr + 1074) : rr * Math.pow(2, Wr)
+       }(1, xr - 136), rr[Vr + 0] = Wr * xr, rr[Vr + 1] = or * xr, rr[Vr + 2] = mr * xr) : (rr[Vr + 0] = 0, rr[Vr + 1] = 0, rr[Vr + 2] = 0)
+     }
+ 
+     function Zr(rr, Wr) {
+       let or, mr = "";
+       for (let xr = Wr; xr < rr.length - Wr && (or = String.fromCharCode(rr[xr]), "\n" != or); xr++) mr += or;
+       return mr
+     }
+ 
+     function dr(rr) {
+       let Wr = Zr(rr, 0);
+       if ("#" != Wr[0] || "?" != Wr[1]) throw "Bad HDR Format.";
+ ... (17 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L263-L340` → after: `L110-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L110-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/337.js#L110-L134) · [Before (L263-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/337.js#L263-L340)

```diff
-       constructor(tt) {
-         let pt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           Lt = arguments.length > 5 ? arguments[5] : void 0,
-           Rt = arguments.length > 6 ? arguments[6] : void 0,
-           Ut = arguments.length > 7 ? arguments[7] : void 0;
-         super(tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, pt, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = Lt, this.useVertexAlpha = Rt, this.color = new  … [truncated]
-         const Gt = {
-           attributes: [bt.l.PositionKind],
-           uniforms: ["world", "viewProjection"],
-           needAlphaBlending: !0,
-           defines: [],
-           useClipPlane: null,
-           shaderLanguage: 0
-         };
-         if (this.useVertexAlpha ? Gt.defines.push("#define VERTEXALPHA") : Gt.needAlphaBlending = !1, this.useVertexColor ? (Gt.defines.push("#define VERTEXCOLOR"), Gt.attributes.push(bt.l.ColorKind)) : (Gt.uniforms.push("color"), this._color4 = new At.e), Ut) this.material = Ut;
-         else {
- ... (62 more removed lines; see GitHub link above)
+     }
+ 
+     function Rr(rr, Wr) {
+       return function(rr, Wr) {
+         let or = Wr.height;
+         const mr = Wr.width;
+         let xr, Zr, dr, Rr, Xr, nr, Sr, Er, Br = Wr.dataPosition;
+         const Nr = new ArrayBuffer(4 * mr),
+           Ur = new Uint8Array(Nr),
+           zr = new ArrayBuffer(Wr.width * Wr.height * 4 * 3),
+           Dr = new Float32Array(zr);
+         for (; or > 0;) {
+           if (xr = rr[Br++], Zr = rr[Br++], dr = rr[Br++], Rr = rr[Br++], 2 != xr || 2 != Zr || 128 & dr || Wr.width < 8 || Wr.width > 32767) return gr(rr, Wr);
+           if ((dr << 8 | Rr) != mr) throw "HDR Bad header format, wrong scan line width";
+           for (nr = 0, Er = 0; Er < 4; Er++)
+             for (Sr = (Er + 1) * mr; nr < Sr;)
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L344-L345` → after: `L150-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L150-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/337.js#L150-L155) · [Before (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/337.js#L344-L345)

```diff
-       serialize(tt) {
-         super.serialize(tt), tt.color = this.color.bUt(), tt.alpha = this.alpha
+       return Sr
+     }
+     xr.FACE_LEFT = [new mr.j(-1, -1, -1), new mr.j(1, -1, -1), new mr.j(-1, 1, -1), new mr.j(1, 1, -1)], xr.FACE_RIGHT = [new mr.j(1, -1, 1), new mr.j(-1, -1, 1), new mr.j(1, 1, 1), new mr.j(-1, 1, 1)], xr.FACE_FRONT = [new mr.j(1, -1, -1), new mr.j(1, -1, 1), new mr.j(1, 1, -1), … [truncated]
+     class Xr {
+       constructor() {
+         this.supportCascades = !1
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/337.js` (Changed code · before: `L347-L349` → after: `L157-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbbR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-174b685d8fd1ad7dd110a21ae7044cd1246e235aa312ddf52d671bb11018afbb) · [After (L157-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/337.js#L157-L170) · [Before (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/337.js#L347-L349)

```diff
-       static Parse(tt, pt) {
-         const ht = new Tt(tt.name, pt);
-         return ht.color = At.c.FromArray(tt.color), ht.alpha = tt.alpha, ht
+       loadCubeData() {
+         throw ".hdr not supported in Cube."
+       }
+       loadData(rr, Wr, or) {
+         const mr = new Uint8Array(rr.buffer, rr.byteOffset, rr.byteLength),
+           xr = dr(mr),
+           Vr = Rr(mr, xr),
+           Zr = xr.width * xr.height,
+           gr = new Float32Array(4 * Zr);
+         for (let dr = 0; dr < Zr; dr += 1) gr[4 * dr] = Vr[3 * dr], gr[4 * dr + 1] = Vr[3 * dr + 1], gr[4 * dr + 2] = Vr[3 * dr + 2], gr[4 * dr + 3] = 1;
+         or(xr.width, xr.height, Wr.generateMipMaps, !1, (() => {
+           const rr = Wr.pD();
+           Wr.type = 1, Wr.format = 5, Wr._gammaSpace = !1, rr._uploadDataToTextureDirectly(Wr, gr)
+         }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/338.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/338.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L4-L11` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/338.js#L4-L6) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/338.js#L4-L11)

```diff
-   45312: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Bt,
-       f: () => Qt,
-       i: () => ot,
-       j: () => It,
-       m: () => qt,
-       o: () => it
+   53840: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       _KTXTextureLoader: () => Nr
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L13-L45` → after: `L8-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/338.js#L8-L23) · [Before (L13-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/338.js#L13-L45)

```diff
-     var Lt = ht(44854),
-       Rt = ht(44923),
-       At = ht(41225),
-       bt = ht(44980),
-       Ut = ht(45318),
-       Gt = ht(45188),
-       et = ht(44877),
-       kt = ht(45179),
-       mt = ht(41251),
-       Tt = ht(45170),
-       Ot = ht(45164),
-       rt = ht(45205),
-       ft = ht(41278);
-     const Kt = {
-       effect: null,
-       subMesh: null
- ... (17 more removed lines; see GitHub link above)
+     var mr = or(41230);
+     class xr {
+       constructor(rr, Wr) {
+         if (this.data = rr, this.isInvalid = !1, !xr.IsValid(rr)) return this.isInvalid = !0, void mr.c.Error("texture missing KTX identifier");
+         const or = Uint32Array.BYTES_PER_ELEMENT,
+           Vr = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * or),
+           Zr = 67305985 === Vr.getUint32(0, !0);
+         return this.glType = Vr.getUint32(1 * or, Zr), this.glTypeSize = Vr.getUint32(2 * or, Zr), this.glFormat = Vr.getUint32(3 * or, Zr), this.glInternalFormat = Vr.getUint32(4 * or, Zr), this.glBaseInternalFormat = Vr.getUint32(5 * or, Zr), this.pixelWidth = Vr.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(rr, Wr) {
+         switch (this.loadType) {
+           case xr.COMPRESSED_2D:
+             this._upload2DCompressedLevels(rr, Wr);
+           case xr.TEX_2D:
+           case xr.COMPRESSED_3D:
+           case xr.TEX_3D:
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L48-L133` → after: `L26-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L26-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/338.js#L26-L38) · [Before (L48-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/338.js#L48-L133)

```diff
-       get shaderPath() {
-         return this._shaderPath
-       }
-       set shaderPath(tt) {
-         this._shaderPath = tt
-       }
-       get options() {
-         return this._options
-       }
-       get isMultiview() {
-         return this._multiview
-       }
-       getClassName() {
-         return "ShaderMaterial"
-       }
-       needAlphaBlending() {
- ... (70 more removed lines; see GitHub link above)
+       _upload2DCompressedLevels(rr, Wr) {
+         let or = xr.HEADER_LEN + this.bytesOfKeyValueData,
+           mr = this.pixelWidth,
+           Vr = this.pixelHeight;
+         const Zr = Wr ? this.numberOfMipmapLevels : 1;
+         for (let xr = 0; xr < Zr; xr++) {
+           const Wr = new Int32Array(this.data.buffer, this.data.byteOffset + or, 1)[0];
+           or += 4;
+           for (let Zr = 0; Zr < this.numberOfFaces; Zr++) {
+             const dr = new Uint8Array(this.data.buffer, this.data.byteOffset + or, Wr);
+             rr.pD()._uploadCompressedDataToTextureDirectly(rr, rr.format, mr, Vr, dr, Zr, xr), or += Wr, or += 3 - (Wr + 3) % 4
+           }
+           mr = Math.max(1, .5 * mr), Vr = Math.max(1, .5 * Vr)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L149-L156` → after: `L41-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L41-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/338.js#L41-L46) · [Before (L149-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/338.js#L149-L156)

```diff
-       setArray4(tt, pt) {
-         return this._checkUniform(tt), this._vectors4Arrays[tt] = pt, this
-       }
-       setUniformBuffer(tt, pt) {
-         return -1 === this._options.uniformBuffers.indexOf(tt) && this._options.uniformBuffers.push(tt), this._uniformBuffers[tt] = pt, this
-       }
-       setTextureSampler(tt, pt) {
-         return -1 === this._options.samplerObjects.indexOf(tt) && this._options.samplerObjects.push(tt), this._textureSamplers[tt] = pt, this
+       static IsValid(rr) {
+         if (rr.byteLength >= 12) {
+           const Wr = new Uint8Array(rr.buffer, rr.byteOffset, 12);
+           if (171 === Wr[0] && 75 === Wr[1] && 84 === Wr[2] && 88 === Wr[3] && 32 === Wr[4] && 49 === Wr[5] && 49 === Wr[6] && 187 === Wr[7] && 13 === Wr[8] && 10 === Wr[9] && 26 === Wr[10] && 10 === Wr[11]) return !0
+         }
+         return !1
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L158-L159` → after: `L48-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L48-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/338.js#L48-L69) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/338.js#L158-L159)

```diff
-       setStorageBuffer(tt, pt) {
-         return -1 === this._options.storageBuffers.indexOf(tt) && this._options.storageBuffers.push(tt), this._storageBuffers[tt] = pt, this
+     }
+     xr.HEADER_LEN = 64, xr.COMPRESSED_2D = 0, xr.COMPRESSED_3D = 1, xr.TEX_2D = 2, xr.TEX_3D = 3;
+     class Vr {
+       constructor(rr) {
+         this._pendingActions = new Array, this._workerInfos = rr.map((rr => ({
+           workerPromise: Promise.resolve(rr),
+           idle: !0
+         })))
+       }
+       dispose() {
+         for (const rr of this._workerInfos) rr.workerPromise.then((rr => {
+           rr.terminate()
+         }));
+         this._workerInfos.length = 0, this._pendingActions.length = 0
+       }
+       push(rr) {
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L161-L164` → after: `L71-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L71-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/338.js#L71-L77) · [Before (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/338.js#L161-L164)

```diff
-       setDefine(tt, pt) {
-         const ht = tt.trimEnd() + " ",
-           Lt = this.options.defines.findIndex((pt => pt === tt || pt.startsWith(ht)));
-         return Lt >= 0 && this.options.defines.splice(Lt, 1), ("boolean" !== typeof pt || pt) && this.options.defines.push(ht + pt), this
+       _execute(rr, Wr) {
+         rr.idle = !1, rr.workerPromise.then((or => {
+           Wr(or, (() => {
+             const Wr = this._pendingActions.shift();
+             Wr ? this._execute(rr, Wr) : rr.idle = !0
+           }))
+         }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L166-L167` → after: `L79-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L79-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/338.js#L79-L105) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/338.js#L166-L167)

```diff
-       isReadyForSubMesh(tt, pt, ht) {
-         return this.isReady(tt, ht, pt)
+     }
+     class Zr extends Vr {
+       constructor(rr, Wr) {
+         let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zr.DefaultOptions;
+         super([]), this._maxWorkers = rr, this._createWorkerAsync = Wr, this._options = or
+       }
+       push(rr) {
+         if (!this._executeOnIdleWorker(rr))
+           if (this._workerInfos.length < this._maxWorkers) {
+             const Wr = {
+               workerPromise: this._createWorkerAsync(),
+               idle: !1
+             };
+             this._workerInfos.push(Wr), this._execute(Wr, rr)
+           } else this._pendingActions.push(rr)
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L169-L321` → after: `L107-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L107-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/338.js#L107-L130) · [Before (L169-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/338.js#L169-L321)

```diff
-       isReady(tt, pt, ht) {
-         const Lt = ht && this._storeEffectOnSubMeshes;
-         if (this.isFrozen) {
-           const tt = Lt ? ht._drawWrapper : this._drawWrapper;
-           if (tt.effect && tt._wasPreviouslyReady && tt._wasPreviouslyUsingInstances === pt) return !0
-         }
-         const At = this.bJ(),
-           Ut = At.Vr(),
-           et = [],
-           kt = [];
-         let mt = null,
-           ft = this._shaderPath,
-           it = this._options.uniforms,
-           qt = this._options.uniformBuffers,
-           ot = this._options.samplers;
-         Ut.getCaps().multiview && At.activeCamera && At.activeCamera.outputRenderTarget && At.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, et.push("#define MULTIVIEW"), -1 !== it.indexOf("viewProjection") && -1 === it.indexOf("viewProjectionR") &&  … [truncated]
- ... (137 more removed lines; see GitHub link above)
+     }
+     Zr.DefaultOptions = {
+       idleTimeElapsedBeforeRelease: 1e3
+     };
+     var dr, Rr, gr, Xr = or(41513);
+ 
+     function nr(rr, Wr) {
+       const or = Wr?.jsDecoderModule || KTX2DECODER;
+       rr && (rr.wasmBaseUrl && (or.Transcoder.WasmBaseUrl = rr.wasmBaseUrl), rr.wasmUASTCToASTC && (or.LiteTranscoder_UASTC_ASTC.WasmModuleURL = rr.wasmUASTCToASTC), rr.wasmUASTCToBC7 && (or.LiteTranscoder_UASTC_BC7.WasmModuleURL = rr.wasmUASTCToBC7), rr.wasmUASTCToRGBA_UNORM &&  … [truncated]
+     }
+ 
+     function Sr(rr) {
+       let Wr;
+       "undefined" === typeof rr && "undefined" !== typeof KTX2DECODER && (rr = KTX2DECODER), onmessage = or => {
+         if (or.data) switch (or.data.action) {
+           case "init": {
+ ... (8 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L349-L354` → after: `L156-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L156-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/338.js#L156-L182) · [Before (L349-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/338.js#L349-L354)

```diff
-       clone(tt) {
-         const pt = Lt.d.Clone((() => new it(tt, this.bJ(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
-         pt.name = tt, pt.id = tt, "object" === typeof pt._shaderPath && (pt._shaderPath = {
-           ...pt._shaderPath
-         }), this._options = {
-           ...this._options
+     }! function(rr) {
+       rr[rr.ETC1S = 0] = "ETC1S", rr[rr.UASTC4x4 = 1] = "UASTC4x4", rr[rr.RGBA32 = 2] = "RGBA32"
+     }(dr || (dr = {})),
+     function(rr) {
+       rr[rr.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", rr[rr.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", rr[rr.BC7_RGBA = 1] = "BC7_RGBA", rr[rr.BC3_RGBA = 2] = "BC3_RGBA", rr[rr.BC1_RGB = 3] = "BC1_RGB", rr[rr.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", rr[rr.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB",  … [truncated]
+     }(Rr || (Rr = {})),
+     function(rr) {
+       rr[rr.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", rr[rr.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", rr[rr.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", rr[rr.COMPRESSED_RGBA_S3TC_DXT5_EXT  … [truncated]
+     }(gr || (gr = {}));
+     class Er {
+       static GetDefaultNumWorkers() {
+         return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
+       }
+       static _Initialize(rr) {
+         if (Er._WorkerPoolPromise || Er._DecoderModulePromise) return;
+         const Wr = {
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L356-L399` → after: `L184-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L184-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/338.js#L184-L214) · [Before (L356-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/338.js#L356-L399)

```diff
-         const ht = Object.keys(this._options);
-         for (const Lt of ht) {
-           const tt = this._options[Lt];
-           Array.isArray(tt) && (this._options[Lt] = tt.slice(0))
-         }
-         this.stencil.copyTo(pt.stencil);
-         for (const Lt in this._textures) pt.setTexture(Lt, this._textures[Lt]);
-         for (const Lt in this._internalTextures) pt.setInternalTexture(Lt, this._internalTextures[Lt]);
-         for (const Lt in this._textureArrays) pt.setTextureArray(Lt, this._textureArrays[Lt]);
-         for (const Lt in this._externalTextures) pt.setExternalTexture(Lt, this._externalTextures[Lt]);
-         for (const Lt in this._ints) pt.setInt(Lt, this._ints[Lt]);
-         for (const Lt in this._uints) pt.setUInt(Lt, this._uints[Lt]);
-         for (const Lt in this._floats) pt.setFloat(Lt, this._floats[Lt]);
-         for (const Lt in this._floatsArrays) pt.setFloats(Lt, this._floatsArrays[Lt]);
-         for (const Lt in this._colors3) pt.setColor3(Lt, this._colors3[Lt]);
-         for (const Lt in this._colors3Arrays) pt._colors3Arrays[Lt] = this._colors3Arrays[Lt];
- ... (28 more removed lines; see GitHub link above)
+         rr && "function" === typeof Worker && "undefined" !== typeof URL ? Er._WorkerPoolPromise = new Promise((or => {
+           const mr = `${nr}(${Sr})()`,
+             xr = URL.createObjectURL(new Blob([mr], {
+               type: "application/javascript"
+             }));
+           or(new Zr(rr, (async () => await async function(rr, Wr, or) {
+             return await new Promise(((mr, xr) => {
+               const Vr = Wr => {
+                   rr.removeEventListener("error", Vr), rr.removeEventListener("message", Zr), xr(Wr)
+                 },
+                 Zr = Wr => {
+                   "init" === Wr.data.action && (rr.removeEventListener("error", Vr), rr.removeEventListener("message", Zr), mr(rr))
+                 };
+               rr.addEventListener("error", Vr), rr.addEventListener("message", Zr), rr.postMessage({
+                 action: "init",
+                 urls: or,
+ ... (15 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L401-L418` → after: `L216-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L216-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/338.js#L216-L255) · [Before (L401-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/338.js#L401-L418)

```diff
-         this._textures = {}, this._internalTextures = {}, super.dispose(tt, pt, ht)
-       }
-       serialize() {
-         const tt = Lt.d.Serialize(this);
-         let pt;
-         for (pt in tt.customType = "BABYLON.ShaderMaterial", tt.uniqueId = this.uniqueId, tt.options = this._options, tt.shaderPath = this._shaderPath, tt.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, tt.stencil = this.stencil.serialize(), tt.textures = {}, this._texture … [truncated]
-         for (pt in tt.textureArrays = {}, this._textureArrays) {
-           tt.textureArrays[pt] = [];
-           const ht = this._textureArrays[pt];
-           for (let Lt = 0; Lt < ht.length; Lt++) tt.textureArrays[pt].push(ht[Lt].serialize())
-         }
-         for (pt in tt.ints = {}, this._ints) tt.ints[pt] = this._ints[pt];
-         for (pt in tt.uints = {}, this._uints) tt.uints[pt] = this._uints[pt];
-         for (pt in tt.floats = {}, this._floats) tt.floats[pt] = this._floats[pt];
-         for (pt in tt.floatsArrays = {}, this._floatsArrays) tt.floatsArrays[pt] = this._floatsArrays[pt];
-         for (pt in tt.colors3 = {}, this._colors3) {
- ... (2 more removed lines; see GitHub link above)
+       }
+       async _uploadAsync(rr, Wr, or) {
+         const mr = await this._decodeAsync(rr, or);
+         this._createTexture(mr, Wr, or)
+       }
+       async _decodeAsync(rr, Wr) {
+         const or = this._engine.getCaps(),
+           mr = {
+             astc: !!or.astc,
+             bptc: !!or.bptc,
+             s3tc: !!or.s3tc,
+             pvrtc: !!or.pvrtc,
+             etc2: !!or.etc2,
+             etc1: !!or.etc1
+           };
+         if (Er._WorkerPoolPromise) {
+ ... (24 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L420-L423` → after: `L257-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L257-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/338.js#L257-L267) · [Before (L420-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/338.js#L420-L423)

```diff
-         for (pt in tt.colors3Arrays = {}, this._colors3Arrays) tt.colors3Arrays[pt] = this._colors3Arrays[pt];
-         for (pt in tt.colors4 = {}, this._colors4) {
-           const ht = this._colors4[pt];
-           tt.colors4[pt] = [ht.r, ht.g, ht.b, ht.a]
+         if (Er._DecoderModulePromise) {
+           const mr = await Er._DecoderModulePromise;
+           return Er.DefaultDecoderOptions.isDirty && (Er._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = Er.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((xr, Vr) => {
+             mr.decode(rr, or, Wr).then((rr => {
+               xr(rr)
+             })).catch((rr => {
+               Vr({
+                 message: rr
+               })
+             }))
+           }))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L425-L428` → after: `L269-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L269-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/338.js#L269-L286) · [Before (L425-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/338.js#L425-L428)

```diff
-         for (pt in tt.colors4Arrays = {}, this._colors4Arrays) tt.colors4Arrays[pt] = this._colors4Arrays[pt];
-         for (pt in tt.vectors2 = {}, this._vectors2) {
-           const ht = this._vectors2[pt];
-           tt.vectors2[pt] = [ht.x, ht.y]
+         throw new Error("KTX2 decoder module is not available")
+       }
+       _createTexture(rr, Wr, or) {
+         if ((rr.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
+         this._engine._bindTextureDirectly(3553, Wr), or && (or.transcodedFormat = rr.transcodedFormat, or.isInGammaSpace = rr.isInGammaSpace, or.hasAlpha = rr.hasAlpha, or.transcoderName = rr.transcoderName);
+         let mr = !0;
+         switch (rr.transcodedFormat) {
+           case 32856:
+             Wr.type = 0, Wr.format = 5;
+             break;
+           case 33321:
+             Wr.type = 0, Wr.format = 6;
+             break;
+           case 33323:
+             Wr.type = 0, Wr.format = 7;
+             break;
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L430-L432` → after: `L288-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L288-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/338.js#L288-L292) · [Before (L430-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/338.js#L430-L432)

```diff
-         for (pt in tt.vectors3 = {}, this._vectors3) {
-           const ht = this._vectors3[pt];
-           tt.vectors3[pt] = [ht.x, ht.y, ht.z]
+         if (Wr._gammaSpace = rr.isInGammaSpace, Wr.generateMipMaps = rr.mipmaps.length > 1, Wr.width = rr.mipmaps[0].width, Wr.height = rr.mipmaps[0].height, rr.errors) throw new Error("KTX2 container - could not transcode the data. " + rr.errors);
+         for (let xr = 0; xr < rr.mipmaps.length; ++xr) {
+           const or = rr.mipmaps[xr];
+           if (!or || !or.data) throw new Error("KTX2 container - could not transcode one of the image");
+           mr ? (Wr.width = or.width, Wr.height = or.height, this._engine._uploadDataToTextureDirectly(Wr, or.data, 0, xr, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(Wr, rr.transcodedFormat, or.width, or.height, or.data, 0, xr)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L434-L436` → after: `L294-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L294-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/338.js#L294-L299) · [Before (L434-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/338.js#L434-L436)

```diff
-         for (pt in tt.vectors4 = {}, this._vectors4) {
-           const ht = this._vectors4[pt];
-           tt.vectors4[pt] = [ht.x, ht.y, ht.z, ht.w]
+         Wr._extension = ".ktx2", Wr.isReady = !0, this._engine._bindTextureDirectly(3553, null)
+       }
+       static IsValid(rr) {
+         if (rr.byteLength >= 12) {
+           const Wr = new Uint8Array(rr.buffer, rr.byteOffset, 12);
+           if (171 === Wr[0] && 75 === Wr[1] && 84 === Wr[2] && 88 === Wr[3] && 32 === Wr[4] && 50 === Wr[5] && 48 === Wr[6] && 187 === Wr[7] && 13 === Wr[8] && 10 === Wr[9] && 26 === Wr[10] && 10 === Wr[11]) return !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L438-L447` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/338.js#L301) · [Before (L438-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/338.js#L438-L447)

```diff
-         for (pt in tt.quaternions = {}, this._quaternions) tt.quaternions[pt] = this._quaternions[pt].bUt();
-         for (pt in tt.matrices = {}, this._matrices) tt.matrices[pt] = this._matrices[pt].bUt();
-         for (pt in tt.matrixArray = {}, this._matrixArrays) tt.matrixArray[pt] = this._matrixArrays[pt];
-         for (pt in tt.matrices3x3 = {}, this._matrices3x3) tt.matrices3x3[pt] = this._matrices3x3[pt];
-         for (pt in tt.matrices2x2 = {}, this._matrices2x2) tt.matrices2x2[pt] = this._matrices2x2[pt];
-         for (pt in tt.vectors2Arrays = {}, this._vectors2Arrays) tt.vectors2Arrays[pt] = this._vectors2Arrays[pt];
-         for (pt in tt.vectors3Arrays = {}, this._vectors3Arrays) tt.vectors3Arrays[pt] = this._vectors3Arrays[pt];
-         for (pt in tt.vectors4Arrays = {}, this._vectors4Arrays) tt.vectors4Arrays[pt] = this._vectors4Arrays[pt];
-         for (pt in tt.quaternionsArrays = {}, this._quaternionsArrays) tt.quaternionsArrays[pt] = this._quaternionsArrays[pt];
-         return tt
+         return !1
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L451-L561` → after: `L305-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L305-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/338.js#L305-L350) · [Before (L451-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/338.js#L451-L561)

```diff
-     function qt(tt, pt, ht) {
-       const Rt = Lt.d.Parse((() => new it(tt.name, pt, tt.shaderPath, tt.options, tt.storeEffectOnSubMeshes)), tt, pt, ht);
-       let bt;
-       for (bt in tt.stencil && Rt.stencil.parse(tt.stencil, pt, ht), tt.textures) Rt.setTexture(bt, Ut.d.Parse(tt.textures[bt], pt, ht));
-       for (bt in tt.textureArrays) {
-         const Lt = tt.textureArrays[bt],
-           At = [];
-         for (let tt = 0; tt < Lt.length; tt++) At.push(Ut.d.Parse(Lt[tt], pt, ht));
-         Rt.setTextureArray(bt, At)
-       }
-       for (bt in tt.ints) Rt.setInt(bt, tt.ints[bt]);
-       for (bt in tt.uints) Rt.setUInt(bt, tt.uints[bt]);
-       for (bt in tt.floats) Rt.setFloat(bt, tt.floats[bt]);
-       for (bt in tt.floatsArrays) Rt.setFloats(bt, tt.floatsArrays[bt]);
-       for (bt in tt.colors3) {
-         const pt = tt.colors3[bt];
- ... (95 more removed lines; see GitHub link above)
+     function Br(rr) {
+       switch (rr) {
+         case 35916:
+           return 33776;
+         case 35918:
+           return 33778;
+         case 35919:
+           return 33779;
+         case 37493:
+           return 37492;
+         case 37497:
+           return 37496;
+         case 37495:
+           return 37494;
+         case 37840:
+           return 37808;
+ ... (30 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/338.js` (Changed code · before: `L563-L568` → after: `L352-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-65fbf971d53d8465a1f8347902511411689b7b4c305257b3f11955aa3c29ba31) · [After (L352-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/338.js#L352-L451) · [Before (L563-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/338.js#L563-L568)

```diff
-     it.SnippetUrl = "https://snippet.babylonjs.com";
-     const Qt = It;
-     let Yt = !1;
- 
-     function Bt() {
-       Yt || (Yt = !0, it.Parse = qt, it.ParseFromFileAsync = ot, it.ParseFromSnippetAsync = It, it.CreateFromSnippetAsync = Qt, (0, ft.e)("BABYLON.ShaderMaterial", it))
+     Er.URLConfig = {
+       jsDecoderModule: "https://cdn.babylonjs.com/babylon.ktx2Decoder.js",
+       wasmUASTCToASTC: null,
+       wasmUASTCToBC7: null,
+       wasmUASTCToRGBA_UNORM: null,
+       wasmUASTCToRGBA_SRGB: null,
+       wasmUASTCToR8_UNORM: null,
+       wasmUASTCToRG8_UNORM: null,
+       jsMSCTranscoder: null,
+       wasmMSCTranscoder: null,
+       wasmZSTDDecoder: null
+     }, Er.DefaultNumWorkers = Er.GetDefaultNumWorkers(), Er.DefaultDecoderOptions = new class {
+       constructor() {
+         this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
+       }
+       get isDirty() {
+ ... (84 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/339.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/339.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/339.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/339.js#L4)

```diff
-   45327: (tt, pt, ht) => {
+   53842: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/339.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/339.js#L6)

```diff
-       default: () => vh
+       _TGATextureLoader: () => dr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L8-L12` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/339.js#L8) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/339.js#L8-L12)

```diff
-     var Lt = ht(64),
-       Rt = ht(1330),
-       At = ht.n(Rt);
-     const bt = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       Ut = 3e3;
+     var mr = or(41230);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L15-L23` → after: `L11-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L11-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/339.js#L11-L49) · [Before (L15-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/339.js#L15-L23)

```diff
-       return tt.down && tt.inPlay && !tt.bound
-     }
- 
-     function et(tt, pt) {
-       let ht = 0,
-         Lt = tt.length;
-       for (; ht < Lt;) {
-         const Rt = ht + Lt >> 1;
-         tt[Rt].atMs <= pt ? ht = Rt + 1 : Lt = Rt
+       let Wr = 0;
+       return {
+         id_length: rr[Wr++],
+         colormap_type: rr[Wr++],
+         image_type: rr[Wr++],
+         colormap_index: rr[Wr++] | rr[Wr++] << 8,
+         colormap_length: rr[Wr++] | rr[Wr++] << 8,
+         colormap_size: rr[Wr++],
+         origin: [rr[Wr++] | rr[Wr++] << 8, rr[Wr++] | rr[Wr++] << 8],
+         width: rr[Wr++] | rr[Wr++] << 8,
+         height: rr[Wr++] | rr[Wr++] << 8,
+         pixel_size: rr[Wr++],
+         flags: rr[17]
+       }
+     }
+ 
+ ... (23 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L25-L103` → after: `L51-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L51-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/339.js#L51-L69) · [Before (L25-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/339.js#L25-L103)

```diff
-       return ht - 1
-     }
- 
-     function kt(tt) {
-       let {
-         code: pt,
-         unbound: ht
-       } = tt;
-       return `${pt}:${ht}`
-     }
- 
-     function mt(tt, pt) {
-       return pt[1] - tt[1] || (tt[0] < pt[0] ? -1 : 1)
-     }
-     const Tt = {
-       Mouse1: "Left click",
- ... (63 more removed lines; see GitHub link above)
+       const nr = Vr.pixel_size >> 3,
+         Sr = Vr.width * Vr.height * nr;
+       let Er, Br, Nr, Ur, zr, Dr, pr;
+       if (gr && (Er = Wr.subarray(or, or += Vr.colormap_length * (Vr.colormap_size >> 3))), Rr) {
+         let rr, mr, xr;
+         dr = new Uint8Array(Sr);
+         let Vr = 0;
+         const Zr = new Uint8Array(nr);
+         for (; or < Sr && Vr < Sr;)
+           if (rr = Wr[or++], mr = 1 + (127 & rr), 128 & rr) {
+             for (xr = 0; xr < nr; ++xr) Zr[xr] = Wr[or++];
+             for (xr = 0; xr < mr; ++xr) dr.set(Zr, Vr + xr * nr);
+             Vr += nr * mr
+           } else {
+             for (mr *= nr, xr = 0; xr < mr; ++xr) dr[Vr + xr] = Wr[or++];
+             Vr += mr
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L105-L127` → after: `L71-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L71-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/339.js#L71-L85) · [Before (L105-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/339.js#L105-L127)

```diff
-           return pt[tt.kind]
-       }
-     }
- 
-     function Qt(tt) {
-       let {
-         draw: pt,
-         className: ht
-       } = tt;
-       const Rt = (0, Lt.useRef)(null);
-       return (0, Lt.useEffect)((() => {
-         const tt = Rt.current,
-           ht = tt.getContext("2d");
-         if (null === pt || null === ht) return;
-         const {
-           clientWidth: Lt,
- ... (7 more removed lines; see GitHub link above)
+         case 2:
+           Br = 0, Ur = 1, pr = Vr.width, Nr = 0, zr = 1, Dr = Vr.height;
+           break;
+         case 0:
+           Br = 0, Ur = 1, pr = Vr.width, Nr = Vr.height - 1, zr = -1, Dr = -1;
+           break;
+         case 3:
+           Br = Vr.width - 1, Ur = -1, pr = -1, Nr = 0, zr = 1, Dr = Vr.height;
+           break;
+         case 1:
+           Br = Vr.width - 1, Ur = -1, pr = -1, Nr = Vr.height - 1, zr = -1, Dr = -1
+       }
+       const Kr = "_getImageData" + (Xr ? "Grey" : "") + Vr.pixel_size + "bits",
+         Lr = Zr[Kr](Vr, Er, dr, Nr, zr, Dr, Br, Ur, pr);
+       rr.pD()._uploadDataToTextureDirectly(rr, Lr)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L129-L253` → after: `L87-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L87-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/339.js#L87-L113) · [Before (L129-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/339.js#L129-L253)

```diff
- 
-     function Yt(tt) {
-       let {
-         controller: pt,
-         frames: ht,
-         input: Rt,
-         markers: At,
-         inactiveRanges: bt,
-         videoGaps: et,
-         labels: kt
-       } = tt;
-       const {
-         timeline: Tt
-       } = pt, Yt = (0, Lt.useRef)(null), [Bt, Dt] = (0, Lt.useState)(0), [Mt, Ct] = (0, Lt.useState)(null), jt = (0, Lt.useRef)(null), lt = Math.max(1, Tt.durationMs);
-       ! function(tt, pt, ht) {
-         (0, Lt.useEffect)((() => {
- ... (109 more removed lines; see GitHub link above)
+     const Zr = {
+       GetTGAHeader: xr,
+       UploadContent: Vr,
+       _getImageData8bits: function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
+         const gr = or,
+           Xr = Wr,
+           nr = rr.width,
+           Sr = rr.height;
+         let Er, Br, Nr, Ur = 0;
+         const zr = new Uint8Array(nr * Sr * 4);
+         for (Nr = mr; Nr !== Vr; Nr += xr)
+           for (Br = Zr; Br !== Rr; Br += dr, Ur++) Er = gr[Ur], zr[4 * (Br + nr * Nr) + 3] = 255, zr[4 * (Br + nr * Nr) + 2] = Xr[3 * Er + 0], zr[4 * (Br + nr * Nr) + 1] = Xr[3 * Er + 1], zr[4 * (Br + nr * Nr) + 0] = Xr[3 * Er + 2];
+         return zr
+       },
+       _getImageData16bits: function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
+         const gr = or,
+ ... (11 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L525-L533` → after: `L116-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L116-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/339.js#L116-L124) · [Before (L525-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/339.js#L525-L533)

```diff
-       }(function(tt) {
-         const pt = [];
-         for (const ht of tt) {
-           const tt = pt.at(-1);
-           void 0 !== tt && ht.atMs - tt.endMs <= 5e3 ? tt.endMs = ht.atMs : pt.push({
-             startMs: ht.atMs,
-             endMs: ht.atMs
-           })
-         }
+       },
+       _getImageData24bits: function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
+         const gr = or,
+           Xr = rr.width,
+           nr = rr.height;
+         let Sr, Er, Br = 0;
+         const Nr = new Uint8Array(Xr * nr * 4);
+         for (Er = mr; Er !== Vr; Er += xr)
+           for (Sr = Zr; Sr !== Rr; Sr += dr, Br += 3) Nr[4 * (Sr + Xr * Er) + 3] = 255, Nr[4 * (Sr + Xr * Er) + 2] = gr[Br + 0], Nr[4 * (Sr + Xr * Er) + 1] = gr[Br + 1], Nr[4 * (Sr + Xr * Er) + 0] = gr[Br + 2];
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L546-L1107` → after: `L127-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L127-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/339.js#L127-L134) · [Before (L546-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/339.js#L546-L1107)

```diff
-       St = {
-         [ut.g.MouseUp]: "mouse",
-         [ut.g.TouchEnd]: "touch",
-         [ut.g.TouchCancel]: "touch"
-       };
- 
-     function Jt(tt) {
-       var pt, ht;
-       const Lt = tt.data;
-       if (tt.type !== ut.b.IncrementalSnapshot || (null === Lt || void 0 === Lt ? void 0 : Lt.source) !== ut.e.MouseInteraction) return null;
-       const Rt = Et[null !== (pt = Lt.type) && void 0 !== pt ? pt : -1],
-         At = null !== Rt && void 0 !== Rt ? Rt : St[null !== (ht = Lt.type) && void 0 !== ht ? ht : -1];
-       return void 0 === At ? null : {
-         kind: 1 === Lt.pointerType ? "touch" : At,
-         change: void 0 === Rt ? -1 : 1
-       }
- ... (546 more removed lines; see GitHub link above)
+       _getImageData32bits: function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
+         const gr = or,
+           Xr = rr.width,
+           nr = rr.height;
+         let Sr, Er, Br = 0;
+         const Nr = new Uint8Array(Xr * nr * 4);
+         for (Er = mr; Er !== Vr; Er += xr)
+           for (Sr = Zr; Sr !== Rr; Sr += dr, Br += 4) Nr[4 * (Sr + Xr * Er) + 2] = gr[Br + 0], Nr[4 * (Sr + Xr * Er) + 1] = gr[Br + 1], Nr[4 * (Sr + Xr * Er) + 0] = gr[Br + 2], Nr[4 * (Sr + Xr * Er) + 3] = gr[Br + 3];
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1163-L1167` → after: `L137-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L137-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/339.js#L137-L145) · [Before (L1163-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/339.js#L1163-L1167)

```diff
-       np = {
-         pointer: ["none", "coarse", "fine"],
-         "any-pointer": ["none", "coarse", "fine"],
-         hover: ["none", "hover"],
-         "any-hover": ["none", "hover"]
+       _getImageDataGrey8bits: function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
+         const gr = or,
+           Xr = rr.width,
+           nr = rr.height;
+         let Sr, Er, Br, Nr = 0;
+         const Ur = new Uint8Array(Xr * nr * 4);
+         for (Br = mr; Br !== Vr; Br += xr)
+           for (Er = Zr; Er !== Rr; Er += dr, Nr++) Sr = gr[Nr], Ur[4 * (Er + Xr * Br) + 0] = Sr, Ur[4 * (Er + Xr * Br) + 1] = Sr, Ur[4 * (Er + Xr * Br) + 2] = Sr, Ur[4 * (Er + Xr * Br) + 3] = 255;
+         return Ur
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1169-L1346` → after: `L147-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L147-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/339.js#L147-L155) · [Before (L1169-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/339.js#L1169-L1346)

```diff
-       vp = "(min-width: 0px)",
-       Zp = "(not (min-width: 0px))",
-       yp = /@media\b[^{;]*/gi,
-       Np = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
-       wp = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
-       xp = new Set(["_cssText", "rule", "replace", "replaceSync"]);
- 
-     function Hp(tt) {
-       const pt = tt.attributes,
-         ht = null === pt || void 0 === pt ? void 0 : pt.rel,
-         Lt = null === pt || void 0 === pt ? void 0 : pt.href;
-       return "link" === tt.tagName && "string" === typeof ht && ht.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof Lt ? Lt : null
-     }
- 
-     function Vp(tt) {
-       const pt = new Map;
- ... (162 more removed lines; see GitHub link above)
+       _getImageDataGrey16bits: function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
+         const gr = or,
+           Xr = rr.width,
+           nr = rr.height;
+         let Sr, Er, Br = 0;
+         const Nr = new Uint8Array(Xr * nr * 4);
+         for (Er = mr; Er !== Vr; Er += xr)
+           for (Sr = Zr; Sr !== Rr; Sr += dr, Br += 2) Nr[4 * (Sr + Xr * Er) + 0] = gr[Br + 0], Nr[4 * (Sr + Xr * Er) + 1] = gr[Br + 0], Nr[4 * (Sr + Xr * Er) + 2] = gr[Br + 0], Nr[4 * (Sr + Xr * Er) + 3] = gr[Br + 1];
+         return Nr
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1463-L1560` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/339.js#L160) · [Before (L1463-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/339.js#L1463-L1560)

```diff
-         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Rh,
-           pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
-         this.fetchPart = tt, this.capacity = pt, this.blobs = new Map
-       }
-       get(tt, pt) {
-         const ht = bh(tt, pt),
-           Lt = this.blobs.get(ht);
-         return void 0 === Lt ? null : (this.remember(ht, Lt), Lt)
-       }
-       async load(tt, pt, ht) {
-         const Lt = await hh(pt, this.fetchPart, ht),
-           Rt = function(tt) {
-             const pt = tt.map((tt => new Uint8Array(tt))),
-               ht = Lh(pt);
-             return null === ht ? null : new Blob(function(tt, pt) {
-               const ht = [];
- ... (82 more removed lines; see GitHub link above)
+         this.supportCascades = !1
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1562-L1564` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/339.js#L162-L163) · [Before (L1562-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/339.js#L1562-L1564)

```diff
-       failedAt(tt) {
-         const pt = Gh(this.segments, tt);
-         return null !== pt && this.failed.has(pt.sequence)
+       loadCubeData() {
+         throw ".env not supported in Cube."
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/339.js` (Changed code · before: `L1566-L2611` → after: `L165-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53fR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1ec1746f091e7aafd1ccab38f1450546b83d70ce053b2b821a7acf566cdab53f) · [After (L165-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/339.js#L165-L169) · [Before (L1566-L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/339.js#L1566-L2611)

```diff
-       replaceSegments(tt, pt) {
-         for (const ht of this.slots.values()) this.release(ht);
-         this.slots.clear(), this.failed.clear(), this.segments = Uh(tt), this.segmentUrls.reset(this.segments), this.still = pt
-       }
-       update(tt) {
-         var pt, ht;
-         this.segmentUrls.update(this.segments, tt, this.clock.speed);
-         const Lt = Gh(this.segments, tt),
-           Rt = function(tt, pt) {
-             const ht = tt.find((tt => tt.startMs > pt));
-             return void 0 === ht ? null : ht.startMs - pt <= ("parts" in ht ? 15e3 : 8e3) ? ht : null
-           }(this.segments, tt);
-         this.evictExcept([Lt, Rt, null !== (pt = null === (ht = this.shown) || void 0 === ht ? void 0 : ht.segment) && void 0 !== pt ? pt : null]), null !== Rt && this.getSlot(Rt), this.showStill(null === Lt ? function(tt, pt, ht) {
-           if (null === pt) return null;
-           const Lt = tt.at(-1);
-           return void 0 === Lt ? ht >= pt.atMs - 1e4 ? pt : null : ht >= Lt.endMs && Math.abs(pt.atMs - Lt.endMs) <= 1e4 ? pt : null
- ... (1030 more removed lines; see GitHub link above)
+       loadData(rr, Wr, or) {
+         const mr = new Uint8Array(rr.buffer, rr.byteOffset, rr.byteLength),
+           Zr = xr(mr);
+         or(Zr.width, Zr.height, Wr.generateMipMaps, !1, (() => {
+           Vr(Wr, mr)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/340.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/340.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5-L10` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L4-L7) · [Before (L5-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L5-L10)

```diff
-   45334: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => Xb,
-       e: () => sb,
-       g: () => db,
-       k: () => eG
+   53847: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       ReadExrDataAsync: () => nW,
+       _ExrTextureLoader: () => XW
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L12-L40` → after: `L9-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L9-L26) · [Before (L12-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L12-L40)

```diff
-     var Lt, Rt = Object.defineProperty,
-       At = (tt, pt, ht) => ((tt, pt, ht) => pt in tt ? Rt(tt, pt, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: ht
-       }) : tt[pt] = ht)(tt, "symbol" !== typeof pt ? pt + "" : pt, ht),
-       bt = Object.defineProperty,
-       Ut = (tt, pt, ht) => ((tt, pt, ht) => pt in tt ? bt(tt, pt, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: ht
-       }) : tt[pt] = ht)(tt, "symbol" !== typeof pt ? pt + "" : pt, ht),
-       Gt = (tt => (tt[tt.Document = 0] = "Document", tt[tt.DocumentType = 1] = "DocumentType", tt[tt.Element = 2] = "Element", tt[tt.Text = 3] = "Text", tt[tt.CDATA = 4] = "CDATA", tt[tt.Comment = 5] = "Comment", tt))(Gt || {});
-     const et = {
- ... (13 more removed lines; see GitHub link above)
+     var mr = or(41230),
+       xr = or(41396),
+       Vr = or(41488);
+     const Zr = 4,
+       dr = 4,
+       Rr = 1,
+       gr = 2,
+       Xr = 8,
+       nr = 65536,
+       Sr = nr >> 3,
+       Er = 14,
+       Br = 65537,
+       Nr = 1 << Er,
+       Ur = Nr - 1,
+       zr = 59,
+       Dr = 63,
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L42-L68` → after: `L28-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L28-L33) · [Before (L42-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L42-L68)

```diff
-     function Ot(tt) {
-       if (mt[tt]) return mt[tt];
-       const pt = globalThis[tt],
-         ht = pt.prototype,
-         Lt = tt in et ? et[tt] : void 0,
-         Rt = Boolean(Lt && Lt.every((tt => {
-           var pt, Lt;
-           return Boolean(null == (Lt = null == (pt = Object.getOwnPropertyDescriptor(ht, tt)) ? void 0 : pt.get) ? void 0 : Lt.toString().includes("[native code]"))
-         }))),
-         At = tt in kt ? kt[tt] : void 0,
-         bt = Boolean(At && At.every((tt => {
-           var pt;
-           return "function" === typeof ht[tt] && (null == (pt = ht[tt]) ? void 0 : pt.toString().includes("[native code]"))
-         })));
-       if (Rt && bt && !globalThis.Zone) return mt[tt] = pt.prototype, pt.prototype;
-       try {
- ... (11 more removed lines; see GitHub link above)
+     function lr(rr, Wr) {
+       const or = new Uint8Array(rr);
+       let mr = 0;
+       for (; 0 != or[Wr.value + mr];) mr += 1;
+       const xr = (new TextDecoder).decode(or.slice(Wr.value, Wr.value + mr));
+       return Wr.value = Wr.value + mr + 1, xr
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L72-L78` → after: `L36-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L36-L38) · [Before (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L72-L78)

```diff
-     function ft(tt, pt, ht) {
-       var Lt, Rt;
-       const At = null == (Lt = rt[tt]) ? void 0 : Lt[ht];
-       if (At) return At.call(pt);
-       const bt = Ot(tt),
-         Ut = null == (Rt = Object.getOwnPropertyDescriptor(bt, ht)) ? void 0 : Rt.get;
-       return Ut ? ((rt[tt] || (rt[tt] = {}))[ht] = Ut, Ut.call(pt)) : pt[ht]
+     function Qr(rr, Wr) {
+       const or = rr.getInt32(Wr.value, !0);
+       return Wr.value += Zr, or
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L82-L86` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L41-L43) · [Before (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L82-L86)

```diff
-     function it(tt, pt, ht) {
-       const Lt = `${tt}.${String(ht)}`;
-       if (Kt[Lt]) return Kt[Lt].bind(pt);
-       const Rt = Ot(tt)[ht];
-       return "function" !== typeof Rt ? pt[ht] : (Kt[Lt] = Rt, Rt.bind(pt))
+     function Fr(rr, Wr) {
+       const or = rr.getUint32(Wr.value, !0);
+       return Wr.value += Zr, or
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L162-L163` → after: `L46-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L46-L48) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L162-L163)

```diff
-     function It(tt) {
-       return tt.nodeType === tt.ELEMENT_NODE
+     function ar(rr, Wr) {
+       const or = rr.getUint8(Wr.value);
+       return Wr.value += Rr, or
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L166-L168` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L51-L53) · [Before (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L166-L168)

```diff
-     function Qt(tt) {
-       const pt = tt && "host" in tt && "mode" in tt && ot.host(tt) || null;
-       return Boolean(pt && "shadowRoot" in pt && ot.shadowRoot(pt) === tt)
+     function Cr(rr, Wr) {
+       const or = rr.getUint16(Wr.value, !0);
+       return Wr.value += gr, or
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L171-L172` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L56-L58) · [Before (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L171-L172)

```diff
-     function Yt(tt) {
-       return "[object ShadowRoot]" === Object.prototype.toString.call(tt)
+     function Ar(rr, Wr) {
+       const or = rr[Wr.value];
+       return Wr.value += Rr, or
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L175-L186` → after: `L61-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L61-L63) · [Before (L175-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L175-L186)

```diff
-     function Bt(tt) {
-       try {
-         const ht = tt.rules || tt.cssRules;
-         if (!ht) return null;
-         let Lt = tt.href;
-         !Lt && tt.ownerNode && (Lt = tt.ownerNode.baseURI);
-         const Rt = Array.from(ht, (tt => Dt(tt, Lt))).join("");
-         return (pt = Rt).includes(" background-clip: text;") && !pt.includes(" -webkit-background-clip: text;") && (pt = pt.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), pt
-       } catch (ht) {
-         return null
-       }
-       var pt
+     function fr(rr, Wr) {
+       let or;
+       return or = "getBigInt64" in DataView.prototype ? Number(rr.getBigInt64(Wr.value, !0)) : rr.getUint32(Wr.value + 4, !0) + Number(rr.getUint32(Wr.value, !0) << 32), Wr.value += Xr, or
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L190-L259` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L67-L68) · [Before (L190-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L190-L259)

```diff
-       if (function(tt) {
-           return "styleSheet" in tt
-         }(tt)) {
-         let pt;
-         try {
-           pt = Bt(tt.styleSheet) || function(tt) {
-             const {
-               cssText: pt
-             } = tt;
-             if (pt.split('"').length < 3) return pt;
-             const ht = ["@import", `url(${JSON.stringify(tt.href)})`];
-             return "" === tt.layerName ? ht.push("layer") : tt.layerName && ht.push(`layer(${tt.layerName})`), tt.supportsText && ht.push(`supports(${tt.supportsText})`), tt.media.length && ht.push(tt.media.mediaText), ht.join(" ") + ";"
-           }(tt)
-         } catch (ht) {
-           pt = tt.cssText
-         }
- ... (54 more removed lines; see GitHub link above)
+       const or = rr.getFloat32(Wr.value, !0);
+       return Wr.value += dr, or
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L262-L263` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L71-L72) · [Before (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L262-L263)

```diff
-     function Ct() {
-       return new Mt
+     function Or(rr, Wr) {
+       return (0, Vr.b)(Cr(rr, Wr))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L266-L276` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L75-L76) · [Before (L266-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L266-L276)

```diff
-     function jt(tt) {
-       let {
-         element: pt,
-         maskInputOptions: ht,
-         tagName: Lt,
-         type: Rt,
-         value: At,
-         maskInputFn: bt
-       } = tt, Ut = At || "";
-       const Gt = Rt && lt(Rt);
-       return (ht[Lt.toLowerCase()] || Gt && ht[Gt]) && (Ut = bt ? bt(Ut, pt) : "*".repeat(Ut.length)), Ut
+     function kr(rr, Wr) {
+       return (0, Vr.d)((0, xr.d)(wr(rr, Wr), -Vr.c, Vr.c))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L279-L280` → after: `L79-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L79-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L79-L164) · [Before (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L279-L280)

```diff
-     function lt(tt) {
-       return tt.toLowerCase()
+     function hr(rr, Wr, or, mr) {
+       switch (or) {
+         case "string":
+         case "stringvector":
+         case "iccProfile":
+           return function(rr, Wr, or) {
+             const mr = (new TextDecoder).decode(new Uint8Array(rr).slice(Wr.value, Wr.value + or));
+             return Wr.value = Wr.value + or, mr
+           }(rr.buffer, Wr, mr);
+         case "chlist":
+           return function(rr, Wr, or) {
+             const mr = Wr.value,
+               xr = [];
+             for (; Wr.value < mr + or - 1;) {
+               const or = lr(rr.buffer, Wr),
+                 mr = Qr(rr, Wr),
+ ... (70 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L285-L286` → after: `L168-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L168-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L168-L171) · [Before (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L285-L286)

```diff
-       const pt = tt.type;
-       return tt.hasAttribute("data-rr-is-password") ? "password" : pt ? lt(pt) : null
+       for (let Wr = 1; Wr < rr.length; Wr++) {
+         const or = rr[Wr - 1] + rr[Wr] - 128;
+         rr[Wr] = or
+       }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L290-L294` → after: `L175-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L175-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L175-L213) · [Before (L290-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L290-L294)

```diff
-       let ht;
-       try {
-         ht = new URL(tt, pt ?? window.location.href)
-       } catch (Rt) {
-         return null
+       let or = 0,
+         mr = Math.floor((rr.length + 1) / 2),
+         xr = 0;
+       const Vr = rr.length - 1;
+       for (; !(xr > Vr) && (Wr[xr++] = rr[or++], !(xr > Vr));) Wr[xr++] = rr[mr++]
+     }! function(rr) {
+       rr[rr.NO_COMPRESSION = 0] = "NO_COMPRESSION", rr[rr.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", rr[rr.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", rr[rr.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", rr[rr.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", rr[rr.PXR24_COMPRESSION = 5] = "PX … [truncated]
+     }(Kr || (Kr = {})),
+     function(rr) {
+       rr[rr.INCREASING_Y = 0] = "INCREASING_Y", rr[rr.DECREASING_Y = 1] = "DECREASING_Y"
+     }(Lr || (Lr = {}));
+     const Gr = 20000630;
+ 
+     function tr(rr, Wr) {
+       if (rr.getUint32(0, !0) != Gr) throw new Error("Incorrect OpenEXR format");
+       const or = rr.getUint8(4),
+ ... (23 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L299-L302` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L216-L217) · [Before (L299-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L299-L302)

```diff
-     const Wt = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
-       ut = /^(?:[a-z+]+:)?\/\//i,
-       Pt = /^www\..*/i,
-       gt = /^(data:)([^,]*),(.*)/i;
+     const er = 32768,
+       Ir = 65535;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L304-L319` → after: `L219-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L219-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L219-L225) · [Before (L304-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L304-L319)

```diff
-     function Ft(tt, pt) {
-       return (tt || "").replace(Wt, ((tt, ht, Lt, Rt, At, bt) => {
-         const Ut = Lt || At || bt,
-           Gt = ht || Rt || "";
-         if (!Ut) return tt;
-         if (ut.test(Ut) || Pt.test(Ut)) return `url(${Gt}${Ut}${Gt})`;
-         if (gt.test(Ut)) return `url(${Gt}${Ut}${Gt})`;
-         if ("/" === Ut[0]) return `url(${Gt}${function(tt){let pt="";return pt=tt.indexOf("//")>-1?tt.split("/").slice(0,3).join("/"):tt.split("/")[0],pt=pt.split("?")[0],pt}(pt)+Ut}${Gt})`;
-         const et = Ut.split("#")[0],
-           kt = Ut.substring(et.length),
-           mt = pt.split("#")[0].split("/"),
-           Tt = et.split("/");
-         mt.pop();
-         for (const pt of Tt) "." !== pt && (".." === pt ? mt.pop() : mt.push(pt));
-         return `url(${Gt}${mt.join("/")}${kt}${Gt})`
-       }))
+     function vr(rr, Wr, or, mr, xr) {
+       for (; or < rr;) Wr = Wr << 8 | Ar(mr, xr), or += 8;
+       return {
+         l: Wr >> (or -= rr) & (1 << rr) - 1,
+         c: Wr,
+         lc: or
+       }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L325-L326` → after: `L228-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L228-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L228-L232) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L325-L326)

```diff
-     function yt(tt) {
-       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? tt.replace(Zt, "") : tt.replace(vt, "$1")
+     function Mr(rr, Wr, or, mr) {
+       return {
+         c: rr = rr << 8 | Ar(or, mr),
+         lc: Wr += 8
+       }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L329-L375` → after: `L235-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L235-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L235-L239) · [Before (L329-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L329-L375)

```diff
-     function Nt(tt, pt) {
-       return function(tt, pt) {
-         let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const Lt = Array.from(pt.childNodes),
-           Rt = [];
-         let At = 0;
-         if (Lt.length > 1 && tt && "string" === typeof tt) {
-           let pt = yt(tt, ht);
-           const bt = pt.length / tt.length;
-           for (let Ut = 1; Ut < Lt.length; Ut++)
-             if (Lt[Ut].textContent && "string" === typeof Lt[Ut].textContent) {
-               const Gt = yt(Lt[Ut].textContent, ht),
-                 et = 100;
-               let kt = 3;
-               for (; kt < Gt.length && (Gt[kt].match(/[a-zA-Z0-9]/) || -1 !== Gt.indexOf(Gt.substring(0, kt), 1)); kt++);
-               for (; kt < Gt.length; kt++) {
- ... (31 more removed lines; see GitHub link above)
+     function Jr(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
+       if (rr == Wr) {
+         if (mr < 8) {
+           const rr = Mr(or, mr, xr, Vr);
+           or = rr.c, mr = rr.lc
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L377-L384` → after: `L241-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L241-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L241-L252) · [Before (L377-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L377-L384)

```diff
-         return Rt.push(tt), Rt
-       }(tt, pt).join("/* rr_split */")
-     }
-     let wt = 1;
-     const xt = new RegExp("[^a-z0-9-_:]");
- 
-     function Ht() {
-       return wt++
+         let rr = or >> (mr -= 8);
+         if (rr = new Uint8Array([rr])[0], dr.value + rr > Rr) return null;
+         const Wr = Zr[dr.value - 1];
+         for (; rr-- > 0;) Zr[dr.value++] = Wr
+       } else {
+         if (!(dr.value < Rr)) return null;
+         Zr[dr.value++] = rr
+       }
+       return {
+         c: or,
+         lc: mr
+       }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L386-L389` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L254) · [Before (L386-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L386-L389)

```diff
-     let Vt, ct;
-     const zt = /^[^ \t\n\r\u000c]+/,
-       Et = /^[, \t\n\r\u000c]+/;
-     const St = new WeakMap;
+     const qr = new Array(59);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L391-L392` → after: `L256-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L256-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L256-L289) · [Before (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L391-L392)

```diff
-     function Jt(tt, pt) {
-       return pt && "" !== pt.trim() ? pp(tt, pt) : pt
+     function Hr(rr, Wr, or, mr, xr, Vr) {
+       const Zr = Wr;
+       let dr = 0,
+         Rr = 0;
+       for (; mr <= xr; mr++) {
+         if (Zr.value - Wr.value > or) return;
+         let gr = vr(6, dr, Rr, rr, Zr);
+         const Xr = gr.l;
+         if (dr = gr.c, Rr = gr.lc, Vr[mr] = Xr, Xr == Dr) {
+           if (Zr.value - Wr.value > or) throw new Error("Error in HufUnpackEncTable");
+           gr = vr(8, dr, Rr, rr, Zr);
+           let Xr = gr.l + pr;
+           if (dr = gr.c, Rr = gr.lc, mr + Xr > xr + 1) throw new Error("Error in HufUnpackEncTable");
+           for (; Xr--;) Vr[mr++] = 0;
+           mr--
+         } else if (Xr >= zr) {
+ ... (18 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L396` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L293) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L396)

```diff
-       return Boolean("svg" === tt.tagName || tt.ownerSVGElement)
+       return 63 & rr
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L399-L404` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L296-L297) · [Before (L399-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L399-L404)

```diff
-     function pp(tt, pt) {
-       let ht = St.get(tt);
-       if (ht || (ht = tt.createElement("a"), St.set(tt, ht)), pt) {
-         if (pt.startsWith("blob:") || pt.startsWith("data:")) return pt
-       } else pt = "";
-       return ht.setAttribute("href", pt), ht.href
+     function Tr(rr) {
+       return rr >> 6
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L407-L415` → after: `L300-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L300-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L300-L334) · [Before (L407-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L407-L415)

```diff
-     function hp(tt, pt, ht, Lt) {
-       return Lt ? "src" === ht || "href" === ht && ("use" !== pt || "#" !== Lt[0]) || "xlink:href" === ht && "#" !== Lt[0] || "background" === ht && ["table", "td", "th"].includes(pt) ? Jt(tt, Lt) : "srcset" === ht ? function(tt, pt) {
-         if ("" === pt.trim()) return pt;
-         let ht = 0;
- 
-         function Lt(tt) {
-           let Lt;
-           const Rt = tt.exec(pt.substring(ht));
-           return Rt ? (Lt = Rt[0], ht += Lt.length, Lt) : ""
+     function Yr(rr, Wr, or, mr, xr, Vr) {
+       const Zr = or.value,
+         dr = Fr(Wr, or),
+         Rr = Fr(Wr, or);
+       or.value += 4;
+       const gr = Fr(Wr, or);
+       if (or.value += 4, dr < 0 || dr >= Br || Rr < 0 || Rr >= Br) throw new Error("Wrong HUF_ENCSIZE");
+       const Xr = new Array(Br),
+         nr = new Array(Nr);
+       ! function(rr) {
+         for (let Wr = 0; Wr < Nr; Wr++) rr[Wr] = {}, rr[Wr].len = 0, rr[Wr].lit = 0, rr[Wr].p = null
+       }(nr);
+       if (Hr(rr, or, mr - (or.value - Zr), dr, Rr, Xr), gr > 8 * (mr - (or.value - Zr))) throw new Error("Wrong hufUncompress");
+       ! function(rr, Wr, or, mr) {
+         for (; Wr <= or; Wr++) {
+           const or = Tr(rr[Wr]),
+ ... (19 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L417-L434` → after: `L336-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L336-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L336-L359) · [Before (L417-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L417-L434)

```diff
-         const Rt = [];
-         for (; Lt(Et), !(ht >= pt.length);) {
-           let At = Lt(zt);
-           if ("," === At.slice(-1)) At = Jt(tt, At.substring(0, At.length - 1)), Rt.push(At);
-           else {
-             let Lt = "";
-             At = Jt(tt, At);
-             let bt = !1;
-             for (;;) {
-               const tt = pt.charAt(ht);
-               if ("" === tt) {
-                 Rt.push((At + Lt).trim());
-                 break
-               }
-               if (bt) ")" === tt && (bt = !1);
-               else {
- ... (2 more removed lines; see GitHub link above)
+       }(Xr, dr, Rr, nr),
+       function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
+         let gr = 0,
+           Xr = 0;
+         const nr = Zr,
+           Sr = Math.trunc(mr.value + (xr + 7) / 8);
+         for (; mr.value < Sr;) {
+           let xr = Mr(gr, Xr, or, mr);
+           for (gr = xr.c, Xr = xr.lc; Xr >= Er;) {
+             const Zr = Wr[gr >> Xr - Er & Ur];
+             if (Zr.len) {
+               Xr -= Zr.len;
+               const rr = Jr(Zr.lit, Vr, gr, Xr, or, mr, dr, Rr, nr);
+               rr && (gr = rr.c, Xr = rr.lc)
+             } else {
+               if (!Zr.p) throw new Error("hufDecode issues");
+ ... (8 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L439` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L363) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L439)

```diff
-               Lt += tt, ht += 1
+               if (Wr == Zr.lit) throw new Error("HufDecode issues")
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L443-L444` → after: `L367-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L367-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L367-L379) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L443-L444)

```diff
-         return Rt.join(", ")
-       }(tt, Lt) : "style" === ht ? Ft(Lt, pp(tt)) : "object" === pt && "data" === ht ? Jt(tt, Lt) : Lt : Lt
+         const Br = 8 - xr & 7;
+         for (gr >>= Br, Xr -= Br; Xr > 0;) {
+           const rr = Wr[gr << Er - Xr & Ur];
+           if (!rr.len) throw new Error("HufDecode issues");
+           {
+             Xr -= rr.len;
+             const Wr = Jr(rr.lit, Vr, gr, Xr, or, mr, dr, Rr, nr);
+             Wr && (gr = Wr.c, Xr = Wr.lc)
+           }
+         }
+       }(Xr, nr, rr, or, gr, Rr, Vr, xr, {
+         value: 0
+       })
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L447-L448` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L382-L383) · [Before (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L447-L448)

```diff
-     function Lp(tt, pt, ht) {
-       return ["video", "audio"].includes(tt) && "autoplay" === lt(pt)
+     function sr(rr) {
+       return 65535 & rr
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L451-L458` → after: `L386-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L386-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L386-L388) · [Before (L451-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L451-L458)

```diff
-     function Rp(tt, pt, ht) {
-       if (!tt) return !1;
-       if (tt.nodeType !== tt.ELEMENT_NODE) return !!ht && Rp(ot.parentNode(tt), pt, ht);
-       for (let Lt = tt.classList.length; Lt--;) {
-         const ht = tt.classList[Lt];
-         if (pt.test(ht)) return !0
-       }
-       return !!ht && Rp(ot.parentNode(tt), pt, ht)
+     function yr(rr) {
+       const Wr = sr(rr);
+       return Wr > 32767 ? Wr - 65536 : Wr
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L461-L467` → after: `L391-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L391-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L391-L397) · [Before (L461-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L461-L467)

```diff
-     function Ap(tt, pt, ht, Lt) {
-       let Rt;
-       if (It(tt)) {
-         if (Rt = tt, !ot.childNodes(Rt).length) return !1
-       } else {
-         if (null === ot.parentElement(tt)) return !1;
-         Rt = ot.parentElement(tt)
+     function ir(rr, Wr) {
+       const or = yr(rr),
+         mr = yr(Wr),
+         xr = or + (1 & mr) + (mr >> 1);
+       return {
+         a: xr,
+         b: xr - mr
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L484-L694` → after: `L402-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L402-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L402-L407) · [Before (L484-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L484-L694)

```diff
-       const {
-         doc: ht,
-         mirror: Lt,
-         blockClass: Rt,
-         blockSelector: At,
-         needsMask: bt,
-         inlineStylesheet: Ut,
-         maskInputOptions: et = {},
-         maskTextFn: kt,
-         maskInputFn: mt,
-         dataURLOptions: Tt = {},
-         inlineImages: Ot,
-         recordCanvas: rt,
-         keepIframeSrcFn: ft,
-         newlyAddedElement: Kt = !1,
-         cssCaptured: it = !1
- ... (195 more removed lines; see GitHub link above)
+       const or = sr(rr),
+         mr = sr(Wr),
+         xr = or - (mr >> 1) & Ir;
+       return {
+         a: mr + xr - er & Ir,
+         b: xr
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L698-L782` → after: `L411-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L411-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L411-L437) · [Before (L698-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L698-L782)

```diff
-     function Up(tt) {
-       return void 0 === tt || null === tt ? "" : tt.toLowerCase()
-     }
- 
-     function Gp(tt) {
-       return !0 === tt || "all" === tt ? {
-         script: !0,
-         comment: !0,
-         headFavicon: !0,
-         headWhitespace: !0,
-         headMetaSocial: !0,
-         headMetaRobots: !0,
-         headMetaHttpEquiv: !0,
-         headMetaVerification: !0,
-         headMetaAuthorship: "all" === tt,
-         headMetaDescKeywords: "all" === tt,
- ... (69 more removed lines; see GitHub link above)
+     function jr(rr, Wr, or, mr, xr, Vr, Zr) {
+       const dr = Zr < 16384,
+         Rr = or > xr ? xr : or;
+       let gr, Xr, nr = 1;
+       for (; nr <= Rr;) nr <<= 1;
+       for (nr >>= 1, gr = nr, nr >>= 1; nr >= 1;) {
+         Xr = 0;
+         const Zr = Xr + Vr * (xr - gr),
+           Rr = Vr * nr,
+           Sr = Vr * gr,
+           Er = mr * nr,
+           Br = mr * gr;
+         let Nr, Ur, zr, Dr;
+         for (; Xr <= Zr; Xr += Sr) {
+           let xr = Xr;
+           const Vr = Xr + mr * (or - gr);
+ ... (11 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L784-L831` → after: `L439-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L439-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L439-L442) · [Before (L784-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L784-L831)

```diff
-         }
-         return !1
-       }(ut, rt) || !Wt && ut.type === Gt.Text && !ut.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Ht();
-       const gt = Object.assign(ut, {
-         id: Pt
-       });
-       if (Lt.add(tt, gt), -2 === Pt) return null;
-       qt && qt(tt);
-       let Ft = !et;
-       if (gt.type === Gt.Element) {
-         Ft = Ft && !gt.needBlock, delete gt.needBlock;
-         const pt = ot.shadowRoot(tt);
-         pt && Yt(pt) && (gt.isShadowHost = !0)
-       }
-       if ((gt.type === Gt.Document || gt.type === Gt.Element) && Ft) {
-         rt.headWhitespace && gt.type === Gt.Element && "head" === gt.tagName && (Wt = !1);
- ... (32 more removed lines; see GitHub link above)
+           if (or & nr) {
+             const or = xr + Rr;
+             let mr;
+             mr = dr ? ir(rr[xr + Wr], rr[or + Wr]) : Pr(rr[xr + Wr], rr[or + Wr]), Nr = mr.a, rr[or + Wr] = mr.b, rr[xr + Wr] = Nr
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L834-L838` → after: `L445-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L445-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L445-L451) · [Before (L834-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L834-L838)

```diff
-         let Qt = null;
-         if (It(tt) && (Qt = ot.shadowRoot(tt)))
-           for (const tt of Array.from(ot.childNodes(Qt))) {
-             const ht = ep(tt, pt);
-             ht && (Yt(Qt) && (ht.isShadow = !0), gt.childNodes.push(ht))
+         if (xr & nr) {
+           let xr = Xr;
+           const Vr = Xr + mr * (or - gr);
+           for (; xr <= Vr; xr += Br) {
+             const or = xr + Er;
+             let mr;
+             mr = dr ? ir(rr[xr + Wr], rr[or + Wr]) : Pr(rr[xr + Wr], rr[or + Wr]), Nr = mr.a, rr[or + Wr] = mr.b, rr[xr + Wr] = Nr
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L935` → after: `L454-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L454-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L454-L456) · [Before (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L935)

```diff
-       }), Ct), gt
+         gr = nr, nr >>= 1
+       }
+       return Xr
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L962` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L460) · [Before (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L962)

```diff
-       return tt && tt.__esModule && Object.prototype.hasOwnProperty.call(tt, "default") ? tt.default : tt
+       return new DataView(rr.array.buffer, rr.offset.value, rr.size)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L966-L981` → after: `L464-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L464-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L464-L481) · [Before (L966-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L966-L981)

```diff
-       if (tt.__esModule) return tt;
-       var pt = tt.default;
-       if ("function" == typeof pt) {
-         var ht = function tt() {
-           return this instanceof tt ? Reflect.construct(pt, arguments, this.constructor) : pt.apply(this, arguments)
-         };
-         ht.prototype = pt.prototype
-       } else ht = {};
-       return Object.defineProperty(ht, "__esModule", {
-         value: !0
-       }), Object.keys(tt).forEach((function(pt) {
-         var Lt = Object.getOwnPropertyDescriptor(tt, pt);
-         Object.defineProperty(ht, pt, Lt.get ? Lt : {
-           enumerable: !0,
-           get: function() {
-             return tt[pt]
+       const Wr = rr.viewer.buffer.slice(rr.offset.value, rr.offset.value + rr.size),
+         or = new Uint8Array(function(rr) {
+           let Wr = rr.byteLength;
+           const or = [];
+           let mr = 0;
+           const xr = new DataView(rr);
+           for (; Wr > 0;) {
+             const rr = xr.getInt8(mr++);
+             if (rr < 0) {
+               const Vr = -rr;
+               Wr -= Vr + 1;
+               for (let rr = 0; rr < Vr; rr++) or.push(xr.getUint8(mr++))
+             } else {
+               const Vr = rr;
+               Wr -= 2;
+               const Zr = xr.getUint8(mr++);
+ ... (2 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L983-L984` → after: `L483-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L483-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L483-L486) · [Before (L983-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L983-L984)

```diff
-         })
-       })), ht
+           return or
+         }(Wr)),
+         mr = new Uint8Array(or.length);
+       return cr(or), br(or, mr), new DataView(mr.buffer)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L990-L1024` → after: `L489-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L489-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L489-L493) · [Before (L990-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L990-L1024)

```diff
-     function ip() {
-       if (fp) return Kp.exports;
-       fp = 1;
-       var tt = String,
-         pt = function() {
-           return {
-             isColorSupported: !1,
-             reset: tt,
-             bold: tt,
-             dim: tt,
-             italic: tt,
-             underline: tt,
-             inverse: tt,
-             hidden: tt,
-             strikethrough: tt,
-             black: tt,
- ... (19 more removed lines; see GitHub link above)
+     function oW(rr) {
+       const Wr = rr.array.slice(rr.offset.value, rr.offset.value + rr.size),
+         or = fflate.unzlibSync(Wr),
+         mr = new Uint8Array(or.length);
+       return cr(or), br(or, mr), new DataView(mr.buffer)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1034-L1074` → after: `L496-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L496-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L496-L519) · [Before (L1034-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L1034-L1074)

```diff
-     function Qp() {
-       if (Ip) return op;
-       Ip = 1;
-       let tt = ip(),
-         pt = qp;
-       class ht extends Error {
-         constructor(tt, pt, Lt, Rt, At, bt) {
-           super(tt), this.name = "CssSyntaxError", this.reason = tt, At && (this.file = At), Rt && (this.source = Rt), bt && (this.plugin = bt), "undefined" !== typeof pt && "undefined" !== typeof Lt && ("number" === typeof pt ? (this.line = pt, this.column = Lt) : (this.line = p … [truncated]
-         }
-         setMessage() {
-           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
-         }
-         showSourceCode(ht) {
-           if (!this.source) return "";
-           let Lt = this.source;
-           null == ht && (ht = tt.isColorSupported), pt && ht && (Lt = pt(Lt));
- ... (25 more removed lines; see GitHub link above)
+     function mW(rr) {
+       const Wr = rr.array.slice(rr.offset.value, rr.offset.value + rr.size),
+         or = fflate.unzlibSync(Wr),
+         mr = rr.lines * rr.channels * rr.width,
+         xr = 1 == rr.type ? new Uint16Array(mr) : new Uint32Array(mr);
+       let Vr = 0,
+         Zr = 0;
+       const dr = new Array(4);
+       for (let Rr = 0; Rr < rr.lines; Rr++)
+         for (let Wr = 0; Wr < rr.channels; Wr++) {
+           let Wr = 0;
+           switch (rr.type) {
+             case 1:
+               dr[0] = Vr, dr[1] = dr[0] + rr.width, Vr = dr[1] + rr.width;
+               for (let mr = 0; mr < rr.width; ++mr) {
+                 Wr += or[dr[0]++] << 8 | or[dr[1]++], xr[Zr] = Wr, Zr++
+ ... (8 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1076-L1082` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L521) · [Before (L1076-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L1076-L1082)

```diff
-       }
-       return op = ht, ht.default = ht, op
-     }
-     var Yp, Bp, Dp, Mp, Cp, jp, lp, Xp, sp, dp, Wp, Pp, gp, Fp, np, vp, Zp, yp, Np, wp, xp, Hp, Vp, cp, zp, ap, Ep, Sp, Jp, th, ph, hh, Lh, Rh, Ah, bh, Uh, Gh, eh, kh, mh, Th, Oh, rh, fh, Kh, ih, qh, oh, Ih, Qh, Yh, Bh, Dh = {};
- 
-     function Mh() {
-       return Yp || (Yp = 1, Dh.isClean = Symbol("isClean"), Dh.my = Symbol("my")), Dh
+       return new DataView(xr.buffer)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1085-L1087` → after: `L524-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L524-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L524-L571) · [Before (L1085-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L1085-L1087)

```diff
-     function Ch() {
-       if (Dp) return Bp;
-       Dp = 1;
+     function xW(rr) {
+       const Wr = rr.viewer,
+         or = {
+           value: rr.offset.value
+         },
+         mr = new Uint16Array(rr.width * rr.scanlineBlockSize * (rr.channels * rr.type)),
+         xr = new Uint8Array(Sr);
+       let Vr = 0;
+       const Zr = new Array(rr.channels);
+       for (let gr = 0; gr < rr.channels; gr++) Zr[gr] = {}, Zr[gr].start = Vr, Zr[gr].end = Zr[gr].start, Zr[gr].nx = rr.width, Zr[gr].ny = rr.lines, Zr[gr].size = rr.type, Vr += Zr[gr].nx * Zr[gr].ny * Zr[gr].size;
+       const dr = Cr(Wr, or),
+         Rr = Cr(Wr, or);
+       if (Rr >= Sr) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
+       if (dr <= Rr)
+         for (let gr = 0; gr < Rr - dr + 1; gr++) xr[gr + dr] = ar(Wr, or);
+       const Xr = new Uint16Array(nr),
+ ... (32 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1089-L1100` → after: `L573-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L573-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L573-L596) · [Before (L1089-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L1089-L1100)

```diff
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
-         beforeDecl: "\n",
-         beforeOpen: " ",
-         beforeRule: "\n",
-         colon: ": ",
-         commentLeft: " ",
-         commentRight: " ",
-         emptyBody: "",
-         indent: "    ",
-         semicolon: !1
+         size: 0,
+         viewer: Wr,
+         array: new Uint8Array(Wr.buffer),
+         offset: or,
+         width: rr.dataWindow.xMax - rr.dataWindow.xMin + 1,
+         height: rr.dataWindow.yMax - rr.dataWindow.yMin + 1,
+         channels: rr.channels.length,
+         channelLineOffsets: {},
+         scanOrder: () => 0,
+         bytesPerLine: 0,
+         outLineWidth: 0,
+         lines: 0,
+         scanlineBlockSize: 0,
+         inputSize: null,
+         type: 0,
+         uncompress: null,
+ ... (8 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1102-L1126` → after: `L598-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L598-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L598-L653) · [Before (L1102-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L1102-L1126)

```diff
-       class pt {
-         constructor(tt) {
-           this.builder = tt
-         }
-         atrule(tt, pt) {
-           let ht = "@" + tt.name,
-             Lt = tt.params ? this.rawValue(tt, "params") : "";
-           if ("undefined" !== typeof tt.raws.afterName ? ht += tt.raws.afterName : Lt && (ht += " "), tt.nodes) this.block(tt, ht + Lt);
-           else {
-             let Rt = (tt.raws.between || "") + (pt ? ";" : "");
-             this.builder(ht + Lt + Rt, tt)
-           }
-         }
-         beforeAfter(tt, pt) {
-           let ht;
-           ht = "decl" === tt.type ? this.raw(tt, null, "beforeDecl") : "comment" === tt.type ? this.raw(tt, null, "beforeComment") : "before" === pt ? this.raw(tt, null, "beforeRule") : this.raw(tt, null, "beforeClose");
- ... (9 more removed lines; see GitHub link above)
+       switch (rr.compression) {
+         case Kr.NO_COMPRESSION:
+           xr.lines = 1, xr.uncompress = rW;
+           break;
+         case Kr.RLE_COMPRESSION:
+           xr.lines = 1, xr.uncompress = WW;
+           break;
+         case Kr.ZIPS_COMPRESSION:
+           xr.lines = 1, xr.uncompress = oW, await ZW.g.LoadScriptAsync(dW.FFLATEUrl);
+           break;
+         case Kr.ZIP_COMPRESSION:
+           xr.lines = 16, xr.uncompress = oW, await ZW.g.LoadScriptAsync(dW.FFLATEUrl);
+           break;
+         case Kr.PIZ_COMPRESSION:
+           xr.lines = 32, xr.uncompress = xW;
+           break;
+ ... (40 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10018-L10059` → after: `L656-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L656-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L656-L669) · [Before (L10018-L10059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L10018-L10059)

```diff
-       getMediaStateFromMutation(tt) {
-         let {
-           target: pt,
-           timeOffset: ht,
-           mutation: Lt
-         } = tt;
-         const Rt = this.mediaMap.get(pt),
-           {
-             type: At,
-             playbackRate: bt,
-             currentTime: Ut,
-             muted: Gt,
-             volume: et,
-             loop: kt
-           } = Lt;
-         return {
- ... (26 more removed lines; see GitHub link above)
+       if (1 === xr.type) switch (mr) {
+         case VW.Float:
+           xr.getter = Or, xr.inputSize = gr;
+           break;
+         case VW.HalfFloat:
+           xr.getter = Cr, xr.inputSize = gr
+       } else {
+         if (2 !== xr.type) throw new Error("Unsupported pixelType " + xr.type + " for " + rr.compression);
+         switch (mr) {
+           case VW.Float:
+             xr.getter = wr, xr.inputSize = dr;
+             break;
+           case VW.HalfFloat:
+             xr.getter = kr, xr.inputSize = dr
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10062-L10106` → after: `L672-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L672-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L672-L683) · [Before (L10062-L10106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L10062-L10106)

```diff
-       addMediaElements(tt, pt, ht) {
-         if (!["AUDIO", "VIDEO"].includes(tt.nodeName)) return;
-         const Lt = tt,
-           Rt = ht.getMeta(Lt);
-         if (!Rt || !("attributes" in Rt)) return;
-         const At = this.service.state.matches("paused"),
-           bt = Rt.attributes;
-         let Ut = !1;
-         Ut = bt.rr_mediaState ? "played" === bt.rr_mediaState : null !== Lt.getAttribute("autoplay"), Ut && At && Lt.pause();
-         let Gt = 1;
-         "number" === typeof bt.rr_mediaPlaybackRate && (Gt = bt.rr_mediaPlaybackRate);
-         let et = !1;
-         et = "boolean" === typeof bt.rr_mediaMuted ? bt.rr_mediaMuted : null !== Lt.getAttribute("muted");
-         let kt = !1;
-         kt = "boolean" === typeof bt.rr_mediaLoop ? bt.rr_mediaLoop : null !== Lt.getAttribute("loop");
-         let mt = 1;
- ... (29 more removed lines; see GitHub link above)
+       xr.blockCount = xr.height / xr.scanlineBlockSize;
+       for (let dr = 0; dr < xr.blockCount; dr++) fr(Wr, or);
+       const Rr = xr.width * xr.height * xr.outputChannels;
+       switch (mr) {
+         case VW.Float:
+           xr.byteArray = new Float32Array(Rr), xr.textureType = 1, Zr && xr.byteArray.fill(1, 0, Rr);
+           break;
+         case VW.HalfFloat:
+           xr.byteArray = new Uint16Array(Rr), xr.textureType = 2, Zr && xr.byteArray.fill(15360, 0, Rr);
+           break;
+         default:
+           throw new Error("Unsupported type: " + mr)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10110-L10152` → after: `L690-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L690-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L690-L692) · [Before (L10110-L10152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L10110-L10152)

```diff
-     function LG(tt, pt) {
-       if ("DIALOG" !== tt.nodeName || tt instanceof hA) return;
-       const ht = tt,
-         Lt = ht.open,
-         Rt = Lt && ht.matches("dialog:modal"),
-         At = ht.getAttribute("rr_open_mode"),
-         bt = "string" === typeof(null == pt ? void 0 : pt.attributes.open) || "string" === typeof ht.getAttribute("open"),
-         Ut = "modal" === At;
-       Lt && !(Rt && "non-modal" === At || !Rt && Ut) || (ht.isConnected ? (Lt && ht.close(), bt && (Ut ? ht.showModal() : ht.show())) : console.warn("dialog is not attached to the dom", ht))
-     }
- 
-     function RG(tt, pt) {
-       if ("DIALOG" !== tt.nodeName || tt instanceof hA) return;
-       const ht = tt;
-       ht.isConnected ? null === pt.attributes.open && (ht.removeAttribute("open"), ht.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", ht)
-     }
- ... (27 more removed lines; see GitHub link above)
+     function gW(rr, Wr, or, mr) {
+       const xr = {
+         value: 0
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10154-L10367` → after: `L694-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L694-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L694-L713) · [Before (L10154-L10367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L10154-L10367)

```diff
- 
-     function GG(tt) {
-       return tt.type == Xb.IncrementalSnapshot && (tt.data.source == sb.TouchMove || tt.data.source == sb.MouseInteraction && tt.data.type == db.TouchStart)
-     }
-     class eG {
-       constructor(tt, pt) {
-         var ht = this;
-         if (At(this, "wrapper"), At(this, "iframe"), At(this, "UNSAFE_replayCanvas", !1), At(this, "service"), At(this, "speedService"), At(this, "config"), At(this, "usingVirtualDom", !1), At(this, "virtualDom", new DA), At(this, "mouse"), At(this, "mouseTail", null), At(this, " … [truncated]
-             this.iframe.style.display = "inherit";
-             for (const pt of [this.mouseTail, this.iframe]) pt && (pt.setAttribute("width", String(tt.width)), pt.setAttribute("height", String(tt.height)))
-           })), At(this, "applyEventsSynchronously", (tt => {
-             for (const pt of tt) {
-               switch (pt.type) {
-                 case Xb.DomContentLoaded:
-                 case Xb.Load:
-                   continue;
- ... (198 more removed lines; see GitHub link above)
+       for (let Vr = 0; Vr < rr.height / rr.scanlineBlockSize; Vr++) {
+         const Zr = Qr(or, mr) - Wr.dataWindow.yMin;
+         rr.size = Fr(or, mr), rr.lines = Zr + rr.scanlineBlockSize > rr.height ? rr.height - Zr : rr.scanlineBlockSize;
+         const dr = rr.size < rr.lines * rr.bytesPerLine && rr.uncompress ? rr.uncompress(rr) : rW(rr);
+         mr.value += rr.size;
+         for (let or = 0; or < rr.scanlineBlockSize; or++) {
+           const mr = Vr * rr.scanlineBlockSize,
+             Zr = or + rr.scanOrder(mr);
+           if (Zr >= rr.height) continue;
+           const Rr = or * rr.bytesPerLine,
+             gr = (rr.height - 1 - Zr) * rr.outLineWidth;
+           for (let or = 0; or < rr.channels; or++) {
+             const mr = Wr.channels[or].name,
+               Vr = rr.channelLineOffsets[mr],
+               Zr = rr.decodeChannels[mr];
+             if (void 0 !== Zr) {
+ ... (4 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10663-L10687` → after: `L719-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L719-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L719-L723) · [Before (L10663-L10687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L10663-L10687)

```diff
-       async deserializeAndPreloadCanvasEvents(tt, pt) {
-         if (!this.canvasEventMap.has(pt)) {
-           const ht = {
-             isUnchanged: !0
-           };
-           if ("commands" in tt) {
-             const Lt = await Promise.all(tt.commands.map((async tt => {
-               const pt = await Promise.all(tt.args.map(SU(this.imageMap, null, ht)));
-               return {
-                 ...tt,
-                 args: pt
-               }
-             })));
-             !1 === ht.isUnchanged && this.canvasEventMap.set(pt, {
-               ...tt,
-               commands: Lt
- ... (9 more removed lines; see GitHub link above)
+     }
+     dW.DefaultOutputType = VW.HalfFloat, dW.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
+     class XW {
+       constructor() {
+         this.supportCascades = !1
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10689-L10850` → after: `L725-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L725-L726) · [Before (L10689-L10850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L10689-L10850)

```diff
-       applyIncremental(tt, pt) {
-         var ht, Lt, Rt;
-         const {
-           data: At
-         } = tt;
-         switch (At.source) {
-           case sb.Mutation:
-             try {
-               this.applyMutation(At, pt)
-             } catch (bt) {
-               this.warn(`Exception in mutation ${bt.message||bt}`, At)
-             }
-             break;
-           case sb.Drag:
-           case sb.TouchMove:
-           case sb.MouseMove:
- ... (146 more removed lines; see GitHub link above)
+       loadCubeData(rr, Wr, or, mr, xr) {
+         throw ".exr not supported in Cube."
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10852-L10876` → after: `L728-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L728-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L728-L731) · [Before (L10852-L10876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L10852-L10876)

```diff
-       applyMutation(tt, pt) {
-         if (this.config.useVirtualDom && !this.usingVirtualDom && pt && (this.usingVirtualDom = !0, FA(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
-           for (const Gt in this.legacy_missingNodeRetryMap) try {
-             const tt = this.legacy_missingNodeRetryMap[Gt],
-               pt = gA(tt.node, this.virtualDom, this.mirror);
-             pt && (tt.node = pt)
-           } catch (Ut) {
-             this.warn(Ut)
-           }
-         const ht = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
-         tt.removes = tt.removes.filter((pt => !!ht.Bbt(pt.id) || (this.warnNodeNotFound(tt, pt.id), !1))), tt.removes.forEach((pt => {
-           var Lt;
-           const Rt = ht.Bbt(pt.id);
-           if (!Rt) return;
-           let At = ht.Bbt(pt.parentId);
-           if (!At) return this.warnNodeNotFound(tt, pt.parentId);
- ... (9 more removed lines; see GitHub link above)
+       loadData(rr, Wr, or) {
+         const xr = new DataView(rr.buffer),
+           Vr = {
+             value: 0
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10878-L11076` → after: `L733-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L733-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L733-L740) · [Before (L10878-L11076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L10878-L11076)

```diff
-           Rt = [],
-           At = tt => {
-             var pt, At;
-             if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
-             let bt = ht.Bbt(tt.parentId);
-             if (!bt) return tt.node.type === Fb.Document ? this.newDocumentQueue.push(tt) : Rt.push(tt);
-             tt.node.isShadow && (Ib(bt) || bt.attachShadow({
-               mode: "open"
-             }), bt = bt.shadowRoot);
-             let Ut = null,
-               Gt = null;
-             if (tt.previousId && (Ut = ht.Bbt(tt.previousId)), tt.nextId && (Gt = ht.Bbt(tt.nextId)), (tt => {
-                 let pt = null;
-                 return tt.nextId && (pt = ht.Bbt(tt.nextId)), null !== tt.nextId && void 0 !== tt.nextId && -1 !== tt.nextId && !pt
-               })(tt)) return Rt.push(tt);
-             if (tt.node.rootId && !ht.Bbt(tt.node.rootId)) return;
- ... (183 more removed lines; see GitHub link above)
+           Zr = tr(xr, Vr);
+         RW(Zr, xr, Vr, dW.DefaultOutputType).then((rr => {
+           gW(rr, Zr, xr, Vr);
+           const mr = Zr.dataWindow.xMax - Zr.dataWindow.xMin + 1,
+             dr = Zr.dataWindow.yMax - Zr.dataWindow.yMin + 1;
+           or(mr, dr, Wr.generateMipMaps, !1, (() => {
+             const or = Wr.pD();
+             Wr.format = Zr.format, Wr.type = rr.textureType, Wr.invertY = !1, Wr._gammaSpace = !Zr.linearSpace, rr.byteArray && or._uploadDataToTextureDirectly(Wr, rr.byteArray, 0, 0, void 0, !0)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11078-L11218` → after: `L742-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L742-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L742-L743) · [Before (L11078-L11218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L11078-L11218)

```diff
-         } catch (pt) {}
-       }
-       applyStyleSheetMutation(tt) {
-         var pt;
-         let ht = null;
-         tt.styleId ? ht = this.styleMirror.getStyle(tt.styleId) : tt.id && (ht = (null == (pt = this.mirror.Bbt(tt.id)) ? void 0 : pt.sheet) || null), ht && (tt.source === sb.StyleSheetRule ? this.applyStyleSheetRule(tt, ht) : tt.source === sb.StyleDeclaration && this.applyStyleD … [truncated]
-       }
-       applyStyleSheetRule(tt, pt) {
-         var ht, Lt, Rt, At;
-         if (null == (ht = tt.adds) || ht.forEach((tt => {
-             let {
-               rule: ht,
-               index: Lt
-             } = tt;
-             try {
-               if (Array.isArray(Lt)) {
- ... (125 more removed lines; see GitHub link above)
+         })).catch((rr => {
+           mr.c.Error("Failed to load EXR texture: ", rr)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11221-L11234` → after: `L746-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L746-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L746-L765) · [Before (L11221-L11234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L11221-L11234)

```diff
-       warnNodeNotFound(tt, pt) {
-         this.warn(`Node with id '${pt}' not found. `, tt)
-       }
-       warnCanvasMutationFailed(tt, pt) {
-         this.warn("Has error on canvas update", pt, "canvas mutation:", tt)
-       }
-       debugNodeNotFound(tt, pt) {
-         this.debug(`Node with id '${pt}' not found. `, tt)
-       }
-       warn() {
-         if (this.config.showWarning) {
-           for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
-           this.config.logger.warn(bG, ...pt)
-         }
+     }
+     async function nW(rr) {
+       const Wr = new DataView(rr),
+         or = {
+           value: 0
+         },
+         xr = tr(Wr, or);
+       try {
+         const rr = await RW(xr, Wr, or, VW.Float);
+         return gW(rr, xr, Wr, or), rr.byteArray ? {
+           width: xr.dataWindow.xMax - xr.dataWindow.xMin + 1,
+           height: xr.dataWindow.yMax - xr.dataWindow.yMin + 1,
+           data: new Float32Array(rr.byteArray)
+         } : (mr.c.Error("Failed to decode EXR data: No byte array available."), {
+           width: 0,
+           height: 0,
+ ... (4 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11236-L11240` → after: `L767-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L767-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/340.js#L767-L770) · [Before (L11236-L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/340.js#L11236-L11240)

```diff
-       debug() {
-         if (this.config.showDebug) {
-           for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
-           this.config.logger.log(bG, ...pt)
-         }
+       return {
+         width: 0,
+         height: 0,
+         data: null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/341.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/341.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L4-L83` → after: `L4-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L4-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/341.js#L4-L395) · [Before (L4-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/341.js#L4-L83)

```diff
-   45343: (tt, pt, ht) => {
-     ht.d(pt, {
-       c: () => Tt,
-       installListedShaderPack: () => mt
-     });
-     var Lt = ht(8950),
-       Rt = ht(5210),
-       At = ht(1429),
-       bt = ht(8993),
-       Ut = ht(5203),
-       Gt = ht(5200),
-       et = ht(9026),
-       kt = ht(9016);
-     async function mt(tt) {
-       const pt = await (0, bt.loadPageShaderPackCompiler)();
-       if (null === pt) return {
- ... (64 more removed lines; see GitHub link above)
+   53933: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Zr
+     });
+     var mr = or(41233);
+     const xr = "bakedVertexAnimation",
+       Vr = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
+     const Zr = {
+       name: xr,
+       shader: Vr
+     }
+   },
+   53880: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Zr
+ ... (376 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/342.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/342.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5` → after: `L4-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L4-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/342.js#L4-L57) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/342.js#L5)

```diff
-   45352: (tt, pt, ht) => {
+   53868: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Zr
+     });
+     var mr = or(41233);
+     or(53855), or(53860);
+     const xr = "defaultUboDeclaration",
+       Vr = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
+     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
+     const Zr = {
+       name: xr,
+       shader: Vr
+     }
+   },
+   53891: (rr, Wr, or) => {
+     or.d(Wr, {
+ ... (38 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L7-L24` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/342.js#L59) · [Before (L7-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/342.js#L7-L24)

```diff
-       FirebaseError: () => Lt.b,
-       SDK_VERSION: () => Lt.d,
-       _DEFAULT_ENTRY_NAME: () => Lt.h,
-       sbt: () => Lt.j,
-       _addOrOverwriteComponent: () => Lt.n,
-       _apps: () => Lt.q,
-       _clearComponents: () => Lt.u,
-       _components: () => Lt.y,
-       _getProvider: () => Lt.B,
-       _registerComponent: () => Lt.C,
-       _removeServiceInstance: () => Lt.D,
-       deleteApp: () => Lt.H,
-       getApp: () => Lt.K,
-       getApps: () => Lt.J,
-       initializeApp: () => Lt.M,
-       onLog: () => Lt.N,
- ... (2 more removed lines; see GitHub link above)
+       defaultPixelShader: () => cW
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L26-L27` → after: `L61-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L61-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/342.js#L61-L232) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/342.js#L26-L27)

```diff
-     var Lt = ht(45357);
-     (0, Lt.R)("firebase", "9.23.0", "app")
+     var mr = or(41233);
+     const xr = "decalFragmentDeclaration",
+       Vr = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
+     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
+     const Zr = {
+         name: xr,
+         shader: Vr
+       },
+       dr = "defaultFragmentDeclaration",
+       Rr = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
+     mr.b.IncludesShadersStore[dr] || (mr.b.IncludesShadersStore[dr] = Rr);
+     const gr = {
+       name: dr,
+       shader: Rr
+     };
+     var Xr = or(53855),
+ ... (156 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/343.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/343.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392)

#### 1. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/343.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/343.js#L5)

```diff
-   45371: (tt, pt, ht) => {
+   53993: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L7-L30` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/343.js#L6) · [Before (L7-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/343.js#L7-L30)

```diff
-       B: () => mt,
-       D: () => kt,
-       E: () => Tt,
-       F: () => Zt,
-       H: () => rt,
-       I: () => Kt,
-       K: () => Mt,
-       O: () => qt,
-       P: () => ot,
-       T: () => ft,
-       X: () => it,
-       Z: () => Xt,
-       _: () => lt,
-       cb: () => It,
-       d: () => Ot,
-       g: () => Bt,
- ... (8 more removed lines; see GitHub link above)
+       e: () => Zr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L32-L412` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/343.js#L8-L14) · [Before (L32-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/343.js#L32-L412)

```diff
-     const Lt = function(tt) {
-         const pt = [];
-         let ht = 0;
-         for (let Lt = 0; Lt < tt.length; Lt++) {
-           let Rt = tt.charCodeAt(Lt);
-           Rt < 128 ? pt[ht++] = Rt : Rt < 2048 ? (pt[ht++] = Rt >> 6 | 192, pt[ht++] = 63 & Rt | 128) : 55296 === (64512 & Rt) && Lt + 1 < tt.length && 56320 === (64512 & tt.charCodeAt(Lt + 1)) ? (Rt = 65536 + ((1023 & Rt) << 10) + (1023 & tt.charCodeAt(++Lt)), pt[ht++] = Rt >> 1 … [truncated]
-         }
-         return pt
-       },
-       Rt = {
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
- ... (365 more removed lines; see GitHub link above)
+     var mr = or(41233);
+     const xr = "clipPlaneFragment",
+       Vr = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
+     const Zr = {
+       name: xr,
+       shader: Vr
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L415` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/343.js#L17) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/343.js#L415)

```diff
-   45357: (tt, pt, ht) => {
+   53983: (rr, Wr, or) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L417-L434` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/343.js#L19) · [Before (L417-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/343.js#L417-L434)

```diff
-       b: () => At.h,
-       d: () => Tp,
-       h: () => Jt,
-       j: () => Lp,
-       n: () => Rp,
-       q: () => pp,
-       u: () => Gp,
-       y: () => hp,
-       B: () => bp,
-       C: () => Ap,
-       D: () => Up,
-       H: () => Kp,
-       K: () => rp,
-       J: () => fp,
-       M: () => Op,
-       N: () => qp,
- ... (2 more removed lines; see GitHub link above)
+       c: () => Zr
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L436-L649` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/343.js#L21-L24) · [Before (L436-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/343.js#L436-L649)

```diff
-     var Lt = ht(45363),
-       Rt = ht(45380),
-       At = ht(45371);
-     let bt, Ut;
-     const Gt = new WeakMap,
-       et = new WeakMap,
-       kt = new WeakMap,
-       mt = new WeakMap,
-       Tt = new WeakMap;
-     let Ot = {
-       get(tt, pt, ht) {
-         if (tt instanceof IDBTransaction) {
-           if ("done" === pt) return et.get(tt);
-           if ("objectStoreNames" === pt) return tt.objectStoreNames || kt.get(tt);
-           if ("store" === pt) return ht.objectStoreNames[1] ? void 0 : ht.objectStore(ht.objectStoreNames[0])
-         }
- ... (198 more removed lines; see GitHub link above)
+     var mr = or(41233);
+     const xr = "clipPlaneFragmentDeclaration",
+       Vr = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L651-L745` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/343.js#L26-L27) · [Before (L651-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/343.js#L651-L745)

```diff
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
-       kp = new At.g("app", "Firebase", ep);
-     class mp {
-       constructor(tt, pt, ht) {
-         this._isDeleted = !1, this._options = Object.assign({}, tt), this._config = Object.assign({}, pt), this._name = pt.name, this._automaticDataCollectionEnabled = pt.automaticDataCollectionEnabled, this._container = ht, this.container.Y5(new Lt.f("app", (() => this), "PUBLIC … [truncated]
- ... (79 more removed lines; see GitHub link above)
+       name: xr,
+       shader: Vr
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L747-L876` → after: `L29-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/343.js#L29-L40) · [Before (L747-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/343.js#L747-L876)

```diff
- 
-     function ip(tt, pt, ht) {
-       var Rt;
-       let At = null !== (Rt = tp[tt]) && void 0 !== Rt ? Rt : tt;
-       ht && (At += `-${ht}`);
-       const bt = At.match(/\s|\//),
-         Ut = pt.match(/\s|\//);
-       if (bt || Ut) {
-         const tt = [`Unable to register library "${At}" with version "${pt}":`];
-         return bt && tt.push(`library name "${At}" contains illegal characters (whitespace or "/")`), bt && Ut && tt.push("and"), Ut && tt.push(`version name "${pt}" contains illegal characters (whitespace or "/")`), void Mt.warn(tt.join(" "))
-       }
-       Ap(new Lt.f(`${At}-version`, (() => ({
-         library: At,
-         version: pt
-       })), "VERSION"))
-     }
- ... (114 more removed lines; see GitHub link above)
+   },
+   54006: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => Zr
+     });
+     var mr = or(41233);
+     const xr = "fogFragment",
+       Vr = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
+     const Zr = {
+       name: xr,
+       shader: Vr
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L878-L927` → after: `L42-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L42-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/343.js#L42-L53) · [Before (L878-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/343.js#L878-L927)

```diff
-     class jp {
-       constructor(tt) {
-         this.app = tt, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
-       }
-       async runIndexedDBEnvironmentCheck() {
-         return !!(0, At.P)() && (0, At.cb)().then((() => !0)).catch((() => !1))
-       }
-       async read() {
-         if (await this._canUseIndexedDBPromise) {
-           return await async function(tt) {
-             try {
-               const pt = await Yp();
-               return await pt.transaction(Ip).objectStore(Ip).get(Dp(tt))
-             } catch (pt) {
-               if (pt instanceof At.h) Mt.warn(pt.message);
-               else {
- ... (34 more removed lines; see GitHub link above)
+   },
+   53986: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Zr
+     });
+     var mr = or(41233);
+     const xr = "fogFragmentDeclaration",
+       Vr = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
+     const Zr = {
+       name: xr,
+       shader: Vr
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L929-L934` → after: `L55-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L55-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/343.js#L55-L66) · [Before (L929-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/343.js#L929-L934)

```diff
- 
-     function lp(tt) {
-       return (0, At.n)(JSON.stringify({
-         version: 2,
-         heartbeats: tt
-       })).length
+   },
+   53871: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Zr
+     });
+     var mr = or(41233);
+     const xr = "helperFunctions",
+       Vr = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
+     const Zr = {
+       name: xr,
+       shader: Vr
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L939` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/343.js#L69) · [Before (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/343.js#L939)

```diff
-   45363: (tt, pt, ht) => {
+   53968: (rr, Wr, or) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L941-L942` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/343.js#L71) · [Before (L941-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/343.js#L941-L942)

```diff
-       e: () => Ut,
-       f: () => Rt
+       d: () => Zr
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L944-L960` → after: `L73-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L73-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/343.js#L73-L79) · [Before (L944-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/343.js#L944-L960)

```diff
-     var Lt = ht(45371);
-     class Rt {
-       constructor(tt, pt, ht) {
-         this.name = tt, this.instanceFactory = pt, this.type = ht, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
-       }
-       setInstantiationMode(tt) {
-         return this.instantiationMode = tt, this
-       }
-       setMultipleInstances(tt) {
-         return this.multipleInstances = tt, this
-       }
-       setServiceProps(tt) {
-         return this.serviceProps = tt, this
-       }
-       setInstanceCreatedCallback(tt) {
-         return this.onInstanceCreated = tt, this
- ... (1 more removed lines; see GitHub link above)
+     var mr = or(41233);
+     const xr = "imageProcessingDeclaration",
+       Vr = "#ifdef EXPOSURE\nuniform float exposureLinear;\n#endif\n#ifdef CONTRAST\nuniform float contrast;\n#endif\n#ifdef WHITEBALANCE\nuniform mat3 whiteBalanceMatrix;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vec2 vInverseScreenSize;\n#endif\n#ifdef VIGNETTE … [truncated]
+     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
+     const Zr = {
+       name: xr,
+       shader: Vr
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L962-L1094` → after: `L81-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L81-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/343.js#L81-L92) · [Before (L962-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/343.js#L962-L1094)

```diff
-     const At = "[DEFAULT]";
-     class bt {
-       constructor(tt, pt) {
-         this.name = tt, this.container = pt, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
-       }
-       get(tt) {
-         const pt = this.normalizeInstanceIdentifier(tt);
-         if (!this.instancesDeferred.has(pt)) {
-           const tt = new Lt.d;
-           if (this.instancesDeferred.set(pt, tt), this.isInitialized(pt) || this.shouldAutoInitialize()) try {
-             const ht = this.getOrInitializeService({
-               instanceIdentifier: pt
-             });
-             ht && tt.resolve(ht)
-           } catch (ht) {}
-         }
- ... (117 more removed lines; see GitHub link above)
+   },
+   53977: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Zr
+     });
+     var mr = or(41233);
+     const xr = "imageProcessingFunctions",
+       Vr = "#if defined(COLORGRADING) && !defined(COLORGRADING3D)\n/** \n* Polyfill for SAMPLE_TEXTURE_3D,which is unsupported in WebGL.\n* sampler3dSetting.x=textureOffset (0.5/textureSize).\n* sampler3dSetting.y=textureSize.\n*/\n#define inline\nvec3 sampleTexture3D(sampler2D c … [truncated]
+     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
+     const Zr = {
+       name: xr,
+       shader: Vr
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1096-L1115` → after: `L94-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L94-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/343.js#L94-L105) · [Before (L1096-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/343.js#L1096-L1115)

```diff
-     class Ut {
-       constructor(tt) {
-         this.name = tt, this.providers = new Map
-       }
-       Y5(tt) {
-         const pt = this.getProvider(tt.name);
-         if (pt.isComponentSet()) throw new Error(`Component ${tt.name} has already been registered with ${this.name}`);
-         pt.setComponent(tt)
-       }
-       addOrOverwriteComponent(tt) {
-         this.getProvider(tt.name).isComponentSet() && this.providers.delete(tt.name), this.Y5(tt)
-       }
-       getProvider(tt) {
-         if (this.providers.has(tt)) return this.providers.get(tt);
-         const pt = new bt(tt, this);
-         return this.providers.set(tt, pt), pt
- ... (4 more removed lines; see GitHub link above)
+   },
+   53911: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Zr
+     });
+     var mr = or(41233);
+     const xr = "logDepthDeclaration",
+       Vr = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
+     const Zr = {
+       name: xr,
+       shader: Vr
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1118` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/343.js#L108) · [Before (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/343.js#L1118)

```diff
-   45380: (tt, pt, ht) => {
+   54002: (rr, Wr, or) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1120-L1123` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/343.js#L110) · [Before (L1120-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/343.js#L1120-L1123)

```diff
-       d: () => Rt,
-       f: () => et,
-       i: () => kt,
-       k: () => mt
+       b: () => Zr
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1125-L1129` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/343.js#L112-L115) · [Before (L1125-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/343.js#L1125-L1129)

```diff
-     const Lt = [];
-     var Rt;
-     ! function(tt) {
-       tt[tt.DEBUG = 0] = "DEBUG", tt[tt.VERBOSE = 1] = "VERBOSE", tt[tt.INFO = 2] = "INFO", tt[tt.WARN = 3] = "WARN", tt[tt.ERROR = 4] = "ERROR", tt[tt.SILENT = 5] = "SILENT"
-     }(Rt || (Rt = {}));
+     var mr = or(41233);
+     const xr = "logDepthFragment",
+       Vr = "#ifdef LOGARITHMICDEPTH\ngl_FragDepthEXT=log2(vFragmentDepth)*logarithmicDepthConstant*0.5;\n#endif\n";
+     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1131-L1200` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/343.js#L117-L118) · [Before (L1131-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/343.js#L1131-L1200)

```diff
-         debug: Rt.DEBUG,
-         verbose: Rt.VERBOSE,
-         info: Rt.INFO,
-         warn: Rt.WARN,
-         error: Rt.ERROR,
-         silent: Rt.SILENT
-       },
-       bt = Rt.INFO,
-       Ut = {
-         [Rt.DEBUG]: "log",
-         [Rt.VERBOSE]: "log",
-         [Rt.INFO]: "info",
-         [Rt.WARN]: "warn",
-         [Rt.ERROR]: "error"
-       },
-       Gt = function(tt, pt) {
- ... (54 more removed lines; see GitHub link above)
+       name: xr,
+       shader: Vr
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1202-L1206` → after: `L120-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L120-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/343.js#L120-L131) · [Before (L1202-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/343.js#L1202-L1206)

```diff
- 
-     function kt(tt) {
-       Lt.forEach((pt => {
-         pt.setLogLevel(tt)
-       }))
+   },
+   53964: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Zr
+     });
+     var mr = or(41233);
+     const xr = "objectIdFunctions",
+       Vr = "highp vec4 encodeObjectId(highp float objectId) {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4(objectId/255.0,0.0,0.0,1.0);\n#else\nhighp float id=floor(objectId);highp vec3 encodedId=vec3(\nfloor(mod(id,16777216.0)/65536.0),\nfloor(mod(id,65536.0)/256.0),\nmod(id,256.0) … [truncated]
+     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
+     const Zr = {
+       name: xr,
+       shader: Vr
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L1208-L1232` → after: `L133-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L133-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/343.js#L133-L145) · [Before (L1208-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/343.js#L1208-L1232)

```diff
- 
-     function mt(tt, pt) {
-       for (const ht of Lt) {
-         let Lt = null;
-         pt && pt.level && (Lt = At[pt.level]), ht.userLogHandler = null === tt ? null : function(pt, ht) {
-           for (var At = arguments.length, bt = new Array(At > 2 ? At - 2 : 0), Ut = 2; Ut < At; Ut++) bt[Ut - 2] = arguments[Ut];
-           const Gt = bt.map((tt => {
-             if (null == tt) return null;
-             if ("string" === typeof tt) return tt;
-             if ("number" === typeof tt || "boolean" === typeof tt) return tt.toString();
-             if (tt instanceof Error) return tt.message;
-             try {
-               return JSON.stringify(tt)
-             } catch (pt) {
-               return null
-             }
- ... (9 more removed lines; see GitHub link above)
+   },
+   53966: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Zr
+     });
+     var mr = or(41233);
+     or(53964);
+     const xr = "prePassDeclaration",
+       Vr = "#ifdef PREPASS\n#extension GL_EXT_draw_buffers : require\n#ifdef PREPASS_MESH_BLEND_TAG\n#if {X}>0\n#if PREPASS_MESH_BLEND_TAG_INDEX==0\nlayout(location=0) out highp uvec4 meshBlendTagOutput;\n#else\nlayout(location=0) out highp vec4 glFragData0;\n#endif\n#endif\n#if  … [truncated]
+     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
+     const Zr = {
+       name: xr,
+       shader: Vr
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/344.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/344.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14)

#### 1. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L5` → after: `L4-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L4-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/344.js#L4-L95) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/344.js#L5)

```diff
-   45383: (tt, pt, ht) => {
+   53993: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Zr
+     });
+     var mr = or(41233);
+     const xr = "clipPlaneFragment",
+       Vr = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
+     const Zr = {
+       name: xr,
+       shader: Vr
+     }
+   },
+   53983: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => Zr
+ ... (76 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L7-L18` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/344.js#L97) · [Before (L7-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/344.js#L7-L18)

```diff
-       getAnalytics: () => zp,
-       getGoogleAnalyticsClientId: () => Jp,
-       initializeAnalytics: () => ap,
-       isSupported: () => Ep,
-       logEvent: () => Rh,
-       setAnalyticsCollectionEnabled: () => hh,
-       setConsent: () => Ah,
-       setCurrentScreen: () => Sp,
-       setDefaultEventParameters: () => Lh,
-       setUserId: () => th,
-       setUserProperties: () => ph,
-       settings: () => Vp
+       skyPixelShader: () => zr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L20-L590` → after: `L99-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L99-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/344.js#L99-L112) · [Before (L20-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/344.js#L20-L590)

```diff
-     var Lt = ht(45357),
-       Rt = ht(45380),
-       At = ht(45371),
-       bt = ht(45363);
-     let Ut, Gt;
-     const et = new WeakMap,
-       kt = new WeakMap,
-       mt = new WeakMap,
-       Tt = new WeakMap,
-       Ot = new WeakMap;
-     let rt = {
-       get(tt, pt, ht) {
-         if (tt instanceof IDBTransaction) {
-           if ("done" === pt) return kt.get(tt);
-           if ("objectStoreNames" === pt) return tt.objectStoreNames || mt.get(tt);
-           if ("store" === pt) return ht.objectStoreNames[1] ? void 0 : ht.objectStore(ht.objectStoreNames[0])
- ... (555 more removed lines; see GitHub link above)
+     var mr = or(41233),
+       xr = or(53983),
+       Vr = or(53911),
+       Zr = or(53986),
+       dr = or(53871),
+       Rr = or(53993),
+       gr = or(54002),
+       Xr = or(54006);
+     const nr = "imageProcessingCompatibility",
+       Sr = "#ifdef IMAGEPROCESSINGPOSTPROCESS\ngl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(2.2));\n#endif\n";
+     mr.b.IncludesShadersStore[nr] || (mr.b.IncludesShadersStore[nr] = Sr);
+     const Er = {
+         name: nr,
+         shader: Sr
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L592-L1019` → after: `L114-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L114-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/344.js#L114-L121) · [Before (L592-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/344.js#L592-L1019)

```diff
-       Ip = new At.g("analytics", "Analytics", op);
- 
-     function Qp(tt) {
-       if (!tt.startsWith(ip)) {
-         const pt = Ip.create("invalid-gtag-resource", {
-           gtagURL: tt
-         });
-         return qp.warn(pt.message), ""
-       }
-       return tt
-     }
- 
-     function Yp(tt) {
-       return Promise.all(tt.map((tt => tt.catch((tt => tt)))))
-     }
- 
- ... (412 more removed lines; see GitHub link above)
+       Br = "skyPixelShader",
+       Nr = "precision highp float;varying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<clipPlaneFragmentDeclaration>\nuniform vec3 cameraPosition;uniform vec3 cameraOffset;uniform vec3 up;uniform float luminance;uniform float turbidity;uniform floa … [truncated]
+     mr.b.ShadersStore[Br] || (mr.b.ShadersStore[Br] = Nr);
+     const Ur = [xr.c, Vr.b, Zr.e, dr.e, Rr.e, gr.b, Xr.d, Er];
+     for (const Dr of Ur) mr.b.IncludesShadersStore[Dr.name] || (mr.b.IncludesShadersStore[Dr.name] = Dr.shader);
+     const zr = {
+       name: Br,
+       shader: Nr
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/345.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/345.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L5-L4026` → after: `L4-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L4-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/345.js#L4-L35) · [Before (L5-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/345.js#L5-L4026)

```diff
-     45386: (tt, pt, ht) => {
-         ht.r(pt), ht.d(pt, {
-           ActionCodeOperation: () => Tt,
-           ActionCodeURL: () => Jp,
-           AuthCredential: () => Zp,
-           AuthErrorCodes: () => it,
-           EmailAuthCredential: () => cp,
-           EmailAuthProvider: () => ph,
-           FacebookAuthProvider: () => Ah,
-           FactorId: () => Gt,
-           GithubAuthProvider: () => Uh,
-           GoogleAuthProvider: () => bh,
-           OAuthCredential: () => ap,
-           OAuthProvider: () => Rh,
-           OperationType: () => mt,
-           PhoneAuthCredential: () => Sp,
- ... (4006 more removed lines; see GitHub link above)
+   53871: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Zr
+     });
+     var mr = or(41233);
+     const xr = "helperFunctions",
+       Vr = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
+     const Zr = {
+       name: xr,
+       shader: Vr
+     }
+   },
+   64685: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       rgbdDecodePixelShader: () => Rr
+ ... (16 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/346.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/346.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/346.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/346.js#L4)

```diff
-   45426: (tt, pt, ht) => {
+   53871: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L6-L143` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/346.js#L6) · [Before (L6-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/346.js#L6-L143)

```diff
-       $: () => xp,
-       Ae: () => oh,
-       Af: () => hL,
-       Bb: () => nt,
-       C: () => Hp,
-       Cc: () => mp,
-       Dd: () => Yt,
-       Eb: () => Ah,
-       Ee: () => Bh,
-       Ef: () => RL,
-       Fb: () => bh,
-       Fc: () => et,
-       G: () => xt,
-       H: () => zp,
-       Hd: () => ut,
-       He: () => Hh,
- ... (122 more removed lines; see GitHub link above)
+       e: () => Zr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L145-L859` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/346.js#L8-L11) · [Before (L145-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/346.js#L145-L859)

```diff
-     const Lt = -2147483648,
-       Rt = 12,
-       At = 12,
-       bt = 4095,
-       Ut = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       Gt = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (699 more removed lines; see GitHub link above)
+     var mr = or(41233);
+     const xr = "helperFunctions",
+       Vr = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     mr.b.IncludesShadersStore[xr] || (mr.b.IncludesShadersStore[xr] = Vr);
```
