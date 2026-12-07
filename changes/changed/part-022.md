# Changed — Bundle Modifications Report (Part 022 / 082)

- **Updated at**: `2026-12-08T00:22 JST`
- **Part**: `22 / 82` (**300** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 021](part-021.md) · [Part 023 →](part-023.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/330.js` (g2svyd.62c6887b → c6caxy.bad429cd · continued)

- **File**: `bundles/bloxd.io/chunks/js/330.js` (86 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2)

#### 36. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L458-L468` → after: `L2017-L2033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2017-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2017-L2033) · [Before (L458-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L458-L468)

```diff
-     function fs(ss) {
-       return ss !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (Os || (Os = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(ss) ? function() {
-         for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
-         return ss.apply(Ms(this), ts), Ts(zs.get(this))
-       } : function() {
-         for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
-         return Ts(ss.apply(Ms(this), ts))
-       } : function(Cs) {
-         for (var ts = arguments.length, ks = new Array(ts > 1 ? ts - 1 : 0), os = 1; os < ts; os++) ks[os - 1] = arguments[os];
-         const Es = ss.call(Ms(this), Cs, ...ks);
-         return ps.set(Es, Cs.sort ? Cs.sort() : [Cs]), Ts(Es)
+     function Eb(bb, Lb, Qb, Yb, Vb, Sb, rb) {
+       switch (rb.needNormals = !0, void 0 === Vb["LIGHT" + Yb] && (rb.needRebuild = !0), Vb["LIGHT" + Yb] = !0, Vb["SPOTLIGHT" + Yb] = !1, Vb["HEMILIGHT" + Yb] = !1, Vb["POINTLIGHT" + Yb] = !1, Vb["DIRLIGHT" + Yb] = !1, Vb["AREALIGHT" + Yb] = !1, Vb["CLUSTLIGHT" + Yb] = !1, Qb.pr … [truncated]
+         case Hb.c.FALLOFF_GLTF:
+           Vb["LIGHT_FALLOFF_GLTF" + Yb] = !0;
+           break;
+         case Hb.c.FALLOFF_PHYSICAL:
+           Vb["LIGHT_FALLOFF_PHYSICAL" + Yb] = !0;
+           break;
+         case Hb.c.FALLOFF_STANDARD:
+           Vb["LIGHT_FALLOFF_STANDARD" + Yb] = !0
+       }
+       if (Sb && !Qb.specular.equalsFloats(0, 0, 0) && (rb.specularEnabled = !0), Vb["SHADOW" + Yb] = !1, Vb["SHADOWCSM" + Yb] = !1, Vb["SHADOWCSMDEBUG" + Yb] = !1, Vb["SHADOWCSMNUM_CASCADES" + Yb] = !1, Vb["SHADOWCSMUSESHADOWMAXZ" + Yb] = !1, Vb["SHADOWCSMNOBLEND" + Yb] = !1, Vb[ … [truncated]
+         const Lb = Qb.getShadowGenerator(bb.activeCamera) ?? Qb.getShadowGenerator();
+         if (Lb) {
+           const bb = Lb.getShadowMap();
+           bb && bb.renderList && bb.renderList.length > 0 && (rb.shadowEnabled = !0, Lb.prepareDefines(Vb, Yb))
+ ... (1 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L472-L489` → after: `L2038-L2052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2038-L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2038-L2052) · [Before (L472-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L472-L489)

```diff
-     function Hs(ss) {
-       return "function" === typeof ss ? fs(ss) : (ss instanceof IDBTransaction && function(ss) {
-         if (hs.has(ss)) return;
-         const Cs = new Promise(((Cs, ts) => {
-           const ks = () => {
-               ss.removeEventListener("complete", os), ss.removeEventListener("error", Es), ss.removeEventListener("abort", Es)
-             },
-             os = () => {
-               Cs(), ks()
-             },
-             Es = () => {
-               ts(ss.error || new DOMException("AbortError", "AbortError")), ks()
-             };
-           ss.addEventListener("complete", os), ss.addEventListener("error", Es), ss.addEventListener("abort", Es)
-         }));
-         hs.set(ss, Cs)
- ... (2 more removed lines; see GitHub link above)
+     function Ob(bb, Lb, Qb, Yb, Vb) {
+       let Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+         rb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         fb = function(bb, Lb) {
+           let Qb = !1;
+           if (bb.activeCamera) {
+             const Yb = Lb.CAMERA_ORTHOGRAPHIC ? 1 : 0,
+               Vb = Lb.CAMERA_PERSPECTIVE ? 1 : 0,
+               Hb = 1 === bb.activeCamera.mode ? 1 : 0,
+               Sb = 0 === bb.activeCamera.mode ? 1 : 0;
+             (Yb ^ Hb || Vb ^ Sb) && (Lb.CAMERA_ORTHOGRAPHIC = 1 === Hb, Lb.CAMERA_PERSPECTIVE = 1 === Sb, Qb = !0)
+           }
+           return Qb
+         }(bb, Yb);
+       !1 !== Hb && (fb = (0, Sb.f)(Qb, bb, Yb)), Yb.DEPTHPREPASS !== !Lb.getColorWrite() && (Yb.DEPTHPREPASS = !Yb.DEPTHPREPASS, fb = !0), Yb.INSTANCES !== Vb && (Yb.INSTANCES = Vb, fb = !0), Yb.THIN_INSTANCES !== rb && (Yb.THIN_INSTANCES = rb, fb = !0), fb && Yb.markAsUnprocesse … [truncated]
```

#### 38. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L492-L512` → after: `L2059-L2103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2059-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2059-L2103) · [Before (L492-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L492-L512)

```diff
-     function Ts(ss) {
-       if (ss instanceof IDBRequest) return function(ss) {
-         const Cs = new Promise(((Cs, ts) => {
-           const ks = () => {
-               ss.removeEventListener("success", os), ss.removeEventListener("error", Es)
-             },
-             os = () => {
-               Cs(Ts(ss.result)), ks()
-             },
-             Es = () => {
-               ts(ss.error), ks()
-             };
-           ss.addEventListener("success", os), ss.addEventListener("error", Es)
-         }));
-         return Cs.then((Cs => {
-           Cs instanceof IDBCursor && zs.set(Cs, ss)
- ... (5 more removed lines; see GitHub link above)
+     function qb(bb, Lb, Qb, Vb) {
+       let Hb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         Sb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+         rb = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
+       if (!Lb._areAttributesDirty && Lb._needNormals === Lb._normals && Lb._needUVs === Lb._uvs) return !1;
+       Lb._normals = Lb._needNormals, Lb._uvs = Lb._needUVs, Lb.NORMAL = Lb._needNormals && bb.isVerticesDataPresent("normal"), Lb._needNormals && bb.isVerticesDataPresent("tangent") && (Lb.TANGENT = !0);
+       for (let Yb = 1; Yb <= 6; ++Yb) Lb["UV" + Yb] = !!Lb._needUVs && bb.isVerticesDataPresent(`uv${1===Yb?"":Yb}`);
+       if (Qb) {
+         const Qb = bb.useVertexColors && bb.isVerticesDataPresent("color");
+         Lb.VERTEXCOLOR = Qb, Lb.VERTEXALPHA = bb.hasVertexAlpha && Qb && Sb
+       }
+       return bb.isVerticesDataPresent("instanceColor") && (bb.SFb || bb.hasThinInstances) && (Lb.INSTANCESCOLOR = !0), Vb && function(bb, Lb) {
+         if (bb.useBones && bb.computeBonesUsingShaders && bb.skeleton) {
+           Lb.NUM_BONE_INFLUENCERS = bb.numBoneInfluencers;
+           const Qb = void 0 !== Lb.BONETEXTURE;
+           if (bb.skeleton.isUsingTextureForMatrices && Qb) Lb.BONETEXTURE = !0;
+ ... (29 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L520-L553` → after: `L2107-L2109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2107-L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2107-L2109) · [Before (L520-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L520-L553)

```diff
-       if (!(ss instanceof IDBDatabase) || Cs in ss || "string" !== typeof Cs) return;
-       if (As.get(Cs)) return As.get(Cs);
-       const ts = Cs.replace(/FromIndex$/, ""),
-         ks = Cs !== ts,
-         os = Xs.includes(ts);
-       if (!(ts in (ks ? IDBIndex : IDBObjectStore).prototype) || !os && !ws.includes(ts)) return;
-       const Es = async function(ss) {
-         const Cs = this.transaction(ss, os ? "readwrite" : "readonly");
-         let Es = Cs.store;
-         for (var Ps = arguments.length, Os = new Array(Ps > 1 ? Ps - 1 : 0), zs = 1; zs < Ps; zs++) Os[zs - 1] = arguments[zs];
-         return ks && (Es = Es.index(Os.shift())), (await Promise.all([Es[ts](...Os), os && Cs.done]))[0]
-       };
-       return As.set(Cs, Es), Es
-     }
-     qs = (ss => ({
-       ...ss,
- ... (18 more removed lines; see GitHub link above)
+       if (bb.activeCamera) {
+         const Qb = Lb.MULTIVIEW;
+         Lb.MULTIVIEW = null !== bb.activeCamera.outputRenderTarget && bb.activeCamera.outputRenderTarget.getViewCount() > 1, Lb.MULTIVIEW != Qb && Lb.markAsUnprocessed()
```

#### 40. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L615-L620` → after: `L2113-L2116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2113-L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2113-L2116) · [Before (L615-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L615-L620)

```diff
-     function oC(ss, Cs) {
-       try {
-         ss.container.Tm(Cs)
-       } catch (ts) {
-         ls.debug(`Component ${Cs.name} failed to register with FirebaseApp ${ss.name}`, ts)
-       }
+     function cb(bb, Lb, Qb) {
+       const Yb = Lb.ORDER_INDEPENDENT_TRANSPARENCY,
+         Vb = Lb.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
+       Lb.ORDER_INDEPENDENT_TRANSPARENCY = bb.useOrderIndependentTransparency && Qb, Lb.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !bb.MG().getCaps().textureFloatLinearFiltering, Yb === Lb.ORDER_INDEPENDENT_TRANSPARENCY && Vb === Lb.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || Lb.markAsU … [truncated]
```

#### 41. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L623-L624` → after: `L2119-L2180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2119-L2180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2119-L2180) · [Before (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L623-L624)

```diff
-     function EC(ss, Cs) {
-       ss.container.addOrOverwriteComponent(Cs)
+     function yb(bb, Lb, Qb) {
+       const Yb = Lb.PREPASS;
+       if (!Lb._arePrePassDirty) return;
+       const Vb = [{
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

#### 42. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L627-L632` → after: `L2183-L2190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2183-L2190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2183-L2190) · [Before (L627-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L627-L632)

```diff
-     function PC(ss) {
-       const Cs = ss.name;
-       if (kC.has(Cs)) return ls.debug(`There were multiple attempts to register component ${Cs}.`), !1;
-       kC.set(Cs, ss);
-       for (const ts of tC.values()) oC(ts, ss);
-       return !0
+     function Wb(bb, Lb, Qb, Yb) {
+       let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+         Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         rb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         fb = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         mb = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
+       Vb && Vb.push("Light" + bb), Hb || (Lb.push("vLightData" + bb, "vLightDiffuse" + bb, "vLightSpecular" + bb, "vLightDirection" + bb, "vLightWidth" + bb, "vLightHeight" + bb, "vLightFalloff" + bb, "vLightGround" + bb, "vSliceData" + bb, "vSliceRanges" + bb, "lightMatrix" + bb … [truncated]
```

#### 43. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L635-L639` → after: `L2193-L2196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2193-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2193-L2196) · [Before (L635-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L635-L639)

```diff
-     function OC(ss, Cs) {
-       const ts = ss.container.getProvider("heartbeat").getImmediate({
-         optional: !0
-       });
-       return ts && ts.triggerHeartbeat(), ss.container.getProvider(Cs)
+     function Db(bb, Lb, Qb) {
+       const Yb = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
+       Qb && Yb.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSpheri … [truncated]
+       Lb.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
```

#### 44. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L642-L644` → after: `L2199-L2207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2199-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2199-L2207) · [Before (L642-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L642-L644)

```diff
-     function zC(ss, Cs) {
-       let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sC;
-       OC(ss, Cs).clearInstance(ts)
+     function Ub(bb, Lb, Qb) {
+       let Yb, Vb, Hb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
+         Sb = null;
+       if (bb.uniformsNames) {
+         const rb = bb;
+         Yb = rb.uniformsNames, Vb = rb.uniformBuffersNames, Lb = rb.samplers, Qb = rb.defines, Hb = rb.maxSimultaneousLights || 0, Sb = rb.shaderLanguage ?? null
+       } else Yb = bb, Lb || (Lb = []);
+       for (let rb = 0; rb < Hb && Qb["LIGHT" + rb]; rb++) Wb(rb, Yb, Lb, Qb["PROJECTEDLIGHTTEXTURE" + rb], Vb, !1, Qb["IESLIGHTTEXTURE" + rb], Qb["CLUSTLIGHT" + rb], Qb["RECTAREALIGHTEMISSIONTEXTURE" + rb], 1 === Sb);
+       Qb.NUM_MORPH_INFLUENCERS && (Yb.push("morphTargetInfluences"), Yb.push("morphTargetCount")), Qb.BAKED_VERTEX_ANIMATION_TEXTURE && (Yb.push("bakedVertexAnimationSettings"), Yb.push("bakedVertexAnimationTextureSizeInverted"), Yb.push("bakedVertexAnimationTime"), Lb.push("bake … [truncated]
```

#### 45. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L647-L648` → after: `L2210-L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2210-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2210-L2216) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L647-L648)

```diff
-     function hC() {
-       kC.clear()
+     function Zb(bb) {
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+         Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+         Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       bb.addUniform("vReflectionInfos", 2), bb.addUniform("reflectionMatrix", 16), Lb && bb.addUniform("vReflectionMicrosurfaceInfos", 3), Qb && (bb.addUniform("vReflectionPosition", 3), bb.addUniform("vReflectionSize", 3)), Yb && (bb.addUniform("vReflectionFilteringInfo", 2), bb … [truncated]
```

#### 46. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L650-L666` → after: `L2218-L2228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2218-L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2218-L2228) · [Before (L650-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L650-L666)

```diff
-     const pC = {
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
-       xC = new Es.d("app", "Firebase", pC);
-     class DC {
-       constructor(ss, Cs, ts) {
- ... (1 more removed lines; see GitHub link above)
+   },
+   44542: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Hb
+     });
+     var Yb = Qb(40628),
+       Vb = Qb(44475);
+     class Hb extends Vb.c {
+       constructor(bb, Lb) {
+         let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         super(bb, Lb, void 0, arguments.length > 3 && void 0 !== arguments[3] && arguments[3]), this._normalMatrix = new Yb.c, this._storeEffectOnSubMeshes = Qb
```

#### 47. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L668-L669` → after: `L2230-L2231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2230-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2230-L2231) · [Before (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L668-L669)

```diff
-       get automaticDataCollectionEnabled() {
-         return this.checkDestroyed(), this._automaticDataCollectionEnabled
+       getEffect() {
+         return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
```

#### 48. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L671-L672` → after: `L2233-L2234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2233-L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2233-L2234) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L671-L672)

```diff
-       set automaticDataCollectionEnabled(ss) {
-         this.checkDestroyed(), this._automaticDataCollectionEnabled = ss
+       isReady(bb, Lb) {
+         return !!bb && (!this._storeEffectOnSubMeshes || (!bb.bC || 0 === bb.bC.length || this.isReadyForSubMesh(bb, bb.bC[0], Lb)))
```

#### 49. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L674-L675` → after: `L2236-L2238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2236-L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2236-L2238) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L674-L675)

```diff
-       get name() {
-         return this.checkDestroyed(), this._name
+       _isReadyForSubMesh(bb) {
+         const Lb = bb.materialDefines;
+         return !(this.checkReadyOnEveryCall || !bb.effect || !Lb || Lb._renderId !== this.N_().getRenderId())
```

#### 50. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L677-L678` → after: `L2240-L2241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2240-L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2240-L2241) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L677-L678)

```diff
-       get options() {
-         return this.checkDestroyed(), this._options
+       bindOnlyWorldMatrix(bb) {
+         this._activeEffect.setMatrix("world", bb)
```

#### 51. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L680-L681` → after: `L2243-L2244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2243-L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2243-L2244) · [Before (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L680-L681)

```diff
-       get config() {
-         return this.checkDestroyed(), this._config
+       bindOnlyNormalMatrix(bb) {
+         this._activeEffect.setMatrix("normalMatrix", bb)
```

#### 52. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L683-L684` → after: `L2246-L2247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2246-L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2246-L2247) · [Before (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L683-L684)

```diff
-       get container() {
-         return this._container
+       bind(bb, Lb) {
+         Lb && this.bindForSubMesh(bb, Lb, Lb.bC[0])
```

#### 53. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L686-L687` → after: `L2249-L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2249-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2249-L2252) · [Before (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L686-L687)

```diff
-       get isDeleted() {
-         return this._isDeleted
+       _afterBind(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           Qb = arguments.length > 2 ? arguments[2] : void 0;
+         super._afterBind(bb, Lb, Qb), this.N_()._cachedEffect = Lb, Qb ? Qb._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
```

#### 54. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L689-L690` → after: `L2254-L2256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2254-L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2254-L2256) · [Before (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L689-L690)

```diff
-       set isDeleted(ss) {
-         this._isDeleted = ss
+       _mustRebind(bb, Lb, Qb) {
+         let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
+         return Qb._drawWrapper._forceRebindOnNextCall || bb.isCachedMaterialInvalid(this, Lb, Yb)
```

#### 55. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L692-L695` → after: `L2258-L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2258-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2258-L2259) · [Before (L692-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L692-L695)

```diff
-       checkDestroyed() {
-         if (this.isDeleted) throw xC.create("app-deleted", {
-           appName: this._name
-         })
+       dispose(bb, Lb, Qb) {
+         this._activeEffect = void 0, super.dispose(bb, Lb, Qb)
```

#### 56. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L698` → after: `L2262-L2268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2262-L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2262-L2268) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L698)

```diff
-     const qC = "9.23.0";
+   },
+   44563: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Hb,
+       i: () => Vb
+     });
+     const Yb = new WeakMap;
```

#### 57. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L701-L717` → after: `L2271-L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2271-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2271-L2273) · [Before (L701-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L701-L717)

```diff
-       let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         ts = ss;
-       if ("object" !== typeof Cs) {
-         Cs = {
-           name: Cs
-         }
-       }
-       const os = Object.assign({
-           name: sC,
-           automaticDataCollectionEnabled: !1
-         }, Cs),
-         Ps = os.name;
-       if ("string" !== typeof Ps || !Ps) throw xC.create("bad-app-name", {
-         appName: String(Ps)
-       });
-       if (ts || (ts = (0, Es.v)()), !ts) throw xC.create("no-options");
- ... (1 more removed lines; see GitHub link above)
+       const Lb = bb.getVertexBuffers();
+       if (!Lb) return null;
+       let Qb = Yb.get(bb);
```

#### 58. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L719-L722` → after: `L2275-L2295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2275-L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2275-L2295) · [Before (L719-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L719-L722)

```diff
-         if ((0, Es.p)(ts, Os.options) && (0, Es.p)(os, Os.config)) return Os;
-         throw xC.create("duplicate-app", {
-           appName: Ps
-         })
+         let bb = !1;
+         for (const Yb in Lb)
+           if (!Qb.has(Yb)) {
+             bb = !0;
+             break
+           } if (!bb) return Qb
+       } else Qb = new Map, Yb.set(bb, Qb);
+       for (const Yb in Lb) {
+         const bb = Lb[Yb];
+         if (bb) {
+           const Lb = bb.byteOffset,
+             Vb = bb.byteStride,
+             Hb = bb.type,
+             Sb = bb.normalized;
+           Qb.set(Yb, {
+             offset: Lb,
+ ... (5 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L765-L876` → after: `L2301-L2304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2301-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2301-L2304) · [Before (L765-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L765-L876)

```diff
-       if (null !== ss && "function" !== typeof ss) throw xC.create("invalid-log-argument");
-       (0, os.l)(ss, Cs)
-     }
- 
-     function AC(ss) {
-       (0, os.j)(ss)
-     }
-     const SC = "firebase-heartbeat-store";
-     let uC = null;
- 
-     function nC() {
-       return uC || (uC = function(ss, Cs) {
-         let {
-           blocked: ts,
-           upgrade: ks,
-           blocking: os,
- ... (96 more removed lines; see GitHub link above)
+       Lb.forEach(((Lb, Qb) => {
+         const Yb = `vp_${Qb}_info`;
+         bb.setFloat4(Yb, Lb.offset, Lb.stride, Lb.type, Lb.normalized ? 1 : 0)
+       }))
```

#### 60. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L878-L901` → after: `L2306-L2325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2306-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2306-L2325) · [Before (L878-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L878-L901)

```diff
-     class aC {
-       constructor(ss) {
-         this.app = ss, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
-       }
-       async runIndexedDBEnvironmentCheck() {
-         return !!(0, Es.K)() && (0, Es.T)().then((() => !0)).catch((() => !1))
-       }
-       async read() {
-         if (await this._canUseIndexedDBPromise) {
-           return await async function(ss) {
-             try {
-               const Cs = await nC();
-               return await Cs.transaction(SC).objectStore(SC).get(lC(ss))
-             } catch (Cs) {
-               if (Cs instanceof Es.e) ls.warn(Cs.message);
-               else {
- ... (8 more removed lines; see GitHub link above)
+   },
+   44508: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => rb,
+       g: () => fb
+     });
+     var Yb = Qb(44185),
+       Vb = Qb(40628),
+       Hb = Qb(44189);
+     let Sb = (() => {
+       var bb;
+       let Lb, Qb, Vb = [];
+       return bb = class {
+         static extractMinAndMaxIndexed(bb, Lb, Qb, Yb, Vb, Hb) {
+           for (let Sb = Qb; Sb < Qb + Yb; Sb++) {
+             const Qb = 3 * Lb[Sb],
+ ... (4 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L904-L925` → after: `L2328-L2334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2328-L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2328-L2334) · [Before (L904-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L904-L925)

```diff
-         return {
-           heartbeats: []
-         }
-       }
-       async overwrite(ss) {
-         var Cs;
-         if (await this._canUseIndexedDBPromise) {
-           const ts = await this.read();
-           return vC(this.app, {
-             lastSentHeartbeatDate: null !== (Cs = ss.lastSentHeartbeatDate) && void 0 !== Cs ? Cs : ts.lastSentHeartbeatDate,
-             heartbeats: ss.heartbeats
-           })
-         }
-       }
-       async add(ss) {
-         var Cs;
- ... (6 more removed lines; see GitHub link above)
+         static extractMinAndMax(bb, Lb, Qb, Yb, Vb, Hb) {
+           for (let Sb = Lb, rb = Lb * Yb; Sb < Lb + Qb; Sb++, rb += Yb) {
+             const Lb = bb[rb],
+               Qb = bb[rb + 1],
+               Yb = bb[rb + 2];
+             Vb.minimizeInPlaceFromFloats(Lb, Qb, Yb), Hb.maximizeInPlaceFromFloats(Lb, Qb, Yb)
+           }
```

#### 62. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L930-L934` → after: `L2381-L2389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2381-L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2381-L2389) · [Before (L930-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L930-L934)

```diff
-     function FC(ss) {
-       return (0, Es.i)(JSON.stringify({
-         version: 2,
-         heartbeats: ss
-       })).length
+     function fb(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+         Hb = arguments.length > 4 ? arguments[4] : void 0;
+       const rb = new Vb.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+         fb = new Vb.l(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+       return Hb || (Hb = 3), Sb.extractMinAndMax(bb, Lb, Qb, Hb, rb, fb), Yb && (rb.x -= rb.x * Yb.x + Yb.y, rb.y -= rb.y * Yb.x + Yb.y, rb.z -= rb.z * Yb.x + Yb.y, fb.x += fb.x * Yb.x + Yb.y, fb.y += fb.y * Yb.x + Yb.y, fb.z += fb.z * Yb.x + Yb.y), {
+         minimum: rb,
+         maximum: fb
+       }
```

#### 63. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L939` → after: `L2392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2392) · [Before (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L939)

```diff
-   44078: (ss, Cs, ts) => {
+   44484: (bb, Lb, Qb) => {
```

#### 64. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L941-L942` → after: `L2394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2394) · [Before (L941-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L941-L942)

```diff
-       e: () => Os,
-       g: () => os
+       b: () => Ab
```

#### 65. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L944` → after: `L2396-L2401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2396-L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2396-L2401) · [Before (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L944)

```diff
-     var ks = ts(44082);
+     var Yb, Vb = Qb(44337),
+       Hb = Qb(44487),
+       Sb = Qb(44495),
+       rb = Qb(44508),
+       fb = Qb(44517),
+       mb = Qb(44066);
```

#### 66. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L946-L950` → after: `L2403-L2445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2403-L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2403-L2445) · [Before (L946-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L946-L950)

```diff
-       constructor(ss, Cs, ts) {
-         this.name = ss, this.instanceFactory = Cs, this.type = ts, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
-       }
-       setInstantiationMode(ss) {
-         return this.instantiationMode = ss, this
+       get materialDefines() {
+         const bb = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
+         return "string" === typeof bb ? null : bb
+       }
+       set materialDefines(bb) {
+         (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = bb
+       }
+       _getDrawWrapper(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         bb = bb ?? this._engine.currentRenderPassId;
+         let Qb = this._drawWrappers[bb];
+         return !Qb && Lb && (this._drawWrappers[bb] = Qb = new fb.e(this._mesh.N_().MG())), Qb
+       }
+       _removeDrawWrapper(bb) {
+         let Lb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[bb]?.dispose(Lb), this._drawWrappers[bb] = void 0
+ ... (27 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L952-L953` → after: `L2447-L2448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2447-L2448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2447-L2448) · [Before (L952-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L952-L953)

```diff
-       setMultipleInstances(ss) {
-         return this.multipleInstances = ss, this
+       static AddToMesh(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
+         return new Ab(bb, Lb, Qb, Yb, Vb, Hb, Sb, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
```

#### 68. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L955-L956` → after: `L2450-L2453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2450-L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2450-L2453) · [Before (L955-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L955-L956)

```diff
-       setServiceProps(ss) {
-         return this.serviceProps = ss, this
+       constructor(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
+         let rb = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
+           fb = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
+         this.materialIndex = bb, this.verticesStart = Lb, this.verticesCount = Qb, this.indexStart = Yb, this.indexCount = Vb, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastCollide … [truncated]
```

#### 69. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L958-L959` → after: `L2455-L2456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2455-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2455-L2456) · [Before (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L958-L959)

```diff
-       setInstanceCreatedCallback(ss) {
-         return this.onInstanceCreated = ss, this
+       get IsGlobal() {
+         return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
```

#### 70. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L961-L1020` → after: `L2458-L2459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2458-L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2458-L2459) · [Before (L961-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L961-L1020)

```diff
-     }
-     const Es = "[DEFAULT]";
-     class Ps {
-       constructor(ss, Cs) {
-         this.name = ss, this.container = Cs, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
-       }
-       get(ss) {
-         const Cs = this.normalizeInstanceIdentifier(ss);
-         if (!this.instancesDeferred.has(Cs)) {
-           const ss = new ks.b;
-           if (this.instancesDeferred.set(Cs, ss), this.isInitialized(Cs) || this.shouldAutoInitialize()) try {
-             const ts = this.getOrInitializeService({
-               instanceIdentifier: Cs
-             });
-             ts && ss.resolve(ts)
-           } catch (ts) {}
- ... (44 more removed lines; see GitHub link above)
+       W9() {
+         return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.W9() : this._boundingInfo
```

#### 71. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1022-L1024` → after: `L2461-L2462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2461-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2461-L2462) · [Before (L1022-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L1022-L1024)

```diff
-       clearInstance() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es;
-         this.instancesDeferred.delete(ss), this.instancesOptions.delete(ss), this.instances.delete(ss)
+       setBoundingInfo(bb) {
+         return this._boundingInfo = bb, this
```

#### 72. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1026-L1028` → after: `L2464-L2465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2464-L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2464-L2465) · [Before (L1026-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L1026-L1028)

```diff
-       async delete() {
-         const ss = Array.from(this.instances.values());
-         await Promise.all([...ss.filter((ss => "INTERNAL" in ss)).map((ss => ss.INTERNAL.delete())), ...ss.filter((ss => "_delete" in ss)).map((ss => ss._delete()))])
+       getMesh() {
+         return this._mesh
```

#### 73. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1030-L1031` → after: `L2467-L2468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2467-L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2467-L2468) · [Before (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L1030-L1031)

```diff
-       isComponentSet() {
-         return null != this.component
+       getRenderingMesh() {
+         return this._renderingMesh
```

#### 74. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1033-L1035` → after: `L2470-L2471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2470-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2470-L2471) · [Before (L1033-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L1033-L1035)

```diff
-       isInitialized() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es;
-         return this.instances.has(ss)
+       getReplacementMesh() {
+         return this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null
```

#### 75. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1037-L1039` → after: `L2473-L2475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2473-L2475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2473-L2475) · [Before (L1037-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L1037-L1039)

```diff
-       getOptions() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es;
-         return this.instancesOptions.get(ss) || {}
+       getEffectiveMesh() {
+         const bb = this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
+         return bb || this._renderingMesh
```

#### 76. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1041-L1053` → after: `L2477-L2483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2477-L2483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2477-L2483) · [Before (L1041-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L1041-L1053)

```diff
-       initialize() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         const {
-           options: Cs = {}
-         } = ss, ts = this.normalizeInstanceIdentifier(ss.instanceIdentifier);
-         if (this.isInitialized(ts)) throw Error(`${this.name}(${ts}) has already been initialized`);
-         if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
-         const ks = this.getOrInitializeService({
-           instanceIdentifier: ts,
-           options: Cs
-         });
-         for (const [os, Es] of this.instancesDeferred.entries()) {
-           ts === this.normalizeInstanceIdentifier(os) && Es.resolve(ks)
+       OG() {
+         let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         const Lb = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
+         if (!Lb) return bb && this._mesh.N_()._hasDefaultMaterial ? this._mesh.N_().defaultMaterial : null;
+         if (this._isMultiMaterial(Lb)) {
+           const bb = Lb.getSubMaterial(this.materialIndex);
+           return this._currentMaterial !== bb && (this._currentMaterial = bb, this.resetDrawCache()), bb
```

#### 77. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1057-L1169` → after: `L2487-L2488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2487-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2487-L2488) · [Before (L1057-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L1057-L1169)

```diff
-       PD(ss, Cs) {
-         var ts;
-         const ks = this.normalizeInstanceIdentifier(Cs),
-           os = null !== (ts = this.onInitCallbacks.get(ks)) && void 0 !== ts ? ts : new Set;
-         os.add(ss), this.onInitCallbacks.set(ks, os);
-         const Es = this.instances.get(ks);
-         return Es && ss(Es, ks), () => {
-           os.delete(ss)
-         }
-       }
-       invokeOnInitCallbacks(ss, Cs) {
-         const ts = this.onInitCallbacks.get(Cs);
-         if (ts)
-           for (const os of ts) try {
-             os(ss, Cs)
-           } catch (ks) {}
- ... (97 more removed lines; see GitHub link above)
+       _isMultiMaterial(bb) {
+         return void 0 !== bb.getSubMaterial
```

#### 78. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1171-L1176` → after: `L2490-L2554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2490-L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2490-L2554) · [Before (L1171-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L1171-L1176)

```diff
-       set logHandler(ss) {
-         if ("function" !== typeof ss) throw new TypeError("Value assigned to `logHandler` must be a function");
-         this._logHandler = ss
-       }
-       get userLogHandler() {
-         return this._userLogHandler
+       refreshBoundingInfo() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
+         if (bb || (bb = this._renderingMesh.getVerticesData(Vb.j.PositionKind)), !bb) return this._boundingInfo = this._mesh.W9(), this;
+         const Lb = this._renderingMesh.trb();
+         let Qb;
+         if (0 === this.indexStart && this.indexCount === Lb.length) {
+           const bb = this._renderingMesh.W9();
+           Qb = {
+             minimum: bb.minimum.clone(),
+             maximum: bb.maximum.clone()
+           }
+         } else Qb = (0, rb.c)(bb, Lb, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
+         return this._boundingInfo ? this._boundingInfo.reConstruct(Qb.minimum, Qb.maximum) : this._boundingInfo = new Sb.b(Qb.minimum, Qb.maximum), this
+       }
+       _checkCollision(bb) {
+ ... (49 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1178-L1179` → after: `L2556-L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2556-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2556-L2564) · [Before (L1178-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L1178-L1179)

```diff
-       set userLogHandler(ss) {
-         this._userLogHandler = ss
+       _intersectLines(bb, Lb, Qb, Yb, Vb) {
+         let Sb = null;
+         for (let rb = this.indexStart; rb < this.indexStart + this.indexCount; rb += 2) {
+           const fb = Lb[Qb[rb]],
+             mb = Lb[Qb[rb + 1]],
+             Ab = bb.intersectionSegment(fb, mb, Yb);
+           if (!(Ab < 0) && ((Vb || !Sb || Ab < Sb.distance) && (Sb = new Hb.b(null, null, Ab), Sb.faceId = rb / 2, Vb))) break
+         }
+         return Sb
```

#### 80. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1181-L1183` → after: `L2566-L2574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2566-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2566-L2574) · [Before (L1181-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L1181-L1183)

```diff
-       debug() {
-         for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
-         this._userLogHandler && this._userLogHandler(this, os.DEBUG, ...Cs), this._logHandler(this, os.DEBUG, ...Cs)
+       _intersectUnIndexedLines(bb, Lb, Qb, Yb, Vb) {
+         let Sb = null;
+         for (let rb = this.verticesStart; rb < this.verticesStart + this.verticesCount; rb += 2) {
+           const Qb = Lb[rb],
+             fb = Lb[rb + 1],
+             mb = bb.intersectionSegment(Qb, fb, Yb);
+           if (!(mb < 0) && ((Vb || !Sb || mb < Sb.distance) && (Sb = new Hb.b(null, null, mb), Sb.faceId = rb / 2, Vb))) break
+         }
+         return Sb
```

#### 81. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1185-L1187` → after: `L2576-L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2576-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2576-L2599) · [Before (L1185-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L1185-L1187)

```diff
-       log() {
-         for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
-         this._userLogHandler && this._userLogHandler(this, os.VERBOSE, ...Cs), this._logHandler(this, os.VERBOSE, ...Cs)
+       _intersectTriangles(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
+         let rb = null,
+           fb = -1;
+         for (let mb = this.indexStart; mb < this.indexStart + this.indexCount - (3 - Yb); mb += Yb) {
+           fb++;
+           const Yb = Qb[mb],
+             Ab = Qb[mb + 1],
+             Fb = Qb[mb + 2];
+           if (Vb && 4294967295 === Fb) {
+             mb += 2;
+             continue
+           }
+           const wb = Lb[Yb],
+             Xb = Lb[Ab],
+             Gb = Lb[Fb];
+           if (!wb || !Xb || !Gb) continue;
+ ... (8 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1189-L1191` → after: `L2601-L2614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2601-L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2601-L2614) · [Before (L1189-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L1189-L1191)

```diff
-       info() {
-         for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
-         this._userLogHandler && this._userLogHandler(this, os.INFO, ...Cs), this._logHandler(this, os.INFO, ...Cs)
+       _intersectUnIndexedTriangles(bb, Lb, Qb, Yb, Vb) {
+         let Hb = null;
+         for (let Sb = this.verticesStart; Sb < this.verticesStart + this.verticesCount; Sb += 3) {
+           const Qb = Lb[Sb],
+             rb = Lb[Sb + 1],
+             fb = Lb[Sb + 2];
+           if (Vb && !Vb(Qb, rb, fb, bb, -1, -1, -1)) continue;
+           const mb = bb.intersectsTriangle(Qb, rb, fb);
+           if (mb) {
+             if (mb.distance < 0) continue;
+             if ((Yb || !Hb || mb.distance < Hb.distance) && (Hb = mb, Hb.faceId = Sb / 3, Yb)) break
+           }
+         }
+         return Hb
```

#### 83. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1193-L1195` → after: `L2616-L2617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2616-L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2616-L2617) · [Before (L1193-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L1193-L1195)

```diff
-       warn() {
-         for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
-         this._userLogHandler && this._userLogHandler(this, os.WARN, ...Cs), this._logHandler(this, os.WARN, ...Cs)
+       _rebuild() {
+         this._linesIndexBuffer && (this._linesIndexBuffer = null)
```

#### 84. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1197-L1199` → after: `L2619-L2626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2619-L2626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2619-L2626) · [Before (L1197-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L1197-L1199)

```diff
-       error() {
-         for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
-         this._userLogHandler && this._userLogHandler(this, os.ERROR, ...Cs), this._logHandler(this, os.ERROR, ...Cs)
+       clone(bb, Lb) {
+         const Qb = new Ab(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, bb, Lb, !1);
+         if (!this.IsGlobal) {
+           const bb = this.W9();
+           if (!bb) return Qb;
+           Qb._boundingInfo = new Sb.b(bb.minimum, bb.maximum)
+         }
+         return Qb
```

#### 85. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1201-L1230` → after: `L2628-L2644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2628-L2644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2628-L2644) · [Before (L1201-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L1201-L1230)

```diff
-     }
- 
-     function ps(ss) {
-       ks.forEach((Cs => {
-         Cs.setLogLevel(ss)
-       }))
-     }
- 
-     function xs(ss, Cs) {
-       for (const ts of ks) {
-         let ks = null;
-         Cs && Cs.level && (ks = Es[Cs.level]), ts.userLogHandler = null === ss ? null : function(Cs, ts) {
-           for (var Es = arguments.length, Ps = new Array(Es > 2 ? Es - 2 : 0), Os = 2; Os < Es; Os++) Ps[Os - 2] = arguments[Os];
-           const zs = Ps.map((ss => {
-             if (null == ss) return null;
-             if ("string" === typeof ss) return ss;
- ... (14 more removed lines; see GitHub link above)
+       dispose() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         this._linesIndexBuffer && (this._mesh.N_().MG()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
+         const Lb = this._mesh.bC.indexOf(this);
+         this._mesh.bC.splice(Lb, 1), this.resetDrawCache(void 0, bb)
+       }
+       getClassName() {
+         return "SubMesh"
+       }
+       static CreateFromIndices(bb, Lb, Qb, Yb, Vb) {
+         let Hb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+           Sb = Number.MAX_VALUE,
+           rb = -Number.MAX_VALUE;
+         const fb = (Vb || Yb).trb();
+         for (let mb = Lb; mb < Lb + Qb; mb++) {
+           const bb = fb[mb];
+ ... (1 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1233` → after: `L2648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R2648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/330.js#L2648) · [Before (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/330.js#L1233)

```diff
-     }
+     }(Yb = Ab.prototype).projectToRef ?? (Yb.projectToRef = (0, mb.e)("SubMesh", "projectToRef"))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/331.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/331.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430)

#### 1. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L5-L18` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L4-L6) · [Before (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L5-L18)

```diff
-   44088: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       getAnalytics: () => dC,
-       getGoogleAnalyticsClientId: () => jC,
-       initializeAnalytics: () => eC,
-       isSupported: () => NC,
-       logEvent: () => ot,
-       setAnalyticsCollectionEnabled: () => tt,
-       setConsent: () => Et,
-       setCurrentScreen: () => mC,
-       setDefaultEventParameters: () => kt,
-       setUserId: () => st,
-       setUserProperties: () => Ct,
-       settings: () => IC
+   57216: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Yb
```

#### 2. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L20-L35` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L8-L26) · [Before (L20-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L20-L35)

```diff
-     var ks = ts(44070),
-       os = ts(44084),
-       Es = ts(44082),
-       Ps = ts(44078);
-     let Os, zs;
-     const hs = new WeakMap,
-       ps = new WeakMap,
-       xs = new WeakMap,
-       Ds = new WeakMap,
-       qs = new WeakMap;
-     let fs = {
-       get(ss, Cs, ts) {
-         if (ss instanceof IDBTransaction) {
-           if ("done" === Cs) return ps.get(ss);
-           if ("objectStoreNames" === Cs) return ss.objectStoreNames || xs.get(ss);
-           if ("store" === Cs) return ts.objectStoreNames[1] ? void 0 : ts.objectStore(ts.objectStoreNames[0])
+     class Yb {}
+     Yb.AUTOSAMPLERSUFFIX = "Sampler", Yb.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", Yb.ALPHA_DISABLE = 0, Yb.ALPHA_ADD = 1, Yb.ALPHA_COMBINE = 2, Yb.ALPHA_SUBTRACT = 3, Yb.ALPHA_MULTIPLY = 4, Yb.ALPHA_MAXIMIZED = 5, Yb.ALPHA_ONEONE = 6, Yb.ALPHA_PREMULTIPLIED = 7, Yb.ALPH … [truncated]
+   },
+   57200: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => fb
+     });
+     var Yb = Qb(44185),
+       Vb = Qb(44189),
+       Hb = Qb(40628),
+       Sb = Qb(44450),
+       rb = Qb(44421);
+     let fb = (() => {
+       var bb;
+       let Lb, Qb, fb, mb, Ab = Sb.e,
+         Fb = [];
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L37-L53` → after: `L28-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L28-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L28-L185) · [Before (L37-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L37-L53)

```diff
-         return Ms(ss[Cs])
-       },
-       set: (ss, Cs, ts) => (ss[Cs] = ts, !0),
-       has: (ss, Cs) => ss instanceof IDBTransaction && ("done" === Cs || "store" === Cs) || Cs in ss
-     };
- 
-     function Hs(ss) {
-       return ss !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (zs || (zs = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(ss) ? function() {
-         for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
-         return ss.apply(ws(this), ts), Ms(hs.get(this))
-       } : function() {
-         for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
-         return Ms(ss.apply(ws(this), ts))
-       } : function(Cs) {
-         for (var ts = arguments.length, ks = new Array(ts > 1 ? ts - 1 : 0), os = 1; os < ts; os++) ks[os - 1] = arguments[os];
-         const Es = ss.call(ws(this), Cs, ...ks);
- ... (1 more removed lines; see GitHub link above)
+         _setPosition(bb) {
+           this._position = bb
+         }
+         get position() {
+           return this._position
+         }
+         set position(bb) {
+           this._setPosition(bb)
+         }
+         _setDirection(bb) {
+           this._direction = bb
+         }
+         get direction() {
+           return this._direction
+         }
+         set direction(bb) {
+ ... (142 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L55-L213` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L187-L188) · [Before (L55-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L55-L213)

```diff
-     }
- 
-     function Ts(ss) {
-       return "function" === typeof ss ? Hs(ss) : (ss instanceof IDBTransaction && function(ss) {
-         if (ps.has(ss)) return;
-         const Cs = new Promise(((Cs, ts) => {
-           const ks = () => {
-               ss.removeEventListener("complete", os), ss.removeEventListener("error", Es), ss.removeEventListener("abort", Es)
-             },
-             os = () => {
-               Cs(), ks()
-             },
-             Es = () => {
-               ts(ss.error || new DOMException("AbortError", "AbortError")), ks()
-             };
-           ss.addEventListener("complete", os), ss.addEventListener("error", Es), ss.addEventListener("abort", Es)
- ... (143 more removed lines; see GitHub link above)
+       update(bb) {
+         this.updateMipLevel(bb, 0)
```

#### 5. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L215-L385` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L190-L191) · [Before (L215-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L215-L385)

```diff
-     }
- 
-     function rs(ss) {
-       return `${ss.appName}!${ss.appId}`
-     }
-     const Zs = new Map;
- 
-     function Qs(ss, Cs) {
-       const ts = rs(ss);
-       Is(ts, Cs),
-         function(ss, Cs) {
-           const ts = ds();
-           ts && ts.postMessage({
-             key: ss,
-             fid: Cs
-           });
- ... (155 more removed lines; see GitHub link above)
+       updateMipLevel(bb, Lb) {
+         this._getEngine().updateRawTexture(this._texture, bb, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, Lb), this._waitingForData = !1
```

#### 6. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L387-L396` → after: `L193-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L193-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L193-L196) · [Before (L387-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L387-L396)

```diff
-     }
-     async function EC(ss) {
-       let Cs = await PC(ss.appConfig);
-       for (; 1 === Cs.registrationStatus;) await ys(100), Cs = await PC(ss.appConfig);
-       if (0 === Cs.registrationStatus) {
-         const {
-           installationEntry: Cs,
-           registrationPromise: ts
-         } = await oC(ss);
-         return ts || Cs
+       clone() {
+         if (!this._texture) return super.clone();
+         const bb = new Vb(null, this.getSize().width, this.getSize().height, this.format, this.N_(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
+         return bb._texture = this._texture, this._texture.incrementReferences(), bb
```

#### 7. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L398-L432` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L198-L199) · [Before (L398-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L398-L432)

```diff
-       return Cs
-     }
- 
-     function PC(ss) {
-       return kC(ss, (ss => {
-         if (!ss) throw Bs.create("installation-not-found");
-         return OC(ss)
-       }))
-     }
- 
-     function OC(ss) {
-       return 1 === (Cs = ss).registrationStatus && Cs.registrationTime + ls < Date.now() ? {
-         fid: ss.fid,
-         registrationStatus: 0
-       } : ss;
-       var Cs
- ... (19 more removed lines; see GitHub link above)
+       isReady() {
+         return super.isReady() && !this._waitingForData
```

#### 8. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L434-L447` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L201-L202) · [Before (L434-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L434-L447)

```diff
-       const Os = {
-           installation: {
-             sdkVersion: Vs,
-             appId: ts.appId
-           }
-         },
-         zs = {
-           method: "POST",
-           headers: Es,
-           body: JSON.stringify(Os)
-         },
-         hs = await Us((() => fetch(os, zs)));
-       if (hs.ok) {
-         return Ks(await hs.json())
+       static CreateLuminanceTexture(bb, Lb, Qb, Yb) {
+         return new Vb(bb, Lb, Qb, 1, Yb, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
```

#### 9. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L449-L599` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L204-L205) · [Before (L449-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L449-L599)

```diff
-       throw await Rs("Generate Auth Token", hs)
-     }
-     async function hC(ss) {
-       let Cs, ts = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const ks = await kC(ss.appConfig, (ks => {
-         if (!xC(ks)) throw Bs.create("not-registered");
-         const os = ks.authToken;
-         if (!ts && function(ss) {
-             return 2 === ss.requestStatus && ! function(ss) {
-               const Cs = Date.now();
-               return Cs < ss.creationTime || ss.creationTime + ss.expiresIn < Cs + as
-             }(ss)
-           }(os)) return ks;
-         if (1 === os.requestStatus) return Cs = async function(ss, Cs) {
-           let ts = await pC(ss.appConfig);
-           for (; 1 === ts.authToken.requestStatus;) await ys(100), ts = await pC(ss.appConfig);
- ... (135 more removed lines; see GitHub link above)
+       static CreateLuminanceAlphaTexture(bb, Lb, Qb, Yb) {
+         return new Vb(bb, Lb, Qb, 2, Yb, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
```

#### 10. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L601-L675` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L207-L208) · [Before (L601-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L601-L675)

```diff
-       return ss
-     }
- 
-     function nC(ss) {
-       return Promise.all(ss.map((ss => ss.catch((ss => ss)))))
-     }
- 
-     function vC(ss, Cs) {
-       const ts = function(ss, Cs) {
-           let ts;
-           return window.trustedTypes && (ts = window.trustedTypes.createPolicy(ss, Cs)), ts
-         }("firebase-js-sdk-policy", {
-           createScriptURL: uC
-         }),
-         ks = document.createElement("script"),
-         os = `${wC}?l=${ss}&id=${Cs}`;
- ... (59 more removed lines; see GitHub link above)
+       static CreateAlphaTexture(bb, Lb, Qb, Yb) {
+         return new Vb(bb, Lb, Qb, 0, Yb, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
```

#### 11. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L677-L682` → after: `L210-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L210-L211) · [Before (L677-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L677-L682)

```diff
-     }
-     const VC = new class {
-       constructor() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-           Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
-         this.throttleMetadata = ss, this.intervalMillis = Cs
+       static CreateRGBTexture(bb, Lb, Qb, Yb) {
+         return new Vb(bb, Lb, Qb, 4, Yb, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L684-L685` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L213-L214) · [Before (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L684-L685)

```diff
-       getThrottleMetadata(ss) {
-         return this.throttleMetadata[ss]
+       static CreateRGBATexture(bb, Lb, Qb, Yb) {
+         return new Vb(bb, Lb, Qb, 5, Yb, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L687-L688` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L216-L217) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L687-L688)

```diff
-       setThrottleMetadata(ss, Cs) {
-         this.throttleMetadata[ss] = Cs
+       static CreateRGBAStorageTexture(bb, Lb, Qb, Yb) {
+         return new Vb(bb, Lb, Qb, 5, Yb, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arg … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L690-L691` → after: `L219-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L219-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L219-L223) · [Before (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L690-L691)

```diff
-       deleteThrottleMetadata(ss) {
-         delete this.throttleMetadata[ss]
+       static CreateRTexture(bb, Lb, Qb, Hb) {
+         let Sb = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           rb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           fb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Yb.f.TRILINEAR_SAMPLINGMODE;
+         return new Vb(bb, Lb, Qb, 6, Hb, Sb, rb, fb, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
```

#### 15. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L693-L715` → after: `L225-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L225-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L225-L229) · [Before (L693-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L693-L715)

```diff
-     };
- 
-     function GC(ss) {
-       return new Headers({
-         Accept: "application/json",
-         "x-goog-api-key": ss
-       })
-     }
-     async function aC(ss) {
-       let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VC,
-         ts = arguments.length > 2 ? arguments[2] : void 0;
-       const {
-         appId: ks,
-         apiKey: os,
-         measurementId: Es
-       } = ss.options;
- ... (7 more removed lines; see GitHub link above)
+       static CreateRStorageTexture(bb, Lb, Qb, Hb) {
+         let Sb = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           rb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           fb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Yb.f.TRILINEAR_SAMPLINGMODE;
+         return new Vb(bb, Lb, Qb, 6, Hb, Sb, rb, fb, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
```

#### 16. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L730-L758` → after: `L232-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L232-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L232-L261) · [Before (L730-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L730-L758)

```diff
-     async function FC(ss, Cs, ts) {
-       let {
-         throttleEndTimeMillis: ks,
-         backoffCount: os
-       } = Cs, Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VC;
-       var Os;
-       const {
-         appId: zs,
-         measurementId: hs
-       } = ss;
-       try {
-         await
-         function(ss, Cs) {
-           return new Promise(((ts, ks) => {
-             const os = Math.max(Cs - Date.now(), 0),
-               Es = setTimeout(ts, os);
- ... (13 more removed lines; see GitHub link above)
+   },
+   57256: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Yb.d
+     });
+     var Yb = Qb(44630);
+     (0, Yb.h)()
+   },
+   57208: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Yb.d
+     });
+     var Yb = Qb(44655);
+     (0, Yb.e)()
+   },
+   44655: (bb, Lb, Qb) => {
+ ... (14 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L760-L793` → after: `L263-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L263-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L263-L280) · [Before (L760-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L760-L793)

```diff
-       try {
-         const Cs = await async function(ss) {
-           var Cs;
-           const {
-             appId: ts,
-             apiKey: ks
-           } = ss, os = {
-             method: "GET",
-             headers: GC(ks)
-           }, Es = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", ts), Ps = await fetch(Es, os);
-           if (200 !== Ps.status && 304 !== Ps.status) {
-             let ss = "";
-             try {
-               const ts = await Ps.json();
-               (null === (Cs = ts.error) || void 0 === Cs ? void 0 : Cs.message) && (ss = ts.error.message)
-             } catch (Os) {}
- ... (18 more removed lines; see GitHub link above)
+       constructor(bb) {
+         let Lb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           Yb = arguments.length > 5 ? arguments[5] : void 0,
+           Vb = arguments.length > 6 ? arguments[6] : void 0,
+           rb = arguments.length > 7 ? arguments[7] : void 0;
+         super(bb, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Lb, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = Yb, this.useVertexAlpha = Vb, this.color = new  … [truncated]
+         const fb = {
+           attributes: [Sb.j.PositionKind],
+           uniforms: ["world", "viewProjection"],
+           needAlphaBlending: !0,
+           defines: [],
+           useClipPlane: null,
+           shaderLanguage: 0
+         };
+         if (this.useVertexAlpha ? fb.defines.push("#define VERTEXALPHA") : fb.needAlphaBlending = !1, this.useVertexColor ? (fb.defines.push("#define VERTEXCOLOR"), fb.attributes.push(Sb.j.ColorKind)) : (fb.uniforms.push("color"), this._color4 = new Hb.e), rb) this.material = rb;
+         else {
+ ... (2 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L795` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L282-L283) · [Before (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L795)

```diff
-           throw ps
+           const bb = new Ab.n("colorShader", this.N_(), "color", fb, !1);
+           bb.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(bb)
```

#### 19. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L804-L807` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L286-L287) · [Before (L804-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L804-L807)

```diff
-     }
-     class BC {
-       constructor() {
-         this.listeners = []
+       getClassName() {
+         return "LinesMesh"
```

#### 20. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L809-L810` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L289-L290) · [Before (L809-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L809-L810)

```diff
-       addEventListener(ss) {
-         this.listeners.push(ss)
+       get material() {
+         return this._internalAbstractMeshDataInfo._material
```

#### 21. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L812-L813` → after: `L292-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L292-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L292-L296) · [Before (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L812-L813)

```diff
-       abort() {
-         this.listeners.forEach((ss => ss()))
+       set material(bb) {
+         const Lb = this.material;
+         if (Lb === bb) return;
+         const Qb = Lb && this._ownsMaterial;
+         this._ownsMaterial = !1, this._setInternalMaterial(bb), Qb && Lb?.dispose()
```

#### 22. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L815-L855` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L298-L299) · [Before (L815-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L815-L855)

```diff
-     }
-     let bC, cC;
- 
-     function KC(ss) {
-       cC = ss
-     }
- 
-     function RC(ss) {
-       bC = ss
-     }
-     async function LC(ss, Cs, ts, ks, os, Ps, Os) {
-       var zs;
-       const hs = aC(ss);
-       hs.then((Cs => {
-         ts[Cs.measurementId] = Cs.appId, ss.options.measurementId && Cs.measurementId !== ss.options.measurementId && XC.warn(`The measurement ID in the local Firebase config (${ss.options.measurementId}) does not match the measurement ID fetched from the server (${Cs.measurement … [truncated]
-       })).catch((ss => XC.error(ss))), Cs.push(hs);
- ... (25 more removed lines; see GitHub link above)
+       _setInternalMaterial(bb) {
+         this._setMaterial(bb), this.material && (this.material.fillMode = mb.c.LineListDrawMode, this.material.disableLighting = !0)
```

#### 23. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L857-L858` → after: `L301-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L301-L302) · [Before (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L857-L858)

```diff
-       _delete() {
-         return delete UC[this.app.options.appId], Promise.resolve()
+       get checkCollisions() {
+         return !1
```

#### 24. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L860-L881` → after: `L304-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L304-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L304-L314) · [Before (L860-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L860-L881)

```diff
-     }
-     let UC = {},
-       yC = [];
-     const WC = {};
-     let iC, rC, ZC = "dataLayer",
-       QC = "gtag",
-       JC = !1;
- 
-     function IC(ss) {
-       if (JC) throw SC.create("already-initialized");
-       ss.dataLayerName && (ZC = ss.dataLayerName), ss.gtagName && (QC = ss.gtagName)
-     }
- 
-     function YC(ss, Cs, ts) {
-       ! function() {
-         const ss = [];
- ... (6 more removed lines; see GitHub link above)
+       set checkCollisions(bb) {}
+       _bind(bb, Lb) {
+         if (!this._geometry) return this;
+         const Qb = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
+         if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(Lb, Qb) : this._geometry._bind(Lb, Qb, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMate … [truncated]
+           const {
+             r: bb,
+             g: Lb,
+             b: Qb
+           } = this.color;
+           this._color4.set(bb, Lb, Qb, this.alpha), this.material.setColor4("color", this._color4)
```

#### 25. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L883-L888` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L316) · [Before (L883-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L883-L888)

```diff
-       }();
-       const ks = ss.options.appId;
-       if (!ks) throw SC.create("no-app-id");
-       if (!ss.options.apiKey) {
-         if (!ss.options.measurementId) throw SC.create("no-api-key");
-         XC.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${ss.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
+         return this
```

#### 26. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L890-L911` → after: `L318-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L318-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L318-L321) · [Before (L890-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L890-L911)

```diff
-       if (null != UC[ks]) throw SC.create("already-exists", {
-         id: ks
-       });
-       if (!JC) {
-         ! function(ss) {
-           let Cs = [];
-           Array.isArray(window[ss]) ? Cs = window[ss] : window[ss] = Cs
-         }(ZC);
-         const {
-           wrappedGtag: ss,
-           gtagCore: Cs
-         } = function(ss, Cs, ts, ks, os) {
-           let Es = function() {
-             for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
-             window[ks].push(arguments)
-           };
- ... (6 more removed lines; see GitHub link above)
+       _draw(bb, Lb, Qb) {
+         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
+         const Yb = this.N_().MG();
+         return this._unIndexed ? Yb.drawArraysType(mb.c.LineListDrawMode, bb.verticesStart, bb.verticesCount, Qb) : Yb.drawElementsType(mb.c.LineListDrawMode, bb.indexStart, bb.indexCount, Qb), this
```

#### 27. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L913-L930` → after: `L323-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L323-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L323-L325) · [Before (L913-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L913-L930)

```diff
-       UC[ks] = LC(ss, yC, WC, Cs, iC, ZC, ts);
-       return new gC(ss)
-     }
- 
-     function dC() {
-       let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ks.F)();
-       ss = (0, Es.B)(ss);
-       const Cs = (0, ks.w)(ss, MC);
-       return Cs.isInitialized() ? Cs.getImmediate() : eC(ss)
-     }
- 
-     function eC(ss) {
-       let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const ts = (0, ks.w)(ss, MC);
-       if (ts.isInitialized()) {
-         const ss = ts.getImmediate();
- ... (2 more removed lines; see GitHub link above)
+       dispose(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || Lb) && this.material?.dispose(!1, !1, !0), super.dispose(bb)
```

#### 28. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L932-L943` → after: `L327-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L327-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L327-L334) · [Before (L932-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L932-L943)

```diff
-       return ts.initialize({
-         options: Cs
-       })
-     }
-     async function NC() {
-       if ((0, Es.E)()) return !1;
-       if (!(0, Es.f)()) return !1;
-       if (!(0, Es.K)()) return !1;
-       try {
-         return await (0, Es.T)()
-       } catch (ss) {
-         return !1
+       clone(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           Qb = arguments.length > 2 ? arguments[2] : void 0;
+         if (Lb && void 0 === Lb._addToSceneRootNodes) {
+           const Qb = Lb;
+           return Qb.source = this, new wb(bb, this.N_(), Qb.parent, Qb.source, Qb.doNotCloneChildren)
+         }
+         return new wb(bb, this.N_(), Lb, this, Qb)
```

#### 29. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L945-L986` → after: `L336-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L336-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L336-L340) · [Before (L945-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L945-L986)

```diff
-     }
- 
-     function mC(ss, Cs, ts) {
-       ss = (0, Es.B)(ss), async function(ss, Cs, ts, ks) {
-         if (ks && ks.global) return ss("set", {
-           screen_name: ts
-         }), Promise.resolve();
-         ss("config", await Cs, {
-           update: !0,
-           screen_name: ts
-         })
-       }(rC, UC[ss.app.options.appId], Cs, ts).catch((ss => XC.error(ss)))
-     }
-     async function jC(ss) {
-       return ss = (0, Es.B)(ss), async function(ss, Cs) {
-         const ts = await Cs;
- ... (26 more removed lines; see GitHub link above)
+       createInstance(bb) {
+         const Lb = new Xb(bb, this);
+         if (this.o9) {
+           Lb.o9 = {};
+           for (const bb in this.o9) Lb.o9[bb] = this.o9[bb]
```

#### 30. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L988-L1003` → after: `L342-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L342-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L342-L350) · [Before (L988-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L988-L1003)

```diff
-         ss("config", await Cs, {
-           update: !0,
-           user_properties: ts
-         })
-       }(rC, UC[ss.app.options.appId], Cs, ts).catch((ss => XC.error(ss)))
-     }
- 
-     function tt(ss, Cs) {
-       ss = (0, Es.B)(ss), async function(ss, Cs) {
-         const ts = await ss;
-         window[`ga-disable-${ts}`] = !Cs
-       }(UC[ss.app.options.appId], Cs).catch((ss => XC.error(ss)))
-     }
- 
-     function kt(ss) {
-       rC ? rC("set", ss) : RC(ss)
+         return Lb
+       }
+       serialize(bb) {
+         super.serialize(bb), bb.color = this.color.hrb(), bb.alpha = this.alpha
+       }
+       static Parse(bb, Lb) {
+         const Qb = new wb(bb.name, Lb);
+         return Qb.color = Hb.c.FromArray(bb.color), Qb.alpha = bb.alpha, Qb
+       }
```

#### 31. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1005-L1015` → after: `L352-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L352-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L352-L359) · [Before (L1005-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L1005-L1015)

```diff
- 
-     function ot(ss, Cs, ts, ks) {
-       ss = (0, Es.B)(ss), async function(ss, Cs, ts, ks, os) {
-         if (os && os.global) ss("event", ts, ks);
-         else {
-           const os = await Cs;
-           ss("event", ts, Object.assign(Object.assign({}, ks), {
-             send_to: os
-           }))
-         }
-       }(rC, UC[ss.app.options.appId], Cs, ts, ks).catch((ss => XC.error(ss)))
+     wb.ForceGLSL = !1;
+     class Xb extends fb.e {
+       constructor(bb, Lb) {
+         super(bb, Lb), this.intersectionThreshold = Lb.intersectionThreshold
+       }
+       getClassName() {
+         return "InstancedLinesMesh"
+       }
```

#### 32. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L1018-L1039` → after: `L363-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L363-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/331.js#L363-L365) · [Before (L1018-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/331.js#L1018-L1039)

```diff
-     function Et(ss) {
-       rC ? rC("consent", "update", ss) : KC(ss)
-     }
-     const Pt = "@firebase/analytics",
-       Ot = "0.10.0";
-     (0, ks.A)(new Ps.g(MC, ((ss, Cs) => {
-       let {
-         options: ts
-       } = Cs;
-       return YC(ss.getProvider("app").getImmediate(), ss.getProvider("installations-internal").getImmediate(), ts)
-     }), "PUBLIC")), (0, ks.A)(new Ps.g("analytics-internal", (function(ss) {
-       try {
-         const Cs = ss.getProvider(MC).getImmediate();
-         return {
-           logEvent: (ss, ts, ks) => ot(Cs, ss, ts, ks)
-         }
- ... (6 more removed lines; see GitHub link above)
+     function Tb() {
+       Gb || (Gb = !0, rb.b._LinesMeshParser = (bb, Lb) => wb.Parse(bb, Lb))
+     }(Yb = wb.prototype).enableEdgesRendering ?? (Yb.enableEdgesRendering = (0, Fb.e)("LinesMesh", "enableEdgesRendering")), (Vb = Xb.prototype).enableEdgesRendering ?? (Vb.enableEdgesRendering = (0, Fb.e)("InstancedLinesMesh", "enableEdgesRendering"))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/332.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/332.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1)

#### 1. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L5-L3926` → after: `L4-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L4-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/332.js#L4-L239) · [Before (L5-L3926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/332.js#L5-L3926)

```diff
-     44095: (ss, Cs, ts) => {
-         ts.r(Cs), ts.d(Cs, {
-           ActionCodeOperation: () => Ds,
-           ActionCodeURL: () => jC,
-           AuthCredential: () => WC,
-           AuthErrorCodes: () => Ms,
-           EmailAuthCredential: () => YC,
-           EmailAuthProvider: () => Ct,
-           FacebookAuthProvider: () => Et,
-           FactorId: () => zs,
-           GithubAuthProvider: () => Ot,
-           GoogleAuthProvider: () => Pt,
-           OAuthCredential: () => eC,
-           OAuthProvider: () => ot,
-           OperationType: () => xs,
-           PhoneAuthCredential: () => mC,
- ... (3906 more removed lines; see GitHub link above)
+   44663: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => zb,
+       f: () => sb,
+       h: () => lb,
+       j: () => Nb,
+       k: () => ab,
+       n: () => ib
+     });
+     var Yb = Qb(44202),
+       Vb = Qb(44283),
+       Hb = Qb(40628),
+       Sb = Qb(44337),
+       rb = Qb(44671),
+       fb = Qb(44547),
+       mb = Qb(44234),
+ ... (220 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L3928-L3952` → after: `L241-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L241-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/332.js#L241-L354) · [Before (L3928-L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/332.js#L3928-L3952)

```diff
-           Jo = new Map([
-             ["identitytoolkit.googleapis.com", "p"],
-             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
-             ["test-identitytoolkit.sandbox.googleapis.com", "t"]
-           ]);
- 
-         function Io(ss) {
-           const Cs = ss.config;
-           ls(Cs.authDomain, ss, "auth-domain-config-required");
-           const ts = Cs.emulator ? cs(Cs, "emulator/auth/iframe") : `https://${ss.config.authDomain}/__/auth/iframe`,
-             Es = {
-               apiKey: Cs.apiKey,
-               appName: ss.name,
-               v: os.h
-             },
-             Ps = Jo.get(ss.config.apiHost);
- ... (9 more removed lines; see GitHub link above)
+           shaderLanguage: this._options.shaderLanguage,
+           extraInitializationsAsync: this._options.extraInitializationsAsync
+         }, rb), Yb ? Qb.setEffect(eb, Jb, this._materialContext) : zb && zb.setEffect(eb, Jb), this._onEffectCreatedObservable && (kb.effect = eb, kb.subMesh = Qb ?? bb?.bC[0] ?? null, this._onEffectCreatedObservable.notifyObservers(kb))), zb._wasPreviouslyUsingInstances = !!Lb,  … [truncated]
+       }
+       bindOnlyWorldMatrix(bb, Lb) {
+         const Qb = Lb ?? this.getEffect();
+         if (!Qb) return;
+         const Yb = this._options.uniforms; - 1 !== Yb.indexOf("world") && Qb.setMatrix("world", bb);
+         const Vb = this.N_(); - 1 !== Yb.indexOf("worldView") && (bb.multiplyToRef(Vb.getViewMatrix(), this._cachedWorldViewMatrix), Qb.setMatrix("worldView", this._cachedWorldViewMatrix)), -1 !== Yb.indexOf("worldViewProjection") && (bb.multiplyToRef(Vb.getTransformMatrix(), thi … [truncated]
+       }
+       bindForSubMesh(bb, Lb, Qb) {
+         this.bind(bb, Lb, Qb._drawWrapperOverride?.effect, Qb)
+       }
+       bind(bb, Lb, Qb, Yb) {
+         const Vb = Yb && this._storeEffectOnSubMeshes,
+           Hb = Qb ?? (Vb ? Yb.effect : this.getEffect());
+ ... (98 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L3954-L4026` → after: `L356-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L356-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/332.js#L356-L573) · [Before (L3954-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/332.js#L3954-L4026)

```diff
-         class eo {
-           constructor(ss) {
-             this.window = ss, this.associatedEvent = null
-           }
-           close() {
-             if (this.window) try {
-               this.window.close()
-             } catch (ss) {}
-           }
-         }
- 
-         function No(ss, Cs, ts) {
-           let os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
-             Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
-           const Ps = Math.max((window.screen.availHeight - Es) / 2, 0).toString(),
-             Os = Math.max((window.screen.availWidth - os) / 2, 0).toString();
- ... (57 more removed lines; see GitHub link above)
+         const Qb = Object.keys(this._options);
+         for (const Yb of Qb) {
+           const bb = this._options[Yb];
+           Array.isArray(bb) && (this._options[Yb] = bb.slice(0))
+         }
+         this.stencil.copyTo(Lb.stencil);
+         for (const Yb in this._textures) Lb.setTexture(Yb, this._textures[Yb]);
+         for (const Yb in this._internalTextures) Lb.setInternalTexture(Yb, this._internalTextures[Yb]);
+         for (const Yb in this._textureArrays) Lb.setTextureArray(Yb, this._textureArrays[Yb]);
+         for (const Yb in this._externalTextures) Lb.setExternalTexture(Yb, this._externalTextures[Yb]);
+         for (const Yb in this._ints) Lb.setInt(Yb, this._ints[Yb]);
+         for (const Yb in this._uints) Lb.setUInt(Yb, this._uints[Yb]);
+         for (const Yb in this._floats) Lb.setFloat(Yb, this._floats[Yb]);
+         for (const Yb in this._floatsArrays) Lb.setFloats(Yb, this._floatsArrays[Yb]);
+         for (const Yb in this._colors3) Lb.setColor3(Yb, this._colors3[Yb]);
+         for (const Yb in this._colors3Arrays) Lb._colors3Arrays[Yb] = this._colors3Arrays[Yb];
+ ... (202 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/333.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/333.js` (87 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613)

#### 1. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4-L143` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L4-L6) · [Before (L4-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L4-L143)

```diff
-   44137: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       A: () => JC,
-       Ac: () => eC,
-       Af: () => tk,
-       B: () => Qs,
-       Bb: () => kt,
-       Bc: () => EC,
-       Bd: () => ps,
-       Be: () => Ut,
-       C: () => dC,
-       D: () => Ds,
-       Db: () => HC,
-       Dd: () => wC,
-       Df: () => Ek,
-       Eb: () => hC,
- ... (124 more removed lines; see GitHub link above)
+   44685: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => BQ
```

#### 2. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L145-L800` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L8-L12) · [Before (L145-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L145-L800)

```diff
-     const ks = -2147483648,
-       os = 12,
-       Es = 12,
-       Ps = 4095,
-       Os = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       zs = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (640 more removed lines; see GitHub link above)
+     var Yb = Qb(73),
+       Vb = Qb(1385),
+       Hb = Qb.n(Vb);
+     const Sb = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       rb = 3e3;
```

#### 3. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L802-L856` → after: `L14-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L14-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L14-L23) · [Before (L802-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L802-L856)

```diff
-     function pt(ss, Cs, ts, ks, os) {
-       var Es, Ps, Os, zs, hs, ps, xs, Ds, qs, fs, Hs, Ts, Ms, ws, Xs, As, Ss, us, ns, vs, ls, Vs, Gs, as, Fs;
-       switch (ss) {
-         case 32:
-           return 4 === ks && (null === (Es = os.tickEnd) || void 0 === Es || Es.call(os, XC.kD(Cs, ts)), !0);
-         case 33:
-           return 12 === ks && (null === (Ps = os.entitySpawned) || void 0 === Ps || Ps.call(os, AC.serverId(Cs, ts), AC.index(Cs, ts), AC.kind(Cs, ts)), !0);
-         case 34:
-           return 12 === ks && (null === (Os = os.entityDespawned) || void 0 === Os || Os.call(os, AC.serverId(Cs, ts), AC.index(Cs, ts), AC.kind(Cs, ts)), !0);
-         case 39:
-           return !(ks < 20) && (null === (zs = os.changeBlockFail) || void 0 === zs || zs.call(os, SC.pos(Cs, ts, 0), SC.pos(Cs, ts, 1), SC.pos(Cs, ts, 2), SC.actual(Cs, ts), SC.dataLen(Cs, ts), ts + 20, ks - 20), !0);
-         case 46:
-           return 0 === ks && (null === (hs = os.changeBlockFailEnd) || void 0 === hs || hs.call(os), !0);
-         case 48:
-           return 20 === ks && (null === (ps = os.inventoryEvent) || void 0 === ps || ps.call(os, uC.what(Cs, ts), uC.value(Cs, ts), uC.pos(Cs, ts, 0), uC.pos(Cs, ts, 1), uC.pos(Cs, ts, 2), uC.block(Cs, ts)), !0);
-         case 49:
- ... (39 more removed lines; see GitHub link above)
+     function fb(bb) {
+       return bb.down && bb.inPlay && !bb.bound
+     }
+ 
+     function mb(bb, Lb) {
+       let Qb = 0,
+         Yb = bb.length;
+       for (; Qb < Yb;) {
+         const Vb = Qb + Yb >> 1;
+         bb[Vb].atMs <= Lb ? Qb = Vb + 1 : Yb = Vb
```

#### 4. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L916` → after: `L29-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L29-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L29-L33) · [Before (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L916)

```diff
-       return Dt.buffer !== ss.buffer && (Dt = new Uint8Array(ss.buffer)), Dt
+       let {
+         code: Lb,
+         unbound: Qb
+       } = bb;
+       return `${Lb}:${Qb}`
```

#### 5. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L919-L922` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L36-L37) · [Before (L919-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L919-L922)

```diff
-     function ft(ss, Cs, ts) {
-       const ks = ss.Jx(66, Cs, 4);
-       if (ks < 0) return !1;
-       return ss.view.setUint8(ks + 0, ts), !0
+     function Fb(bb, Lb) {
+       return Lb[1] - bb[1] || (bb[0] < Lb[0] ? -1 : 1)
```

#### 6. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L925-L928` → after: `L74-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L74-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L74-L79) · [Before (L925-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L925-L928)

```diff
-     function Ht(ss, Cs, ts) {
-       const ks = ss.Jx(67, Cs, 4);
-       if (ks < 0) return !1;
-       return ss.view.setUint32(ks + 0, ts, !0), !0
+     function Xb(bb) {
+       var Lb;
+       const Qb = wb[bb];
+       if (void 0 !== Qb) return Qb;
+       const Yb = null !== (Lb = /^(?:Key|Digit)(.)$/.exec(bb)) && void 0 !== Lb ? Lb : /^Numpad(.+)$/.exec(bb);
+       return null !== Yb ? bb.startsWith("Numpad") ? `Num ${Yb[1]}` : Yb[1] : bb
```

#### 7. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L931-L934` → after: `L86-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L86-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L86-L91) · [Before (L931-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L931-L934)

```diff
-     function Tt(ss, Cs, ts) {
-       const ks = ss.Jx(68, Cs, 4);
-       if (ks < 0) return !1;
-       return ss.view.setUint8(ks + 0, ts), !0
+     function ab(bb) {
+       const Lb = Math.max(0, Math.floor(bb / 1e3)),
+         Qb = Math.floor(Lb / 3600),
+         Yb = Math.floor(Lb % 3600 / 60),
+         Vb = String(Lb % 60).padStart(2, "0");
+       return Qb > 0 ? `${Qb}:${String(Yb).padStart(2,"0")}:${Vb}` : `${Yb}:${Vb}`
```

#### 8. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L937-L941` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L94-L95) · [Before (L937-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L937-L941)

```diff
-     function Mt(ss, Cs, ts, ks) {
-       const os = ss.Jx(69, Cs, 4 + ks.length);
-       if (os < 0) return !1;
-       const Es = ss.view;
-       return Es.setUint8(os + 0, ts), qt(Es).set(ks, Es.byteOffset + os + 4), !0
+     function lb(bb, Lb) {
+       return getComputedStyle(bb).getPropertyValue(Lb).trim()
```

#### 9. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L944-L948` → after: `L98-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L98-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L98-L106) · [Before (L944-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L944-L948)

```diff
-     function wt(ss, Cs, ts, ks, os) {
-       const Es = ss.Jx(128, Cs, 4 + os.length);
-       if (Es < 0) return !1;
-       const Ps = ss.view;
-       return Ps.setUint8(Es + 0, ts), Ps.setUint16(Es + 2, ks, !0), qt(Ps).set(os, Ps.byteOffset + Es + 4), !0
+     function Nb(bb, Lb) {
+       switch (bb.kind) {
+         case "note":
+           return bb.label;
+         case "hidden":
+           return Lb.tabHidden;
+         default:
+           return Lb[bb.kind]
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L951-L954` → after: `L109-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L109-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L109-L127) · [Before (L951-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L951-L954)

```diff
-     function Xt(ss, Cs, ts) {
-       const ks = ss.Jx(131, Cs, 4);
-       if (ks < 0) return !1;
-       return ss.view.setInt32(ks + 0, ts, !0), !0
+     function sb(bb) {
+       let {
+         draw: Lb,
+         className: Qb
+       } = bb;
+       const Vb = (0, Yb.useRef)(null);
+       return (0, Yb.useEffect)((() => {
+         const bb = Vb.current,
+           Qb = bb.getContext("2d");
+         if (null === Lb || null === Qb) return;
+         const {
+           clientWidth: Yb,
+           clientHeight: Hb
+         } = bb, Sb = window.devicePixelRatio;
+         bb.width = Math.round(Yb * Sb), bb.height = Math.round(Hb * Sb), Qb.setTransform(Sb, 0, 0, Sb, 0, 0), Lb(Qb, Yb, Hb, bb)
+       }), [Lb]), (0, kb.jsx)("canvas", {
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L957-L960` → after: `L130-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L130-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L130-L350) · [Before (L957-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L957-L960)

```diff
-     function At(ss, Cs, ts) {
-       const ks = ss.Jx(132, Cs, 4);
-       if (ks < 0) return !1;
-       return ss.view.setUint32(ks + 0, ts, !0), !0
+     function xb(bb) {
+       let {
+         controller: Lb,
+         frames: Qb,
+         input: Vb,
+         markers: Hb,
+         inactiveRanges: Sb,
+         videoGaps: mb,
+         labels: Ab
+       } = bb;
+       const {
+         timeline: wb
+       } = Lb, xb = (0, Yb.useRef)(null), [zb, Pb] = (0, Yb.useState)(0), [gb, Jb] = (0, Yb.useState)(null), eb = (0, Yb.useRef)(null), Kb = Math.max(1, wb.durationMs);
+       ! function(bb, Lb, Qb) {
+         (0, Yb.useEffect)((() => {
+           let Yb = 0,
+ ... (205 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L963-L966` → after: `L364-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L364-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L364-L373) · [Before (L963-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L963-L966)

```diff
-     function St(ss, Cs, ts) {
-       const ks = ss.Jx(133, Cs, 4);
-       if (ks < 0) return !1;
-       return ss.view.setUint32(ks + 0, ts, !0), !0
+     function Eb(bb) {
+       const Lb = bb.filter((bb => bb.endMs > bb.startMs)).sort(((bb, Lb) => bb.startMs - Lb.startMs)),
+         Qb = [];
+       for (const Yb of Lb) {
+         const bb = Qb.at(-1);
+         void 0 !== bb && Yb.startMs <= bb.endMs ? bb.endMs = Math.max(bb.endMs, Yb.endMs) : Qb.push({
+           ...Yb
+         })
+       }
+       return Qb
```

#### 13. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L968-L972` → after: `L375-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L375-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L375-L412) · [Before (L968-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L968-L972)

```diff
- 
-     function ut(ss, Cs, ts) {
-       const ks = ss.Jx(144, Cs, 4);
-       if (ks < 0) return !1;
-       return ss.view.setUint8(ks + 0, ts), !0
+     class Ob {
+       constructor(bb) {
+         this.mk = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.mk = Eb(bb), this.positionStarts = [];
+         let Lb = 0;
+         for (const Qb of this.mk) this.positionStarts.push(Lb), Lb += Qb.endMs - Qb.startMs;
+         this.durationMs = Lb
+       }
+       get startMs() {
+         var bb, Lb;
+         return null !== (bb = null === (Lb = this.mk[0]) || void 0 === Lb ? void 0 : Lb.startMs) && void 0 !== bb ? bb : 0
+       }
+       get endMs() {
+         var bb, Lb;
+         return null !== (bb = null === (Lb = this.mk.at(-1)) || void 0 === Lb ? void 0 : Lb.endMs) && void 0 !== bb ? bb : 0
+       }
+       toPosition(bb) {
+ ... (22 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L975-L979` → after: `L415-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L415-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L415-L416) · [Before (L975-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L975-L979)

```diff
-     function nt(ss, Cs, ts, ks, os) {
-       const Es = ss.Jx(145, Cs, 12);
-       if (Es < 0) return !1;
-       const Ps = ss.view;
-       return Ps.setInt32(Es + 0, ts, !0), Ps.setInt32(Es + 4, ks, !0), Ps.setInt32(Es + 8, os, !0), !0
+     function Bb(bb) {
+       return [...bb].sort(((bb, Lb) => bb.startMs - Lb.startMs))
```

#### 15. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L982-L986` → after: `L419-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L419-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L419-L497) · [Before (L982-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L982-L986)

```diff
-     function vt(ss, Cs, ts, ks) {
-       const os = ss.Jx(256, Cs, 4 + ks.length);
-       if (os < 0) return !1;
-       const Es = ss.view;
-       return Es.setUint16(os + 0, ts, !0), qt(Es).set(ks, Es.byteOffset + os + 4), !0
+     function hb(bb, Lb) {
+       let Qb = 1 / 0,
+         Yb = -1 / 0;
+       const Vb = bb => {
+         Qb = Math.min(Qb, bb), Yb = Math.max(Yb, bb)
+       };
+       for (const Hb of [...bb.videoSegments, ...bb.telemetryChunks]) Vb(Hb.startMs), Vb(Hb.endMs);
+       for (const Hb of bb.domEvents) Vb(Lb.toEpoch(Hb.timestamp));
+       return Qb < Yb ? {
+         startMs: Qb,
+         endMs: Yb
+       } : {
+         startMs: 0,
+         endMs: 0
+       }
+     }
+ ... (63 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L990-L992` → after: `L511-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L511-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L511-L535) · [Before (L990-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L990-L992)

```diff
-       const ks = ss.Jx(258, Cs, 4);
-       if (ks < 0) return !1;
-       return ss.view.setUint8(ks + 0, ts), !0
+       return function(bb, Lb) {
+         const Qb = [];
+         for (const Yb of bb) {
+           let bb = Yb.startMs;
+           for (const Vb of Lb) Vb.endMs <= bb || Vb.startMs >= Yb.endMs || (Vb.startMs > bb && Qb.push({
+             startMs: bb,
+             endMs: Vb.startMs
+           }), bb = Math.max(bb, Vb.endMs));
+           bb < Yb.endMs && Qb.push({
+             startMs: bb,
+             endMs: Yb.endMs
+           })
+         }
+         return Qb
+       }(function(bb) {
+         const Lb = [];
+ ... (9 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L995-L1002` → after: `L538-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L538-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L538-L540) · [Before (L995-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L995-L1002)

```diff
-     function Vt(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
-       const hs = ss.Jx(320, Cs, 48 + zs.length);
-       if (hs < 0) return !1;
-       const ps = ss.view;
-       ps.setUint32(hs + 0, ts, !0), ps.setUint16(hs + 4, ks, !0), ps.setUint16(hs + 6, os, !0), ps.setUint32(hs + 8, Es, !0);
-       for (let xs = 0; xs < 3; xs++) ps.setFloat64(hs + 12 + 8 * xs, Ps[xs], !0);
-       for (let xs = 0; xs < 3; xs++) ps.setFloat32(hs + 36 + 4 * xs, Os[xs], !0);
-       return qt(ps).set(zs, ps.byteOffset + hs + 48), !0
+     function Zb(bb) {
+       var Lb, Qb, Yb;
+       return bb.type === Ib.c.IncrementalSnapshot ? ub.has(null !== (Qb = null === (Yb = bb.data) || void 0 === Yb ? void 0 : Yb.source) && void 0 !== Qb ? Qb : -1) : bb.type === Ib.c.Custom && (null === (Lb = bb.data) || void 0 === Lb ? void 0 : Lb.tag) === cb
```

#### 18. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1005-L1012` → after: `L552-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L552-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L552-L561) · [Before (L1005-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1005-L1012)

```diff
-     function Gt(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
-       const hs = ss.Jx(321, Cs, 48 + zs.length);
-       if (hs < 0) return !1;
-       const ps = ss.view;
-       ps.setUint32(hs + 0, ts, !0), ps.setInt32(hs + 4, ks, !0), ps.setUint16(hs + 8, os, !0), ps.setUint16(hs + 10, Es, !0);
-       for (let xs = 0; xs < 3; xs++) ps.setFloat64(hs + 12 + 8 * xs, Ps[xs], !0);
-       for (let xs = 0; xs < 3; xs++) ps.setFloat32(hs + 36 + 4 * xs, Os[xs], !0);
-       return qt(ps).set(zs, ps.byteOffset + hs + 48), !0
+     function Rb(bb) {
+       var Lb, Qb;
+       const Yb = bb.data;
+       if (bb.type !== Ib.c.IncrementalSnapshot || (null === Yb || void 0 === Yb ? void 0 : Yb.source) !== Ib.f.MouseInteraction) return null;
+       const Vb = nb[null !== (Lb = Yb.type) && void 0 !== Lb ? Lb : -1],
+         Hb = null !== Vb && void 0 !== Vb ? Vb : vb[null !== (Qb = Yb.type) && void 0 !== Qb ? Qb : -1];
+       return void 0 === Hb ? null : {
+         kind: 1 === Yb.pointerType ? "touch" : Hb,
+         change: void 0 === Vb ? -1 : 1
+       }
```

#### 19. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1015-L1022` → after: `L564-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L564-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L564-L566) · [Before (L1015-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1015-L1022)

```diff
-     function Ft(ss, Cs, ts, ks, os, Es, Ps) {
-       const Os = ss.Jx(322, Cs, 44 + Ps.length);
-       if (Os < 0) return !1;
-       const zs = ss.view;
-       zs.setUint32(Os + 0, ts, !0), zs.setUint32(Os + 4, ks, !0);
-       for (let hs = 0; hs < 3; hs++) zs.setFloat64(Os + 8 + 8 * hs, os[hs], !0);
-       for (let hs = 0; hs < 3; hs++) zs.setFloat32(Os + 32 + 4 * hs, Es[hs], !0);
-       return qt(zs).set(Ps, zs.byteOffset + Os + 44), !0
+     function db(bb) {
+       var Lb;
+       return bb.type === Ib.c.IncrementalSnapshot && (null === (Lb = bb.data) || void 0 === Lb ? void 0 : Lb.source) === Ib.f.Scroll
```

#### 20. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1026-L1037` → after: `L570-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L570-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L570-L601) · [Before (L1026-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1026-L1037)

```diff
-       const ks = ss.Jx(323, Cs, 4);
-       if (ks < 0) return !1;
-       return ss.view.setUint32(ks + 0, ts, !0), !0
-     }
- 
-     function bt(ss, Cs, ts, ks, os, Es) {
-       const Ps = ss.Jx(324, Cs, 32 + Es.length);
-       if (Ps < 0) return !1;
-       const Os = ss.view;
-       Os.setUint32(Ps + 0, ts, !0), Os.setUint32(Ps + 4, ks, !0);
-       for (let zs = 0; zs < 3; zs++) Os.setFloat64(Ps + 8 + 8 * zs, os[zs], !0);
-       return qt(Os).set(Es, Os.byteOffset + Ps + 32), !0
+       const Yb = [],
+         Vb = {},
+         Hb = (bb, Lb) => {
+           const Qb = Vb[bb];
+           void 0 !== Qb && (Yb.push({
+             startMs: Qb.sinceMs,
+             endMs: Math.min(Lb, Qb.sinceMs + 6e4)
+           }), delete Vb[bb])
+         };
+       let Sb = 0;
+       const rb = bb => {
+         for (; Sb < Qb.length && Qb[Sb].startMs <= bb; Sb++) Hb("mouse", Qb[Sb].startMs), Hb("touch", Qb[Sb].startMs)
+       };
+       for (const fb of bb) {
+         const bb = Lb.toEpoch(fb.timestamp);
+         rb(bb);
+ ... (16 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1041` → after: `L605-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L605-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L605-L623) · [Before (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1041)

```diff
-       return !(ss.Jx(325, Cs, 0) < 0)
+       const Qb = [];
+       for (const Sb of bb)
+         if (Sb.type === Ib.c.Custom) {
+           var Yb;
+           const bb = null === (Yb = Sb.data) || void 0 === Yb ? void 0 : Yb.tag,
+             Vb = void 0 === bb ? void 0 : Db[bb];
+           void 0 !== Vb && Qb.push({
+             kind: Vb,
+             atMs: Lb.toEpoch(Sb.timestamp)
+           })
+         } else if (Sb.type === Ib.c.Plugin) {
+         var Vb, Hb;
+         const bb = Sb.data;
+         "rrweb/console@1" !== (null === bb || void 0 === bb ? void 0 : bb.plugin) || "error" !== (null === (Vb = bb.payload) || void 0 === Vb ? void 0 : Vb.level) && "assert" !== (null === (Hb = bb.payload) || void 0 === Hb ? void 0 : Hb.level) || Qb.push({
+           kind: "error",
+           atMs: Lb.toEpoch(Sb.timestamp)
+ ... (3 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1043-L1048` → after: `L625-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L625-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L625-L815) · [Before (L1043-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1043-L1048)

```diff
- 
-     function Kt(ss, Cs, ts, ks, os, Es) {
-       const Ps = ss.Jx(384, Cs, 16);
-       if (Ps < 0) return !1;
-       const Os = ss.view;
-       return Os.setUint32(Ps + 0, ts, !0), Os.setUint32(Ps + 4, ks, !0), Os.setFloat32(Ps + 8, os, !0), Os.setFloat32(Ps + 12, Es, !0), !0
+     const QL = 3e6;
+     class YL {
+       constructor(bb, Lb) {
+         let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
+           Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : QL;
+         this.fetchUrls = bb, this.onUrls = Lb, this.wallNowMs = Qb, this.refreshableAfterMs = Yb, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = Qb()
+       }
+       get refreshing() {
+         return this.inFlight
+       }
+       request() {
+         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
+         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
+         const bb = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
+         bb > 0 ? this.timer = setTimeout((() => {
+           this.timer = null, this.request()
+ ... (175 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1051-L1057` → after: `L818-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L818-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L818-L826) · [Before (L1051-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1051-L1057)

```diff
-     function Rt(ss, Cs, ts, ks, os, Es, Ps) {
-       const Os = ss.Jx(385, Cs, 36 + Ps.length);
-       if (Os < 0) return !1;
-       const zs = ss.view;
-       zs.setUint32(Os + 0, ts, !0), zs.setUint32(Os + 4, ks, !0);
-       for (let hs = 0; hs < 3; hs++) zs.setFloat64(Os + 8 + 8 * hs, os[hs], !0);
-       return zs.setUint32(Os + 32, Es, !0), qt(zs).set(Ps, zs.byteOffset + Os + 36), !0
+     function SL(bb) {
+       return {
+         inputRecorded: bb.some((bb => bb.keys.length > 0)),
+         frames: bb.flatMap((bb => bb.frames)),
+         states: bb.flatMap((bb => bb.states)),
+         events: bb.flatMap((bb => bb.events)),
+         actions: bb.flatMap((bb => bb.actions)),
+         keys: bb.flatMap((bb => bb.keys))
+       }
```

#### 24. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1060-L1067` → after: `L829-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L829-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L829-L839) · [Before (L1060-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1060-L1067)

```diff
-     function Lt(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
-       const hs = ss.Jx(386, Cs, 56 + zs.length);
-       if (hs < 0) return !1;
-       const ps = ss.view;
-       ps.setUint32(hs + 0, ts, !0), ps.setUint8(hs + 4, ks);
-       for (let xs = 0; xs < 4; xs++) ps.setFloat32(hs + 8 + 4 * xs, os[xs], !0);
-       for (let xs = 0; xs < 3; xs++) ps.setFloat64(hs + 24 + 8 * xs, Es[xs], !0);
-       return ps.setUint32(hs + 48, Ps, !0), ps.setUint32(hs + 52, Os, !0), qt(ps).set(zs, ps.byteOffset + hs + 56), !0
+     function rL(bb, Lb) {
+       const {
+         actions: Qb
+       } = bb;
+       return !bb.inputRecorded || Qb.length > 0 && Qb[0].atMs <= Lb.startMs + 1 ? bb : {
+         ...bb,
+         actions: [{
+           atMs: Lb.startMs,
+           bits: 0
+         }, ...Qb]
+       }
```

#### 25. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1070-L1079` → after: `L842-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L842-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L842-L850) · [Before (L1070-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1070-L1079)

```diff
-     function gt(ss, Cs, ts, ks, os, Es, Ps, Os, zs) {
-       const hs = ss.Jx(387, Cs, 56);
-       if (hs < 0) return !1;
-       const ps = ss.view;
-       ps.setUint32(hs + 0, ts, !0), ps.setUint16(hs + 4, ks, !0), ps.setUint8(hs + 6, os);
-       for (let xs = 0; xs < 3; xs++) ps.setFloat64(hs + 8 + 8 * xs, Es[xs], !0);
-       for (let xs = 0; xs < 2; xs++) ps.setFloat32(hs + 32 + 4 * xs, Ps[xs], !0);
-       ps.setFloat32(hs + 40, Os, !0);
-       for (let xs = 0; xs < 3; xs++) ps.setFloat32(hs + 44 + 4 * xs, zs[xs], !0);
-       return !0
+     function fL(bb, Lb) {
+       const Qb = bb.actions.at(-1);
+       return void 0 === Qb || 0 === Qb.bits ? bb : {
+         ...bb,
+         actions: [...bb.actions, {
+           atMs: Lb,
+           bits: 0
+         }]
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1082-L1085` → after: `L853-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L853-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L853-L863) · [Before (L1082-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1082-L1085)

```diff
-     function Ut(ss, Cs, ts) {
-       const ks = ss.Jx(388, Cs, 4);
-       if (ks < 0) return !1;
-       return ss.view.setUint32(ks + 0, ts, !0), !0
+     function mL(bb) {
+       return bb.flatMap((bb => {
+         let {
+           sequence: Lb,
+           url: Qb
+         } = bb;
+         return void 0 === Lb || void 0 === Qb ? [] : [{
+           sequence: Lb,
+           url: Qb
+         }]
+       }))
```

#### 27. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1088-L1092` → after: `L866-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L866-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L866-L961) · [Before (L1088-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1088-L1092)

```diff
-     function yt(ss, Cs, ts, ks) {
-       const os = ss.Jx(389, Cs, 8);
-       if (os < 0) return !1;
-       const Es = ss.view;
-       return Es.setInt32(os + 0, ts, !0), Es.setFloat32(os + 4, ks, !0), !0
+     function AL(bb, Lb) {
+       return bb < Lb.startMs ? Lb.startMs - bb : bb > Lb.endMs ? 2 * (bb - Lb.endMs) : 0
+     }
+     class FL {
+       constructor(bb, Lb, Qb, Yb) {
+         this.data = bb, this.domClock = Lb, this.timeline = Qb, this.options = Yb, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new HL(bb.telemetryChunks, Yb.loadTelemetryChunk, (() => … [truncated]
+           this.rebuild()
+         }), Yb.onTelemetryFailed, Yb.telemetryUrls), this.rebuild()
+       }
+       get markers() {
+         return this.markerList
+       }
+       get inactiveRanges() {
+         return this.inactiveRangeList
+       }
+       get videoGaps() {
+ ... (80 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1095-L1099` → after: `L964-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L964-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L964-L1006) · [Before (L1095-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1095-L1099)

```diff
-     function Wt(ss, Cs, ts, ks) {
-       const os = ss.Jx(390, Cs, 8);
-       if (os < 0) return !1;
-       const Es = ss.view;
-       return Es.setInt32(os + 0, ts, !0), Es.setFloat32(os + 4, ks, !0), !0
+     function wL(bb) {
+       return Lb => bb >= Lb.startMs && bb < Lb.endMs
+     }
+     class XL {
+       constructor() {
+         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
+           handler: (bb, Lb, Qb) => {
+             let {
+               replayer: Yb
+             } = Qb;
+             this.record(bb), Lb && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
+               this.settleQueued = !1, this.settle(Yb)
+             })))
+           }
+         }
+       }
+ ... (27 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1102-L1106` → after: `L1020-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1020-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1020-L1033) · [Before (L1102-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1102-L1106)

```diff
-     function it(ss, Cs, ts, ks, os, Es) {
-       const Ps = ss.Jx(391, Cs, 12);
-       if (Ps < 0) return !1;
-       const Os = ss.view;
-       return Os.setFloat32(Ps + 0, ts, !0), Os.setFloat32(Ps + 4, ks, !0), Os.setUint8(Ps + 8, os), Os.setUint8(Ps + 9, Es), !0
+     function gL(bb, Lb) {
+       let {
+         hosts: Qb
+       } = Lb, Yb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const Vb = bb.trim();
+       if (/[\\\u0000-\u001f]/.test(Vb)) return !1;
+       if (!xL.test(Vb)) return !0;
+       let Hb;
+       try {
+         Hb = new URL(Vb.startsWith("//") ? `https:${Vb}` : Vb)
+       } catch {
+         return !1
+       }
+       return "data:" === Hb.protocol ? Yb ? "text/css" !== Vb.slice(5).split(/[,;]/)[0].trim().toLowerCase() : zL.test(Vb) : "blob:" === Hb.protocol || ("http:" === Hb.protocol || "https:" === Hb.protocol) && Qb.some((bb => Hb.hostname === bb || Hb.hostname.endsWith(`.${bb}`)))
```

#### 30. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1109-L1112` → after: `L1036-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1036-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1036-L1042) · [Before (L1109-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1109-L1112)

```diff
-     function rt(ss, Cs, ts) {
-       const ks = ss.Jx(392, Cs, 4);
-       if (ks < 0) return !1;
-       return ss.view.setUint32(ks + 0, ts, !0), !0
+     function JL(bb, Lb) {
+       return bb.replace(aL, (function(bb) {
+         for (var Qb = arguments.length, Yb = new Array(Qb > 1 ? Qb - 1 : 0), Vb = 1; Vb < Qb; Vb++) Yb[Vb - 1] = arguments[Vb];
+         if (gL(Yb.slice(0, 7).find((bb => "string" === typeof bb)), Lb, !0)) return bb;
+         const Hb = bb.slice(0, 4).toLowerCase();
+         return "url(" === Hb ? `url("${PL}")` : "@imp" === Hb ? `@import "${PL}"` : `"${PL}"`
+       }))
```

#### 31. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1115-L1119` → after: `L1045-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1045-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1045-L1046) · [Before (L1115-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1115-L1119)

```diff
-     function Zt(ss, Cs, ts, ks, os) {
-       const Es = ss.Jx(393, Cs, 12);
-       if (Es < 0) return !1;
-       const Ps = ss.view;
-       return Ps.setUint32(Es + 0, ts, !0), Ps.setUint16(Es + 4, ks, !0), Ps.setFloat32(Es + 8, os, !0), !0
+     function eL(bb) {
+       return sL.test(bb.replace(aL, '""'))
```

#### 32. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1122-L1130` → after: `L1049-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1049-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1049-L1062) · [Before (L1122-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1122-L1130)

```diff
-     function Qt(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs, ps, xs) {
-       const Ds = ss.Jx(394, Cs, 56 + xs.length);
-       if (Ds < 0) return !1;
-       const qs = ss.view;
-       qs.setUint32(Ds + 0, ts, !0), qs.setUint16(Ds + 4, ks, !0), qs.setUint8(Ds + 6, os), qs.setUint8(Ds + 7, Es);
-       for (let fs = 0; fs < 3; fs++) qs.setFloat64(Ds + 8 + 8 * fs, Ps[fs], !0);
-       qs.setFloat32(Ds + 32, Os, !0), qs.setInt32(Ds + 36, zs, !0);
-       for (let fs = 0; fs < 3; fs++) qs.setFloat32(Ds + 40 + 4 * fs, hs[fs], !0);
-       return qs.setFloat32(Ds + 52, ps, !0), qt(qs).set(xs, qs.byteOffset + Ds + 56), !0
+     function KL(bb) {
+       let Lb = "between";
+       for (let Qb = 0; Qb < bb.length; Qb++) {
+         const Yb = bb[Qb];
+         if ("/" === Yb && "*" === bb[Qb + 1]) {
+           if (Qb = bb.indexOf("*/", Qb + 2), -1 === Qb) return "open";
+           Qb++, Lb = "between"
+         } else if ('"' === Yb || "'" === Yb) {
+           for (Qb++; Qb < bb.length && bb[Qb] !== Yb && !/[\n\r\f]/.test(bb[Qb]); Qb++) "\\" === bb[Qb] && Qb++;
+           if (Qb >= bb.length) return "open";
+           Lb = "token"
+         } else "\\" === Yb ? (Qb++, Lb = "token") : ";" === Yb || "{" === Yb || "}" === Yb ? Lb = "between" : /\s/.test(Yb) || (Lb = "token")
+       }
+       return Lb
```

#### 33. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1133-L1136` → after: `L1065-L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1065-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1065-L1072) · [Before (L1133-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1133-L1136)

```diff
-     function Jt(ss, Cs, ts) {
-       const ks = ss.Jx(398, Cs, 4);
-       if (ks < 0) return !1;
-       return ss.view.setUint32(ks + 0, ts, !0), !0
+     function pL(bb, Lb) {
+       const Qb = JL(bb, Lb);
+       if (eL(Qb) || "open" === KL(Qb)) return "";
+       if (!Qb.includes("\\")) return Qb;
+       const Yb = function(bb) {
+         return bb.replace(NL, ((bb, Lb, Qb) => void 0 !== Lb ? String.fromCodePoint(Math.min(parseInt(Lb, 16), 1114111)) : null !== Qb && void 0 !== Qb ? Qb : ""))
+       }(Qb);
+       return JL(Yb, Lb) !== Yb || eL(Yb) ? "" : Qb
```

#### 34. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1139-L1143` → after: `L1075-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1075-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1075-L1077) · [Before (L1139-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1139-L1143)

```diff
-     function It(ss, Cs, ts, ks, os) {
-       const Es = ss.Jx(399, Cs, 12);
-       if (Es < 0) return !1;
-       const Ps = ss.view;
-       return Ps.setUint32(Es + 0, ts, !0), Ps.setUint32(Es + 4, ks, !0), Ps.setFloat32(Es + 8, os, !0), !0
+     function ML(bb, Lb) {
+       const Qb = lL.test(bb) ? pL(bb, Lb) : bb;
+       return Qb.split("/* rr_split */").every((bb => "between" === KL(bb))) ? Qb : ""
```

#### 35. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1147-L1149` → after: `L1081-L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1081-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1081-L1110) · [Before (L1147-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1147-L1149)

```diff
-       const ks = ss.Jx(448, Cs, 4);
-       if (ks < 0) return !1;
-       return ss.view.setFloat32(ks + 0, ts, !0), !0
+       if ("string" === typeof Lb) {
+         const Yb = bb.toLowerCase();
+         if (iL.has(Yb)) return null;
+         if (TL.has(Yb)) return function(bb, Lb) {
+           return bb.split(",").every((bb => {
+             const Qb = bb.trim().split(/\s+/)[0];
+             return void 0 === Qb || "" === Qb || gL(Qb, Lb)
+           }))
+         }(Lb, Qb) ? Lb : null;
+         if (kL.has(Yb)) {
+           return Lb.split(";").every((bb => gL(bb, Qb))) ? oL("", Lb, Qb) : null
+         }
+         return GL.has(Yb) ? gL(Lb, Qb) ? Lb : null : "_csstext" === Yb ? ML(Lb, Qb) : lL.test(Lb) ? pL(Lb, Qb) : Lb
+       }
+       if (Array.isArray(Lb)) return Lb.map((bb => oL("", bb, Qb)));
+       if (null !== Lb && "object" === typeof Lb) {
+ ... (14 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1152-L1157` → after: `L1113-L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1113-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1113-L1125) · [Before (L1152-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1152-L1157)

```diff
-     function dt(ss, Cs, ts, ks) {
-       const os = ss.Jx(450, Cs, 12);
-       if (os < 0) return !1;
-       const Es = ss.view;
-       for (let Ps = 0; Ps < 2; Ps++) Es.setFloat32(os + 0 + 4 * Ps, ts[Ps], !0);
-       return Es.setUint8(os + 8, ks), !0
+     function jL(bb, Lb) {
+       const Qb = (bb, Yb) => {
+         if (null === bb || "object" !== typeof bb) return;
+         const Vb = bb;
+         if (Lb(Vb, Yb), Array.isArray(Vb.childNodes))
+           for (const Lb of Vb.childNodes) Qb(Lb, Vb.id)
+       };
+       for (const Yb of bb) {
+         const bb = Yb.data;
+         if (Yb.type === Ib.c.FullSnapshot) Qb(null === bb || void 0 === bb ? void 0 : bb.node, null);
+         else if (Yb.type === Ib.c.IncrementalSnapshot && Array.isArray(null === bb || void 0 === bb ? void 0 : bb.adds))
+           for (const Lb of bb.adds) Qb(null === Lb || void 0 === Lb ? void 0 : Lb.node, null === Lb || void 0 === Lb ? void 0 : Lb.parentId)
+       }
```

#### 37. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1160-L1164` → after: `L1128-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1128-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1128-L1147) · [Before (L1160-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1160-L1164)

```diff
-     function et(ss, Cs, ts, ks) {
-       const os = ss.Jx(452, Cs, 8);
-       if (os < 0) return !1;
-       const Es = ss.view;
-       return Es.setFloat32(os + 0, ts, !0), Es.setUint8(os + 4, ks), !0
+     function IL(bb) {
+       const Lb = new Set,
+         Qb = [];
+       jL(bb, ((bb, Yb) => {
+         let {
+           id: Vb,
+           tagName: Hb
+         } = bb;
+         "number" === typeof Vb && ("string" === typeof Hb && "style" === Hb.toLowerCase() && Lb.add(Vb), Qb.push({
+           id: Vb,
+           parentId: Yb
+         }))
+       }));
+       const Yb = new Set;
+       for (const {
+           id: Vb,
+ ... (4 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1167-L1171` → after: `L1176-L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1176-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1176-L1180) · [Before (L1167-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1167-L1171)

```diff
-     function Nt(ss, Cs, ts, ks, os) {
-       const Es = ss.Jx(454, Cs, 4);
-       if (Es < 0) return !1;
-       const Ps = ss.view;
-       return Ps.setUint8(Es + 0, ts), Ps.setUint8(Es + 1, ks), Ps.setUint8(Es + 2, os), !0
+     function cL(bb) {
+       const Lb = bb.attributes,
+         Qb = null === Lb || void 0 === Lb ? void 0 : Lb.rel,
+         Yb = null === Lb || void 0 === Lb ? void 0 : Lb.href;
+       return "link" === bb.tagName && "string" === typeof Qb && Qb.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof Yb ? Yb : null
```

#### 39. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1174-L1179` → after: `L1183-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1183-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1183-L1200) · [Before (L1174-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1174-L1179)

```diff
-     function mt(ss, Cs, ts, ks) {
-       const os = ss.Jx(455, Cs, 40);
-       if (os < 0) return !1;
-       const Es = ss.view;
-       for (let Ps = 0; Ps < 9; Ps++) Es.setInt32(os + 0 + 4 * Ps, ts[Ps], !0);
-       return Es.setUint32(os + 36, ks, !0), !0
+     function yL(bb) {
+       const Lb = new Map;
+       jL(bb, (bb => {
+         const Qb = cL(bb);
+         null !== Qb && Lb.set(bb.id, Qb)
+       }));
+       const Qb = new Map;
+       for (const Vb of bb) {
+         const bb = Vb.data;
+         if (Vb.type === Ib.c.IncrementalSnapshot && (null === bb || void 0 === bb ? void 0 : bb.source) === Ib.f.Mutation)
+           for (const Vb of null !== (Yb = bb.attributes) && void 0 !== Yb ? Yb : []) {
+             var Yb;
+             const bb = Vb.attributes._cssText,
+               Hb = Lb.get(Vb.id);
+             "string" !== typeof bb || void 0 === Hb || Qb.has(Hb) || Qb.set(Hb, bb)
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1182-L1186` → after: `L1203-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1203-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1203-L1252) · [Before (L1182-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1182-L1186)

```diff
-     function jt(ss, Cs, ts, ks) {
-       const os = ss.Jx(456, Cs, 8);
-       if (os < 0) return !1;
-       const Es = ss.view;
-       return Es.setFloat32(os + 0, ts, !0), Es.setUint8(os + 4, ks), !0
+     function WL(bb, Lb, Qb) {
+       var Yb;
+       if ("string" === typeof bb) {
+         if (!Lb) return bb;
+         const Yb = function(bb) {
+           return bb.replace(qL, "$1-webkit-mask-clip: $3; $2")
+         }(bb);
+         return null === Qb.pointer ? Yb : function(bb, Lb) {
+           return bb.replace(tL, (bb => bb.replace(CL, ((bb, Qb, Yb) => {
+             const Vb = Qb.toLowerCase(),
+               Hb = EL[Lb][Vb];
+             if (void 0 === Yb) return "none" === Hb ? hL : BL;
+             const Sb = Yb.toLowerCase();
+             return OL[Vb].includes(Sb) ? Sb === Hb ? BL : hL : bb
+           }))))
+         }(Yb, Qb.pointer)
+ ... (34 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1188-L1195` → after: `L1254-L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1254-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1254-L1347) · [Before (L1188-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1188-L1195)

```diff
- 
-     function sk(ss, Cs, ts, ks, os) {
-       const Es = ss.Jx(457, Cs, 16);
-       if (Es < 0) return !1;
-       const Ps = ss.view;
-       for (let Os = 0; Os < 3; Os++) Ps.setInt32(Es + 0 + 4 * Os, ts[Os], !0);
-       for (let Os = 0; Os < 3; Os++) Ps.setInt8(Es + 12 + 1 * Os, ks[Os]);
-       return Ps.setUint8(Es + 15, os), !0
+     const DL = "brv-styles",
+       UL = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
+       ZL = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
+     class nL {
+       static create(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
+         if (!Lb.some((bb => bb.type === Ib.c.FullSnapshot))) return null;
+         const fb = function(bb, Lb) {
+           const Qb = {
+             sheets: yL(bb),
+             styleTextIds: IL(bb),
+             pointer: Lb
+           };
+           return bb.map((bb => {
+             if (bb.type !== Ib.c.FullSnapshot && bb.type !== Ib.c.IncrementalSnapshot) return bb;
+             const Lb = WL(bb.data, !1, Qb);
+             return Lb === bb.data ? bb : {
+ ... (78 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1197-L1203` → after: `L1349-L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1349-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1349-L1374) · [Before (L1197-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1197-L1203)

```diff
- 
-     function Ck(ss, Cs, ts, ks) {
-       const os = ss.Jx(458, Cs, 16);
-       if (os < 0) return !1;
-       const Es = ss.view;
-       for (let Ps = 0; Ps < 3; Ps++) Es.setFloat32(os + 0 + 4 * Ps, ts[Ps], !0);
-       return Es.setFloat32(os + 12, ks, !0), !0
+     const vL = {
+       width: 1280,
+       height: 720
+     };
+     class RL {
+       constructor(bb, Lb) {
+         this.root = bb, this.onViewportChanged = Lb, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", bb.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
+           this.fit()
+         })), this.resizeObserver.observe(bb)
+       }
+       setViewport(bb) {
+         var Lb;
+         null === bb || bb.width <= 0 || bb.height <= 0 || bb.width === (null === (Lb = this.viewport) || void 0 === Lb ? void 0 : Lb.width) && bb.height === this.viewport.height || (this.viewport = bb, this.element.style.width = `${bb.width}px`, this.element.style.height = `${bb. … [truncated]
+       }
+       destroy() {
+         this.resizeObserver.disconnect(), this.element.remove()
+ ... (10 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1205-L1210` → after: `L1376-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1376-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1376-L1424) · [Before (L1205-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1205-L1210)

```diff
- 
-     function tk(ss, Cs, ts, ks) {
-       const os = ss.Jx(530, Cs, 4 + ks.length);
-       if (os < 0) return !1;
-       const Es = ss.view;
-       return Es.setUint8(os + 0, ts), qt(Es).set(ks, Es.byteOffset + os + 4), !0
+     class dL {
+       constructor(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
+           Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QL;
+         this.urls = void 0, this.urls = new VL(bb, "video URLs", Lb, Qb)
+       }
+       reset(bb) {
+         this.urls.reset(bb.flatMap((bb => {
+           var Lb;
+           return null !== (Lb = function(bb) {
+             return "url" in bb ? null === bb.url ? null : {
+               sequence: bb.sequence,
+               url: bb.url
+             } : void 0 === bb.partUrls ? null : {
+               sequence: bb.sequence,
+               partUrls: bb.partUrls
+ ... (33 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1213-L1217` → after: `L1427-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1427-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1427-L1493) · [Before (L1213-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1213-L1217)

```diff
-     function kk(ss, Cs, ts, ks, os, Es) {
-       const Ps = ss.Jx(531, Cs, 12 + Es.length);
-       if (Ps < 0) return !1;
-       const Os = ss.view;
-       return Os.setFloat32(Ps + 0, ts, !0), Os.setFloat32(Ps + 4, ks, !0), Os.setUint32(Ps + 8, os, !0), qt(Os).set(Es, Os.byteOffset + Ps + 12), !0
+     function LQ(bb) {
+       const Lb = [];
+       let Qb = 0;
+       for (const Ab of bb) Lb.push(Qb), Qb += Ab.byteLength;
+       let Yb = 0;
+       const Vb = Qb => {
+           for (; Lb[Yb] > Qb;) Yb--;
+           for (; Yb + 1 < Lb.length && Lb[Yb + 1] <= Qb;) Yb++;
+           return bb[Yb][Qb - Lb[Yb]]
+         },
+         Hb = bb => Vb(bb) * 2 ** 24 + 65536 * Vb(bb + 1) + 256 * Vb(bb + 2) + Vb(bb + 3);
+       let Sb = 0,
+         rb = !1,
+         fb = !1,
+         mb = 0;
+       for (; Sb + 8 <= Qb;) {
+ ... (51 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1220-L1224` → after: `L1496-L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1496-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1496-L1497) · [Before (L1220-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1220-L1224)

```diff
-     function Ek(ss, Cs, ts, ks, os, Es) {
-       const Ps = ss.Jx(532, Cs, 12 + Es.length);
-       if (Ps < 0) return !1;
-       const Os = ss.view;
-       return Os.setInt32(Ps + 0, ts, !0), Os.setInt32(Ps + 4, ks, !0), Os.setUint32(Ps + 8, os, !0), qt(Os).set(Es, Os.byteOffset + Ps + 12), !0
+     function VQ(bb, Lb) {
+       return `${bb}/${Lb}`
```

#### 46. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1227-L1231` → after: `L1500-L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1500-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1500-L1510) · [Before (L1227-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1227-L1231)

```diff
-     function Pk(ss, Cs, ts, ks, os) {
-       const Es = ss.Jx(533, Cs, 8 + os.length);
-       if (Es < 0) return !1;
-       const Ps = ss.view;
-       return Ps.setInt32(Es + 0, ts, !0), Ps.setInt32(Es + 4, ks, !0), qt(Ps).set(os, Ps.byteOffset + Es + 8), !0
+     function HQ(bb) {
+       const Lb = function(bb) {
+         return bb.map(((Lb, Qb) => {
+           const Yb = bb[Qb + 1];
+           return void 0 === Yb ? Lb.endMs : Math.min(Lb.endMs, Yb.startMs)
+         }))
+       }(bb);
+       return bb.map(((bb, Qb) => ({
+         ...bb,
+         endMs: Lb[Qb]
+       }))).filter((bb => bb.endMs > bb.startMs))
```

#### 47. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1235` → after: `L1514-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1514-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1514-L1525) · [Before (L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1235)

```diff
-       return !(ss.Jx(576, Cs, 0) < 0)
+       let Qb = 0,
+         Yb = bb.length - 1;
+       for (; Qb <= Yb;) {
+         const Vb = Qb + Yb >> 1,
+           Hb = bb[Vb];
+         if (Lb < Hb.startMs) Yb = Vb - 1;
+         else {
+           if (!(Lb >= Hb.endMs)) return Hb;
+           Qb = Vb + 1
+         }
+       }
+       return null
```

#### 48. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1238-L1245` → after: `L1528-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1528-L1529) · [Before (L1238-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1238-L1245)

```diff
-     function zk(ss, Cs, ts, ks, os, Es) {
-       const Ps = ss.Jx(577, Cs, 36 + Es.length);
-       if (Ps < 0) return !1;
-       const Os = ss.view;
-       Os.setUint8(Ps + 0, ts);
-       for (let zs = 0; zs < 16; zs++) Os.setUint8(Ps + 4 + 1 * zs, ks[zs]);
-       for (let zs = 0; zs < 16; zs++) Os.setUint8(Ps + 20 + 1 * zs, os[zs]);
-       return qt(Os).set(Es, Os.byteOffset + Ps + 36), !0
+     function rQ(bb, Lb) {
+       return (Lb - bb.startMs) / 1e3
```

#### 49. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1248-L1252` → after: `L1532-L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1532-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1532-L1533) · [Before (L1248-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1248-L1252)

```diff
-     function hk(ss, Cs, ts, ks) {
-       const os = ss.Jx(578, Cs, 4 + ks.length);
-       if (os < 0) return !1;
-       const Es = ss.view;
-       return Es.setUint8(os + 0, ts), qt(Es).set(ks, Es.byteOffset + os + 4), !0
+     function fQ(bb) {
+       return Math.max(.4, .1 * bb)
```

#### 50. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1255-L1259` → after: `L1536-L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1536-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1536-L1537) · [Before (L1255-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1255-L1259)

```diff
-     function pk(ss, Cs, ts, ks, os, Es, Ps, Os) {
-       const zs = ss.Jx(579, Cs, 36);
-       if (zs < 0) return !1;
-       const hs = ss.view;
-       return hs.setFloat64(zs + 0, ts, !0), hs.setFloat64(zs + 8, ks, !0), hs.setFloat64(zs + 16, os, !0), hs.setFloat64(zs + 24, Es, !0), hs.setUint16(zs + 32, Ps, !0), hs.setUint8(zs + 34, Os), !0
+     function mQ(bb) {
+       return Math.max(.0625, Math.min(16, bb))
```

#### 51. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1262-L1263` → after: `L1540-L1560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1540-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1540-L1560) · [Before (L1262-L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1262-L1263)

```diff
-       constructor(ss, Cs) {
-         this.core = ss, this.afterCall = Cs
+       constructor(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
+         this.still = Lb, this.clock = Qb, this.frameDurationS = Yb, this.wallNowMs = Vb, this.onLoadFailed = Sb, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
+         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new YQ, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = HQ(bb), this.segmentUrls = new dL(Hb), this.segmentUrls.reset(this.segments), this … [truncated]
+           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
+         })), this.element.appendChild(this.stillImage)
+       }
+       get visible() {
+         return null !== this.shown || this.stillShown
+       }
+       getVideoSizeAt(bb) {
+         var Lb, Qb;
+ ... (5 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1265-L1267` → after: `L1562-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1562-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1562-L1564) · [Before (L1265-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1265-L1267)

```diff
-       canModify(ss, Cs, ts) {
-         const ks = this.core.FOs(ss, Cs, ts);
-         return this.afterCall(), ks
+       failedAt(bb) {
+         const Lb = SQ(this.segments, bb);
+         return null !== Lb && this.failed.has(Lb.sequence)
```

#### 53. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1269-L1271` → after: `L1566-L1568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1566-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1566-L1568) · [Before (L1269-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1269-L1271)

```diff
-       terrainBlocked(ss, Cs, ts, ks, os) {
-         const Es = this.core.Nzs(ss, Cs, ts, ks, os);
-         return this.afterCall(), Es
+       replaceSegments(bb, Lb) {
+         for (const Qb of this.slots.values()) this.release(Qb);
+         this.slots.clear(), this.failed.clear(), this.segments = HQ(bb), this.segmentUrls.reset(this.segments), this.still = Lb
```

#### 54. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1273-L1275` → after: `L1570-L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1570-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1570-L1590) · [Before (L1273-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1273-L1275)

```diff
-       OM(ss, Cs, ts, ks) {
-         const os = this.core.Zq(ss, Cs, ts, ks);
-         return this.afterCall(), os
+       update(bb) {
+         var Lb, Qb;
+         this.segmentUrls.update(this.segments, bb, this.clock.speed);
+         const Yb = SQ(this.segments, bb),
+           Vb = function(bb, Lb) {
+             const Qb = bb.find((bb => bb.startMs > Lb));
+             return void 0 === Qb ? null : Qb.startMs - Lb <= ("parts" in Qb ? 15e3 : 8e3) ? Qb : null
+           }(this.segments, bb);
+         this.evictExcept([Yb, Vb, null !== (Lb = null === (Qb = this.shown) || void 0 === Qb ? void 0 : Qb.segment) && void 0 !== Lb ? Lb : null]), null !== Vb && this.getSlot(Vb), this.showStill(null === Yb ? function(bb, Lb, Qb) {
+           if (null === Lb) return null;
+           const Yb = bb.at(-1);
+           return void 0 === Yb ? Qb >= Lb.atMs - 1e4 ? Lb : null : Qb >= Yb.endMs && Math.abs(Lb.atMs - Yb.endMs) <= 1e4 ? Lb : null
+         }(this.segments, this.still, bb) : null);
+         const Hb = null === Yb ? null : this.getSlot(Yb);
+         if (null !== Hb) {
+           this.sync(Hb, rQ(Hb.segment, bb)), Hb.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !Hb.video.seeking && this.show(Hb);
+ ... (5 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1277-L1279` → after: `L1592-L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1592-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1592-L1606) · [Before (L1277-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1277-L1279)

```diff
-       blockData(ss, Cs, ts) {
-         const ks = this.core.VOs(ss, Cs, ts);
-         return this.afterCall(), ks
+       getSyncStats() {
+         const {
+           frames: bb,
+           sumAbsDriftMs: Lb,
+           maxAbsDriftMs: Qb,
+           withinOneFrame: Yb,
+           seeks: Vb
+         } = this.stats;
+         return {
+           frames: bb,
+           meanAbsDriftMs: 0 === bb ? 0 : Lb / bb,
+           maxAbsDriftMs: Qb,
+           withinOneFrame: 0 === bb ? 1 : Yb / bb,
+           seeks: Vb
+         }
```

#### 56. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1281-L1283` → after: `L1608-L1615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1608-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1608-L1615) · [Before (L1281-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1281-L1283)

```diff
-       cameraSweep(ss, Cs, ts, ks, os, Es, Ps) {
-         const Os = this.core.aOs(ss, Cs, ts, ks, os, Es, Ps);
-         return this.afterCall(), Os
+       resetSyncStats() {
+         this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
+         }
```

#### 57. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1285-L1287` → after: `L1617-L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1617-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1617-L1618) · [Before (L1285-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1285-L1287)

```diff
-       hasServerTarget(ss) {
-         const Cs = this.core.mOs(ss);
-         return this.afterCall(), Cs
+       noteClockJump() {
+         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
```

#### 58. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1289-L1291` → after: `L1620-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1620-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1620-L1622) · [Before (L1289-L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1289-L1291)

```diff
-       entityInteractable(ss) {
-         const Cs = this.core.QOs(ss);
-         return this.afterCall(), Cs
+       destroy() {
+         for (const bb of this.slots.values()) this.release(bb);
+         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
```

#### 59. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1293-L1295` → after: `L1624-L1674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1624-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1624-L1674) · [Before (L1293-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1293-L1295)

```diff
-       entityCrouching(ss) {
-         const Cs = this.core.iOs(ss);
-         return this.afterCall(), Cs
+       sync(bb, Lb) {
+         const {
+           video: Qb
+         } = bb;
+         if (Qb.seeking) return;
+         const {
+           playing: Yb,
+           speed: Vb
+         } = this.clock, Hb = Yb && Vb < 16, Sb = function(bb) {
+           let {
+             targetS: Lb,
+             currentS: Qb,
+             playing: Yb,
+             speed: Vb,
+             frameDurationS: Hb
+           } = bb;
+ ... (35 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1297-L1299` → after: `L1676-L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1676-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1676-L1701) · [Before (L1297-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1297-L1299)

```diff
-       entityDrawn(ss) {
-         const Cs = this.core.rOs(ss);
-         return this.afterCall(), Cs
+       getSlot(bb) {
+         const Lb = this.slots.get(bb.sequence);
+         if (void 0 !== Lb) return Lb;
+         const Qb = "parts" in bb ? this.blobs.get(bb.sequence, bb.parts) : null,
+           Yb = null === Qb ? this.segmentUrls.get(bb.sequence) : null;
+         if ("pending" === Yb) return null;
+         if ("failed" === Yb) return this.failed.has(bb.sequence) || (console.error(`Replay video segment ${bb.sequence} has no URLs to load.`), this.markFailed(bb)), null;
+         const Vb = document.createElement("video");
+         Vb.className = "brv-video", Vb.muted = !0, Vb.playsInline = !0, Vb.preload = "auto", Vb.disablePictureInPicture = !0;
+         const Hb = {
+           segment: bb,
+           video: Vb,
+           seekStartedWallMs: null,
+           objectUrl: null,
+           abort: new AbortController
+         };
+ ... (10 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1301-L1303` → after: `L1703-L1708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1703-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1703-L1708) · [Before (L1301-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1301-L1303)

```diff
-       predictServerPosition(ss, Cs, ts, ks) {
-         const os = this.core.Hzs(ss, Cs, ts, ks);
-         return this.afterCall(), os
+       loadParts(bb, Lb) {
+         this.blobs.load(bb.segment.sequence, Lb, bb.abort.signal).then((Lb => {
+           if (this.slots.get(bb.segment.sequence) === bb) return null === Lb ? (console.error(`Replay video segment ${bb.segment.sequence} has no playable parts.`), void this.markFailed(bb.segment)) : void this.playBlob(bb, Lb)
+         }), (Lb => {
+           this.slots.get(bb.segment.sequence) === bb && (console.error(`Replay video segment ${bb.segment.sequence} failed to load.`, Lb), this.markFailed(bb.segment))
+         }))
```

#### 62. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1305-L1307` → after: `L1710-L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1710-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1710-L1711) · [Before (L1305-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1305-L1307)

```diff
-       setOtherEntitySetting(ss, Cs, ts) {
-         const ks = this.core.Uzs(ss, Cs, ts);
-         return this.afterCall(), ks
+       playBlob(bb, Lb) {
+         bb.objectUrl = URL.createObjectURL(Lb), bb.video.src = bb.objectUrl
```

#### 63. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1309-L1311` → after: `L1713-L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1713-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1713-L1714) · [Before (L1309-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1309-L1311)

```diff
-       entityInfoBatch(ss) {
-         const Cs = this.core.ZOs(ss);
-         return this.afterCall(), Cs
+       markFailed(bb) {
+         this.failed.add(bb.sequence), this.onLoadFailed()
```

#### 64. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1313-L1315` → after: `L1716-L1720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1716-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1716-L1720) · [Before (L1313-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1313-L1315)

```diff
-       entityName(ss) {
-         const Cs = this.core.JOs(ss);
-         return this.afterCall(), Cs
+       showStill(bb) {
+         const Lb = null !== bb && bb.url !== this.failedStillUrl ? bb : null;
+         null !== Lb && this.stillImage.getAttribute("src") !== Lb.url && (this.stillImage.src = Lb.url);
+         const Qb = null !== Lb && this.stillImage.complete && this.stillImage.naturalWidth > 0;
+         Qb !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", Qb), this.stillShown = Qb)
```

#### 65. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1317-L1319` → after: `L1722-L1724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1722-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1722-L1724) · [Before (L1317-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1317-L1319)

```diff
-       hasEffect(ss, Cs) {
-         const ts = this.core.NOs(ss, Cs);
-         return this.afterCall(), ts
+       show(bb) {
+         var Lb;
+         this.shown !== bb && (null === (Lb = this.shown) || void 0 === Lb || Lb.video.classList.remove("brv-video-shown"), null === bb || void 0 === bb || bb.video.classList.add("brv-video-shown"), this.shown = bb)
```

#### 66. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1321-L1323` → after: `L1726-L1795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1726-L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1726-L1795) · [Before (L1321-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1321-L1323)

```diff
-       scratchPtr() {
-         const ss = this.core.Fzs();
-         return this.afterCall(), ss
+       evictExcept(bb) {
+         for (const [Lb, Qb] of this.slots) bb.includes(Qb.segment) || (this.release(Qb), this.slots.delete(Lb))
+       }
+       release(bb) {
+         this.shown === bb && (this.shown = null), bb.abort.abort(), bb.video.pause(), bb.video.removeAttribute("src"), bb.video.load(), bb.video.remove(), null !== bb.objectUrl && URL.revokeObjectURL(bb.objectUrl)
+       }
+       watchFrames(bb) {
+         const {
+           video: Lb
+         } = bb;
+         if ("function" !== typeof Lb.requestVideoFrameCallback) return;
+         const Qb = (Yb, Vb) => {
+           if (!this.slots.has(bb.segment.sequence)) return;
+           const Hb = Lb.ownerDocument.defaultView,
+             Sb = null === Hb ? 0 : Hb.performance.timeOrigin - performance.timeOrigin,
+             rb = rQ(bb.segment, this.clock.timeAtWall(Vb.expectedDisplayTime + Sb)),
+ ... (54 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1325-L1327` → after: `L1797-L1798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1797-L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1797-L1798) · [Before (L1325-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1325-L1327)

```diff
-       invSwap(ss, Cs) {
-         const ts = this.core.Ezs(ss, Cs);
-         return this.afterCall(), ts
+       get markers() {
+         return this.annotations.markers
```

#### 68. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1329-L1331` → after: `L1800-L1801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1800-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1800-L1801) · [Before (L1329-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1329-L1331)

```diff
-       invMove(ss, Cs, ts) {
-         const ks = this.core.Czs(ss, Cs, ts);
-         return this.afterCall(), ks
+       get inactiveRanges() {
+         return this.annotations.inactiveRanges
```

#### 69. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1333-L1335` → after: `L1803-L1804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1803-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1803-L1804) · [Before (L1333-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1333-L1335)

```diff
-       invQuickMove(ss, Cs, ts, ks) {
-         const os = this.core.kzs(ss, Cs, ts, ks);
-         return this.afterCall(), os
+       get videoGaps() {
+         return this.annotations.videoGaps
```

#### 70. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1337-L1339` → after: `L1806-L1807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1806-L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1806-L1807) · [Before (L1337-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1337-L1339)

```diff
-       invRemove(ss, Cs, ts) {
-         const ks = this.core.ozs(ss, Cs, ts);
-         return this.afterCall(), ks
+       get frames() {
+         return this.annotations.frames
```

#### 71. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1341-L1343` → after: `L1809-L1810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1809-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1809-L1810) · [Before (L1341-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1341-L1343)

```diff
-       invEnchant(ss, Cs, ts, ks, os) {
-         const Es = this.core.szs(ss, Cs, ts, ks, os);
-         return this.afterCall(), Es
+       get input() {
+         return this.annotations.input
```

#### 72. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1345-L1347` → after: `L1812-L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1812-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1812-L1815) · [Before (L1345-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1345-L1347)

```diff
-       craft(ss, Cs, ts) {
-         const ks = this.core.craft(ss, Cs, ts);
-         return this.afterCall(), ks
+       subscribe(bb) {
+         return this.listeners.add(bb), bb(this.getState()), () => {
+           this.listeners.delete(bb)
+         }
```

#### 73. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1349-L1351` → after: `L1817-L1828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1817-L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1817-L1828) · [Before (L1349-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1349-L1351)

```diff
-       salvage(ss, Cs, ts) {
-         const ks = this.core.salvage(ss, Cs, ts);
-         return this.afterCall(), ks
+       getState() {
+         const bb = this.clock.timeMs();
+         return {
+           positionMs: this.timeline.toPosition(bb),
+           durationMs: this.timeline.durationMs,
+           playing: this.clock.playing,
+           speed: this.clock.speed,
+           skipInactive: this.skipInactive,
+           ended: this.ended,
+           notice: this.getNotice(bb),
+           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
+         }
```

#### 74. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1353-L1355` → after: `L1830-L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1830-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1830-L1831) · [Before (L1353-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1353-L1355)

```diff
-       selectSlot(ss) {
-         const Cs = this.core.Bzs(ss);
-         return this.afterCall(), Cs
+       getPositionMs() {
+         return this.timeline.toPosition(this.clock.timeMs())
```

#### 75. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1357-L1359` → after: `L1833-L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1833-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1833-L1834) · [Before (L1357-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1357-L1359)

```diff
-       closeChest() {
-         const ss = this.core.BOs();
-         return this.afterCall(), ss
+       getSyncStats() {
+         return this.videoLayer.getSyncStats()
```

#### 76. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1361-L1363` → after: `L1836-L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1836-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1836-L1837) · [Before (L1361-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1361-L1363)

```diff
-       itemAttributesBatch(ss) {
-         const Cs = this.core.Pzs(ss);
-         return this.afterCall(), Cs
+       resetSyncStats() {
+         this.videoLayer.resetSyncStats()
```

#### 77. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1365-L1367` → after: `L1839-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1839-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1839-L1840) · [Before (L1365-L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1365-L1367)

```diff
-       itemNames() {
-         const ss = this.core.sZ();
-         return this.afterCall(), ss
+       play() {
+         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
```

#### 78. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1369-L1371` → after: `L1842-L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1842-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1842-L1843) · [Before (L1369-L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1369-L1371)

```diff
-       blockProps() {
-         const ss = this.core.GOs();
-         return this.afterCall(), ss
+       pause() {
+         this.clock.pause(), this.syncDom(), this.emit()
```

#### 79. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1373-L1375` → after: `L1845-L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1845-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1845-L1846) · [Before (L1373-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1373-L1375)

```diff
-       itemProps() {
-         const ss = this.core.Ozs();
-         return this.afterCall(), ss
+       togglePlay() {
+         this.clock.playing ? this.pause() : this.play()
```

#### 80. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1377-L1379` → after: `L1848-L1849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1848-L1849) · [Before (L1377-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1377-L1379)

```diff
-       salvageRecipe(ss) {
-         const Cs = this.core.azs(ss);
-         return this.afterCall(), Cs
+       seekToPosition(bb) {
+         this.seekToTime(this.timeline.toTime(bb))
```

#### 81. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1381-L1383` → after: `L1851-L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1851-L1852) · [Before (L1381-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1381-L1383)

```diff
-       craftingView(ss, Cs, ts) {
-         const ks = this.core.ROs(ss, Cs, ts);
-         return this.afterCall(), ks
+       seekBy(bb) {
+         this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + bb)
```

#### 82. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1385-L1387` → after: `L1854-L1855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1854-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1854-L1855) · [Before (L1385-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1385-L1387)

```diff
-       directorView() {
-         const ss = this.core.yOs();
-         return this.afterCall(), ss
+       stepFrame(bb) {
+         this.clock.pause(), this.seekBy(bb * FQ * 1e3)
```

#### 83. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1389-L1391` → after: `L1857-L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1857-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1857-L1859) · [Before (L1389-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1389-L1391)

```diff
-       directorDefaultPose() {
-         const ss = this.core.LOs();
-         return this.afterCall(), ss
+       setSpeed(bb) {
+         var Lb;
+         this.clock.setSpeed(bb), null === (Lb = this.domLayer) || void 0 === Lb || Lb.setSpeed(bb), this.emit()
```

#### 84. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1393-L1395` → after: `L1861-L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1861-L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1861-L1862) · [Before (L1393-L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1393-L1395)

```diff
-       directorEntity(ss) {
-         const Cs = this.core.gOs(ss);
-         return this.afterCall(), Cs
+       setSkipInactive(bb) {
+         this.skipInactive = bb, this.emit()
```

#### 85. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1397-L1399` → after: `L1864-L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1864-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1864-L1867) · [Before (L1397-L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1397-L1399)

```diff
-       directorPose(ss, Cs, ts, ks, os, Es) {
-         const Ps = this.core.UOs(ss, Cs, ts, ks, os, Es);
-         return this.afterCall(), Ps
+       goToChapter(bb) {
+         const Lb = this.clock.timeMs(),
+           Qb = 1 === bb ? this.chapters.find((bb => bb.startMs > Lb + 500)) : this.chapters.findLast((bb => bb.startMs < Lb - 2e3));
+         void 0 !== Qb && this.seekToTime(Qb.startMs)
```

#### 86. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1401-L1403` → after: `L1869-L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1869-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1869-L1871) · [Before (L1401-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1401-L1403)

```diff
-       passTimings(ss) {
-         const Cs = this.core.xzs(ss);
-         return this.afterCall(), Cs
+       destroy() {
+         var bb;
+         cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (bb = this.domLayer) || void 0 === bb || bb.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
```

#### 87. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L1405-L1407` → after: `L1873-L2612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L1873-L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/333.js#L1873-L2612) · [Before (L1405-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/333.js#L1405-L1407)

```diff
-       drawCensus() {
-         const ss = this.core.WOs();
-         return this.afterCall(), ss
+       getNotice(bb) {
+         return this.annotations.isHiddenAt(bb) ? "tabHidden" : this.videoLayer.failedAt(bb) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(bb) ? "videoGap" : null : "nothingToShow"
+       }
+       applySkips() {
+         var bb;
+         if (!this.clock.playing) return;
+         const Lb = this.clock.timeMs(),
+           Qb = this.timeline.nextPlayableTime(Lb);
+         if (null === Qb) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
+         const Yb = this.skipInactive ? this.annotations.inactiveRanges.find((bb => Qb >= bb.startMs && Qb < bb.endMs - 500)) : void 0,
+           Vb = null !== (bb = null === Yb || void 0 === Yb ? void 0 : Yb.endMs) && void 0 !== bb ? bb : Qb;
+         Vb !== Lb && this.seekToTime(Vb)
+       }
+       seekToTime(bb) {
+         this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, bb))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
+       }
+ ... (724 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/334.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/334.js` (111 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069)

#### 1. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L4)

```diff
-   44172: (ss, Cs, ts) => {
+   44687: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L6-L8` → after: `L7-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L7-L10) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L6-L8)

```diff
-       b: () => zs,
-       e: () => Os,
-       i: () => Ps
+       c: () => eS,
+       f: () => KS,
+       i: () => pS,
+       m: () => rf
```

#### 3. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10-L12` → after: `L12-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L12-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L12-L40) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L10-L12)

```diff
-     var ks = ts(44181),
-       os = ts(6656),
-       Es = ts(44188);
+     var Yb, Vb = Object.defineProperty,
+       Hb = (bb, Lb, Qb) => ((bb, Lb, Qb) => Lb in bb ? Vb(bb, Lb, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Qb
+       }) : bb[Lb] = Qb)(bb, "symbol" !== typeof Lb ? Lb + "" : Lb, Qb),
+       Sb = Object.defineProperty,
+       rb = (bb, Lb, Qb) => ((bb, Lb, Qb) => Lb in bb ? Sb(bb, Lb, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Qb
+       }) : bb[Lb] = Qb)(bb, "symbol" !== typeof Lb ? Lb + "" : Lb, Qb),
+       fb = (bb => (bb[bb.Document = 0] = "Document", bb[bb.DocumentType = 1] = "DocumentType", bb[bb.Element = 2] = "Element", bb[bb.Text = 3] = "Text", bb[bb.CDATA = 4] = "CDATA", bb[bb.Comment = 5] = "Comment", bb))(fb || {});
+     const mb = {
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L15` → after: `L43-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L43-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L43-L68) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L15)

```diff
-       return ss.payloadKind === os.wc.Msgpack ? (0, ks.b)(ss.payload) : void 0
+       if (Fb[bb]) return Fb[bb];
+       const Lb = globalThis[bb],
+         Qb = Lb.prototype,
+         Yb = bb in mb ? mb[bb] : void 0,
+         Vb = Boolean(Yb && Yb.every((bb => {
+           var Lb, Yb;
+           return Boolean(null == (Yb = null == (Lb = Object.getOwnPropertyDescriptor(Qb, bb)) ? void 0 : Lb.get) ? void 0 : Yb.toString().includes("[native code]"))
+         }))),
+         Hb = bb in Ab ? Ab[bb] : void 0,
+         Sb = Boolean(Hb && Hb.every((bb => {
+           var Lb;
+           return "function" === typeof Qb[bb] && (null == (Lb = Qb[bb]) ? void 0 : Lb.toString().includes("[native code]"))
+         })));
+       if (Vb && Sb && !globalThis.Zone) return Fb[bb] = Lb.prototype, Lb.prototype;
+       try {
+         const Yb = document.createElement("iframe");
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L18-L19` → after: `L72-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L72-L78) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L18-L19)

```diff
-     function Os(ss, Cs) {
-       if (Cs.payloadKind === os.wc.Bytes || Cs.payloadKind === os.wc.MsgpackBin) return (0, Es.c)(ss, Cs.payload)
+     function Tb(bb, Lb, Qb) {
+       var Yb, Vb;
+       const Hb = null == (Yb = Gb[bb]) ? void 0 : Yb[Qb];
+       if (Hb) return Hb.call(Lb);
+       const Sb = Xb(bb),
+         rb = null == (Vb = Object.getOwnPropertyDescriptor(Sb, Qb)) ? void 0 : Vb.get;
+       return rb ? ((Gb[bb] || (Gb[bb] = {}))[Qb] = rb, rb.call(Lb)) : Lb[Qb]
```

#### 6. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L22-L23` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L82-L86) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L22-L23)

```diff
-     function zs(ss) {
-       return null !== ss && "object" === typeof ss
+     function ib(bb, Lb, Qb) {
+       const Yb = `${bb}.${String(Qb)}`;
+       if (kb[Yb]) return kb[Yb].bind(Lb);
+       const Vb = Xb(bb)[Qb];
+       return "function" !== typeof Vb ? Lb[Qb] : (kb[Yb] = Vb, Vb.bind(Lb))
```

#### 7. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L25-L45` → after: `L88-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L88-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L88-L158) · [Before (L25-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L25-L45)

```diff
-   },
-   44191: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => xs,
-       f: () => Ds,
-       g: () => qs,
-       j: () => ps,
-       l: () => Ts
-     });
-     var ks = ts(6656),
-       os = ts(39123);
-     const Es = new Map,
-       Ps = new Set,
-       Os = new Set;
-     let zs = 0,
-       hs = 0;
- ... (5 more removed lines; see GitHub link above)
+     let ab = Date.now;
+     /[1-9][0-9]{12}/.test(Date.now().toString()) || (ab = () => (new Date).getTime());
+     const lb = {
+       ownerDocument: function(bb) {
+         return Tb("Node", bb, "ownerDocument")
+       },
+       childNodes: function(bb) {
+         return Tb("Node", bb, "childNodes")
+       },
+       parentNode: function(bb) {
+         return Tb("Node", bb, "parentNode")
+       },
+       parentElement: function(bb) {
+         return Tb("Node", bb, "parentElement")
+       },
+       textContent: function(bb) {
+ ... (55 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L47` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L160) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L47)

```diff
-     }
+     };
```

#### 9. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L49-L50` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L162-L163) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L49-L50)

```diff
-     function xs() {
-       return 0 !== zs
+     function Nb(bb) {
+       return bb.nodeType === bb.ELEMENT_NODE
```

#### 10. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L54-L56` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L167-L168) · [Before (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L54-L56)

```diff
-       return Ps.add(ss), () => {
-         Ps.delete(ss)
-       }
+       const Lb = bb && "host" in bb && "mode" in bb && lb.host(bb) || null;
+       return Boolean(Lb && "shadowRoot" in Lb && lb.shadowRoot(Lb) === bb)
```

#### 11. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L60-L62` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L172) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L60-L62)

```diff
-       return Os.add(ss), () => {
-         Os.delete(ss)
-       }
+       return "[object ShadowRoot]" === Object.prototype.toString.call(bb)
```

#### 12. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L67-L69` → after: `L176-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L176-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L176-L182) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L67-L69)

```diff
-       let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ps;
-       for (const ks of Cs) try {
-         ks()
+       try {
+         const Qb = bb.rules || bb.cssRules;
+         if (!Qb) return null;
+         let Yb = bb.href;
+         !Yb && bb.ownerNode && (Yb = bb.ownerNode.baseURI);
+         const Vb = Array.from(Qb, (bb => Pb(bb, Yb))).join("");
+         return (Lb = Vb).includes(" background-clip: text;") && !Lb.includes(" -webkit-background-clip: text;") && (Lb = Lb.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), Lb
```

#### 13. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L71-L90` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L184) · [Before (L71-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L71-L90)

```diff
-         ss ? (0, os.n)(ts, fs) : console.error(fs, ts)
-       }
-     }
-     const Ts = {
-       fire: function(ss) {
-         if ("connection" === ss.type) {
-           const Cs = ss.phase === ks.J.Activated && ss.conn !== zs && ss.conn > hs,
-             ts = (ss.phase === ks.J.Left || ss.phase === ks.J.Closed) && ss.conn === zs;
-           return void(Cs || ts ? (zs = Cs ? ss.conn : 0, Hs(!0)) : ss.phase === ks.J.Resumed && 0 !== zs && ss.conn > hs && (zs = ss.conn, Hs(!0, Os)))
-         }
-         const Cs = Es.get(ss.zx);
-         if (Cs && ss.conn === zs && 0 !== zs)
-           for (const ks of Cs) try {
-             ks(ss)
-           } catch (ts) {
-             (0, os.n)(ts, fs)
- ... (4 more removed lines; see GitHub link above)
+         return null
```

#### 14. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L101-L182` → after: `L189-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L189-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L189-L204) · [Before (L101-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L101-L182)

```diff
-     function os(ss) {
-       const Cs = new Es(ss),
-         ts = Cs.value();
-       if (Cs.at !== ss.length) throw new Error(`msgpack: ${ss.length-Cs.at} bytes after the value`);
-       return ts
-     }
-     class Es {
-       constructor(ss) {
-         this.bytes = ss, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(ss.buffer, ss.byteOffset, ss.byteLength)
-       }
-       value() {
-         const ss = this.u8();
-         if (ss <= 127) return ss;
-         if (ss >= 224) return ss - 256;
-         if (ss >= 128 && ss <= 143) return this.map(15 & ss);
-         if (ss >= 144 && ss <= 159) return this.array(15 & ss);
- ... (66 more removed lines; see GitHub link above)
+     function Pb(bb, Lb) {
+       if (function(bb) {
+           return "styleSheet" in bb
+         }(bb)) {
+         let Lb;
+         try {
+           Lb = zb(bb.styleSheet) || function(bb) {
+             const {
+               cssText: Lb
+             } = bb;
+             if (Lb.split('"').length < 3) return Lb;
+             const Qb = ["@import", `url(${JSON.stringify(bb.href)})`];
+             return "" === bb.layerName ? Qb.push("layer") : bb.layerName && Qb.push(`layer(${bb.layerName})`), bb.supportsText && Qb.push(`supports(${bb.supportsText})`), bb.media.length && Qb.push(bb.media.mediaText), Qb.join(" ") + ";"
+           }(bb)
+         } catch (Qb) {
+           Lb = bb.cssText
```

#### 15. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L185-L188` → after: `L216-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L216-L219) · [Before (L185-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L185-L188)

```diff
-       take(ss) {
-         const Cs = this.at;
-         if (Cs + ss > this.bytes.length) throw new Error(`msgpack: ${ss} bytes past the end at ${Cs}`);
-         return this.at = Cs + ss, Cs
+     }
+     class gb {
+       constructor() {
+         rb(this, "idNodeMap", new Map), rb(this, "nodeMetaMap", new WeakMap)
```

#### 16. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L190-L191` → after: `L221-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L221-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L221-L224) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L190-L191)

```diff
-       u8() {
-         return this.view.getUint8(this.take(1))
+       getId(bb) {
+         var Lb;
+         if (!bb) return -1;
+         return (null == (Lb = this.getMeta(bb)) ? void 0 : Lb.id) ?? -1
```

#### 17. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L193-L194` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L226-L227) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L193-L194)

```diff
-       u16() {
-         return this.view.getUint16(this.take(2), !1)
+       RSb(bb) {
+         return this.idNodeMap.get(bb) || null
```

#### 18. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L196-L197` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L229-L230) · [Before (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L196-L197)

```diff
-       u32() {
-         return this.view.getUint32(this.take(4), !1)
+       getIds() {
+         return Array.from(this.idNodeMap.keys())
```

#### 19. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L199-L201` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L232-L233) · [Before (L199-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L199-L201)

```diff
-       int64(ss) {
-         const Cs = this.take(8);
-         return ss ? this.view.getBigInt64(Cs, !1) : this.view.getBigUint64(Cs, !1)
+       getMeta(bb) {
+         return this.nodeMetaMap.get(bb) || null
```

#### 20. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L203-L215` → after: `L235-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L235-L237) · [Before (L203-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L203-L215)

```diff
-       str(ss) {
-         const Cs = this.take(ss),
-           ts = this.bytes;
-         if (ss < 16) {
-           let os = "";
-           for (let Es = Cs; Es < Cs + ss; Es++) {
-             const Ps = ts[Es];
-             if (Ps >= 128) return ks.decode(ts.subarray(Cs, Cs + ss));
-             os += String.fromCharCode(Ps)
-           }
-           return os
-         }
-         return ks.decode(ts.subarray(Cs, Cs + ss))
+       removeNodeFromMap(bb) {
+         const Lb = this.getId(bb);
+         this.idNodeMap.delete(Lb), bb.childNodes && bb.childNodes.forEach((bb => this.removeNodeFromMap(bb)))
```

#### 21. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L217-L219` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L239-L240) · [Before (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L217-L219)

```diff
-       bin(ss) {
-         const Cs = this.take(ss);
-         return this.bytes.subarray(Cs, Cs + ss)
+       has(bb) {
+         return this.idNodeMap.has(bb)
```

#### 22. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L221-L222` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L242-L243) · [Before (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L221-L222)

```diff
-       enter() {
-         if (++this.depth > 512) throw new Error("msgpack: nested too deep")
+       hasNode(bb) {
+         return this.nodeMetaMap.has(bb)
```

#### 23. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L224-L228` → after: `L245-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L245-L247) · [Before (L224-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L224-L228)

```diff
-       array(ss) {
-         this.enter();
-         const Cs = [];
-         for (let ts = 0; ts < ss; ts++) Cs.push(this.value());
-         return this.depth--, Cs
+       add(bb, Lb) {
+         const Qb = Lb.id;
+         this.idNodeMap.set(Qb, bb), this.nodeMetaMap.set(bb, Lb)
```

#### 24. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L230-L236` → after: `L249-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L249-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L249-L253) · [Before (L230-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L230-L236)

```diff
-       map(ss) {
-         this.enter();
-         const Cs = {};
-         for (let ts = 0; ts < ss; ts++) {
-           const ss = this.value(),
-             ts = this.value();
-           Cs["__proto__" === ss ? "__proto_" : String(ss)] = ts
+       replace(bb, Lb) {
+         const Qb = this.RSb(bb);
+         if (Qb) {
+           const bb = this.nodeMetaMap.get(Qb);
+           bb && this.nodeMetaMap.set(Lb, bb)
```

#### 25. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L238` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L255) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L238)

```diff
-         return this.depth--, Cs
+         this.idNodeMap.set(bb, Lb)
```

#### 26. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L240-L260` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L257-L258) · [Before (L240-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L240-L260)

```diff
-       ext(ss) {
-         const Cs = this.view.getInt8(this.take(1)),
-           ts = this.take(ss);
-         if (0 !== Cs) {
-           if (-1 === Cs) {
-             if (1 === ss) return new Date(NaN);
-             if (4 === ss) return new Date(1e3 * this.view.getUint32(ts, !1));
-             if (8 === ss) {
-               const ss = this.view.getUint32(ts, !1),
-                 Cs = ss >>> 2,
-                 ks = 4294967296 * (3 & ss) + this.view.getUint32(ts + 4, !1);
-               return new Date(1e3 * ks + Cs / 1e6)
-             }
-             if (12 === ss) {
-               const ss = this.view.getUint32(ts, !1),
-                 Cs = 4294967296 * this.view.getInt32(ts + 4, !1) + this.view.getUint32(ts + 8, !1);
- ... (5 more removed lines; see GitHub link above)
+       reset() {
+         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
```

#### 27. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L263-L266` → after: `L261-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L261-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L261-L264) · [Before (L263-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L263-L266)

```diff
-     const Ps = new TextEncoder,
-       Os = -(2n ** 63n),
-       zs = 2n ** 63n - 1n,
-       hs = 2n ** 64n - 1n;
+ 
+     function Jb() {
+       return new gb
+     }
```

#### 28. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L269-L270` → after: `L267-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L267-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L267-L276) · [Before (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L269-L270)

```diff
-       const Cs = new xs;
-       return Cs.value(ss, 0), Cs.bytes()
+       let {
+         element: Lb,
+         maskInputOptions: Qb,
+         tagName: Yb,
+         type: Vb,
+         value: Hb,
+         maskInputFn: Sb
+       } = bb, rb = Hb || "";
+       const fb = Vb && Kb(Vb);
+       return (Qb[Yb.toLowerCase()] || fb && Qb[fb]) && (rb = Sb ? Sb(rb, Lb) : "*".repeat(rb.length)), rb
```

#### 29. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L272-L304` → after: `L278-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L278-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L278-L373) · [Before (L272-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L272-L304)

```diff
-     class xs {
-       constructor() {
-         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
-       }
-       bytes() {
-         return this.buf.subarray(0, this.at)
-       }
-       value(ss, Cs) {
-         if (Cs > 512) throw new Error("msgpack: nested too deep");
-         switch (typeof ss) {
-           case "undefined":
-             return this.u8(212), this.u8(0), void this.u8(0);
-           case "boolean":
-             return void this.u8(ss ? 195 : 194);
-           case "number":
-             return void this.number(ss);
- ... (17 more removed lines; see GitHub link above)
+ 
+     function Kb(bb) {
+       return bb.toLowerCase()
+     }
+     const pb = "__rrweb_original__";
+ 
+     function Mb(bb) {
+       const Lb = bb.type;
+       return bb.hasAttribute("data-rr-is-password") ? "password" : Lb ? Kb(Lb) : null
+     }
+ 
+     function ob(bb, Lb) {
+       let Qb;
+       try {
+         Qb = new URL(bb, Lb ?? window.location.href)
+       } catch (Vb) {
+ ... (80 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L311-L342` → after: `L377-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L377-L378) · [Before (L311-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L311-L342)

```diff
-       }
-       number(ss) {
-         Number.isInteger(ss) && ss >= -2147483648 && ss <= 4294967295 ? ss >= 0 ? ss < 128 ? this.u8(ss) : ss < 256 ? (this.u8(204), this.u8(ss)) : ss < 65536 ? (this.u8(205), this.u16(ss)) : (this.u8(206), this.u32(ss)) : ss >= -32 ? this.u8(ss + 256) : ss >= -128 ? (this.u8(208 … [truncated]
-       }
-       bigint(ss) {
-         const Cs = ss >= Os && ss <= zs;
-         if (!Cs && (ss < 0n || ss > hs)) throw new Error("msgpack: a BigInt past 64 bits");
-         this.u8(Cs ? 211 : 207), this.room(8), Cs ? this.view.setBigInt64(this.at, ss, !1) : this.view.setBigUint64(this.at, ss, !1), this.at += 8
-       }
-       string(ss) {
-         const Cs = Ps.encode(ss);
-         this.head(Cs.length, 217, 160, 218, 219), this.room(Cs.length), this.buf.set(Cs, this.at), this.at += Cs.length
-       }
-       head(ss, Cs, ts, ks, os) {
-         ts >= 0 && ss < (160 === ts ? 32 : 16) ? this.u8(ts | ss) : Cs !== ks && ss < 256 ? (this.u8(Cs), this.u8(ss)) : ss < 65536 ? (this.u8(ks), this.u16(ss)) : (this.u8(os), this.u32(ss))
-       }
- ... (16 more removed lines; see GitHub link above)
+         return Vb.push(bb), Vb
+       }(bb, Lb).join("/* rr_split */")
```

#### 31. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L344-L389` → after: `L380-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L380-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L380-L415) · [Before (L344-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L344-L389)

```diff
-   },
-   44188: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ps
-     });
-     var ks = ts(44166);
-     const os = new TextDecoder("utf-8", {
-       ignoreBOM: !0
-     });
-     class Es {
-       constructor(ss) {
-         this.buf = ss, this.at = 0, this.view = null
-       }
-       bool() {
-         return 0 !== this.u8()
-       }
- ... (30 more removed lines; see GitHub link above)
+     let cb = 1;
+     const yb = new RegExp("[^a-z0-9-_:]");
+ 
+     function Wb() {
+       return cb++
+     }
+     let Db, Ub;
+     const Zb = /^[^ \t\n\r\u000c]+/,
+       nb = /^[, \t\n\r\u000c]+/;
+     const vb = new WeakMap;
+ 
+     function Rb(bb, Lb) {
+       return Lb && "" !== Lb.trim() ? bL(bb, Lb) : Lb
+     }
+ 
+     function db(bb) {
+ ... (20 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L407-L418` → after: `L418-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L418-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L418-L440) · [Before (L407-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L407-L418)

```diff
-         for (let ts = this.long(); 0 !== ts; ts = this.long()) {
-           ts = this.block(ts);
-           for (let ks = 0; ks < ts; ks++) Cs.push(ss(this))
-         }
-         return Cs
-       }
-       map(ss) {
-         const Cs = {};
-         for (let ts = this.long(); 0 !== ts; ts = this.long()) {
-           ts = this.block(ts);
-           for (let ks = 0; ks < ts; ks++) {
-             Cs[this.str()] = ss(this)
+         for (; Yb(nb), !(Qb >= Lb.length);) {
+           let Hb = Yb(Zb);
+           if ("," === Hb.slice(-1)) Hb = Rb(bb, Hb.substring(0, Hb.length - 1)), Vb.push(Hb);
+           else {
+             let Yb = "";
+             Hb = Rb(bb, Hb);
+             let Sb = !1;
+             for (;;) {
+               const bb = Lb.charAt(Qb);
+               if ("" === bb) {
+                 Vb.push((Hb + Yb).trim());
+                 break
+               }
+               if (Sb) ")" === bb && (Sb = !1);
+               else {
+                 if ("," === bb) {
+ ... (7 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L421-L442` → after: `L443-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L443-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L443-L456) · [Before (L421-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L421-L442)

```diff
-         return Cs
-       }
-       end() {
-         if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
-       }
-       block(ss) {
-         let Cs = ss;
-         if (Cs < 0 && (Cs = -Cs, this.long()), Cs > this.buf.length - this.at) throw new RangeError(`avro: block of ${Cs} items in ${this.buf.length-this.at} bytes`);
-         return Cs
-       }
-       floats() {
-         return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
-       }
-       size() {
-         const ss = this.long();
-         if (ss < 0) throw new RangeError(`avro: length ${ss}`);
- ... (6 more removed lines; see GitHub link above)
+         return Vb.join(", ")
+       }(bb, Yb) : "style" === Qb ? Bb(Yb, bL(bb)) : "object" === Lb && "data" === Qb ? Rb(bb, Yb) : Yb : Yb
+     }
+ 
+     function QL(bb, Lb, Qb) {
+       return ["video", "audio"].includes(bb) && "autoplay" === Kb(Lb)
+     }
+ 
+     function YL(bb, Lb, Qb) {
+       if (!bb) return !1;
+       if (bb.nodeType !== bb.ELEMENT_NODE) return !!Qb && YL(lb.parentNode(bb), Lb, Qb);
+       for (let Yb = bb.classList.length; Yb--;) {
+         const Qb = bb.classList[Yb];
+         if (Lb.test(Qb)) return !0
```

#### 34. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L444-L447` → after: `L458-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L458-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L458-L467) · [Before (L444-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L444-L447)

```diff
-       take(ss) {
-         const Cs = this.at;
-         if (ss > this.buf.length - Cs) throw new RangeError("avro: truncated");
-         return this.at = Cs + ss, Cs
+       return !!Qb && YL(lb.parentNode(bb), Lb, Qb)
+     }
+ 
+     function VL(bb, Lb, Qb, Yb) {
+       let Vb;
+       if (Nb(bb)) {
+         if (Vb = bb, !lb.childNodes(Vb).length) return !1
+       } else {
+         if (null === lb.parentElement(bb)) return !1;
+         Vb = lb.parentElement(bb)
```

#### 35. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L452-L581` → after: `L484-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L484-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L484-L555) · [Before (L452-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L452-L581)

```diff
-       const ts = new Es(Cs),
-         os = (0, ks.db)(ss, ts);
-       return ts.end(), os
-     }
-   },
-   44166: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       A: () => Gs,
-       C: () => os,
-       G: () => Os,
-       H: () => qs,
-       I: () => ls,
-       K: () => vs,
-       M: () => us,
-       Q: () => ps,
-       R: () => xs,
- ... (114 more removed lines; see GitHub link above)
+       const {
+         doc: Qb,
+         mirror: Yb,
+         blockClass: Vb,
+         blockSelector: Hb,
+         needsMask: Sb,
+         inlineStylesheet: rb,
+         maskInputOptions: mb = {},
+         maskTextFn: Ab,
+         maskInputFn: Fb,
+         dataURLOptions: wb = {},
+         inlineImages: Xb,
+         recordCanvas: Gb,
+         keepIframeSrcFn: Tb,
+         newlyAddedElement: kb = !1,
+         cssCaptured: ib = !1
+ ... (56 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L583-L587` → after: `L557-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L557-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L557-L560) · [Before (L583-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L583-L587)

```diff
-           }(Cs);
-         case Ts:
-           return function(ss) {
-             return {
-               id: Ks(ss)
+             if ("link" === kb && Hb) {
+               const Lb = Array.from(Qb.styleSheets).find((Lb => Lb.href === bb.href));
+               let Yb = null;
+               Lb && (Yb = zb(Lb)), Yb && (delete ib.rel, delete ib.href, ib._cssText = Yb)
```

#### 37. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L589-L606` → after: `L562-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L562-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L562-L564) · [Before (L589-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L589-L606)

```diff
-           }(Cs);
-         case Ms:
-           return function(ss) {
-             return {
-               GE: ss.long(),
-               aE: ss.str(),
-               FE: PC(ss),
-               bE: PC(ss),
-               cE: Ks(ss),
-               KE: Ks(ss),
-               RE: Ks(ss),
-               LE: Ks(ss),
-               gE: Ks(ss),
-               UE: PC(ss),
-               yE: PC(ss),
-               WE: Ks(ss),
- ... (2 more removed lines; see GitHub link above)
+             if ("style" === kb && bb.sheet) {
+               let Lb = zb(bb.sheet);
+               Lb && (bb.childNodes.length > 1 && (Lb = ub(Lb, bb)), ib._cssText = Lb)
```

#### 38. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L608-L618` → after: `L566-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L566-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L566-L576) · [Before (L608-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L608-L618)

```diff
-           }(Cs);
-         case ws:
-           return Cs.str();
-         case Xs:
-           return Cs.long();
-         case As:
-           return function(ss) {
-             return {
-               Wo: ss.long(),
-               ro: ss.str(),
-               Zo: ss.float()
+             if (["input", "textarea", "select"].includes(kb)) {
+               const Lb = bb.value,
+                 Qb = bb.checked;
+               "radio" !== ib.type && "checkbox" !== ib.type && "submit" !== ib.type && "button" !== ib.type && Lb ? ib.value = eb({
+                 element: bb,
+                 type: Mb(bb),
+                 tagName: kb,
+                 value: Lb,
+                 maskInputOptions: Sb,
+                 maskInputFn: rb
+               }) : Qb && (ib.checked = Qb)
```

#### 39. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L620-L631` → after: `L578-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L578-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L578-L596) · [Before (L620-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L620-L631)

```diff
-           }(Cs);
-         case Ss:
-           return function(ss) {
-             return {
-               KC: ss.bool(),
-               RC: Ks(ss),
-               gC: ss.str(),
-               UC: TC(ss),
-               yC: TC(ss),
-               WC: ss.bool(),
-               iC: ss.long(),
-               rC: MC(ss)
+             "option" === kb && (bb.selected && !Sb.select ? ib.selected = !0 : delete ib.selected);
+             "dialog" === kb && bb.open && (ib.rr_open_mode = bb.matches("dialog:modal") ? "modal" : "non-modal");
+             if ("canvas" === kb && Fb)
+               if ("2d" === bb.__context)(function(bb) {
+                 const Lb = bb.getContext("2d");
+                 if (!Lb) return !0;
+                 for (let Qb = 0; Qb < bb.width; Qb += 50)
+                   for (let Yb = 0; Yb < bb.height; Yb += 50) {
+                     const Vb = Lb.getImageData,
+                       Hb = pb in Vb ? Vb[pb] : Vb;
+                     if (new Uint32Array(Hb.call(Lb, Qb, Yb, Math.min(50, bb.width - Qb), Math.min(50, bb.height - Yb)).data.buffer).some((bb => 0 !== bb))) return !1
+                   }
+                 return !0
+               })(bb) || (ib.rr_dataURL = bb.toDataURL(mb.type, mb.quality));
+               else if (!("__context" in bb)) {
+               const Lb = bb.toDataURL(mb.type, mb.quality),
+ ... (3 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L633-L637` → after: `L598-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L598-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L598-L613) · [Before (L633-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L633-L637)

```diff
-           }(Cs);
-         case us:
-           return function(ss) {
-             return {
-               DE: Ks(ss)
+             if ("img" === kb && Ab) {
+               Db || (Db = Qb.createElement("canvas"), Ub = Db.getContext("2d"));
+               const Lb = bb,
+                 Yb = Lb.currentSrc || Lb.getAttribute("src") || "<unknown-src>",
+                 Vb = Lb.crossOrigin,
+                 Hb = () => {
+                   Lb.removeEventListener("load", Hb);
+                   try {
+                     Db.width = Lb.naturalWidth, Db.height = Lb.naturalHeight, Ub.drawImage(Lb, 0, 0), ib.rr_dataURL = Db.toDataURL(mb.type, mb.quality)
+                   } catch (bb) {
+                     if ("anonymous" !== Lb.crossOrigin) return Lb.crossOrigin = "anonymous", void(Lb.complete && 0 !== Lb.naturalWidth ? Hb() : Lb.addEventListener("load", Hb));
+                     console.warn(`Cannot inline img src=${Yb}! Error: ${bb}`)
+                   }
+                   "anonymous" === Lb.crossOrigin && (Vb ? ib.crossOrigin = Vb : Lb.removeAttribute("crossorigin"))
+                 };
+               Lb.complete && 0 !== Lb.naturalWidth ? Hb() : Lb.addEventListener("load", Hb)
```

#### 41. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L639-L648` → after: `L615-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L615-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L615-L617) · [Before (L639-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L639-L648)

```diff
-           }(Cs);
-         case ns:
-           return function(ss) {
-             return {
-               Ks: ss.str(),
-               Rs: ss.str(),
-               Ls: wC(ss),
-               ZE: ss.str(),
-               QE: sC(ss),
-               JE: ss.float()
+             if (["audio", "video"].includes(kb)) {
+               const Lb = ib;
+               Lb.rr_mediaState = bb.paused ? "paused" : "played", Lb.rr_mediaCurrentTime = bb.currentTime, Lb.rr_mediaPlaybackRate = bb.playbackRate, Lb.rr_mediaMuted = bb.muted, Lb.rr_mediaLoop = bb.loop, Lb.rr_mediaVolume = bb.volume
```

#### 42. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L650-L656` → after: `L619-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L619-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L619-L629) · [Before (L650-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L650-L656)

```diff
-           }(Cs);
-         case vs:
-           return function(ss) {
-             return {
-               Ks: ss.str(),
-               Rs: ss.str(),
-               Ls: wC(ss)
+             Xb || (bb.scrollLeft && (ib.rr_scrollLeft = bb.scrollLeft), bb.scrollTop && (ib.rr_scrollTop = bb.scrollTop));
+             if (Tb) {
+               const {
+                 width: Lb,
+                 height: Qb
+               } = bb.getBoundingClientRect();
+               ib = {
+                 class: ib.class,
+                 rr_width: `${Lb}px`,
+                 rr_height: `${Qb}px`
+               }
```

#### 43. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L658-L664` → after: `L631-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L631-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L631-L635) · [Before (L658-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L658-L664)

```diff
-           }(Cs);
-         case ls:
-           return function(ss) {
-             return ss.bx(XC)
-           }(Cs);
-         case Vs:
-           return function(ss) {
+             "iframe" !== kb || wb(ib.src) || (bb.contentDocument || (ib.rr_src = ib.src), delete ib.src);
+             let lb;
+             try {
+               customElements.get(kb) && (lb = !0)
+             } catch (Nb) {}
```

#### 44. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L666-L667` → after: `L637-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L637-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L637-L644) · [Before (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L666-L667)

```diff
-               VC: SC(ss),
-               cC: Zs(ss)
+               type: fb.Element,
+               tagName: kb,
+               attributes: ib,
+               childNodes: [],
+               isSVG: db(bb) || void 0,
+               needBlock: Tb,
+               rootId: Gb,
+               isCustom: lb
```

#### 45. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L669-L671` → after: `L646-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L646-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L646-L672) · [Before (L669-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L669-L671)

```diff
-           }(Cs);
-         case Gs:
-           return function(ss) {
+           }(bb, {
+             doc: Qb,
+             blockClass: Vb,
+             blockSelector: Hb,
+             inlineStylesheet: rb,
+             maskInputOptions: mb,
+             maskInputFn: Fb,
+             dataURLOptions: wb,
+             inlineImages: Xb,
+             recordCanvas: Gb,
+             keepIframeSrcFn: Tb,
+             newlyAddedElement: kb,
+             rootId: ab
+           });
+         case bb.TEXT_NODE:
+           return function(bb, Lb) {
+ ... (11 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L673-L676` → after: `L674-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L674-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L674-L676) · [Before (L673-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L673-L676)

```diff
-               Lk: ss.bool(),
-               gk: Ks(ss),
-               Uk: nC(ss),
-               Wk: yC(ss)
+               type: fb.Text,
+               textContent: mb || "",
+               rootId: Vb
```

#### 47. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L678` → after: `L678-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L678-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L678-L692) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L678)

```diff
-           }(Cs);
+           }(bb, {
+             doc: Qb,
+             needsMask: Sb,
+             maskTextFn: Ab,
+             rootId: ab,
+             cssCaptured: ib
+           });
+         case bb.CDATA_SECTION_NODE:
+           return {
+             type: fb.CDATA, textContent: "", rootId: ab
+           };
+         case bb.COMMENT_NODE:
+           return {
+             type: fb.Comment, textContent: lb.textContent(bb) || "", rootId: ab
+           };
```

#### 48. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L680` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L694) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L680)

```diff
-           throw new Error(`no reader for to-client message ${ss}`)
+           return !1
```

#### 49. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L685-L687` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L699) · [Before (L685-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L685-L687)

```diff
-       return {
-         entityName: ss.str()
-       }
+       return void 0 === bb || null === bb ? "" : bb.toLowerCase()
```

#### 50. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L691-L692` → after: `L703-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L703-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L703-L715) · [Before (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L691-L692)

```diff
-       const Cs = ss.index(4);
-       return 0 === Cs ? ss.str() : 1 === Cs ? ss.long() : 2 === Cs ? ss.bool() : Fs(ss)
+       return !0 === bb || "all" === bb ? {
+         script: !0,
+         comment: !0,
+         headFavicon: !0,
+         headWhitespace: !0,
+         headMetaSocial: !0,
+         headMetaRobots: !0,
+         headMetaHttpEquiv: !0,
+         headMetaVerification: !0,
+         headMetaAuthorship: "all" === bb,
+         headMetaDescKeywords: "all" === bb,
+         headTitleMutations: "all" === bb
+       } : bb || {}
```

#### 51. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L695-L698` → after: `L718-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L718-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L718-L935) · [Before (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L695-L698)

```diff
-     function bs(ss) {
-       return 0 === ss.index(2) ? null : function(ss) {
-         return ss.map(Bs)
-       }(ss)
+     function fL(bb, Lb) {
+       const {
+         doc: Qb,
+         mirror: Yb,
+         blockClass: Vb,
+         blockSelector: Hb,
+         maskTextClass: Sb,
+         maskTextSelector: rb,
+         skipChild: mb = !1,
+         inlineStylesheet: Ab = !0,
+         maskInputOptions: Fb = {},
+         maskTextFn: wb,
+         maskInputFn: Xb,
+         slimDOMOptions: Gb,
+         dataURLOptions: Tb = {},
+         inlineImages: kb = !1,
+ ... (202 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L702-L705` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L962) · [Before (L702-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L702-L705)

```diff
-       return {
-         translationKey: ss.str(),
-         params: bs(ss)
-       }
+       return bb && bb.__esModule && Object.prototype.hasOwnProperty.call(bb, "default") ? bb.default : bb
```

#### 53. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L709` → after: `L966-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L966-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L966-L984) · [Before (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L709)

```diff
-       return 0 === ss.index(2) ? null : ss.str()
+       if (bb.__esModule) return bb;
+       var Lb = bb.default;
+       if ("function" == typeof Lb) {
+         var Qb = function bb() {
+           return this instanceof bb ? Reflect.construct(Lb, arguments, this.constructor) : Lb.apply(this, arguments)
+         };
+         Qb.prototype = Lb.prototype
+       } else Qb = {};
+       return Object.defineProperty(Qb, "__esModule", {
+         value: !0
+       }), Object.keys(bb).forEach((function(Lb) {
+         var Yb = Object.getOwnPropertyDescriptor(bb, Lb);
+         Object.defineProperty(Qb, Lb, Yb.get ? Yb : {
+           enumerable: !0,
+           get: function() {
+             return bb[Lb]
+ ... (3 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L712-L719` → after: `L990-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L990-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L990-L1024) · [Before (L712-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L712-L719)

```diff
-     function Rs(ss) {
-       return 0 === ss.index(2) ? null : function(ss) {
-         return {
-           color: Ks(ss),
-           colour: Ks(ss),
-           fontSize: Ks(ss)
-         }
-       }(ss)
+     function kL() {
+       if (GL) return TL.exports;
+       GL = 1;
+       var bb = String,
+         Lb = function() {
+           return {
+             isColorSupported: !1,
+             reset: bb,
+             bold: bb,
+             dim: bb,
+             italic: bb,
+             underline: bb,
+             inverse: bb,
+             hidden: bb,
+             strikethrough: bb,
+             black: bb,
+ ... (19 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L722-L725` → after: `L1034-L7127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1034-L7127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L1034-L7127) · [Before (L722-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L722-L725)

```diff
-     function Ls(ss) {
-       return {
-         icon: ss.str(),
-         style: Rs(ss)
+     function NL() {
+       if (lL) return aL;
+       lL = 1;
+       let bb = kL(),
+         Lb = iL;
+       class Qb extends Error {
+         constructor(bb, Lb, Yb, Vb, Hb, Sb) {
+           super(bb), this.name = "CssSyntaxError", this.reason = bb, Hb && (this.file = Hb), Vb && (this.source = Vb), Sb && (this.plugin = Sb), "undefined" !== typeof Lb && "undefined" !== typeof Yb && ("number" === typeof Lb ? (this.line = Lb, this.column = Yb) : (this.line = L … [truncated]
+         }
+         setMessage() {
+           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
+         }
+         showSourceCode(Qb) {
+           if (!this.source) return "";
+           let Yb = this.source;
+           null == Qb && (Qb = bb.isColorSupported), Lb && Qb && (Yb = Lb(Yb));
+ ... (6078 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L730-L736` → after: `L7132-L7165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R7132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L7132-L7165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L7132-L7165) · [Before (L730-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L730-L736)

```diff
-       const Cs = ss.index(3);
-       return 0 === Cs ? {
-         string: ss.str()
-       } : 1 === Cs ? {
-         styledEntityName: Fs(ss)
-       } : {
-         styledTranslatedText: cs(ss)
+       const Lb = new Set,
+         Qb = [];
+       for (let Yb = bb.length; Yb--;) {
+         const Vb = bb[Yb];
+         Lb.has(Vb.id) || (Qb.push(Vb), Lb.add(Vb.id))
+       }
+       return Qb
+     }
+     "undefined" !== typeof window && window.Proxy && window.Reflect && (bS = new Proxy(bS, {
+       get: (bb, Lb, Qb) => ("map" === Lb && console.error(dH), Reflect.get(bb, Lb, Qb))
+     }));
+     class xS {
+       constructor() {
+         Hb(this, "id", 1), Hb(this, "styleIDMap", new WeakMap), Hb(this, "idStyleMap", new Map)
+       }
+       getId(bb) {
+ ... (18 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L741-L742` → after: `L7170-L7172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R7170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L7170-L7172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L7170-L7172) · [Before (L741-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L741-L742)

```diff
-       const Cs = ss.index(3);
-       return 0 === Cs ? null : 1 === Cs ? ss.str() : ss.long()
+       var Lb;
+       let Qb = null;
+       return "getRootNode" in bb && (null == (Lb = vH.getRootNode(bb)) ? void 0 : Lb.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && vH.host(vH.getRootNode(bb)) && (Qb = vH.host(vH.getRootNode(bb))), Qb
```

#### 58. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L746` → after: `L7176-L7178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R7176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L7176-L7178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L7176-L7178) · [Before (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L746)

```diff
-       return 0 === ss.index(2) ? null : ss.float()
+       let Lb, Qb = bb;
+       for (; Lb = zS(Qb);) Qb = Lb;
+       return Qb
```

#### 59. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L750-L759` → after: `L7182-L7185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R7182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L7182-L7185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L7182-L7185) · [Before (L750-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L750-L759)

```diff
-       return 0 === ss.index(2) ? null : function(ss) {
-         return {
-           color: Ks(ss),
-           colour: Ks(ss),
-           fontWeight: Us(ss),
-           fontStyle: Ks(ss),
-           fontSize: Ks(ss),
-           opacity: ys(ss)
-         }
-       }(ss)
+       const Lb = vH.ownerDocument(bb);
+       if (!Lb) return !1;
+       const Qb = PS(bb);
+       return vH.contains(Lb, Qb)
```

#### 60. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L763-L766` → after: `L7189-L7445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R7189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L7189-L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L7189-L7445) · [Before (L763-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L763-L766)

```diff
-       return {
-         str: gs(ss),
-         style: Ws(ss),
-         clickableUrl: Ks(ss)
+       const Lb = vH.ownerDocument(bb);
+       return !!Lb && (vH.contains(Lb, bb) || gS(bb))
+     }
+     Symbol.toStringTag;
+     var eS = (bb => (bb[bb.DomContentLoaded = 0] = "DomContentLoaded", bb[bb.Load = 1] = "Load", bb[bb.FullSnapshot = 2] = "FullSnapshot", bb[bb.IncrementalSnapshot = 3] = "IncrementalSnapshot", bb[bb.Meta = 4] = "Meta", bb[bb.Custom = 5] = "Custom", bb[bb.Plugin = 6] = "Plugin", … [truncated]
+       KS = (bb => (bb[bb.Mutation = 0] = "Mutation", bb[bb.MouseMove = 1] = "MouseMove", bb[bb.MouseInteraction = 2] = "MouseInteraction", bb[bb.Scroll = 3] = "Scroll", bb[bb.ViewportResize = 4] = "ViewportResize", bb[bb.Input = 5] = "Input", bb[bb.TouchMove = 6] = "TouchMove", b … [truncated]
+       pS = (bb => (bb[bb.MouseUp = 0] = "MouseUp", bb[bb.MouseDown = 1] = "MouseDown", bb[bb.Click = 2] = "Click", bb[bb.ContextMenu = 3] = "ContextMenu", bb[bb.DblClick = 4] = "DblClick", bb[bb.Focus = 5] = "Focus", bb[bb.Blur = 6] = "Blur", bb[bb.TouchStart = 7] = "TouchStart", … [truncated]
+       MS = (bb => (bb[bb.Mouse = 0] = "Mouse", bb[bb.Pen = 1] = "Pen", bb[bb.Touch = 2] = "Touch", bb))(MS || {}),
+       oS = (bb => (bb[bb["2D"] = 0] = "2D", bb[bb.WebGL = 1] = "WebGL", bb[bb.WebGL2 = 2] = "WebGL2", bb))(oS || {}),
+       jS = (bb => (bb[bb.Play = 0] = "Play", bb[bb.Pause = 1] = "Pause", bb[bb.Seeked = 2] = "Seeked", bb[bb.VolumeChange = 3] = "VolumeChange", bb[bb.RateChange = 4] = "RateChange", bb))(jS || {}),
+       IS = (bb => (bb.Start = "start", bb.Pause = "pause", bb.Resume = "resume", bb.Resize = "resize", bb.Finish = "finish", bb.FullsnapshotRebuilded = "fullsnapshot-rebuilded", bb.LoadStylesheetStart = "load-stylesheet-start", bb.LoadStylesheetEnd = "load-stylesheet-end", bb.Ski … [truncated]
+       ES = (bb => (bb[bb.Document = 0] = "Document", bb[bb.DocumentType = 1] = "DocumentType", bb[bb.Element = 2] = "Element", bb[bb.Text = 3] = "Text", bb[bb.CDATA = 4] = "CDATA", bb[bb.Comment = 5] = "Comment", bb))(ES || {});
+     const OS = (bb, Lb) => `${bb}@${Lb}`;
+     class BS {
+       constructor() {
+         Hb(this, "frozen", !1), Hb(this, "locked", !1), Hb(this, "texts", []), Hb(this, "attributes", []), Hb(this, "attributeMap", new WeakMap), Hb(this, "removes", []), Hb(this, "mapRemoves", []), Hb(this, "movedMap", {}), Hb(this, "addedSet", new Set), Hb(this, "movedSet", new … [truncated]
+ ... (241 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L770-L771` → after: `L7449-L7450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R7449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L7449-L7450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L7449-L7450) · [Before (L770-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L770-L771)

```diff
-     function rs(ss) {
-       return ss.str()
+     function hS(bb, Lb) {
+       bb.delete(Lb), vH.childNodes(Lb).forEach((Lb => hS(bb, Lb)))
```

#### 62. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L774-L775` → after: `L7453-L7454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R7453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L7453-L7454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L7453-L7454) · [Before (L774-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L774-L775)

```diff
-     function Zs(ss) {
-       return ss.bx(rs)
+     function tS(bb, Lb) {
+       return 0 !== bb.size && CS(bb, Lb)
```

#### 63. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L778-L779` → after: `L7457-L7460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R7457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L7457-L7460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L7457-L7460) · [Before (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L778-L779)

```diff
-     function Qs(ss) {
-       return 0 === ss.index(2) ? null : Zs(ss)
+     function CS(bb, Lb) {
+       if (bb.has(Lb)) return !0;
+       const Qb = vH.parentNode(Lb);
+       return !!Qb && CS(bb, Qb)
```

#### 64. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L783-L790` → after: `L7477-L7483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R7477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L7477-L7483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L7477-L7483) · [Before (L783-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L783-L790)

```diff
-       return {
-         type: ss.str(),
-         progress: ss.float(),
-         width: Ks(ss),
-         height: Ks(ss),
-         colours: Qs(ss),
-         backgroundColour: Ks(ss)
-       }
+       try {
+         if ("composedPath" in bb) {
+           const Lb = bb.composedPath();
+           if (Lb.length) return Lb[0]
+         } else if ("path" in bb && bb.path.length) return bb.path[0]
+       } catch {}
+       return bb && bb.target
```

#### 65. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L793-L798` → after: `L7486-L7497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R7486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L7486-L7497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L7486-L7497) · [Before (L793-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L793-L798)

```diff
-     function Ys(ss) {
-       return {
-         type: ss.str(),
-         action: ss.str(),
-         style: Ws(ss)
-       }
+     function WS(bb, Lb) {
+       const Qb = new BS;
+       cS.push(Qb), Qb.init(bb);
+       const [Yb, Vb] = UH(), Hb = new Yb(uS(Qb.processMutations.bind(Qb)));
+       return Hb.observe(Lb, {
+         attributes: !0,
+         attributeOldValue: !0,
+         characterData: !0,
+         characterDataOldValue: !0,
+         childList: !0,
+         subtree: !0
+       }), [Hb, Vb]
```

#### 66. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L802-L817` → after: `L7501-L7563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R7501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L7501-L7563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L7501-L7563) · [Before (L802-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L802-L817)

```diff
-       const Cs = ss.index(7);
-       return 0 === Cs ? {
-         string: ss.str()
-       } : 1 === Cs ? {
-         entityName: Fs(ss)
-       } : 2 === Cs ? {
-         translatedText: cs(ss)
-       } : 3 === Cs ? {
-         styledIcon: Ls(ss)
-       } : 4 === Cs ? {
-         Fs: is(ss)
-       } : 5 === Cs ? {
-         styledProgressBar: Is(ss)
-       } : {
-         styledKeyBinding: Ys(ss)
-       }
+       let {
+         mouseInteractionCb: Lb,
+         doc: Qb,
+         mirror: Yb,
+         blockClass: Vb,
+         blockSelector: Hb,
+         sampling: Sb
+       } = bb;
+       if (!1 === Sb.mouseInteraction) return () => {};
+       const rb = !0 === Sb.mouseInteraction || void 0 === Sb.mouseInteraction ? {} : Sb.mouseInteraction,
+         fb = [];
+       let mb = null;
+       return Object.keys(pS).filter((bb => Number.isNaN(Number(bb)) && !bb.endsWith("_Departed") && !1 !== rb[bb])).forEach((bb => {
+         let Sb = Kb(bb);
+         const rb = (bb => Qb => {
+           const Sb = yS(Qb);
+ ... (47 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L821` → after: `L7567-L7592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R7567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L7567-L7592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L7567-L7592) · [Before (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L821)

```diff
-       return ss.bx(ds)
+       let {
+         scrollCb: Lb,
+         doc: Qb,
+         mirror: Yb,
+         blockClass: Vb,
+         blockSelector: Hb,
+         sampling: Sb
+       } = bb;
+       const rb = uS(LS(uS((bb => {
+         const Sb = yS(bb);
+         if (!Sb || rS(Sb, Vb, Hb, !0)) return;
+         const rb = Yb.getId(Sb);
+         if (Sb === Qb && Qb.defaultView) {
+           const bb = YS(Qb.defaultView);
+           Lb({
+             id: rb,
+ ... (10 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L823` → after: `L7594-L7595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R7594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L7594-L7595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L7594-L7595) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L823)

```diff
-     const Ns = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];
+     const ZS = ["INPUT", "TEXTAREA", "SELECT"],
+       nS = new WeakMap;
```

#### 69. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L826` → after: `L7598-L7608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R7598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L7598-L7608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L7598-L7608) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L826)

```diff
-       return Ns[ss.index(5)]
+       return function bb(Lb, Qb) {
+         if (Lr("CSSGroupingRule") && Lb.parentRule instanceof CSSGroupingRule || Lr("CSSMediaRule") && Lb.parentRule instanceof CSSMediaRule || Lr("CSSSupportsRule") && Lb.parentRule instanceof CSSSupportsRule || Lr("CSSConditionRule") && Lb.parentRule instanceof CSSConditionRule … [truncated]
+           const Yb = Array.from(Lb.parentRule.cssRules).indexOf(Lb);
+           return Qb.unshift(Yb), bb(Lb.parentRule, Qb)
+         }
+         if (Lb.parentStyleSheet) {
+           const bb = Array.from(Lb.parentStyleSheet.cssRules).indexOf(Lb);
+           Qb.unshift(bb)
+         }
+         return Qb
+       }(bb, [])
```

#### 70. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L829-L830` → after: `L7611-L7651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R7611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L7611-L7651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L7611-L7651) · [Before (L829-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L829-L830)

```diff
-     function sC(ss) {
-       return 0 === ss.index(2) ? null : ss.double()
+     function RS(bb, Lb, Qb) {
+       let Yb, Vb;
+       return bb ? (bb.ownerNode ? Yb = Lb.getId(bb.ownerNode) : Vb = Qb.getId(bb), {
+         styleId: Vb,
+         id: Yb
+       }) : {}
+     }
+ 
+     function dS(bb, Lb) {
+       let {
+         mirror: Qb,
+         stylesheetManager: Yb
+       } = bb;
+       var Vb, Hb, Sb;
+       let rb = null;
+       rb = "#document" === Lb.nodeName ? Qb.getId(Lb) : Qb.getId(vH.host(Lb));
+ ... (25 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L834-L843` → after: `L7655-L7700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R7655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L7655-L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L7655-L7700) · [Before (L834-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L834-L843)

```diff
-       return 0 === ss.index(2) ? null : function(ss) {
-         return {
-           vt: sC(ss),
-           lt: ss.double(),
-           Vt: ss.double(),
-           Gt: ss.bool(),
-           description: es(ss),
-           Ft: ss.str(),
-           scale: sC(ss),
-           rotation: sC(ss)
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const Qb = bb.doc.defaultView;
+       if (!Qb) return () => {};
+       let Yb;
+       ! function(bb, Lb) {
+         const {
+           mutationCb: Qb,
+           mousemoveCb: Yb,
+           mouseInteractionCb: Vb,
+           scrollCb: Hb,
+           viewportResizeCb: Sb,
+           inputCb: rb,
+           mediaInteractionCb: fb,
+           styleSheetRuleCb: mb,
+           styleDeclarationCb: Ab,
+           canvasMutationCb: Fb,
+ ... (30 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L845` → after: `L7702-L8156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R7702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L7702-L8156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L7702-L8156) · [Before (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L845)

```diff
-       }(ss)
+       }(bb, Lb);
+       let Vb = () => {};
+       bb.recordDOM && ([Yb, Vb] = WS(bb, bb.doc));
+       const Hb = function(bb) {
+           let {
+             mousemoveCb: Lb,
+             sampling: Qb,
+             doc: Yb,
+             mirror: Vb
+           } = bb;
+           if (!1 === Qb.mousemove) return () => {};
+           const Hb = "number" === typeof Qb.mousemove ? Qb.mousemove : 50,
+             Sb = "number" === typeof Qb.mousemoveCallback ? Qb.mousemoveCallback : 500;
+           let rb, fb = [];
+           const mb = LS(uS((bb => {
+               const Qb = Date.now() - rb;
+ ... (439 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L849` → after: `L8160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R8160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L8160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L8160) · [Before (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L849)

```diff
-       return 0 === ss.index(2) ? null : ss.bool()
+       return "undefined" !== typeof window[bb]
```

#### 74. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L853-L861` → after: `L8164-L8309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R8164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L8164-L8309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L8164-L8309) · [Before (L853-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L853-L861)

```diff
-       return 0 === ss.index(2) ? null : function(ss) {
-         return {
-           bt: ss.double(),
-           icon: ss.str(),
-           label: es(ss),
-           ct: ss.bool(),
-           scale: sC(ss),
-           rotation: sC(ss),
-           Kt: tC(ss)
+       return Boolean("undefined" !== typeof window[bb] && window[bb].prototype && "insertRule" in window[bb].prototype && "deleteRule" in window[bb].prototype)
+     }
+     class Yr {
+       constructor(bb) {
+         Hb(this, "iframeIdToRemoteIdMap", new WeakMap), Hb(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = bb
+       }
+       getId(bb, Lb, Qb, Yb) {
+         const Vb = Qb || this.getIdToRemoteIdMap(bb),
+           Hb = Yb || this.getRemoteIdToIdMap(bb);
+         let Sb = Vb.get(Lb);
+         return Sb || (Sb = this.generateIdFn(), Vb.set(Lb, Sb), Hb.set(Sb, Lb)), Sb
+       }
+       getIds(bb, Lb) {
+         const Qb = this.getIdToRemoteIdMap(bb),
+           Yb = this.getRemoteIdToIdMap(bb);
+         return Lb.map((Lb => this.getId(bb, Lb, Qb, Yb)))
+ ... (130 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L863` → after: `L8311-L8383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R8311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L8311-L8383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L8311-L8383) · [Before (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L863)

```diff
-       }(ss)
+         return !1
+       }
+       replace(bb, Lb, Qb, Yb) {
+         for (const Vb of Yb)(Array.isArray(Lb[Vb]) || "number" === typeof Lb[Vb]) && (Array.isArray(Lb[Vb]) ? Lb[Vb] = bb.getIds(Qb, Lb[Vb]) : Lb[Vb] = bb.getId(Qb, Lb[Vb]));
+         return Lb
+       }
+       replaceIds(bb, Lb, Qb) {
+         return this.replace(this.crossOriginIframeMirror, bb, Lb, Qb)
+       }
+       replaceStyleIds(bb, Lb, Qb) {
+         return this.replace(this.crossOriginIframeStyleMirror, bb, Lb, Qb)
+       }
+       replaceIdOnNode(bb, Lb) {
+         this.replaceIds(bb, Lb, ["id", "rootId"]), "childNodes" in bb && bb.childNodes.forEach((bb => {
+           this.replaceIdOnNode(bb, Lb)
+         }))
+ ... (57 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L866-L867` → after: `L8397-L8440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R8397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L8397-L8440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L8397-L8440) · [Before (L866-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L866-L867)

```diff
-     function oC(ss) {
-       return 0 === ss.index(2) ? null : function(ss) {
+     function Fr(bb, Lb, Qb) {
+       if (bb instanceof Array) return bb.map((bb => Fr(bb, Lb, Qb)));
+       if (null === bb) return bb;
+       if (bb instanceof Float32Array || bb instanceof Float64Array || bb instanceof Int32Array || bb instanceof Uint32Array || bb instanceof Uint8Array || bb instanceof Uint16Array || bb instanceof Int16Array || bb instanceof Int8Array || bb instanceof Uint8ClampedArray) {
+         return {
+           rr_type: bb.constructor.name,
+           args: [Object.values(bb)]
+         }
+       }
+       if (bb instanceof ArrayBuffer) {
+         return {
+           rr_type: bb.constructor.name,
+           base64: function(bb) {
+             var Lb, Qb = new Uint8Array(bb),
+               Yb = Qb.length,
+               Vb = "";
+ ... (28 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L869-L879` → after: `L8442-L8524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R8442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L8442-L8524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L8442-L8524) · [Before (L869-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L869-L879)

```diff
-           vt: sC(ss),
-           Lt: ss.double(),
-           gt: ss.double(),
-           Ut: ss.double(),
-           gravity: ss.double(),
-           yt: ss.double(),
-           Wt: ss.double(),
-           rt: ss.double(),
-           Gt: ss.bool(),
-           description: es(ss),
-           icon: Ks(ss)
+           rr_type: bb.constructor.name,
+           args: [Fr(bb.data, Lb, Qb), bb.width, bb.height]
+         }
+       }
+       if (Xr(bb, Lb) || "object" === typeof bb) {
+         return {
+           rr_type: bb.constructor.name,
+           index: Ar(bb, Lb, Qb)
+         }
+       }
+       return bb
+     }
+     const wr = (bb, Lb, Qb) => bb.map((bb => Fr(bb, Lb, Qb))),
+       Xr = (bb, Lb) => {
+         const Qb = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((bb => "function" ===  … [truncated]
+         return Boolean(Qb.find((Qb => bb instanceof Lb[Qb])))
+ ... (67 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L881` → after: `L8526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R8526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L8526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L8526) · [Before (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L881)

```diff
-       }(ss)
+       return Sb
```

#### 79. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L885-L892` → after: `L8534-L9375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R8534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L8534-L9375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L8534-L9375) · [Before (L885-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L885-L892)

```diff
-       return 0 === ss.index(2) ? null : function(ss) {
-         return {
-           speed: ss.double(),
-           Qt: ss.double(),
-           label: es(ss),
-           icon: Ks(ss),
-           scale: sC(ss),
-           rotation: sC(ss)
+       let Lb;
+       try {
+         if (Lb = ir && (self.URL || self.webkitURL).createObjectURL(ir), !Lb) throw "";
+         const Qb = new Worker(Lb, {
+           name: null == bb ? void 0 : bb.name
+         });
+         return Qb.addEventListener("error", (() => {
+           (self.URL || self.webkitURL).revokeObjectURL(Lb)
+         })), Qb
+       } catch (Qb) {
+         return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(kr), {
+           name: null == bb ? void 0 : bb.name
+         })
+       } finally {
+         Lb && (self.URL || self.webkitURL).revokeObjectURL(Lb)
+       }
+ ... (826 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L894` → after: `L9377-L9424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R9377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L9377-L9424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L9377-L9424) · [Before (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L894)

```diff
-       }(ss)
+         Lb && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
+       }
+       start() {
+         this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
+       }
+       updateLiveTime() {
+         !0 === this.raf && this.rafCheck()
+       }
+       rafCheck() {
+         const bb = performance.now();
+         for (this.timeOffset += (bb - this.lastTimestamp) * this.speed, this.lastTimestamp = bb; this.actions.length;) {
+           const bb = this.actions[0];
+           if (!(this.timeOffset >= bb.delay)) break;
+           this.actions.shift(), bb.doAction()
+         }
+         this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
+ ... (32 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L897-L898` → after: `L9427-L9446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R9427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L9427-L9446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L9427-L9446) · [Before (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L897-L898)

```diff
-     function PC(ss) {
-       return 0 === ss.index(2) ? null : ss.long()
+     function or(bb, Lb) {
+       var Qb = "function" == typeof Symbol && bb[Symbol.iterator];
+       if (!Qb) return bb;
+       var Yb, Vb, Hb = Qb.call(bb),
+         Sb = [];
+       try {
+         for (;
+           (void 0 === Lb || Lb-- > 0) && !(Yb = Hb.next()).done;) Sb.push(Yb.value)
+       } catch (rb) {
+         Vb = {
+           error: rb
+         }
+       } finally {
+         try {
+           Yb && !Yb.done && (Qb = Hb.return) && Qb.call(Hb)
+         } finally {
+ ... (4 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L902-L911` → after: `L9455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R9455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L9455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L9455) · [Before (L902-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L902-L911)

```diff
-       return 0 === ss.index(2) ? null : function(ss) {
-         return {
-           Yt: ss.long(),
-           dt: ss.double(),
-           et: ss.double(),
-           Nt: PC(ss),
-           label: es(ss),
-           icon: Ks(ss)
-         }
-       }(ss)
+       return void 0 === bb ? [] : [].concat(bb)
```

#### 83. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L916-L921` → after: `L9460-L9461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R9460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L9460-L9461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L9460-L9461) · [Before (L916-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L916-L921)

```diff
-         type: ms(ss),
-         progressBar: CC(ss),
-         timedClick: kC(ss),
-         gravityBar: oC(ss),
-         precisionBar: EC(ss),
-         rhythmClick: OC(ss)
+         type: "xstate.assign",
+         assignment: bb
```

#### 84. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L926-L929` → after: `L9465-L9471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R9465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L9465-L9471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L9465-L9471) · [Before (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L926-L929)

```diff
-     function pC(ss) {
-       return 0 === ss.index(2) ? null : function(ss) {
-         return hC[ss.index(2)]
-       }(ss)
+     function hr(bb, Lb) {
+       return "string" == typeof(bb = "string" == typeof bb && Lb && Lb[bb] ? Lb[bb] : bb) ? {
+         type: bb
+       } : "function" == typeof bb ? {
+         type: bb.name,
+         exec: bb
+       } : bb
```

#### 85. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L933` → after: `L9475-L9477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R9475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L9475-L9477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L9475-L9477) · [Before (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L933)

```diff
-       return ss.float()
+       return function(Lb) {
+         return bb === Lb
+       }
```

#### 86. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L937` → after: `L9481-L9483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R9481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L9481-L9483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L9481-L9483) · [Before (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L937)

```diff
-       return ss.bx(xC)
+       return "string" == typeof bb ? {
+         type: bb
+       } : bb
```

#### 87. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L940-L941` → after: `L9486-L9493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R9486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L9486-L9493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L9486-L9493) · [Before (L940-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L940-L941)

```diff
-     function qC(ss) {
-       return 0 === ss.index(2) ? null : DC(ss)
+     function qr(bb, Lb) {
+       return {
+         value: bb,
+         context: Lb,
+         actions: [],
+         changed: !1,
+         matches: tr(bb)
+       }
```

#### 88. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L944-L945` → after: `L9496-L9508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R9496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L9496-L9508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L9496-L9508) · [Before (L944-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L944-L945)

```diff
-     function fC(ss) {
-       return 0 === ss.index(2) ? null : es(ss)
+     function ur(bb, Lb, Qb) {
+       var Yb = Lb,
+         Vb = !1;
+       return [bb.filter((function(bb) {
+         if ("xstate.assign" === bb.type) {
+           Vb = !0;
+           var Lb = Object.assign({}, Yb);
+           return "function" == typeof bb.assignment ? Lb = bb.assignment(Yb, Qb) : Object.keys(bb.assignment).forEach((function(Vb) {
+             Lb[Vb] = "function" == typeof bb.assignment[Vb] ? bb.assignment[Vb](Yb, Qb) : bb.assignment[Vb]
+           })), Yb = Lb, !1
+         }
+         return !0
+       })), Yb, Vb]
```

#### 89. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L948-L949` → after: `L9511-L9603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R9511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L9511-L9603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L9511-L9603) · [Before (L948-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L948-L949)

```diff
-     function HC(ss) {
-       return ss.long()
+     function cr(bb, Lb) {
+       void 0 === Lb && (Lb = {});
+       var Qb = or(ur(Or(bb.states[bb.initial].entry).map((function(bb) {
+           return hr(bb, Lb.actions)
+         })), bb.context, Er), 2),
+         Yb = Qb[0],
+         Vb = Qb[1],
+         Hb = {
+           config: bb,
+           _options: Lb,
+           initialState: {
+             value: bb.initial,
+             actions: Yb,
+             context: Vb,
+             matches: tr(bb.initial)
+           },
+ ... (77 more added lines; see GitHub link above)
```

#### 90. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L953-L955` → after: `L9613-L9655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R9613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L9613-L9655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L9613-L9655) · [Before (L953-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L953-L955)

```diff
-       return 0 === ss.index(2) ? null : function(ss) {
-         return ss.bx(HC)
-       }(ss)
+       var Lb = bb.initialState,
+         Qb = jr.NotStarted,
+         Yb = new Set,
+         Vb = {
+           _machine: bb,
+           send: function(Vb) {
+             Qb === jr.Running && (Lb = bb.transition(Lb, Vb), yr(Lb, Cr(Vb)), Yb.forEach((function(bb) {
+               return bb(Lb)
+             })))
+           },
+           subscribe: function(bb) {
+             return Yb.add(bb), bb(Lb), {
+               unsubscribe: function() {
+                 return Yb.delete(bb)
+               }
+             }
+ ... (27 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L958-L962` → after: `L9658-L9720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R9658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L9658-L9720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L9658-L9720) · [Before (L958-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L958-L962)

```diff
-     function MC(ss) {
-       return 0 === ss.index(2) ? null : function(ss) {
-         return {
-           fC: ss.str(),
-           SC: ss.long()
+     function Dr(bb, Lb) {
+       let {
+         getCastFn: Qb,
+         applyEventsSynchronously: Yb,
+         emitter: Vb
+       } = Lb;
+       return Wr(cr({
+         id: "player",
+         context: bb,
+         initial: "paused",
+         states: {
+           playing: {
+             on: {
+               PAUSE: {
+                 target: "paused",
+                 actions: ["pause"]
+ ... (47 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L964` → after: `L9722-L9814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R9722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L9722-L9814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L9722-L9814) · [Before (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L964)

```diff
-       }(ss)
+       }, {
+         actions: {
+           castEvent: Br({
+             lastPlayedEvent: (bb, Lb) => "CAST_EVENT" === Lb.type ? Lb.payload.event : bb.lastPlayedEvent
+           }),
+           recordTimeOffset: Br(((bb, Lb) => {
+             let Qb = bb.timeOffset;
+             return "payload" in Lb && "timeOffset" in Lb.payload && (Qb = Lb.payload.timeOffset), {
+               ...bb,
+               timeOffset: Qb,
+               baselineTime: bb.events[0].timestamp + Qb
+             }
+           })),
+           play(bb) {
+             var Lb;
+             const {
+ ... (77 more added lines; see GitHub link above)
```

#### 93. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L967-L969` → after: `L9818-L9820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R9818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L9818-L9820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L9818-L9820) · [Before (L967-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L967-L969)

```diff
-     function wC(ss) {
-       const Cs = ss.index(3);
-       return 0 === Cs ? null : 1 === Cs ? ss.str() : cs(ss)
+     function Zr(bb, Lb) {
+       let Qb = Ur.get(bb);
+       return Qb || (Qb = new Map, Ur.set(bb, Qb)), Qb.has(Lb) || Qb.set(Lb, []), Qb.get(Lb)
```

#### 94. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L972-L976` → after: `L9823-L9872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R9823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L9823-L9872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L9823-L9872) · [Before (L972-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L972-L976)

```diff
-     function XC(ss) {
-       return {
-         jt: ss.str(),
-         sk: ss.str(),
-         Ck: ss.str()
+     function nr(bb, Lb, Qb) {
+       return async Yb => {
+         if (Yb && "object" === typeof Yb && "rr_type" in Yb) {
+           if (Qb && (Qb.isUnchanged = !1), "ImageBitmap" === Yb.rr_type && "args" in Yb) {
+             const Vb = await nr(bb, Lb, Qb)(Yb.args);
+             return await createImageBitmap.apply(null, Vb)
+           }
+           if ("index" in Yb) {
+             if (Qb || null === Lb) return Yb;
+             const {
+               rr_type: bb,
+               index: Vb
+             } = Yb;
+             return Zr(Lb, bb)[Vb]
+           }
+           if ("args" in Yb) {
+ ... (34 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L979-L985` → after: `L9875-L9906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R9875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L9875-L9906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L9875-L9906) · [Before (L979-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L979-L985)

```diff
- 
-     function AC(ss) {
-       return {
-         aC: ss.str(),
-         FC: Ks(ss),
-         BC: Ks(ss),
-         bC: Zs(ss)
+     const vr = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
+     async function Rr(bb) {
+       let {
+         mutation: Lb,
+         target: Qb,
+         type: Yb,
+         imageMap: Vb,
+         errorHandler: Hb
+       } = bb;
+       try {
+         const bb = function(bb, Lb) {
+           try {
+             return Lb === oS.WebGL ? bb.getContext("webgl") || bb.getContext("experimental-webgl") : bb.getContext("webgl2")
+           } catch (Qb) {
+             return null
+           }
+ ... (16 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L988-L998` → after: `L9909-L9963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R9909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L9909-L9963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L9909-L9963) · [Before (L988-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L988-L998)

```diff
- 
-     function SC(ss) {
-       return ss.bx(AC)
-     }
- 
-     function uC(ss) {
-       return {
-         yk: ss.str(),
-         x: ss.long(),
-         y: ss.long(),
-         z: ss.long()
+     async function dr(bb) {
+       let {
+         event: Lb,
+         mutation: Qb,
+         target: Yb,
+         imageMap: Vb,
+         canvasEventMap: Hb,
+         errorHandler: Sb
+       } = bb;
+       try {
+         const bb = Hb.get(Lb) || Qb,
+           rb = "commands" in bb ? bb.commands : [bb];
+         if ([oS.WebGL, oS.WebGL2].includes(Qb.type)) {
+           for (let bb = 0; bb < rb.length; bb++) {
+             const Lb = rb[bb];
+             await Rr({
+ ... (39 more added lines; see GitHub link above)
```

#### 97. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1001-L1007` → after: `L9966-L10032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R9966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L9966-L10032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L9966-L10032) · [Before (L1001-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L1001-L1007)

```diff
- 
-     function nC(ss) {
-       return ss.bx(uC)
-     }
- 
-     function vC(ss) {
-       return 0 === ss.index(2) ? null : function(ss) {
+     class bf {
+       constructor(bb) {
+         Hb(this, "mediaMap", new Map), Hb(this, "warn"), Hb(this, "service"), Hb(this, "speedService"), Hb(this, "emitter"), Hb(this, "getCurrentTime"), Hb(this, "metadataCallbackMap", new Map), this.warn = bb.warn, this.service = bb.service, this.speedService = bb.speedService,  … [truncated]
+           this.syncAllMediaElements()
+         }))
+       }
+       syncAllMediaElements() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           pause: !1
+         };
+         this.mediaMap.forEach(((Lb, Qb) => {
+           this.syncTargetWithState(Qb), bb.pause && Qb.pause()
+         }))
+       }
+       start() {
+         this.syncAllMediaElements()
+ ... (51 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1009-L1011` → after: `L10034-L10040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R10034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L10034-L10040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L10034-L10040) · [Before (L1009-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L1009-L1011)

```diff
-           ho: ss.float(),
-           po: ss.long(),
-           xo: ss.long()
+           isPlaying: Hb === jS.Play || Hb !== jS.Pause && ((null == Vb ? void 0 : Vb.isPlaying) || null !== Lb.getAttribute("autoplay")),
+           currentTimeAtLastInteraction: rb ?? (null == Vb ? void 0 : Vb.currentTimeAtLastInteraction) ?? 0,
+           lastInteractionTimeOffset: Qb,
+           playbackRate: Sb ?? (null == Vb ? void 0 : Vb.playbackRate) ?? 1,
+           volume: mb ?? (null == Vb ? void 0 : Vb.volume) ?? 1,
+           muted: fb ?? (null == Vb ? void 0 : Vb.muted) ?? null === Lb.getAttribute("muted"),
+           loop: Ab ?? (null == Vb ? void 0 : Vb.loop) ?? null === Lb.getAttribute("loop")
```

#### 99. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1027-L1038` → after: `L10043-L10060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R10043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L10043-L10060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L10043-L10060) · [Before (L1027-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L1027-L1038)

```diff
-     }
- 
-     function VC(ss) {
-       return 0 === ss.index(2) ? null : function(ss) {
-         return ss.bx(lC)
-       }(ss)
-     }
- 
-     function GC(ss) {
-       return {
-         ek: ss.str(),
-         Nk: VC(ss)
+       syncTargetWithState(bb) {
+         const Lb = this.mediaMap.get(bb);
+         if (!Lb) return;
+         const {
+           muted: Qb,
+           loop: Yb,
+           volume: Vb,
+           isPlaying: Hb
+         } = Lb, Sb = this.service.state.matches("paused"), rb = Lb.playbackRate * this.speedService.state.context.timer.speed;
+         try {
+           this.seekTo({
+             time: this.getCurrentTime(),
+             target: bb,
+             mediaState: Lb
+           }), bb.volume !== Vb && (bb.volume = Vb), bb.muted = Qb, bb.loop = Yb, bb.playbackRate !== rb && (bb.playbackRate = rb), Hb && !Sb ? bb.play() : bb.pause()
+         } catch (fb) {
+ ... (2 more added lines; see GitHub link above)
```

#### 100. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1040-L1045` → after: `L10062-L10088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R10062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L10062-L10088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L10062-L10088) · [Before (L1040-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L1040-L1045)

```diff
-     }
- 
-     function aC(ss) {
-       return {
-         blockName: ss.str(),
-         frequency: ss.float()
+       addMediaElements(bb, Lb, Qb) {
+         if (!["AUDIO", "VIDEO"].includes(bb.nodeName)) return;
+         const Yb = bb,
+           Vb = Qb.getMeta(Yb);
+         if (!Vb || !("attributes" in Vb)) return;
+         const Hb = this.service.state.matches("paused"),
+           Sb = Vb.attributes;
+         let rb = !1;
+         rb = Sb.rr_mediaState ? "played" === Sb.rr_mediaState : null !== Yb.getAttribute("autoplay"), rb && Hb && Yb.pause();
+         let fb = 1;
+         "number" === typeof Sb.rr_mediaPlaybackRate && (fb = Sb.rr_mediaPlaybackRate);
+         let mb = !1;
+         mb = "boolean" === typeof Sb.rr_mediaMuted ? Sb.rr_mediaMuted : null !== Yb.getAttribute("muted");
+         let Ab = !1;
+         Ab = "boolean" === typeof Sb.rr_mediaLoop ? Sb.rr_mediaLoop : null !== Yb.getAttribute("loop");
+         let Fb = 1;
+ ... (11 more added lines; see GitHub link above)
```

#### 101. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1047-L1058` → after: `L10090-L10100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R10090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L10090-L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L10090-L10100) · [Before (L1047-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L1047-L1058)

```diff
-     }
- 
-     function FC(ss) {
-       return ss.bx(aC)
-     }
- 
-     function BC(ss) {
-       return {
-         Ho: ss.str(),
-         Mo: ss.str(),
-         frequency: ss.float(),
-         wo: FC(ss)
+       mediaMutation(bb) {
+         let {
+           target: Lb,
+           timeOffset: Qb,
+           mutation: Yb
+         } = bb;
+         this.mediaMap.set(Lb, this.getMediaStateFromMutation({
+           target: Lb,
+           timeOffset: Qb,
+           mutation: Yb
+         })), this.syncTargetWithState(Lb)
```

#### 102. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1060-L1073` → after: `L10102-L10103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R10102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L10102-L10103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L10102-L10103) · [Before (L1060-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L1060-L1073)

```diff
-     }
- 
-     function bC(ss) {
-       return ss.bx(BC)
-     }
- 
-     function cC(ss) {
-       return {
-         blockName: ss.str(),
-         radius: ss.long(),
-         vo: ss.long(),
-         Zk: ss.long(),
-         Qk: ss.long(),
-         Vo: ss.float()
+       isSupportedMediaElement(bb) {
+         return ["AUDIO", "VIDEO"].includes(bb.nodeName)
```

#### 103. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1075-L1089` → after: `L10105-L10106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R10105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L10105-L10106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L10105-L10106) · [Before (L1075-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L1075-L1089)

```diff
-     }
- 
-     function KC(ss) {
-       return ss.bx(cC)
-     }
- 
-     function RC(ss) {
-       return {
-         Zk: ss.long(),
-         Qk: ss.long(),
-         Jk: ss.long(),
-         Ik: ss.bool(),
-         Yk: GC(ss),
-         qo: bC(ss),
-         Ao: KC(ss)
+       reset() {
+         this.mediaMap.clear()
```

#### 104. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1093-L1094` → after: `L10110-L10118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R10110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L10110-L10118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L10110-L10118) · [Before (L1093-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L1093-L1094)

```diff
-     function LC(ss) {
-       return ss.bx(RC)
+     function Lf(bb, Lb) {
+       if ("DIALOG" !== bb.nodeName || bb instanceof bH) return;
+       const Qb = bb,
+         Yb = Qb.open,
+         Vb = Yb && Qb.matches("dialog:modal"),
+         Hb = Qb.getAttribute("rr_open_mode"),
+         Sb = "string" === typeof(null == Lb ? void 0 : Lb.attributes.open) || "string" === typeof Qb.getAttribute("open"),
+         rb = "modal" === Hb;
+       Yb && !(Vb && "non-modal" === Hb || !Vb && rb) || (Qb.isConnected ? (Yb && Qb.close(), Sb && (rb ? Qb.showModal() : Qb.show())) : console.warn("dialog is not attached to the dom", Qb))
```

#### 105. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1097-L1103` → after: `L10121-L10124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R10121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L10121-L10124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L10121-L10124) · [Before (L1097-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L1097-L1103)

```diff
-     function gC(ss) {
-       return 0 === ss.index(2) ? null : function(ss) {
-         return {
-           name: ss.str(),
-           Bo: Ks(ss)
-         }
-       }(ss)
+     function Qf(bb, Lb) {
+       if ("DIALOG" !== bb.nodeName || bb instanceof bH) return;
+       const Qb = bb;
+       Qb.isConnected ? null === Lb.attributes.open && (Qb.removeAttribute("open"), Qb.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", Qb)
```

#### 106. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1105-L1107` → after: `L10126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R10126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L10126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L10126) · [Before (L1105-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L1105-L1107)

```diff
- 
-     function UC(ss) {
-       return 0 === ss.index(2) ? null : function(ss) {
+     const Yf = function(bb) {
```

#### 107. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1109-L1110` → after: `L10128-L10144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R10128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L10128-L10144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L10128-L10144) · [Before (L1109-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L1109-L1110)

```diff
-           terrain: gC(ss),
-           bo: KC(ss)
+           all: bb = bb || new Map,
+           on: function(Lb, Qb) {
+             var Yb = bb.get(Lb);
+             Yb ? Yb.push(Qb) : bb.set(Lb, [Qb])
+           },
+           off: function(Lb, Qb) {
+             var Yb = bb.get(Lb);
+             Yb && (Qb ? Yb.splice(Yb.indexOf(Qb) >>> 0, 1) : bb.set(Lb, []))
+           },
+           emit: function(Lb, Qb) {
+             var Yb = bb.get(Lb);
+             Yb && Yb.slice().map((function(bb) {
+               bb(Qb)
+             })), (Yb = bb.get("*")) && Yb.slice().map((function(bb) {
+               bb(Lb, Qb)
+             }))
+ ... (1 more added lines; see GitHub link above)
```

#### 108. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1112-L1113` → after: `L10146-L10153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R10146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L10146-L10153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L10146-L10153) · [Before (L1112-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L1112-L1113)

```diff
-       }(ss)
-     }
+       },
+       Vf = "[replayer]",
+       Hf = {
+         duration: 500,
+         lineCap: "round",
+         lineWidth: 3,
+         strokeStyle: "red"
+       };
```

#### 109. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1116` → after: `L10156-L10434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R10156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L10156-L10434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L10156-L10434) · [Before (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L1116)

```diff
-       return 0 === ss.index(2) ? null : function(ss) {
+       return bb.type == eS.IncrementalSnapshot && (bb.data.source == KS.TouchMove || bb.data.source == KS.MouseInteraction && bb.data.type == pS.TouchStart)
+     }
+     class rf {
+       constructor(bb, Lb) {
+         var Qb = this;
+         if (Hb(this, "wrapper"), Hb(this, "iframe"), Hb(this, "UNSAFE_replayCanvas", !1), Hb(this, "service"), Hb(this, "speedService"), Hb(this, "config"), Hb(this, "usingVirtualDom", !1), Hb(this, "virtualDom", new xH), Hb(this, "mouse"), Hb(this, "mouseTail", null), Hb(this, " … [truncated]
+             this.iframe.style.display = "inherit";
+             for (const Lb of [this.mouseTail, this.iframe]) Lb && (Lb.setAttribute("width", String(bb.width)), Lb.setAttribute("height", String(bb.height)))
+           })), Hb(this, "applyEventsSynchronously", (bb => {
+             for (const Lb of bb) {
+               switch (Lb.type) {
+                 case eS.DomContentLoaded:
+                 case eS.Load:
+                   continue;
+                 case eS.FullSnapshot:
+                 case eS.Meta:
+ ... (263 more added lines; see GitHub link above)
```

#### 110. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1118-L1119` → after: `L10436-L10642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R10436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L10436-L10642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L10436-L10642) · [Before (L1118-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L1118-L1119)

```diff
-           layers: LC(ss),
-           Go: UC(ss)
+           startTime: bb.timestamp,
+           endTime: Lb.timestamp,
+           totalTime: Lb.timestamp - bb.timestamp
+         }
+       }
+       getCurrentTime() {
+         return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
+       }
+       getTimeOffset() {
+         const {
+           baselineTime: bb,
+           events: Lb
+         } = this.service.state.context;
+         return bb - Lb[0].timestamp
+       }
+       getMirror() {
+ ... (191 more added lines; see GitHub link above)
```

#### 111. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1121` → after: `L10644-L11241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R10644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L10644-L11241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/334.js#L10644-L11241) · [Before (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/334.js#L1121)

```diff
-       }(ss)
+       }
+       async preloadAllImages() {
+         const bb = [];
+         for (const Lb of this.service.state.context.events)
+           if (Lb.type === eS.IncrementalSnapshot && Lb.data.source === KS.CanvasMutation) {
+             bb.push(this.deserializeAndPreloadCanvasEvents(Lb.data, Lb));
+             ("commands" in Lb.data ? Lb.data.commands : [Lb.data]).forEach((bb => {
+               this.preloadImages(bb, Lb)
+             }))
+           } return Promise.all(bb)
+       }
+       preloadImages(bb, Lb) {
+         if ("drawImage" === bb.property && "string" === typeof bb.args[0] && !this.imageMap.has(Lb)) {
+           const bb = document.createElement("canvas"),
+             Lb = bb.getContext("2d"),
+             Qb = null == Lb ? void 0 : Lb.createImageData(bb.width, bb.height);
+ ... (582 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/335.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/335.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6)

#### 1. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4-L9` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/335.js#L4-L7) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/335.js#L4-L9)

```diff
-   44451: (ss, Cs, ts) => {
-     ts.r(Cs), ts.d(Cs, {
-       AchievementsMenuBody: () => Fs,
-       AchievementsTabLabel: () => ns,
-       AchievementsTabShown: () => Gs,
-       default: () => ls
+   44689: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => wb,
+       installListedShaderPack: () => Fb
```

#### 2. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L11-L177` → after: `L9-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/335.js#L9-L21) · [Before (L11-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/335.js#L11-L177)

```diff
-     ts(39280);
-     var ks = ts(49),
-       os = ts(392),
-       Es = ts(12),
-       Ps = ts(1428),
-       Os = ts(1803),
-       zs = ts(44456),
-       hs = ts(44485),
-       ps = ts(44493),
-       xs = ts(44509),
-       Ds = ts(44564),
-       qs = ts(1824),
-       fs = ts(1343);
-     const Hs = 6e4;
-     let Ts = null;
- 
- ... (151 more removed lines; see GitHub link above)
+     var Yb = Qb(8572),
+       Vb = Qb(4877),
+       Hb = Qb(1484),
+       Sb = Qb(8637),
+       rb = Qb(4869),
+       fb = Qb(4862),
+       mb = Qb(8682),
+       Ab = Qb(8671);
+     async function Fb(bb) {
+       const Lb = await (0, Sb.loadPageShaderPackCompiler)();
+       if (null === Lb) return {
+         kind: "failed",
+         reason: "compiler"
```

#### 3. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L179-L221` → after: `L23-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/335.js#L23-L26) · [Before (L179-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/335.js#L179-L221)

```diff
-       return (0, Ss.jsx)("div", {
-         className: "AchievementsMenu",
-         children: (0, Ss.jsxs)("div", {
-           className: "AchievementsMenuInner",
-           children: [(0, Ss.jsxs)("div", {
-             className: "AchievementsMenuHeader",
-             children: [(0, Ss.jsx)(Ds.b, {
-               level: Cs.level,
-               wide: !0
-             }), os && (0, Ss.jsx)(xs.d, {
-               snapshot: Cs,
-               claims: os,
-               className: "AchievementsMenuClaimAll",
-               failedClassName: "AchievementsMenuNotice"
-             }), !Cs.hasRecord && (0, Ss.jsx)("span", {
-               className: "AchievementsMenuNotice",
- ... (27 more removed lines; see GitHub link above)
+       const Qb = await wb(bb, Lb);
+       return "failed" === Qb.kind ? Qb : await (0, mb.saveShaderPack)(Qb.stored, Lb) ? ((0, fb.f)(), Qb) : {
+         kind: "failed",
+         reason: "save"
```

#### 4. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L224-L230` → after: `L29-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L29-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/335.js#L29-L83) · [Before (L224-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/335.js#L224-L230)

```diff
- 
-     function Ps() {
-       return os && performance.now() - os.atMs < ks ? os.key : null
-     }
- 
-     function Os() {
-       os = null
+     async function wb(bb, Lb) {
+       const Qb = await async function(bb) {
+         let {
+           packId: Lb,
+           sourceHash: Qb
+         } = bb;
+         try {
+           const bb = await fetch(`${Hb.clientSideServerUrls.s3Url}/${(0,Yb.U)(Lb,Qb)}`, {
+             headers: {
+               Accept: "application/json"
+             }
+           });
+           if (!bb.ok) return console.error(`Failed to download shader pack ${Lb} (${bb.status})`), null;
+           const Vb = await bb.json();
+           return "object" !== typeof Vb || null === Vb ? (console.error(`Shader pack ${Lb}'s source isn't an object`), null) : Vb
+         } catch (Vb) {
+ ... (39 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/336.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/336.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028)

#### 1. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4-L8` → after: `L5-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/336.js#L5-L24) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/336.js#L4-L8)

```diff
-   44463: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => Es,
-       e: () => Ps,
-       f: () => os
+   44693: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       FirebaseError: () => Yb.b,
+       SDK_VERSION: () => Yb.d,
+       _DEFAULT_ENTRY_NAME: () => Yb.f,
+       Hrb: () => Yb.i,
+       _addOrOverwriteComponent: () => Yb.k,
+       _apps: () => Yb.l,
+       _clearComponents: () => Yb.o,
+       _components: () => Yb.s,
+       _getProvider: () => Yb.w,
+       _registerComponent: () => Yb.A,
+       _removeServiceInstance: () => Yb.D,
+       deleteApp: () => Yb.F,
+       getApp: () => Yb.J,
+       getApps: () => Yb.I,
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L10-L790` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/336.js#L26-L27) · [Before (L10-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/336.js#L10-L790)

```diff
-     var ks = ts(39333);
- 
-     function os(ss) {
-       const Cs = new Map;
-       for (const ks of ss) {
-         var ts;
-         if (ks) Cs.set(ks.currency, (null !== (ts = Cs.get(ks.currency)) && void 0 !== ts ? ts : 0) + ks.amount)
-       }
-       return [...Cs].map((ss => {
-         let [Cs, ts] = ss;
-         return {
-           currency: Cs,
-           amount: ts
-         }
-       }))
-     }
- ... (765 more removed lines; see GitHub link above)
+     var Yb = Qb(44695);
+     (0, Yb.U)("firebase", "9.23.0", "app")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/337.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/337.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557)

#### 1. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/337.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/337.js#L4)

```diff
-   44493: (ss, Cs, ts) => {
+   44707: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L6` → after: `L7-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L7-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/337.js#L7-L30) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/337.js#L6)

```diff
-       c: () => AC
+       $: () => ib,
+       B: () => Fb,
+       D: () => Ab,
+       F: () => wb,
+       H: () => Cb,
+       L: () => Gb,
+       P: () => kb,
+       T: () => gb,
+       X: () => ab,
+       Y: () => lb,
+       Z: () => Tb,
+       bb: () => pb,
+       cb: () => Kb,
+       db: () => Nb,
+       e: () => Xb,
+       h: () => zb,
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L8-L46` → after: `L32-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L32-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/337.js#L32-L48) · [Before (L8-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/337.js#L8-L46)

```diff
-     var ks = ts(49),
-       os = ts(1325),
-       Es = ts.n(os),
-       Ps = ts(39316),
-       Os = ts(1428),
-       zs = ts(1679),
-       hs = ts(6018),
-       ps = ts(44499),
-       xs = ts(39292),
-       Ds = ts(39314),
-       qs = ts(1516);
- 
-     function fs(ss) {
-       let {
-         badge: Cs,
-         rarities: ts,
- ... (23 more removed lines; see GitHub link above)
+     const Yb = function(bb) {
+         const Lb = [];
+         let Qb = 0;
+         for (let Yb = 0; Yb < bb.length; Yb++) {
+           let Vb = bb.charCodeAt(Yb);
+           Vb < 128 ? Lb[Qb++] = Vb : Vb < 2048 ? (Lb[Qb++] = Vb >> 6 | 192, Lb[Qb++] = 63 & Vb | 128) : 55296 === (64512 & Vb) && Yb + 1 < bb.length && 56320 === (64512 & bb.charCodeAt(Yb + 1)) ? (Vb = 65536 + ((1023 & Vb) << 10) + (1023 & bb.charCodeAt(++Yb)), Lb[Qb++] = Vb >> 1 … [truncated]
+         }
+         return Lb
+       },
+       Vb = {
+         byteToCharMap_: null,
+         charToByteMap_: null,
+         byteToCharMapWebSafe_: null,
+         charToByteMapWebSafe_: null,
+         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
+         get ENCODED_VALS() {
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L48-L76` → after: `L50-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L50-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/337.js#L50-L195) · [Before (L48-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/337.js#L48-L76)

```diff
-         children: [(0, qs.jsxs)("span", {
-           className: "AchievementCabinetBadgeTile",
-           children: [(0, qs.jsx)(xs.e, {
-             scope: Ts.scope,
-             id: Ts.id,
-             locked: null === Ts.unlockedAt,
-             hidden: Ts.hidden,
-             lockBadge: !1
-           }), Xs && (0, qs.jsx)("span", {
-             className: Es()("AchievementCabinetBadgeClaim", {
-               Here: Xs.here
-             })
-           }), zs && (0, qs.jsx)("span", {
-             className: "AchievementCabinetBadgeEndsIn",
-             children: (0, Ds.F)(fs, Hs.code, zs)
-           }), Ms && (0, qs.jsx)("span", {
- ... (13 more removed lines; see GitHub link above)
+         get ENCODED_VALS_WEBSAFE() {
+           return this.ENCODED_VALS_BASE + "-_."
+         },
+         HAS_NATIVE_SUPPORT: "function" === typeof atob,
+         encodeByteArray(bb, Lb) {
+           if (!Array.isArray(bb)) throw Error("encodeByteArray takes an array as a parameter");
+           this.init_();
+           const Qb = Lb ? this.byteToCharMapWebSafe_ : this.byteToCharMap_,
+             Yb = [];
+           for (let Vb = 0; Vb < bb.length; Vb += 3) {
+             const Lb = bb[Vb],
+               Hb = Vb + 1 < bb.length,
+               Sb = Hb ? bb[Vb + 1] : 0,
+               rb = Vb + 2 < bb.length,
+               fb = rb ? bb[Vb + 2] : 0,
+               mb = Lb >> 2,
+ ... (130 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L88-L108` → after: `L198-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L198-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/337.js#L198-L243) · [Before (L88-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/337.js#L88-L108)

```diff
-     function vs(ss) {
-       let {
-         friends: Cs,
-         achievementKey: ts,
-         companion: ks
-       } = ss;
-       const {
-         t: os,
-         selectedLanguage: Es
-       } = (0, Os.F)(), Ps = function(ss, Cs, ts) {
-         const ks = (0, As.b)(ss.achHeld, Cs);
-         if (!ks) return null;
-         const os = ks.achNamed.map((Cs => ss.achFriends[Cs]));
-         null !== ks.achWith && (os.push(ss.achFriends[ks.achWith]), os.sort(((ss, Cs) => ss.achName.localeCompare(Cs.achName))));
-         const Es = ss => null !== ts && ss.achName.toLowerCase() === ts.toLowerCase(),
-           Ps = os.some(Es),
- ... (5 more removed lines; see GitHub link above)
+     function Gb() {
+       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
+     }
+ 
+     function Tb() {
+       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Gb())
+     }
+ 
+     function kb() {
+       const bb = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
+       return "object" === typeof bb && void 0 !== bb.id
+     }
+ 
+     function ib() {
+       return "object" === typeof navigator && "ReactNative" === navigator.product
+     }
+ ... (30 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L110-L130` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/337.js#L245) · [Before (L110-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/337.js#L110-L130)

```diff
-       }(Cs, ts, ks);
-       if (!Ps) return null;
-       const hs = Ps.count - Ps.named.length;
-       return (0, qs.jsxs)("div", {
-         className: "AchievementFriendsLine",
-         children: [(0, qs.jsxs)("span", {
-           className: "AchievementFriendsLineCount",
-           children: [(0, qs.jsx)(zs.c, {
-             name: "user-group"
-           }), ls(os, Ps.count.toLocaleString(Es.code), 1 === Ps.count, Ps.others)]
-         }), Ps.named.length > 0 && (0, qs.jsxs)("span", {
-           className: "AchievementFriendsLineNames",
-           children: [Ps.named.map((ss => (0, qs.jsx)(Vs, {
-             friend: ss
-           }, ss.achName))), hs > 0 && (0, qs.jsx)("span", {
-             children: os("achievements:friendsMore", {
- ... (5 more removed lines; see GitHub link above)
+       }))
```

#### 7. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L133-L138` → after: `L248-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L248-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/337.js#L248-L272) · [Before (L133-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/337.js#L133-L138)

```diff
-     function ls(ss, Cs, ts, ks) {
-       return ks ? ts ? ss("achievements:otherFriendsHaveOne") : ss("achievements:otherFriendsHaveMany", {
-         count: Cs
-       }) : ts ? ss("achievements:friendsHaveOne") : ss("achievements:friendsHaveMany", {
-         count: Cs
-       })
+     function sb() {
+       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
+     }
+     class xb extends Error {
+       constructor(bb, Lb, Qb) {
+         super(Lb), this.code = bb, this.customData = Qb, this.name = "FirebaseError", Object.setPrototypeOf(this, xb.prototype), Error.captureStackTrace && Error.captureStackTrace(this, zb.prototype.create)
+       }
+     }
+     class zb {
+       constructor(bb, Lb, Qb) {
+         this.service = bb, this.serviceName = Lb, this.errors = Qb
+       }
+       create(bb) {
+         const Lb = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
+           Qb = `${this.service}/${bb}`,
+           Yb = this.errors[bb],
+ ... (9 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L142-L163` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/337.js#L277-L279) · [Before (L142-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/337.js#L142-L163)

```diff
-       let {
-         friend: Cs
-       } = ss;
-       const ts = (0, ks.useRef)(null);
-       return (0, ks.useEffect)((() => () => {
-         ns.c.release(ts)
-       }), []), (0, qs.jsx)("button", {
-         ref: ts,
-         type: "button",
-         className: "AchievementFriendName",
-         [ns.e]: !0,
-         onClick: () => {
-           const ss = (0, us.e)(Cs.achName);
-           ns.c.toggle(ts, {
-             playerSocialPreview: null !== ss && void 0 !== ss ? ss : Gs(Cs),
-             isFriend: !0,
- ... (6 more removed lines; see GitHub link above)
+       for (const Lb in bb)
+         if (Object.prototype.hasOwnProperty.call(bb, Lb)) return !1;
+       return !0
```

#### 9. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L166-L176` → after: `L282-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L282-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/337.js#L282-L292) · [Before (L166-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/337.js#L166-L176)

```diff
-     function Gs(ss) {
-       return {
-         isError: !1,
-         name: ss.achName,
-         urlId: ss.achUrlId,
-         ranks: [],
-         cosmetics: {},
-         nameColour: Xs.b,
-         location: {
-           status: "offline"
-         }
+     function Jb(bb, Lb) {
+       if (bb === Lb) return !0;
+       const Qb = Object.keys(bb),
+         Yb = Object.keys(Lb);
+       for (const Vb of Qb) {
+         if (!Yb.includes(Vb)) return !1;
+         const Qb = bb[Vb],
+           Hb = Lb[Vb];
+         if (eb(Qb) && eb(Hb)) {
+           if (!Jb(Qb, Hb)) return !1
+         } else if (Qb !== Hb) return !1
```

#### 10. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L186-L296` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/337.js#L300) · [Before (L186-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/337.js#L186-L296)

```diff
-       let {
-         badge: Cs,
-         snapshot: ts,
-         context: os,
-         shownKey: Ps,
-         onShowTier: fs,
-         onClose: Ts,
-         nowMs: Xs
-       } = ss;
-       const {
-         t: As,
-         selectedLanguage: Ss
-       } = (0, Os.F)(), us = (0, ps.u)(Cs, Ps), ns = (0, ps.q)(Cs, us), ls = null === us.unlockedAt, Vs = (0, Ds.i)(As, us), Gs = os.rarities.get(us.key), Fs = ls || us.toClaim ? (0, Ds.O)(As, Ss.code, us.xp) : null, Bs = (0, as.m)(As, Ss.code, us, Xs), Ks = (0, ks.useRef)(null),  … [truncated]
-         after: ys
-       } = (0, hs.e)(Ks, "y", us.key);
-       return (0, ks.useEffect)((() => {
- ... (95 more removed lines; see GitHub link above)
+       return null !== bb && "object" === typeof bb
```
