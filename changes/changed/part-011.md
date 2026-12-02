# Changed — Bundle Modifications Report (Part 011 / 079)

- **Updated at**: `2026-12-03T00:40 JST`
- **Part**: `11 / 79` (**316** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 010](part-010.md) · [Part 012 →](part-012.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/186.js` (31brog.767ccb17 → rnibpp.06cc369f · continued)

- **File**: `bundles/bloxd.io/chunks/js/186.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f)

#### 47. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L637-L642` → after: `L597-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L597-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L597-L611) · [Before (L637-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L637-L642)

```diff
-     function vr(rr, Lr) {
-       return Object.assign((function(rr, tr, pr, sr) {
-         return Lr(this.featureState, rr, tr, pr, sr)
-       }), {
-         xN: rr
-       })
+     function RU(UU) {
+       if (!UU.startsWith("{")) return UU;
+       let oU;
+       try {
+         oU = JSON.parse(UU)
+       } catch {
+         return UU
+       }
+       return function(UU) {
+         if (null === (0, qU.Xe)(UU)) return !1;
+         const {
+           params: oU
+         } = UU;
+         return void 0 === oU || "object" === typeof oU && null !== oU && Object.values(oU).every((UU => "string" === typeof UU))
+       }(oU) ? oU : UU
```

#### 48. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L646-L672` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L617) · [Before (L646-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L646-L672)

```diff
-       const Lr = class extends Br.d {
-           constructor(Lr, tr) {
-             const pr = (0, er.db)(Lr),
-               sr = pr && (0, er.B)(pr, rr.name);
-             for (var Kr = arguments.length, Cr = new Array(Kr > 2 ? Kr - 2 : 0), br = 2; br < Kr; br++) Cr[br - 2] = arguments[br];
-             super(Lr, rr.name, rr.priority, sr ? sr.defines : rr.defines(...Cr), !1), this.featureState = void 0, this.featureState = tr, this._pluginManager._addPlugin(this), this._enable(!0), (0, er.E)(this._material, rr, this.featureState, this._pluginDefineNames)
-           }
-           getClassName() {
-             return rr.className
-           }
-           isCompatible(rr) {
-             return rr === Zr.d.GLSL || rr === Zr.d.WGSL
-           }
-         },
-         tr = (0, ar.i)(rr);
-       for (const [pr, sr] of Object.entries(ar.d)) {
- ... (11 more removed lines; see GitHub link above)
+       return (0, DU.B)(VU.e.get().getCurrentLanguageCode(), UU.translationKey, UU.params)
```

#### 49. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L679-L781` → after: `L620-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L620-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L620-L622) · [Before (L679-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L679-L781)

```diff
-     function lr(rr, Lr, tr) {
-       return (0, cr.i)(tr, Lr.urls, (() => async function(rr, Lr, tr) {
-         const {
-           width: pr
-         } = rr[0].getSize(), sr = rr.map(((rr, tr) => {
-           var sr;
-           const Kr = Math.round(rr.getSize().height / pr),
-             Cr = null === Lr || void 0 === Lr ? void 0 : Lr[tr];
-           return {
-             pixels: Cr && Cr.byteLength === pr * pr * Kr * 4 ? Cr : null !== (sr = fr.get(rr.getInternalTexture())) && void 0 !== sr ? sr : rr._readPixelsSync(),
-             layers: Kr
-           }
-         })), Kr = Math.min(tr.zB().getCaps().texture2DArrayMaxLayerCount, 256), br = (0, cr.e)(sr, pr, Kr).map((rr => {
-           let {
-             pixels: Lr,
-             layers: sr
- ... (87 more removed lines; see GitHub link above)
+     function MU(UU) {
+       const oU = RU(UU);
+       return "string" === typeof oU ? oU : kU(oU)
```

#### 50. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L784-L824` → after: `L625-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L625-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L625-L630) · [Before (L784-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L784-L824)

```diff
-     function dr(rr, Lr) {
-       if (!(Lr instanceof pr.StandardMaterial) || Lr.specularTexture) return;
-       const {
-         r: tr,
-         g: sr,
-         b: Kr
-       } = Lr.specularColor;
-       0 === tr && 0 === sr && 0 === Kr && (rr.SPECULARTERM = !1)
-     }(0, Rr.g)({
-       disableUnusedSpecularTerm: dr
-     });
-     var Ir = tr(39492),
-       Xr = tr(39742);
-     const Mr = new RegExp(`^#define ${Sr.c}\\s*$`, "m");
-     class hr extends(wr(Sr.h)) {
-       constructor(rr, Lr) {
- ... (25 more removed lines; see GitHub link above)
+     function ZU(UU) {
+       const oU = RU(UU);
+       return "string" === typeof oU ? oU : kU({
+         translationKey: "moderation:kicked",
+         params: {
+           reason: kU(oU)
```

#### 51. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L826-L836` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L632) · [Before (L826-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L826-L836)

```diff
-         return null !== Lr.effect
-       }
-       dispose(rr) {
-         this.oB = !0, super.dispose(rr)
-       }
-     }
-     class mr extends(wr(Nr.b)) {}
-     const Gr = new Map;
- 
-     function Qr(rr, Lr) {
-       Gr.set(rr, Lr)
+       })
```

#### 52. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L922` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L635) · [Before (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L922)

```diff
-   43774: (rr, Lr, tr) => {
+   39394: (UU, oU, yU) => {
```

#### 53. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L926` → after: `L639-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L639-L640) · [Before (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L926)

```diff
-       i: () => yr
+       i: () => PU,
+       m: () => TU
```

#### 54. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L928-L1027` → after: `L642-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L642-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L642-L656) · [Before (L928-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L928-L1027)

```diff
-     var pr = tr(43761),
-       sr = tr(42830),
-       Kr = tr(43092),
-       Cr = tr(43197),
-       br = tr(43767),
-       kr = tr(43195),
-       Sr = tr(39610);
-     class Rr extends Cr.b {
-       constructor() {
-         super(...arguments), this.model = null, this.onGeometryUpdated = (rr, Lr) => {
-           this.releaseUnlessInstanced(Lr)
-         }, this.onLinked = null
-       }
-       link(rr) {
-         var Lr;
-         (0, Sr.r)(rr), this.model = rr, null === (Lr = this.onLinked) || void 0 === Lr || Lr.call(this, rr)
- ... (84 more removed lines; see GitHub link above)
+     var qU = yU(411),
+       RU = yU(785),
+       DU = yU(799),
+       VU = yU(38);
+     const kU = {
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
+       },
+       MU = "playSessionGameNameWithVariation",
+       ZU = "wasMatchmakePlayer";
+ 
+     function nU() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VU.n;
+       (0, DU.k)(UU, kU)
```

#### 55. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L1030-L1048` → after: `L659-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L659-L660) · [Before (L1030-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L1030-L1048)

```diff
-     function Nr(rr, Lr, tr) {
-       let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new br.c(rr, tr);
-       const sr = (0, Sr.n)(Lr),
-         {
-           positions: Kr,
-           normals: Nr,
-           uvs: yr,
-           indices: qr,
-           named: Br = {}
-         } = Lr,
-         ar = new kr.b;
-       ar.positions = Kr, ar.normals = null !== Nr && void 0 !== Nr ? Nr : null, ar.uvs = null !== yr && void 0 !== yr ? yr : null, ar.indices = qr;
-       const er = new Rr(Cr.b.RandomId(), tr, ar, !1, pr);
-       for (const {
-           kind: Cr,
-           components: br
- ... (3 more removed lines; see GitHub link above)
+     function TU() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VU.n).setItem(ZU, !0)
```

#### 56. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L1051-L1065` → after: `L663-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L663-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L663-L688) · [Before (L1051-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L1051-L1065)

```diff
-     function yr(rr, Lr, tr) {
-       let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const sr = new br.c(rr, tr),
-         {
-           positions: Kr,
-           normals: Cr,
-           uvs: Sr,
-           indices: Rr
-         } = Lr;
-       return Object.assign(new kr.b, {
-         positions: Kr,
-         normals: Cr,
-         uvs: Sr,
-         indices: Rr
-       }).applyToMesh(sr, pr), sr
+     function hU() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VU.n;
+       return (0, DU.d)(UU, kU)
+     }
+ 
+     function PU(UU) {
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VU.n;
+       const yU = (0, DU.d)(oU, kU),
+         nU = function(UU) {
+           const oU = UU.getItem(MU);
+           return "string" !== typeof oU ? null : oU
+         }(oU),
+         TU = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VU.n).getItem(ZU)
+         }(oU);
+       let hU;
+ ... (10 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L1068-L1089` → after: `L691-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L691-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L691-L766) · [Before (L1068-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L1068-L1089)

```diff
-   43759: (rr, Lr, tr) => {
-     function pr(rr, Lr, tr) {
-       const pr = Lr * Lr * 4,
-         sr = rr[0].layers,
-         Kr = sr * (rr.length - 1) + rr[rr.length - 1].layers,
-         Cr = new Uint8Array(Kr * pr);
-       rr.forEach(((Lr, tr) => {
-         const Kr = tr + 1 < rr.length ? Math.min(Lr.layers, sr) : Lr.layers;
-         Cr.set(new Uint8Array(Lr.pixels.buffer, Lr.pixels.byteOffset, Kr * pr), tr * sr * pr)
-       }));
-       const br = Math.max(1, Math.min(Kr, tr || Kr));
-       if (br === Kr) return [{
-         pixels: Cr,
-         layers: Kr
-       }];
-       const kr = [];
- ... (6 more removed lines; see GitHub link above)
+   39385: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => sU,
+       g: () => rU
+     });
+     var qU = yU(1320),
+       RU = yU(236),
+       DU = yU(406),
+       VU = yU(741),
+       kU = yU(3343),
+       MU = yU(411),
+       ZU = yU(1327),
+       nU = yU(770),
+       TU = yU(811),
+       hU = yU(5887),
+       PU = yU(99),
+ ... (60 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L1094-L1095` → after: `L772-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L772-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L772-L773) · [Before (L1094-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L1094-L1095)

```diff
-       e: () => pr,
-       i: () => Kr
+       b: () => PU,
+       f: () => hU
```

#### 59. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L1097` → after: `L775-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L775-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L775-L780) · [Before (L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L1097)

```diff
-     const sr = new WeakMap;
+     const qU = "ue:",
+       RU = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
+       DU = "[A-Za-z0-9]{1,24}",
+       VU = 15,
+       kU = new RegExp(`^${DU}$`);
+     new RegExp(`^${qU}(${[...RU,"other"].join("|")}):(?:n|k(${DU})|b(0|[1-9][0-9]?)):([01])([01])$`);
```

#### 60. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L1099-L1113` → after: `L782-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L782-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/186.js#L782-L810) · [Before (L1099-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/186.js#L1099-L1113)

```diff
-     function Kr(rr, Lr, tr) {
-       var pr, Kr;
-       const Cr = null !== (pr = sr.get(rr)) && void 0 !== pr ? pr : new Map;
-       sr.set(rr, Cr);
-       const br = null !== (Kr = Cr.get(Lr[0])) && void 0 !== Kr ? Kr : [];
-       Cr.set(Lr[0], br);
-       const kr = br.find((rr => rr.urls.length === Lr.length && rr.urls.every(((rr, tr) => rr === Lr[tr]))));
-       if (kr) return kr.built;
-       const Sr = {
-         urls: [...Lr],
-         built: tr()
-       };
-       return br.push(Sr), Sr.built.catch((() => {
-         br.splice(br.indexOf(Sr), 1)
-       })), Sr.built
+     function MU(UU, oU, yU, DU, MU) {
+       const ZU = "string" === typeof UU && RU.includes(UU) ? UU : "other";
+       let nU = "n";
+       return "string" === typeof oU ? nU = kU.test(oU) ? `k${oU}` : "n" : "number" === typeof yU && Number.isInteger(yU) && yU >= 0 && yU <= VU && (nU = `b${yU}`), `${qU}${ZU}:${nU}:${DU?1:0}${MU?1:0}`
+     }
+     var ZU = yU(2014),
+       nU = yU(2107);
+     let TU = null;
+ 
+     function hU(UU) {
+       const oU = UU instanceof Element && UU !== document.body && UU !== document.documentElement && !(0, ZU.s)(UU) && !UU.closest("#root");
+       return {
+         editable: (0, nU.b)(UU),
+         outsideView: oU
+       }
+     }
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/187.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/187.js` (84 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3)

#### 1. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4-L7) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L4)

```diff
-   41420: (rr, Lr, tr) => {
+   42080: (UU, oU, yU) => {
+     function qU(UU) {
+       return !(!UU.lobbyLeaderboardInfo && !UU.lobbyManage)
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L9-L14` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L16-L17) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L9-L14)

```diff
-     var pr = tr(33);
-     let sr = !1;
- 
-     function Kr() {
-       return sr
-     }
+     var qU = yU(28),
+       RU = yU(2367);
```

#### 3. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L17` → after: `L20-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L20-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L20-L33) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L17)

```diff
-       sr !== rr && (sr = rr, pr.l.qN("replayViewer|videoExportChanged"))
+       let {
+         taskId: oU,
+         progress: yU
+       } = UU;
+       const qU = RU.d.get("_tasks");
+       null !== qU && void 0 !== qU && qU[oU] && RU.d.apply({
+         _tasks: {
+           ...qU,
+           [oU]: {
+             ...qU[oU],
+             progress: yU
+           }
+         }
+       })
```

#### 4. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L20` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L39) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L20)

```diff
-   38539: (rr, Lr, tr) => {
+   41964: (UU, oU, yU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L23-L26` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L42-L43) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L23-L26)

```diff
-       e: () => br,
-       g: () => Sr,
-       h: () => kr,
-       l: () => wr
+       f: () => qy,
+       h: () => Ry
```

#### 6. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L28-L30` → after: `L45-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L45-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L45-L54) · [Before (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L28-L30)

```diff
-     var pr = tr(677),
-       sr = tr(2017),
-       Kr = tr(6082);
+     var qU = yU(2772),
+       RU = yU(183),
+       DU = yU(224),
+       VU = yU(741),
+       kU = yU(38),
+       MU = yU(2794),
+       ZU = yU(2895),
+       nU = yU(2861),
+       TU = yU(1477);
+     const hU = new WeakMap;
```

#### 7. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L33-L49` → after: `L57-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L57-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L57-L93) · [Before (L33-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L33-L49)

```diff
-         this.width = rr, this.Ky = Lr, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(rr * Lr)
-       }
-       push(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const tr = this.data,
-           pr = this.next * this.width;
-         for (let sr = 0; sr < this.width; sr++) tr[pr + sr] = rr[Lr + sr];
-         this.next = (this.next + 1) % this.Ky, this.size = Math.min(this.size + 1, this.Ky)
-       }
-       rows() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
-         const tr = [],
-           pr = (this.next - this.size + this.Ky) % this.Ky;
-         for (let sr = 0; sr < this.size; sr++) {
-           const Kr = (pr + sr) % this.Ky * this.width;
- ... (1 more removed lines; see GitHub link above)
+         let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
+           oPU: !0
+         };
+         this.callbacks = oU, this.options = yU, this.uDU = void 0, this.sessionId = void 0, this.QJ = [], this.yPU = !1, this.Np = !1, this.qPU = void 0, this.eJ = 0, this.XMU = 0, this.RPU = (UU, oU) => {
+           if (this.Np) return;
+           const yU = Number(UU);
+           this.yPU ? this.DPU(yU, oU) : this.QJ.push({
+             id: yU,
+             payload: oU
+           })
+         }, this.dispose = () => {
+           this.Np || (this.Np = !0, hU.delete(this), this.QJ.length = 0, this.qPU())
+         }, this.uDU = UU, this.sessionId = UU.sessionId, hU.set(this, []), this.qPU = this.VPU()
+       }
+       kPU(UU) {
+         this.qPU(), this.uDU = UU, this.sessionId = UU.sessionId, this.eJ = 0, this.XMU = 0, this.qPU = this.VPU()
+ ... (21 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L53-L54` → after: `L96-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L96-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L96-L141) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L53-L54)

```diff
-       lines() {
-         return this.rows().map((rr => rr.join(",")))
+       nPU() {
+         for (const {
+             id: UU,
+             payload: oU
+           }
+           of this.QJ) {
+           if (this.Np) break;
+           this.DPU(UU, oU)
+         }
+         this.QJ.length = 0
+       }
+       FQ() {
+         return this.Np
+       }
+       TPU() {
+         if (this.yPU || this.Np) throw new Error("Trying to getOnMessageRegistrationHandler after registration finished");
+ ... (30 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L57-L90` → after: `L144-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L144-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L144-L217) · [Before (L57-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L57-L90)

```diff
-     const br = 10,
-       kr = {
-         idle: 0,
-         eN: 1,
-         JI: 2,
-         mI: 3,
-         Te: 4
-       },
-       Sr = {
-         none: 0,
-         skipped: 1,
-         paced: 2,
-         drawn: 3
-       },
-       Rr = {
-         lockGained: 1,
- ... (18 more removed lines; see GitHub link above)
+     let pU = 0;
+     var mU = yU(2803);
+     class CU extends PU {
+       constructor(UU) {
+         super(UU, {
+           hPU: () => ((0, kU.u)(!0) && (0, qU.ZJ)(), !kU.q),
+           ZPU: (UU, oU) => {
+             var yU;
+             null === (yU = (0, MU.g)()) || void 0 === yU || yU.Bm(UU, oU)
+           }
+         }, {
+           oPU: !1
+         }), (0, mU.g)(UU)
+       }
+       bJ(UU, oU) {
+         return !!(0, mU.l)((0, mU.e)(), this.uDU, UU, oU) && (this.PPU(), !0)
+ ... (58 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L93` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L220) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L93)

```diff
-       return "js" === rr ? Rr.jsClient : Rr.wasmClient
+       UU.zDU = new Set, UU.gDU = new Set, UU.vDU = new Set, UU.LDU = new Set, UU.tDU = [], UU.IDU = [], UU.MUU = new Set, UU.rR = [], UU.ZUU = []
```

#### 11. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L96-L97` → after: `L223-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L223-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L223-L316) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L96-L97)

```diff
-       constructor() {
-         this.steps = new Cr(br, Nr), this.events = new Cr(qr.length, Nr), this.frames = new Cr(Br.length, Nr), this.cameraSets = new Cr(Kr.e, 256), this.changes = new Cr(er.length, 256)
+       constructor(UU) {
+         this.Lh = UU
+       }
+       register(UU) {
+         const oU = this.Lh,
+           yU = (0, MU.d)();
+         UU.iC(ZU.S, (UU => {
+           oU.gT.zDU.add(UU), oU.gT.gDU.delete(UU)
+         })), UU.iC(ZU.Y, (UU => {
+           oU.gT.gDU.add(UU), oU.gT.zDU.delete(UU)
+         })), UU.iC(ZU.ee, (UU => {
+           oU.gT.gDU.delete(UU), oU.gT.zDU.delete(UU)
+         })), UU.iC(ZU.W, (UU => {
+           oU.gT.vDU.add(UU), oU.gT.LDU.delete(UU)
+         })), UU.iC(ZU.cb, (UU => {
+           oU.gT.LDU.add(UU), oU.gT.vDU.delete(UU)
+ ... (78 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L100-L102` → after: `L319-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L319-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L319-L448) · [Before (L100-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L100-L102)

```diff
-     const wr = new class {
-       constructor() {
-         this.rings = null, this.sample = new Float64Array(qr.length), this.startedClient = null, this.startedAtMs = 0
+     var QU = yU(40038),
+       AU = yU(39265),
+       HU = yU(41011),
+       bU = yU(40843),
+       xU = yU(41025);
+     class NU {
+       constructor(UU, oU) {
+         this.Lh = UU, this.setUpQueuedEntity = oU
+       }
+       register(UU) {
+         const oU = this.Lh,
+           yU = (0, MU.d)();
+         UU.iC(ZU.O, (UU => {
+           let {
+             KD: oU,
+             eD: yU
+ ... (114 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L104-L105` → after: `L450-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L450-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L450-L463) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L104-L105)

```diff
-       get client() {
-         return this.startedClient
+     }
+     var zU = yU(41990),
+       vU = yU(40036),
+       tU = yU(3347),
+       gU = yU(41039),
+       LU = yU(39235),
+       IU = yU(39243),
+       BU = yU(39953),
+       jU = yU(40064),
+       SU = yU(41043),
+       dU = yU(41995);
+     class uU {
+       constructor(UU, oU) {
+         this.Lh = UU, this.setUpQueuedEntity = oU
```

#### 14. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L107-L108` → after: `L465-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L465-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L465-L527) · [Before (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L107-L108)

```diff
-       start(rr, Lr) {
-         this.startedClient = rr, this.startedAtMs = performance.now(), null !== this.rings ? this.change(Zr(rr)) : Lr && this.allocate()
+       register(UU) {
+         const oU = this.Lh,
+           yU = (0, MU.d)();
+         UU.iC(ZU.dd, (UU => {
+           let {
+             eId: yU,
+             settings: qU
+           } = UU;
+           (0, jU.d)(yU);
+           for (const oU in qU)(0, jU.c)(yU, oU, qU[oU]);
+           if ("canSee" in qU && oU.YG.DRU(yU, "hidingMeshManager")) {
+             const UU = oU.YG.getState(yU, "hidingMeshManager");
+             UU.canSee = (0, SU.e)("canSee", qU.canSee), UU._forceUpdate = !0
+           }
+         })), UU.iC(ZU.F, (UU => {
+           let {
+ ... (47 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L110-L111` → after: `L529-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L529-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L529-L534) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L110-L111)

```diff
-       lockGained() {
-         this.allocate(), this.change(Rr.lockGained)
+     }
+     var XU = yU(40693),
+       EU = yU(40648);
+     class WU {
+       constructor(UU) {
+         this.Lh = UU
```

#### 16. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L113-L114` → after: `L536-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L536-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L536-L653) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L113-L114)

```diff
-       allocate() {
-         null === this.rings && (this.rings = new vr, null !== this.startedClient && this.changeAt(this.startedAtMs, Zr(this.startedClient), 1))
+       register(UU) {
+         const oU = this.Lh,
+           yU = (0, MU.d)();
+ 
+         function qU() {
+           return oU.YG.SRU(oU.zW)
+         }
+         UU.iC(ZU.xc, (UU => {
+           let {
+             CU: yU,
+             wU: qU,
+             KU: RU,
+             FU: DU,
+             eU: VU,
+             lU: kU,
+             sU: MU,
+ ... (102 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L116-L118` → after: `L655-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L655-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L655-L666) · [Before (L116-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L116-L118)

```diff
-       step(rr, Lr) {
-         var tr;
-         rr[Lr + 6] !== kr.Te && (null === (tr = this.rings) || void 0 === tr || tr.steps.push(rr, Lr))
+     }
+     var cU = yU(7938),
+       iU = yU(40517),
+       fU = yU(422),
+       Uo = yU.n(fU),
+       oo = yU(5887),
+       yo = yU(40590),
+       qo = yU(41186),
+       Ro = yU(40512);
+     class Do {
+       constructor(UU, oU) {
+         this.Lh = UU, this.setUpQueuedEntity = oU
```

#### 18. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L120-L122` → after: `L668-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L668-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L668-L785) · [Before (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L120-L122)

```diff
-       cameraSet(rr, Lr) {
-         var tr;
-         null === (tr = this.rings) || void 0 === tr || tr.cameraSets.push(rr, Lr)
+       register(UU) {
+         const oU = this.Lh,
+           yU = (0, MU.d)();
+         UU.iC(ZU.jf, (UU => {
+           let {
+             pD: yU,
+             mD: RU,
+             CD: DU,
+             wD: VU
+           } = UU;
+           const kU = [RU, DU, VU];
+           oU.YG.setPosition(oU.zW, kU), (0, qU.sendColyMessage)(ZU.Rg, {
+             OZ: yU,
+             JZ: oo.e
+           }), wU.m.MT("localPlayerTeleported", {
+             pos: kU,
+ ... (102 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L124-L128` → after: `L787-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L787-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L787-L841) · [Before (L124-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L124-L128)

```diff
-       mouseMove(rr, Lr) {
-         const tr = this.rings;
-         if (null === tr) return;
-         const pr = this.sample;
-         pr[0] = rr.timeStamp, pr[1] = performance.now(), pr[2] = rr.movementX, pr[3] = rr.movementY, pr[4] = Lr ? 1 : 0, tr.events.push(pr)
+     }
+ 
+     function Vo(UU, oU, yU, qU, RU) {
+       let DU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       if (!UU.YG.jRU(UU.zW)) return console.log("Got resync inven but don't have inven component"), void oU.acknowledge(qU);
+       DU && console.error("Had to sync inven"), oU.wqU(qU, RU) && yU.MT("chestToggleFromServer", !1, !0), yU.MT("syncedInvenFromServer")
+     }
+     var ko = yU(42010),
+       Mo = yU(10700),
+       Zo = yU(42016),
+       no = yU(2376);
+     var To = yU(5876);
+ 
+     function ho(UU) {
+       const oU = UU.gT;
+       let yU = 0,
+ ... (39 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L130-L134` → after: `L843-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L843-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L843-L852) · [Before (L130-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L130-L134)

```diff
-       frame(rr, Lr, tr, pr) {
-         const sr = this.rings;
-         if (null === sr || pr === Sr.none) return;
-         const Kr = this.sample;
-         Kr[0] = performance.now(), Kr[1] = rr, Kr[2] = Lr, Kr[3] = tr, Kr[4] = pr, sr.frames.push(Kr)
+     }
+     var Po = yU(42018),
+       po = yU(1870),
+       mo = yU(4417),
+       Co = yU(2215),
+       wo = yU(4608),
+       Ko = yU(6277);
+     class Fo {
+       constructor(UU, oU, yU) {
+         this.Lh = UU, this.gameNameWithVariation = oU, this.connectionResume = yU, this.stopChunkReports = () => {}, this.replayResume = null
```

#### 21. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L136-L138` → after: `L854-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L854-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L854-L855) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L136-L138)

```diff
-       change(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         this.changeAt(performance.now(), rr, Lr)
+       clearUiRequestsAndQTEs() {
+         Ko.e.reset(), (0, ko.d)()
```

#### 22. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L140-L144` → after: `L857-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L857-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L857-L881) · [Before (L140-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L140-L144)

```diff
-       changeAt(rr, Lr, tr) {
-         const pr = this.rings;
-         if (null === pr) return;
-         const sr = this.sample;
-         sr[0] = rr, sr[1] = Lr, sr[2] = tr, pr.changes.push(sr)
+       startChunkReports() {
+         const UU = function(UU) {
+             let oU = null,
+               yU = -1 / 0,
+               RU = null;
+             const DU = () => {
+                 RU = null;
+                 const DU = Math.ceil(UU.uL[0]),
+                   VU = Math.ceil(UU.uL[1]);
+                 oU && oU[0] === DU && oU[1] === VU || (oU = [DU, VU], yU = performance.now(), (0, qU.sendColyMessage)(ZU.lg, {
+                   tn: DU,
+                   gn: VU
+                 }))
+               },
+               VU = () => {
+                 null === RU && (RU = setTimeout(DU, Math.max(0, yU + 250 - performance.now())))
+ ... (9 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L146-L149` → after: `L883-L1289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L883-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L883-L1289) · [Before (L146-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L146-L149)

```diff
-       dumpText() {
-         var rr, Lr;
-         const tr = this.rings;
-         return [`look records (${this.startedClient}): ${yr.join(",")}`, ...null !== (rr = null === tr || void 0 === tr ? void 0 : tr.steps.lines()) && void 0 !== rr ? rr : [], `mousemove events: ${qr.join(",")}`, ...null !== (Lr = null === tr || void 0 === tr ? void 0 : tr.event … [truncated]
+       restartChunkStreaming() {
+         (0, yo.o)(this.Lh, (0, MU.d)().recentChunkEdits.chunksEditedSince(this.connectionResume.getDroppedAt() - Po.c)), this.startChunkReports()
+       }
+       register(UU) {
+         const oU = this.Lh,
+           yU = (0, MU.d)();
+         UU.iC(ZU.$c, (UU => {
+           KU.d.applyNewClientOptions(UU)
+         })), UU.iC(ZU.xd, (UU => {
+           mo.e.onReceiveColyseusPing(UU)
+         })), UU.iC(ZU.Ge, (UU => {
+           let {
+             key: oU,
+             value: yU
+           } = UU;
+           (0, FU.setCookie)(this.gameNameWithVariation, oU, yU)
+ ... (391 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L151` → after: `L1291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R1291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L1291) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L151)

```diff
-       toJson(rr, Lr) {
+       detachRoom() {
```

#### 25. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L153-L162` → after: `L1293-L1420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R1293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L1293-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L1293-L1420) · [Before (L153-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L153-L162)

```diff
-         const sr = rr - 6e4,
-           Kr = this.rings,
-           Cr = function(rr, Lr) {
-             var tr;
-             let pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const Kr = null !== (tr = null === rr || void 0 === rr ? void 0 : rr.rows(pr, sr)) && void 0 !== tr ? tr : [];
-             return {
-               columns: Lr,
-               fromMs: 0 === Kr.length ? null : Kr[0][pr],
-               rows: Kr
+         null === (UU = this.detachRoomListeners) || void 0 === UU || UU.call(this), this.detachRoomListeners = null, this.attachedRoom = null
+       }
+       onConnectionDropped(UU, oU) {
+         (0, bo.reportClientError)("disconnect", "Left room", oU), this.isResuming() || (this.droppedAt = Date.now()), this.detachRoom(), qU.offlineInputReplay.onConnectionLost(), this.setSuspended(!0), this.session.onConnectionLost(UU.reconnectionToken)
+       }
+       resumeOnRoom(UU) {
+         if (!this.listener.isLive()) return console.warn("Left the game while reconnecting, leaving the resumed room"), UU.leave(!0), void this.dispose();
+         console.log("Reconnected to the game server, waiting for the game to resume"), (0, dU.p)(), qU.offlineInputReplay.onConnectionReplaced(), this.msgHandler.kPU(UU), this.listener.onReconnected(UU), this.attachRoom(UU)
+       }
+     }
+     var No = yU(2880),
+       zo = yU(2886),
+       vo = yU(1667),
+       to = yU(1569),
+       go = yU(6134),
+       Lo = yU(5001),
+ ... (112 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L165-L176` → after: `L1423-L1472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L1423-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L1423-L1472) · [Before (L165-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L165-L176)

```diff
-         return {
-           version: pr.c,
-           client: null !== (tr = this.startedClient) && void 0 !== tr ? tr : "not started",
-           savedAt: (new Date).toISOString(),
-           savedAtMs: rr,
-           keptMs: 6e4,
-           page: window.location.href,
-           userAgent: navigator.userAgent,
-           devicePixelRatio: window.devicePixelRatio,
-           screen: {
-             width: window.screen.width,
-             height: window.screen.height
+           if (oU instanceof Eo.f) return console.warn("Seat request timed out", this.lobbyName, this.gameNameWithVariation), {
+             success: !1,
+             failDetails: {
+               reason: oU.message,
+               requiresRefresh: !1,
+               canReconnect: !1,
+               gameServerUnreachable: "timedOut",
+               joinFailure: (0, Wo.c)(oU, oU.leg)
+             }
+           };
+           UU.Bm(`Failed to connect to bloxd room, check your internet connection. lobbyName: ${this.lobbyName}, gameNameWithVariation: ${this.gameNameWithVariation} code: ${oU.code}\n`, oU);
+           const qU = oU.code;
+           return qU === DU.d.serverUpdating.code ? (this.goToUpdateWaiting(), {
+             success: !1,
+             failDetails: {
+               reason: DU.d.serverUpdating.text,
+ ... (34 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L178-L188` → after: `L1474-L1535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R1474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L1474-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L1474-L1535) · [Before (L178-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L178-L188)

```diff
-           aZ: null !== document.pointerLockElement,
-           visibility: document.visibilityState,
-           ...Lr,
-           outcomes: kr,
-           frameKinds: Sr,
-           changes: Rr,
-           lookSteps: Cr(null === Kr || void 0 === Kr ? void 0 : Kr.steps, yr),
-           mouseMoves: Cr(null === Kr || void 0 === Kr ? void 0 : Kr.events, qr, 1),
-           frames: Cr(null === Kr || void 0 === Kr ? void 0 : Kr.frames, Br),
-           cameraSets: Cr(null === Kr || void 0 === Kr ? void 0 : Kr.cameraSets, ar),
-           pageChanges: Cr(null === Kr || void 0 === Kr ? void 0 : Kr.changes, er)
+           canReconnect: !UU,
+           canPlayAgain: UU,
+           requiresRefresh: !1,
+           automaticallyReconnect: !1
+         }), (0, po.navigatePreserveSearch)("/")
+       }
+       sinceJoined() {
+         return null === this.joinedAt ? "" : (0, zo.c)(performance.now() - this.joinedAt)
+       }
+       onRoomLeft(UU, oU) {
+         var yU;
+         if (UU === DU.d.gameOrPluginKick.code) return;
+         if (console.log(`Left room with code ${UU}`), UU === DU.d.serverUpdating.code) return (0, bo.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, MU.d)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
+         this.Lh.Bm(`Kicked from server with code ${UU}`, new Error);
+         const qU = Object.keys(DU.d).find((oU => DU.d[oU].code === UU));
+         (0, bo.reportClientError)("disconnect", "Left room", null !== qU && void 0 !== qU ? qU : String(UU)), Uy.b.leftGame(this.gameNameWithVariation, UU);
+ ... (46 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L191-L195` → after: `L1553-L1844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L1553-L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L1553-L1844) · [Before (L191-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L191-L195)

```diff
-       save(rr) {
-         const Lr = JSON.stringify(this.toJson(performance.now(), rr));
-         (0, sr.b)(new Blob([Lr], {
-           type: "application/json"
-         }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
+     }
+   },
+   41970: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => Ey,
+       c: () => oq
+     });
+     var qU, RU, DU, VU, kU, MU, ZU, nU, TU, hU, PU, pU, mU, CU, wU, KU, FU, eU, lU, sU, rU, aU, OU, JU, GU, YU, QU, AU, HU, bU, xU, NU, zU, vU, tU, gU, LU, IU, BU, jU, SU, dU, uU, XU, EU, WU, cU, iU, fU, Uo, oo, yo, qo, Ro, Do, Vo, ko, Mo, Zo, no, To, ho, Po, po, mo, Co, wo, Ko,  … [truncated]
+       oy = yU(40038),
+       yy = yU(41977),
+       qy = yU(41985),
+       Ry = yU(10984),
+       Dy = yU(730),
+       Vy = yU(727),
+       ky = yU(39312);
+     let My = (qU = (0, Ry.type)("number"), RU = (0, Ry.type)("number"), DU = (0, Ry.type)("number"), VU = (0, Ry.type)("number"), kU = (0, Ry.type)("number"), MU = (0, Ry.type)("number"), ZU = (0, Ry.type)("string"), nU = class extends Ry.Schema {
+ ... (276 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L199-L205` → after: `L3882-L3885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R3882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L3882-L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L3882-L3885) · [Before (L199-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L199-L205)

```diff
-   38535: (rr, Lr, tr) => {
-     tr.r(Lr), tr.d(Lr, {
-       LOOK_DEBUG_HEADER: () => Rr,
-       endLookDebugTake: () => Zr,
-       noteLookDroppedCopy: () => vr,
-       saveLookCapture: () => wr,
-       startLookDebug: () => er
+   42070: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => DU,
+       g: () => VU
```

#### 30. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L207-L213` → after: `L3887-L3892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R3887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L3887-L3892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L3887-L3892) · [Before (L207-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L207-L213)

```diff
-     var pr = tr(6082),
-       sr = tr(4217),
-       Kr = tr(2203);
-     const Cr = new Map(Object.entries(pr.j).map((rr => {
-       let [Lr, tr] = rr;
-       return [tr, Lr]
-     })));
+     var qU = yU(41369);
+     let RU = !1;
+ 
+     function DU() {
+       return RU
+     }
```

#### 31. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L216` → after: `L3895-L3900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R3895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L3895-L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L3895-L3900) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L216)

```diff
-       return (0, Kr.B)(rr).toFixed(1)
+       RU = UU, UU ? qU.h.setMultiplierType("emoteWheel", 0) : qU.h.removeMultiplier("emoteWheel")
+     }
+   },
+   42078: (UU, oU, yU) => {
+     function qU(UU) {
+       return Boolean(UU.MJ.useInventory && UU.MJ.useFullInventory && UU.YG.uRU(UU.zW))
```

#### 32. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L220` → after: `L3914-L3917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R3914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L3914-L3917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L3914-L3917) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L220)

```diff
-       return `camera set by ${Cr.get(rr[Lr+1])}: heading ${`${br(rr[Lr+2])} -> ${br(rr[Lr+4])}`} deg, pitch ${`${br(rr[Lr+3])} -> ${br(rr[Lr+5])}`} deg, at ${rr[Lr].toFixed(1)} ms`
+       return {
+         replayedClipName: UU,
+         replayedClipAgeSeconds: oU
+       }
```

#### 33. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L225-L226` → after: `L3920-L3937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R3920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L3920-L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L3920-L3937) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L225-L226)

```diff
-     function Nr(rr) {
-       return Number.isFinite(rr) ? String(Math.round(10 * rr) / 10) : String(rr)
+     function DU(UU, oU, yU, RU, DU) {
+       const VU = function(UU) {
+           if ("object" !== typeof UU || null === UU) return null;
+           const {
+             replayedClipName: oU,
+             replayedClipAgeSeconds: yU
+           } = UU;
+           return "string" === typeof oU && "number" === typeof yU ? {
+             WU: oU,
+             cU: yU
+           } : null
+         }(yU),
+         kU = null === VU ? yU : null,
+         {
+           WU: MU = null,
+           cU: ZU = 0
+ ... (2 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L229-L230` → after: `L3948-L3954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R3948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L3948-L3954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L3948-L3954) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L229-L230)

```diff
-     function yr(rr) {
-       return Number.isFinite(rr) ? rr.toFixed(1) : String(rr)
+     function VU() {
+       var UU, oU, yU, qU;
+       const VU = (0, DU.g)(),
+         kU = null !== (UU = null === (oU = VU.YG.jRU(VU.zW)) || void 0 === oU ? void 0 : oU.selectedItem) && void 0 !== UU ? UU : null,
+         MU = kU ? (0, DU.d)().getItemStat(VU.zW, kU.name, "attackCooldownMs") : null,
+         ZU = (0, RU.Kd)(MU, null === kU || void 0 === kU || null === (yU = kU.attributes.customAttributes) || void 0 === yU || null === (qU = yU.enchantments) || void 0 === qU ? void 0 : qU["Attack Speed"]);
+       return Math.max(56, Math.ceil((ZU + 30) / 3))
```

#### 35. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L233-L234` → after: `L3957-L3964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R3957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L3957-L3964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L3957-L3964) · [Before (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L233-L234)

```diff
-       constructor() {
-         this.frames = 0, this.looked = 0, this.idle = 0, this.JI = 0, this.pastLimit = 0, this.lockSkips = 0, this.Te = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.turned = [0, 0], this.peakR … [truncated]
+       constructor(UU, oU) {
+         this.tries = void 0, this.dueMs = void 0, this.intervalMs = void 0, this.tries = [UU], this.dueMs = UU, this.intervalMs = oU
+       }
+       spacedBy(UU, oU) {
+         if (UU === this.intervalMs) return this;
+         const yU = this.tries[this.tries.length - 1],
+           qU = new kU(yU, UU);
+         return qU.dueMs = Math.max(yU, oU - UU), qU
```

#### 36. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L236-L237` → after: `L3966-L3968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R3966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L3966-L3968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L3966-L3968) · [Before (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L236-L237)

```diff
-       moved() {
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.JI > 0 || this.dropped > 0 || this.cameraSets > 0
+       nextDueMs() {
+         const UU = this.tries[this.tries.length - 1];
+         return Math.max(UU + 56, this.tries[0] + this.tries.length * this.intervalMs, this.dueMs + this.intervalMs)
```

#### 37. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L239-L240` → after: `L3970-L3971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R3970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L3970-L3971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L3970-L3971) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L239-L240)

```diff
-       hasEvent() {
-         return this.JI > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
+       noteTry(UU, oU) {
+         this.tries.push(UU), this.tries.length > 3 && this.tries.shift(), this.dueMs = oU
```

#### 38. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L245-L308` → after: `L3978-L3991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R3978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L3978-L3991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L3978-L3991) · [Before (L245-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L245-L308)

```diff
-         var rr = this;
-         this.topicOn = (0, sr.t)("look"), this.remote = (0, sr.u)(), this.tally = new qr, this.takes = null, this.started = !1, this.record = function(Lr) {
-           let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-           if (Sr.l.step(Lr, tr), !rr.topicOn) return;
-           const pr = Lr[tr],
-             sr = Lr[tr + 1],
-             Kr = Lr[tr + 2],
-             Cr = Lr[tr + 3],
-             br = Lr[tr + 4],
-             kr = Lr[tr + 5],
-             Rr = Lr[tr + 6],
-             qr = Lr[tr + 7],
-             Br = Lr[tr + 8],
-             ar = Lr[tr + 9],
-             er = rr.tally;
-           switch (er.frames++, Rr) {
- ... (48 more removed lines; see GitHub link above)
+         this.timer = null, this.tries = new kU(0, 0), this.check = () => {
+           const UU = Date.now(),
+             oU = this.tries.spacedBy(VU(), UU),
+             yU = oU.nextDueMs();
+           if (UU < yU) this.schedule();
+           else {
+             if (oU.noteTry(UU, yU), this.tries = oU, (0, ZU.v)() && !(0, MU.d)()) {
+               var RU, kU;
+               (0, qU.f)();
+               const UU = (0, DU.g)();
+               null === (RU = UU.YG.hDU(UU.zW)) || void 0 === RU || null === (kU = RU.sG) || void 0 === kU || kU.repeatAttack()
+             }
+             this.schedule()
+           }
```

#### 39. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L319-L334` → after: `L3994-L3996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R3994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L3994-L3996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L3994-L3996) · [Before (L319-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L319-L334)

```diff
-       eventOutlier(rr) {
-         const Lr = this.tally;
-         Lr.eventLines >= 10 ? Lr.suppressed++ : (Lr.eventLines++, (0, sr.o)("look", rr))
-       }
-       takeRecords() {
-         if (null === this.takes) return;
-         const rr = this.takes.look();
-         if (rr.length >= Rr) {
-           this.counted(Sr.d.stepsLost, rr[0]), this.counted(Sr.d.droppedCopies, rr[1]);
-           for (let Lr = Rr; Lr + Sr.e <= rr.length; Lr += Sr.e) this.record(rr, Lr)
-         }
-         const Lr = this.takes.cameraSets();
-         if (Lr.length >= pr.b) {
-           this.counted(Sr.d.cameraSetsLost, Lr[0]);
-           for (let rr = pr.b; rr + pr.e <= Lr.length; rr += pr.e) Sr.l.cameraSet(Lr, rr), this.topicOn && (this.tally.cameraSets++, this.outlier(kr(Lr, rr)))
-         }
+       start() {
+         var UU;
+         null === (UU = nU.running) || void 0 === UU || UU.stop(), nU.running = this, this.tries = new kU(Date.now(), VU()), this.schedule()
```

#### 40. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L336-L337` → after: `L3998-L4000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R3998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L3998-L4000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L3998-L4000) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L336-L337)

```diff
-       droppedCopy() {
-         this.counted(Sr.d.droppedCopies, 1)
+       static stopRunning() {
+         var UU;
+         null === (UU = nU.running) || void 0 === UU || UU.stop()
```

#### 41. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L339-L343` → after: `L4002-L4003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4002-L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4002-L4003) · [Before (L339-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L339-L343)

```diff
-       counted(rr, Lr) {
-         if (0 === Lr) return;
-         if (Sr.l.change(rr, Lr), !this.topicOn) return;
-         const tr = this.tally;
-         rr === Sr.d.droppedCopies ? tr.dropped += Lr : rr === Sr.d.stepsLost ? tr.lost += Lr : tr.cameraSetsLost += Lr
+       stop() {
+         clearTimeout(this.timer), this.timer = null, nU.running === this && (nU.running = null)
```

#### 42. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L345-L346` → after: `L4005-L4008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4005-L4008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4005-L4008) · [Before (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L345-L346)

```diff
-       endTake() {
-         this.takeRecords(), this.takes = null
+       schedule() {
+         const UU = Date.now(),
+           oU = this.tries.spacedBy(VU(), UU).nextDueMs() - UU;
+         this.timer = setTimeout(this.check, Math.min(oU, 100))
```

#### 43. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L349` → after: `L4011-L4028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4011-L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4011-L4028) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L349)

```diff
-     let ar = null;
+     nU.running = null
+   },
+   41995: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => pU,
+       f: () => nU,
+       i: () => PU,
+       l: () => hU,
+       n: () => mU,
+       p: () => TU
+     });
+     var qU = yU(42001),
+       RU = yU(40064),
+       DU = yU(2772),
+       VU = yU(2343),
+       kU = yU(28),
+ ... (2 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L351-L353` → after: `L4030-L4031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4030-L4031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4030-L4031) · [Before (L351-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L351-L353)

```diff
-     function er(rr) {
-       let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       return ar ??= new Br, ar.start(rr, Lr), ar.record
+     function nU() {
+       return ZU
```

#### 45. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L357-L358` → after: `L4035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4035) · [Before (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L357-L358)

```diff
-       var rr;
-       null === (rr = ar) || void 0 === rr || rr.endTake()
+       ZU.clear()
```

#### 46. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L362-L363` → after: `L4039-L4043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4039-L4043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4039-L4043) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L362-L363)

```diff
-       var rr;
-       null === (rr = ar) || void 0 === rr || rr.droppedCopy()
+       for (const UU of ZU.ids()) {
+         const oU = ZU.getName(UU);
+         void 0 !== oU && VU.c.delete(oU)
+       }
+       TU(), kU.m.MT("playerRosterChanged", ZU.ids())
```

#### 47. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L365-L367` → after: `L4045-L4053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4045-L4053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4045-L4053) · [Before (L365-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L365-L367)

```diff
-     async function wr(rr) {
-       var Lr;
-       null === (Lr = ar) || void 0 === Lr || Lr.takeRecords();
+ 
+     function PU(UU, oU) {
+       var yU, qU;
+       if (ZU.has(UU)) return ZU.getSetting(UU, oU);
+       const RU = (0, MU.g)();
+       return null === (yU = RU.Uw[RU.zW]) || void 0 === yU || null === (qU = yU[UU]) || void 0 === qU ? void 0 : qU[oU]
+     }
+ 
+     function pU(UU) {
```

#### 48. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L369-L375` → after: `L4055-L4080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4055-L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4055-L4080) · [Before (L369-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L369-L375)

```diff
-         clientHintsRead: pr,
-         debugDeviceLines: sr
-       } = await tr.e(37).then((() => tr(35800)));
-       await pr, Sr.l.save({
-         ...rr,
-         device: sr()
-       })
+         added: oU,
+         removed: yU,
+         settingChanges: qU
+       } = ZU.apply(UU);
+       for (const {
+           playerId: RU,
+           name: DU
+         }
+         of yU) void 0 === DU || CU(RU) || VU.c.delete(DU);
+       for (const {
+           playerId: DU,
+           settings: VU
+         }
+         of qU)
+         if (CU(DU)) mU(DU, VU);
+         else
+ ... (10 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L378` → after: `L4087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4087) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L378)

```diff
-   41391: (rr, Lr, tr) => {
+   41025: (UU, oU, yU) => {
```

#### 50. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L380` → after: `L4089-L4093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4089-L4093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4089-L4093) · [Before (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L380)

```diff
-       e: () => br
+       e: () => JU,
+       f: () => sU,
+       i: () => aU,
+       k: () => OU,
+       n: () => GU
```

#### 51. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L382-L437` → after: `L4095-L4129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4095-L4129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4095-L4129) · [Before (L382-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L382-L437)

```diff
-     var pr = tr(33),
-       sr = tr(1429),
-       Kr = tr(2683);
-     const Cr = "Reconnecting";
-     class br {
-       constructor(rr) {
-         this.hooks = rr, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
-           "visible" === document.visibilityState && this.controller.retryNow()
-         }, this.onPageHide = rr => {
-           rr.persisted || this.leave()
-         }, this.controller = new Kr.i((Lr => rr.reconnect(Lr)), {
-           isSessionLive: () => !this.ended && rr.isLive(),
-           onPhaseChanged: rr => {
-             this.onPhaseChanged(rr)
-           },
-           onReconnected: Lr => {
- ... (40 more removed lines; see GitHub link above)
+     var qU = yU(39972),
+       RU = yU(41034),
+       DU = yU(422),
+       VU = yU.n(DU),
+       kU = yU(5253);
+     const MU = new qU.cp,
+       ZU = new qU.cp,
+       nU = new qU.cp,
+       TU = new qU.cp,
+       hU = new qU.cp,
+       PU = [0, 0, 0],
+       pU = {
+         x: 0,
+         y: 0
+       },
+       mU = new qU.cp(1, 0, 0),
+ ... (19 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L439-L440` → after: `L4131-L4165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4131-L4165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4131-L4165) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L439-L440)

```diff
-       setListening(rr) {
-         rr !== this.listening && (this.listening = rr, rr ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow … [truncated]
+       nU.KqU(oU[0], oU[1], oU[2]),
+         function(UU) {
+           const oU = UU.bT.RVU(),
+             yU = oU ? qU.Matrix.FromArrayToRef(oU.worldMatrix, 0, FU) : UU.bT.iW().activeCamera.getWorldMatrix();
+           qU.cp.TransformNormalToRef(mU, yU, TU), TU.normalize(), qU.cp.TransformNormalToRef(CU, yU, hU), hU.normalize()
+         }(UU);
+       const VU = qU.cp.Dot(nU, TU);
+       let MU = -qU.cp.Dot(nU, hU);
+       Math.abs(VU) < .001 && Math.abs(MU) < .001 && (MU = -1);
+       const ZU = null !== (yU = null === (RU = UU.bT.RVU()) || void 0 === RU ? void 0 : RU.projectionMatrix) && void 0 !== yU ? yU : UU.bT.iW().activeCamera.getProjectionMatrix().m;
+       return QU(VU * ZU[0], MU * ZU[5])
+     }
+ 
+     function rU(UU, oU) {
+       const yU = UU.bT.iW(),
+         RU = yU.Ep(),
+ ... (19 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L444` → after: `L4193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4193) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L444)

```diff
-   41398: (rr, Lr, tr) => {
+   41974: (UU, oU, yU) => {
```

#### 54. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L448-L465` → after: `L4197-L4255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4197-L4255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4197-L4255) · [Before (L448-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L448-L465)

```diff
-     var pr = tr(39917);
-     class sr {
-       constructor(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
-         this.onSilent = rr, this.now = Lr, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
-           var rr;
-           const Lr = this.now(),
-             tr = Lr - this.lastCheckAt <= 2e3;
-           this.lastCheckAt = Lr;
-           const sr = "visible" === document.visibilityState;
-           !sr || tr && this.wasVisible || (this.resumedAt = Lr), this.wasVisible = sr, sr && null !== (rr = pr.c.serverSilenceExcused) && void 0 !== rr && rr.call(pr.c) ? this.lastHeardAt = Lr : sr && Lr - this.lastHeardAt > 12e3 && Lr - this.resumedAt > 2e3 && this.onSilent()
-         }, this.lastHeardAt = Lr(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
-       }
-       heard() {
-         this.lastHeardAt = this.now()
-       }
- ... (2 more removed lines; see GitHub link above)
+     var qU = yU(224),
+       RU = yU(422),
+       DU = yU.n(RU),
+       VU = yU(39235),
+       kU = yU(39243),
+       MU = yU(2794);
+     const ZU = qU.f.lw * qU.f.playerEyeToHeightRatio,
+       nU = 250,
+       TU = 1.1,
+       hU = new class {
+         constructor() {
+           this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
+         }
+         add(UU, oU) {
+           this.entities.set(UU, oU)
+         }
+ ... (43 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L469` → after: `L4258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4258) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L469)

```diff
-   41407: (rr, Lr, tr) => {
+   38973: (UU, oU, yU) => {
```

#### 56. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L474-L521` → after: `L4262-L4288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4262-L4288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4262-L4288) · [Before (L474-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L474-L521)

```diff
-     var pr = tr(1968),
-       sr = tr(192),
-       Kr = tr(1928),
-       Cr = tr(2092),
-       br = tr(1330),
-       kr = tr(144),
-       Sr = tr(1244);
-     async function Rr(rr, Lr) {
-       const {
-         "3PSIDMCPP": tr
-       } = await (0, Sr.postJsonWithMetricsCookiesAndJsonResponse)(`${br.clientSideServerUrls.indexUrl}/index/app-attestation`, Lr, {
-         retries: 0
-       }, rr.getMetricsCookies());
-       rr.setAppAttestedAuthJwt(tr)
-     }
-     async function Nr(rr) {
- ... (32 more removed lines; see GitHub link above)
+     var qU = yU(10710),
+       RU = yU(7961),
+       DU = yU(38979);
+     const VU = {
+         seat: "seat_timeout",
+         socket_unopened: "socket_timeout_unopened",
+         socket: "socket_timeout"
+       },
+       kU = {
+         seat: "seat_lost",
+         socket_unopened: "socket_unopened",
+         socket: "socket_closed"
+       };
+ 
+     function MU(UU, oU) {
+       if (UU instanceof RU.f) return {
+ ... (11 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L526` → after: `L4292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4292) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L526)

```diff
-   41405: (rr, Lr, tr) => {
+   10710: (UU, oU, yU) => {
```

#### 58. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L528-L529` → after: `L4294-L4298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4294-L4298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4294-L4298) · [Before (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L528-L529)

```diff
-       b: () => yr,
-       f: () => Rr
+       d: () => DU,
+       e: () => VU,
+       g: () => kU,
+       j: () => ZU,
+       n: () => MU
```

#### 59. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L531-L536` → after: `L4300-L4301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4300-L4301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4300-L4301) · [Before (L531-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L531-L536)

```diff
-     var pr = tr(192),
-       sr = tr(2114),
-       Kr = tr(1344),
-       Cr = tr(10360);
-     const br = [250, 500, 1e3, 2e3, 1250],
-       kr = 406;
+     var qU = yU(224),
+       RU = yU(5995);
```

#### 60. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L539-L544` → after: `L4304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4304) · [Before (L539-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L539-L544)

```diff
-       if ("object" !== typeof rr || null === rr) return !1;
-       const {
-         code: Lr,
-         message: tr
-       } = rr, sr = pr.e.duplicateLobbyNameError;
-       return (Lr === sr.code || Lr === kr) && (tr === sr.text || tr === sr.text + pr.q)
+       return VU(UU) === qU.d.gameOrPluginOnPlayerAuthRejected.code
```

#### 61. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L546-L557` → after: `L4306-L4313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4306-L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4306-L4313) · [Before (L546-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L546-L557)

```diff
-     async function Rr(rr, Lr) {
-       let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sr.c;
-       for (let sr = 0;; sr++) {
-         let Cr;
-         (0, Kr.s)(Lr);
-         try {
-           return await rr()
-         } catch (pr) {
-           if (Cr = br[sr], void 0 === Cr || !Sr(pr)) throw pr
-         }
-         await tr(Cr, Lr)
-       }
+ 
+     function VU(UU) {
+       return "object" === typeof UU && null !== UU ? UU.code : void 0
+     }
+ 
+     function kU(UU) {
+       var oU;
+       return null !== (oU = Object.keys(RU.e).find((oU => RU.e[oU] === UU))) && void 0 !== oU ? oU : null
```

#### 62. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L562-L564` → after: `L4317-L4323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4317-L4323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4317-L4323) · [Before (L562-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L562-L564)

```diff
-       if (Sr(rr)) return !0;
-       const Lr = (0, Cr.d)(rr);
-       return "number" === typeof Lr && Nr.has(Lr)
+       return "notWhitelisted" === UU ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     }
+     const ZU = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
```

#### 63. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L567` → after: `L4326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4326) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L567)

```diff
-   10351: (rr, Lr, tr) => {
+   42016: (UU, oU, yU) => {
```

#### 64. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L569-L570` → after: `L4328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4328) · [Before (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L569-L570)

```diff
-       c: () => Sr,
-       e: () => kr
+       c: () => nU
```

#### 65. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L572` → after: `L4330-L4336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4330-L4336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4330-L4336) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L572)

```diff
-     var pr = tr(388);
+     var qU = yU(1477),
+       RU = yU(1683),
+       DU = yU(21),
+       VU = yU(1653),
+       kU = yU(1667),
+       MU = yU(1870),
+       ZU = yU(39394);
```

#### 66. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L575-L588` → after: `L4339-L4346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4339-L4346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4339-L4346) · [Before (L575-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L575-L588)

```diff
-       if (!rr.startsWith("{")) return rr;
-       let Lr;
-       try {
-         Lr = JSON.parse(rr)
-       } catch {
-         return rr
-       }
-       return function(rr) {
-         if (null === (0, pr.df)(rr)) return !1;
-         const {
-           params: Lr
-         } = rr;
-         return void 0 === Lr || "object" === typeof Lr && null !== Lr && Object.values(Lr).every((rr => "string" === typeof rr))
-       }(Lr) ? Lr : rr
+       let {
+         cR: oU,
+         iR: yU
+       } = UU;
+       const nU = null !== oU && void 0 !== oU ? oU : (0, kU.d)().gameNameWithVariation;
+       (0, qU.A)(nU) && ((0, ZU.m)(), (0, VU.cb)((() => {
+         console.log("Received matchmaking order from game server to game", oU), (0, DU.m)("inGameReplay"), (0, MU.navigatePreserveSearch)((0, RU.d)(nU, null !== yU && void 0 !== yU ? yU : void 0))
+       }), "video_start"))
```

#### 67. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L590-L591` → after: `L4348-L4360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4348-L4360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4348-L4360) · [Before (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L590-L591)

```diff
-     var Kr = tr(1317),
-       Cr = tr(1389);
+   },
+   42010: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => nU,
+       g: () => MU,
+       k: () => ZU,
+       m: () => TU
+     });
+     var qU = yU(2335),
+       RU = yU(28),
+       DU = yU(1687),
+       VU = yU(1517);
+     const kU = new Map;
```

#### 68. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L593-L594` → after: `L4362-L4366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4362-L4366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4362-L4366) · [Before (L593-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L593-L594)

```diff
-     function br(rr) {
-       return (0, Kr.v)(Cr.d.get().getCurrentLanguageCode(), rr.translationKey, rr.params)
+     function MU(UU, oU) {
+       RU.m.MT("newUiRequest", {
+         id: UU,
+         clientParameters: oU
+       }, !0)
```

#### 69. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L598-L599` → after: `L4370-L4372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4370-L4372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4370-L4372) · [Before (L598-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L598-L599)

```diff
-       const Lr = sr(rr);
-       return "string" === typeof Lr ? Lr : br(Lr)
+       RU.m.MT("removeUiRequest", UU, !0);
+       const oU = kU.get(UU);
+       oU && (oU.tearDownNotification(), kU.delete(UU))
```

#### 70. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L602-L609` → after: `L4375-L4397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4375-L4397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4375-L4397) · [Before (L602-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L602-L609)

```diff
-     function Sr(rr) {
-       const Lr = sr(rr);
-       return "string" === typeof Lr ? Lr : br({
-         translationKey: "moderation:kicked",
-         params: {
-           reason: br(Lr)
-         }
-       })
+     function nU() {
+       RU.m.MT("clearUiRequests");
+       for (const UU of kU.values()) UU.tearDownNotification();
+       kU.clear()
+     }
+ 
+     function TU(UU, oU, yU, RU) {
+       const MU = "string" === typeof oU ? {
+           translationKey: oU
+         } : oU,
+         ZU = DU.NotificationProvider.showPromptPopup({
+           title: MU.translationKey,
+           textOpts: {
+             title: (0, VU.i)(MU.params, qU.gameBridge.latest("hiddenPlayerNames"))
+           },
+           confirmText: "general:yes",
+ ... (7 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L612` → after: `L4400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4400) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L612)

```diff
-   38690: (rr, Lr, tr) => {
+   38979: (UU, oU, yU) => {
```

#### 72. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L615-L617` → after: `L4403-L4405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4403-L4405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4403-L4405) · [Before (L615-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L615-L617)

```diff
-       f: () => Rr,
-       h: () => qr,
-       i: () => Nr
+       g: () => MU,
+       j: () => VU,
+       l: () => RU
```

#### 73. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L619-L634` → after: `L4407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4407) · [Before (L619-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L619-L634)

```diff
-     var pr = tr(388),
-       sr = tr(708),
-       Kr = tr(719),
-       Cr = tr(50);
-     const br = {
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
-       },
-       kr = "playSessionGameNameWithVariation",
-       Sr = "wasMatchmakePlayer";
- 
-     function Rr() {
-       let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cr.l;
-       (0, Kr.m)(rr, br)
-     }
+     var qU = yU(224);
```

#### 74. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L636-L637` → after: `L4409-L4414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4409-L4414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4409-L4414) · [Before (L636-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L636-L637)

```diff
-     function Nr() {
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cr.l).setItem(Sr, !0)
+     function RU(UU) {
+       const oU = UU.endsWith(qU.k);
+       return {
+         text: (oU ? UU.slice(0, -qU.k.length) : UU) || null,
+         dropsCache: oU
+       }
```

#### 75. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L640-L642` → after: `L4418-L4420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4418-L4420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4418-L4420) · [Before (L640-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L640-L642)

```diff
-     function yr() {
-       let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cr.l;
-       return (0, Kr.e)(rr, br)
+     function VU(UU, oU) {
+       const yU = MU(UU);
+       return null !== yU.name && "" === qU.d[yU.name].text && null !== oU ? oU : yU.reason
```

#### 76. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L646-L665` → after: `L4425-L4447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4425-L4447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4425-L4447) · [Before (L646-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L646-L665)

```diff
-       let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cr.l;
-       const tr = (0, Kr.e)(Lr, br),
-         Rr = function(rr) {
-           const Lr = rr.getItem(kr);
-           return "string" !== typeof Lr ? null : Lr
-         }(Lr),
-         Nr = function() {
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cr.l).getItem(Sr)
-         }(Lr);
-       let yr;
-       return yr = null !== tr && null !== Rr && (0, Kr.i)(Lr, br) && function(rr, Lr, tr) {
-           const sr = (0, pr.ic)(rr),
-             Kr = (0, pr.ic)(Lr),
-             Cr = (0, pr.dc)(rr),
-             br = (0, pr.dc)(Lr);
-           return !(sr !== Kr || !tr) || sr === Kr && Cr === br
- ... (4 more removed lines; see GitHub link above)
+       var oU;
+       let yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       const RU = null !== (oU = Object.keys(qU.d).find((oU => qU.d[oU].code === UU))) && void 0 !== oU ? oU : null;
+       if (null === RU) return {
+         code: UU,
+         name: RU,
+         reason: null !== yU && void 0 !== yU ? yU : `${DU}\nCode: ${UU}`,
+         canReconnect: !1,
+         automaticallyReconnect: !1,
+         requiresRefresh: !1
+       };
+       const {
+         text: VU,
+         canReconnect: MU = !1
+       } = qU.d[RU], ZU = UU === qU.d.outdatedVersion.code || UU === qU.d.loadRecaptchaError.code;
+       return {
+ ... (7 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L668` → after: `L4450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4450) · [Before (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L668)

```diff
-   38686: (rr, Lr, tr) => {
+   42001: (UU, oU, yU) => {
```

#### 78. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L673-L736` → after: `L4454-L4462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4454-L4462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4454-L4462) · [Before (L673-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L673-L736)

```diff
-     var pr = tr(1190),
-       sr = tr(205),
-       Kr = tr(384),
-       Cr = tr(677),
-       br = tr(3169),
-       kr = tr(388),
-       Sr = tr(1194),
-       Rr = tr(693),
-       Nr = tr(733),
-       yr = tr(5653),
-       qr = tr(107),
-       Br = tr(144),
-       ar = tr(1995),
-       er = tr(122),
-       Zr = tr(38690),
-       vr = tr(50),
- ... (48 more removed lines; see GitHub link above)
+     class qU {
+       constructor() {
+         this.members = new Map
+       }
+       apply(UU) {
+         const oU = {
+           added: [],
+           removed: [],
+           settingChanges: []
```

#### 79. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L738-L743` → after: `L4464-L4508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4464-L4508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4464-L4508) · [Before (L738-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L738-L743)

```diff
-       return null !== fr && (0, kr.ad)(fr) ? (Hr.lobbyName = (0, pr.e)(fr, (0, pr.j)(Lr), tr), {
-         roomName: `classic_${Sr.d}`,
-         joinOptions: Hr
-       }) : {
-         roomName: Lr,
-         joinOptions: Hr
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
+           }
+         }
+         for (const qU of UU.DU) {
+ ... (29 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L747` → after: `L4512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4512) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L747)

```diff
-   41417: (rr, Lr, tr) => {
+   42029: (UU, oU, yU) => {
```

#### 81. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L750` → after: `L4515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4515) · [Before (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L750)

```diff
-       f: () => yr
+       g: () => RU
```

#### 82. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L752-L766` → after: `L4517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4517) · [Before (L752-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L752-L766)

```diff
-     const pr = "ue:",
-       sr = ["keydown", "keyup", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend"],
-       Kr = "[A-Za-z0-9]{1,24}",
-       Cr = 15,
-       br = new RegExp(`^${Kr}$`);
-     new RegExp(`^${pr}(${[...sr,"other"].join("|")}):(?:n|k(${Kr})|b(0|[1-9][0-9]?)):([01])([01])$`);
- 
-     function kr(rr, Lr, tr, Kr, kr) {
-       const Sr = "string" === typeof rr && sr.includes(rr) ? rr : "other";
-       let Rr = "n";
-       return "string" === typeof Lr ? Rr = br.test(Lr) ? `k${Lr}` : "n" : "number" === typeof tr && Number.isInteger(tr) && tr >= 0 && tr <= Cr && (Rr = `b${tr}`), `${pr}${Sr}:${Rr}:${Kr?1:0}${kr?1:0}`
-     }
-     var Sr = tr(1914),
-       Rr = tr(2003);
-     let Nr = null;
+     const qU = ["description", "label"];
```

#### 83. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L769` → after: `L4520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4520) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L769)

```diff
-       const Lr = rr instanceof Element && rr !== document.body && rr !== document.documentElement && !(0, Sr.s)(rr) && !rr.closest("#root");
+       const oU = UU.type;
```

#### 84. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L771-L772` → after: `L4522-L4523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4522-L4523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/187.js#L4522-L4523) · [Before (L771-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/187.js#L771-L772)

```diff
-         editable: (0, Rr.d)(rr),
-         outsideView: Lr
+         type: oU,
+         params: UU[oU]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/188.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/188.js` (65 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071)

#### 1. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4-L2710` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L4) · [Before (L4-L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4-L2710)

```diff
-   41445: (rr, Lr, tr) => {
-     function pr(rr) {
-       return !(!rr.lobbyLeaderboardInfo && !rr.lobbyManage)
-     }
-     tr.d(Lr, {
-       d: () => pr
-     })
-   },
-   41378: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => Kr
-     });
-     var pr = tr(33),
-       sr = tr(2266);
- 
-     function Kr(rr) {
- ... (2691 more removed lines; see GitHub link above)
+   36557: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2747-L2748` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L8-L9) · [Before (L2747-L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L2747-L2748)

```diff
-       g: () => nL,
-       k: () => IL
+       h: () => tU,
+       i: () => vU
```

#### 3. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2750-L2908` → after: `L11-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L11-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L11-L22) · [Before (L2750-L2908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L2750-L2908)

```diff
-     var pr = tr(2587),
-       sr = tr(10196),
-       Kr = tr(38884),
-       Cr = tr(38889),
-       br = tr(1660),
-       kr = tr(38562),
-       Sr = tr(41327),
-       Rr = tr(41314),
-       Nr = tr(2704),
-       yr = tr(40114),
-       qr = tr(41417),
-       Br = tr(1378),
-       ar = tr(375),
-       er = tr(33),
-       Zr = tr(2266),
-       vr = tr(107),
- ... (143 more removed lines; see GitHub link above)
+     var qU = yU(68),
+       RU = yU(390),
+       DU = yU(3761),
+       VU = yU(1799),
+       kU = yU(1721),
+       MU = yU(1440),
+       ZU = yU(21),
+       nU = yU(2385),
+       TU = yU(5533),
+       hU = yU(36565),
+       PU = yU(36594);
+     const pU = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
```

#### 4. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2910-L2911` → after: `L24-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L24-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L24-L36) · [Before (L2910-L2911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L2910-L2911)

```diff
-     function iL() {
-       iL = function() {}
+     function mU(UU, oU) {
+       const yU = 0 === UU.kills ? null : oU(1 === UU.kills && UU.finalKill ? "postMatch:potgFinalKill" : pU[Math.min(UU.kills, pU.length - 1)]);
+       if (0 === UU.beds) return null !== yU && void 0 !== yU ? yU : "";
+       if (null === yU) return 1 === UU.beds ? oU("postMatch:potgBedBreak") : oU("postMatch:potgBedBreaks", {
+         count: String(UU.beds)
+       });
+       const qU = 1 === UU.beds ? oU("postMatch:potgBedBreakJoined") : oU("postMatch:potgBedBreaks", {
+         count: String(UU.beds)
+       });
+       return oU("postMatch:potgKillsAndBeds", {
+         kills: yU,
+         beds: qU
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L2914-L3014` → after: `L50-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L50-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L50-L55) · [Before (L2914-L3014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L2914-L3014)

```diff
-     function nL(rr) {
-       function Lr() {
-         return rr.vY.csr(rr.EX)
-       }
-       KL(rr.inputs.down), KL(rr.inputs.up);
-       for (const pr of ["forward", "backward", "left", "right", "sprint", "jump", "crouch"]) {
-         const Lr = (Lr, tr) => {
-           var sr, Kr;
-           if (sL()) {
-             var Cr;
-             const sr = pL[pr];
-             var br, kr;
-             if (sr) null === (br = (0, Er.d)().client) || void 0 === br || null === (kr = br.freeCameraController) || void 0 === kr || kr.handlefreeCamKeyPress(sr, Lr, tr);
-             return void(tr || null !== (Cr = (0, Er.d)().client) && void 0 !== Cr && Cr.isReplayMode() || (rr.vY.Fsr()[pr] = !1))
-           }
-           if (null !== (sr = (0, Er.d)().client) && void 0 !== sr && null !== (Kr = sr.freeCameraController) && void 0 !== Kr && Kr.isKeyPressOverriden(Lr)) return;
- ... (85 more removed lines; see GitHub link above)
+     function GU(UU, oU) {
+       (0, qU.useLayoutEffect)((() => {
+         const yU = UU.current;
+         if (!oU || null === yU) return;
+         const qU = new ResizeObserver((() => {
+           VU()
```

#### 6. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3016-L3418` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L57) · [Before (L3016-L3418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3016-L3418)

```diff
-       let Pr = 0;
-       rr.inputs.down.on("alt-fire", (function(rr) {
-         Pr = Wr.press(), Wr.owns(Pr) && (Jr(), aL(rr))
-       })), rr.inputs.up.on("alt-fire", (function(rr) {
-         Wr.release(Pr) && aL(rr, !0)
-       }));
-       const or = () => Lr().Ryr();
-       rr.inputs.down.on("mid-fire", (() => {
-         (0, dr.c)() || or()
-       }));
-       const hr = rr => {
-           (0, pr.sendColyMessage)(Nr.Zh, rr, !0)
-         },
-         kL = rr => {
-           (0, pr.sendColyMessage)(Nr.bi, {
-             GS: rr,
- ... (387 more removed lines; see GitHub link above)
+         let RU = [];
```

#### 7. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3427-L3440` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L60) · [Before (L3427-L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3427-L3440)

```diff
-           var Lr, tr, pr, sr, Kr, Cr, br;
-           for (iL(Lr = "" + (rr || ""), tr = Lr.length, pr = [], sr = HL[1], Kr = HL[1], Cr = -HL[2]), br = HL[1]; br < tr; br++) {
-             var kr = 'f;u1APVs:0|U)Bv>LO.ej#C_S!58`+l(hykwi"}DEQ,N<qcXx4I&HZ[omFT3aW%?^pY*~t@zRdrn6G=K2MJ97${]bg/'.indexOf(Lr[br]);
-             if (kr !== -HL[2])
-               if (Cr < HL[1]) Cr = kr;
-               else {
-                 iL(Cr += kr * HL[29], sr |= Cr << Kr, Kr += (Cr & HL[31]) > HL[32] ? HL[33] : HL[34]);
-                 do {
-                   iL(pr.push(sr & HL[12]), sr >>= HL[11], Kr -= HL[11])
-                 } while (Kr > HL[7]);
-                 Cr = -HL[2]
-               }
-           }
-           return Cr > -HL[2] && pr.push((sr | Cr << Kr) & HL[12]), YL(pr)
+           return UU.map((UU => document.querySelector(UU))).filter((UU => null !== UU))
```

#### 8. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3443-L3489` → after: `L63-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L63-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L63-L84) · [Before (L3443-L3489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3443-L3489)

```diff
-         function kr(...rr) {
-           return rr[HL[13]] = HL[2], typeof vL[rr[HL[1]]] === HL[14] ? vL[rr[HL[1]]] = br(wL[rr[HL[1]]]) : vL[rr[HL[1]]]
-         }
- 
-         function Sr(...rr) {
-           rr[HL[13]] = HL[1];
-           const Lr = require("big-integer");
-           iL(rr[-HL[47]] = class {
-             static randomPrime(...rr) {
-               rr[HL[13]] = HL[2];
-               const tr = Lr.one.shiftLeft(rr[HL[1]] - HL[2]),
-                 pr = Lr.one.shiftLeft(rr[HL[1]]).prev();
-               for (; HL[46];) {
-                 let rr = Lr.randBetween(tr, pr);
-                 if (rr.isProbablePrime(256)) return rr
-               }
- ... (31 more removed lines; see GitHub link above)
+         function VU() {
+           var UU;
+           const oU = function() {
+               const UU = DU(aU),
+                 oU = [...UU, ...DU(OU)];
+               for (const yU of oU) RU.includes(yU) || qU.observe(yU);
+               for (const yU of RU) oU.includes(yU) || qU.unobserve(yU);
+               return RU = oU, UU
+             }(),
+             VU = yU.offsetParent;
+           if (yU.style.removeProperty(sU), yU.removeAttribute(JU), null === VU) return;
+           const kU = yU.getBoundingClientRect(),
+             MU = VU.getBoundingClientRect(),
+             ZU = function(UU, oU, yU) {
+               const qU = oU.filter((oU => oU.height > 0 && oU.left < UU.right && oU.right > UU.left));
+               let RU = UU.top,
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3491-L3593` → after: `L86-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L86-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L86-L108) · [Before (L3491-L3593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3491-L3593)

```diff
-               return rr[HL[37]]
-             }
-           }, module.exports = rr[-HL[47]])
-         }
-         kr(117) + "A" in FL && Sr(), (0, yr[HL[24]])("5 ")
-       }
-     }, er.l.subscribe("customBindingsChanged", (() => {
-       DL()
-     }));
-     let TL = !1,
-       JL = !1;
-     const WL = () => TL || JL && ir.c.isInGame(),
-       PL = rr => {
-         WL() && rr.preventDefault()
-       };
-     er.l.subscribe("displaymodeFullscreenChange", (rr => {
- ... (87 more removed lines; see GitHub link above)
+               return DU ? Math.ceil(RU - yU.top) : null
+             }(kU, oU.map((UU => UU.getBoundingClientRect())), MU);
+           if (null === ZU) return;
+           yU.style.setProperty(sU, `${ZU}px`);
+           const nU = null === (UU = document.querySelector(".InGameUi .JoystickBase")) || void 0 === UU ? void 0 : UU.getBoundingClientRect(),
+             TU = MU.top + ZU;
+           (void 0 !== nU && nU.height > 0 && nU.left < kU.right && nU.right > kU.left && nU.top < TU + kU.height && nU.bottom > TU || ZU + kU.height > .5 * MU.height + KU.d) && yU.setAttribute(JU, "")
+         }
+         qU.observe(yU);
+         const kU = document.querySelector(rU);
+         null !== kU && qU.observe(kU), VU();
+         const MU = setInterval(VU, 1e3);
+         window.addEventListener("resize", VU);
+         const ZU = (0, lU.o)(FU.h, VU);
+         return () => {
+           qU.disconnect(), clearInterval(MU), window.removeEventListener("resize", VU), ZU(), yU.style.removeProperty(sU), yU.removeAttribute(JU)
+ ... (7 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3596-L3618` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L111-L112) · [Before (L3596-L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3596-L3618)

```diff
-       sr = rr, rr ? pr.h.setMultiplierType("emoteWheel", 0) : pr.h.removeMultiplier("emoteWheel")
-     }
-   },
-   41438: (rr, Lr, tr) => {
-     function pr(rr) {
-       return Boolean(rr.nH.useInventory && rr.nH.useFullInventory && rr.vY.Ksr(rr.EX))
-     }
-     tr.d(Lr, {
-       e: () => pr
-     })
-   },
-   41347: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       e: () => Kr,
-       f: () => sr
-     });
- ... (7 more removed lines; see GitHub link above)
+       QU = UU;
+       for (const oU of AU) oU()
```

#### 11. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3650-L3689` → after: `L116-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L116-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L116-L124) · [Before (L3650-L3689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3650-L3689)

```diff
-       var rr, Lr, tr, pr;
-       const Cr = (0, Kr.g)(),
-         br = null !== (rr = null === (Lr = Cr.vY.tsr(Cr.EX)) || void 0 === Lr ? void 0 : Lr.selectedItem) && void 0 !== rr ? rr : null,
-         kr = br ? (0, Kr.d)().getItemStat(Cr.EX, br.name, "attackCooldownMs") : null,
-         Sr = (0, sr.Ad)(kr, null === br || void 0 === br || null === (tr = br.attributes.customAttributes) || void 0 === tr || null === (pr = tr.enchantments) || void 0 === pr ? void 0 : pr["Attack Speed"]);
-       return Math.max(56, Math.ceil((Sr + 30) / 3))
-     }
-     class br {
-       constructor(rr, Lr) {
-         this.tries = void 0, this.dueMs = void 0, this.intervalMs = void 0, this.tries = [rr], this.dueMs = rr, this.intervalMs = Lr
-       }
-       spacedBy(rr, Lr) {
-         if (rr === this.intervalMs) return this;
-         const tr = this.tries[this.tries.length - 1],
-           pr = new br(tr, rr);
-         return pr.dueMs = Math.max(tr, Lr - rr), pr
- ... (24 more removed lines; see GitHub link above)
+       const UU = vU(),
+         oU = function() {
+           const [UU, oU] = (0, qU.useState)(QU);
+           return (0, qU.useEffect)((() => {
+             const UU = () => {
+               oU(QU)
+             };
+             return AU.add(UU), UU(), () => {
+               AU.delete(UU)
```

#### 12. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3691-L3710` → after: `L126-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L126-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L126-L134) · [Before (L3691-L3710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3691-L3710)

```diff
-             this.schedule()
-           }
-         }
-       }
-       start() {
-         var rr;
-         null === (rr = Rr.running) || void 0 === rr || rr.stop(), Rr.running = this, this.tries = new br(Date.now(), Cr()), this.schedule()
-       }
-       static stopRunning() {
-         var rr;
-         null === (rr = Rr.running) || void 0 === rr || rr.stop()
-       }
-       stop() {
-         clearTimeout(this.timer), this.timer = null, Rr.running === this && (Rr.running = null)
-       }
-       schedule() {
- ... (4 more removed lines; see GitHub link above)
+           }), []), UU
+         }(),
+         yU = (0, CU.h)(),
+         RU = (0, TU.l)(),
+         DU = null !== (0, nU.i)("replay"),
+         {
+           isUiHidden: VU
+         } = (0, ZU.q)(["isUiHidden"]);
+       return null === UU || oU === UU.key || yU || RU || DU || VU ? null : UU
```

#### 13. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3732-L3733` → after: `L138-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L138-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L138-L160) · [Before (L3732-L3733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3732-L3733)

```diff
-       return Sr
-     }
+       const {
+         isTouchScreen: UU,
+         openEverythingMenuName: oU
+       } = (0, ZU.q)(["isTouchScreen", "openEverythingMenuName"]);
+       return !UU && null !== oU && oU !== RU.p.SHOP
+     }
+     const NU = (0, qU.memo)((function() {
+       const UU = bU(),
+         oU = xU(),
+         yU = null !== UU && !oU,
+         RU = (0, qU.useRef)(null);
+       return GU(RU, yU), yU ? (0, YU.jsx)("div", {
+         ref: RU,
+         className: "MatchReplayCardStandalone",
+         children: (0, YU.jsx)(tU, {
+           offer: UU,
+ ... (7 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3736` → after: `L163-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L163-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L163-L176) · [Before (L3736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3736)

```diff
-       Sr.clear()
+       const UU = bU(),
+         oU = xU(),
+         {
+           crosshairGameView: yU
+         } = (0, ZU.q)(["crosshairGameView"]);
+       return null === UU || !oU || yU ? null : (0, YU.jsx)("div", {
+         className: "MatchReplayMenuRow",
+         children: (0, YU.jsx)(tU, {
+           offer: UU,
+           close: () => {
+             HU(UU.key)
+           }
+         })
+       })
```

#### 15. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3740-L3751` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L180-L181) · [Before (L3740-L3751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3740-L3751)

```diff
-       for (const rr of Sr.ids()) {
-         const Lr = Sr.getName(rr);
-         void 0 !== Lr && Cr.e.delete(Lr)
-       }
-       Nr(), br.l.qN("playerRosterChanged", Sr.ids())
-     }
- 
-     function qr(rr, Lr) {
-       var tr, pr;
-       if (Sr.has(rr)) return Sr.getSetting(rr, Lr);
-       const sr = (0, kr.g)();
-       return null === (tr = sr.Ue[sr.EX]) || void 0 === tr || null === (pr = tr[rr]) || void 0 === pr ? void 0 : pr[Lr]
+       const UU = (0, DU.g)("matchReplay");
+       return null !== UU && (0, hU.b)(UU.key) ? null : UU
```

#### 16. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3756-L3781` → after: `L191-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L191-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L191-L228) · [Before (L3756-L3781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3756-L3781)

```diff
-         added: Lr,
-         removed: tr,
-         settingChanges: pr
-       } = Sr.apply(rr);
-       for (const {
-           playerId: sr,
-           name: Kr
-         }
-         of tr) void 0 === Kr || er(sr) || Cr.e.delete(Kr);
-       for (const {
-           playerId: Kr,
-           settings: Cr
-         }
-         of pr)
-         if (er(Kr)) ar(Kr, Cr);
-         else
- ... (10 more removed lines; see GitHub link above)
+         t: RU
+       } = (0, MU.J)(), DU = (0, wU.l)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
+         isTouchScreen: nU
+       } = (0, ZU.q)(["isTouchScreen"]);
+       return (0, YU.jsxs)("div", {
+         className: "MatchReplayCard",
+         children: [null !== oU.play && (0, YU.jsxs)("div", {
+           className: "MatchReplayCardText",
+           children: [(0, YU.jsx)("div", {
+             className: "MatchReplayCardTitle SmallTextBold",
+             children: RU("postMatch:playOfTheGame", {
+               name: oU.play.name
+             })
+           }), (0, YU.jsx)("div", {
+             className: "MatchReplayCardPlay SmallTextLight",
+             children: mU(oU.play, RU)
+ ... (22 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3788` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L231) · [Before (L3788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3788)

```diff
-   40317: (rr, Lr, tr) => {
+   36603: (UU, oU, yU) => {
```

#### 18. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3790-L3791` → after: `L233-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L233-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L233-L235) · [Before (L3790-L3791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3790-L3791)

```diff
-       d: () => ur,
-       g: () => gr,
+       b: () => pU,
+       e: () => mU,
+       h: () => MU,
```

#### 19. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3793-L3794` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L237) · [Before (L3793-L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3793-L3794)

```diff
-       m: () => fr,
-       o: () => Hr
+       m: () => PU
```

#### 20. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3796-L3817` → after: `L239-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L239-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L239-L243) · [Before (L3796-L3817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3796-L3817)

```diff
-     var pr = tr(39277),
-       sr = tr(40320),
-       Kr = tr(397),
-       Cr = tr.n(Kr),
-       br = tr(4962);
-     const kr = new pr.ra,
-       Sr = new pr.ra,
-       Rr = new pr.ra,
-       Nr = new pr.ra,
-       yr = new pr.ra,
-       qr = [0, 0, 0],
-       Br = {
-         x: 0,
-         y: 0
-       },
-       ar = new pr.ra(1, 0, 0),
- ... (6 more removed lines; see GitHub link above)
+     var qU = yU(68),
+       RU = yU(1567),
+       DU = yU(21);
+     let VU = !1;
+     const kU = new RU.c;
```

#### 21. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3819-L3842` → after: `L245-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L245-L247) · [Before (L3819-L3842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3819-L3842)

```diff
-     function gr(rr, Lr) {
-       var tr, sr;
-       const Kr = cr(rr, Lr);
-       if (Kr) {
-         const rr = Kr.x,
-           Lr = Kr.y,
-           tr = rr - 50,
-           pr = Lr - 50;
-         return Math.abs(tr) <= br.d && Math.abs(pr) <= (0, br.m)() ? {
-           x: rr,
-           y: Lr
-         } : Yr(tr, pr)
-       }
-       Rr.jtr(Lr[0], Lr[1], Lr[2]),
-         function(rr) {
-           const Lr = rr.PN.BKr(),
- ... (8 more removed lines; see GitHub link above)
+     function MU() {
+       const [UU, oU] = (0, qU.useState)(VU);
+       return (0, qU.useEffect)((() => (oU(VU), kU.add(oU))), []), UU
```

#### 22. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3845-L3856` → after: `L251-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L251-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L251-L267) · [Before (L3845-L3856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3845-L3856)

```diff
-     function cr(rr, Lr) {
-       const tr = rr.PN.rM(),
-         sr = tr.zB(),
-         Kr = sr.getRenderWidth(),
-         Cr = sr.getRenderHeight();
-       jr.width = Kr, jr.height = Cr;
-       const br = rr.PN.BKr(),
-         Rr = br ? xr.jtr(br.eye[0], br.eye[1], br.eye[2]) : rr.PN.camera.globalPosition;
-       kr.jtr(Rr.x + 10 * Lr[0], Rr.y + 10 * Lr[1], Rr.z + 10 * Lr[2]);
-       const Nr = br ? pr.Matrix.FromArrayToRef(br.viewProjectionMatrix, 0, vr) : tr.getTransformMatrix();
-       return pr.ra.ProjectToRef(kr, Zr, Nr, jr, Sr), Sr.z < 0 || Sr.z > 1 ? null : (Br.x = Sr.x / Kr * 100, Br.y = Sr.y / Cr * 100, Br)
-     }
+     function nU(UU) {
+       return function(UU) {
+         const [oU, yU] = (0, qU.useState)((() => performance.now() >= UU));
+         return (0, qU.useEffect)((() => {
+           const oU = UU - performance.now();
+           if (oU <= 0) return void yU(!0);
+           const qU = window.setTimeout((() => {
+             yU(!0)
+           }), oU);
+           return () => {
+             window.clearTimeout(qU)
+           }
+         }), [UU]), oU
+       }(UU + ZU)
+     }
+     let TU = 0,
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3858-L3859` → after: `L269-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L269-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L269-L274) · [Before (L3858-L3859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3858-L3859)

```diff
-     function lr(rr, Lr) {
-       return gr(rr, Er(rr, Lr))
+     function PU(UU) {
+       (0, qU.useEffect)((() => {
+         if (UU) return CU(TU + 1, hU), () => {
+           CU(TU - 1, hU)
+         }
+       }), [UU])
```

#### 24. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3862-L3867` → after: `L277-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L277-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L277-L286) · [Before (L3862-L3867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3862-L3867)

```diff
-     function fr(rr, Lr) {
-       const tr = cr(rr, Er(rr, Lr));
-       return tr && {
-         x: tr.x,
-         y: tr.y
-       }
+     function pU(UU) {
+       (0, qU.useEffect)((() => {
+         if (UU) return DU.e.set({
+           isChatFoldedByPostMatch: !0
+         }), () => {
+           DU.e.set({
+             isChatFoldedByPostMatch: !1
+           })
+         }
+       }), [UU])
```

#### 25. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3871-L3872` → after: `L290-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L290-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L290-L294) · [Before (L3871-L3872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3871-L3872)

```diff
-       var Lr, tr;
-       return 1 / (null !== (Lr = null === (tr = rr.PN.BKr()) || void 0 === tr ? void 0 : tr.projectionMatrix[0]) && void 0 !== Lr ? Lr : rr.PN.rM().activeCamera.getProjectionMatrix().m[0])
+       (0, qU.useEffect)((() => {
+         if (UU) return CU(TU, hU + 1), () => {
+           CU(TU, hU - 1)
+         }
+       }), [UU])
```

#### 26. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3875-L3880` → after: `L297-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L297-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L297-L319) · [Before (L3875-L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3875-L3880)

```diff
-     function Hr(rr, Lr, tr) {
-       const pr = rr.PN.BKr(),
-         sr = pr ? pr.worldMatrix : rr.PN.rM().activeCamera.getWorldMatrix().m,
-         Kr = rr.Sq;
-       for (let Cr = 0; Cr < 3; Cr++) Lr[Cr] = sr[12 + Cr] + Kr[Cr], tr[Cr] = sr[8 + Cr];
-       Cr().normalize(tr, tr)
+     function CU(UU, oU) {
+       TU = UU, hU = oU, DU.e.set({
+         isUiHiddenByPostMatch: UU > 0
+       });
+       const yU = UU + oU > 0;
+       yU !== VU && (VU = yU, kU.forEach((UU => {
+         UU(yU)
+       })))
+     }
+   },
+   36587: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => DU
+     });
+     var qU = yU(2335),
+       RU = yU(1687);
+ ... (7 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3883-L3887` → after: `L332-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L332-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L332-L338) · [Before (L3883-L3887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3883-L3887)

```diff
-     function Er(rr, Lr) {
-       const tr = rr.Sq,
-         pr = rr.PN.BKr(),
-         sr = pr ? xr.jtr(pr.eye[0], pr.eye[1], pr.eye[2]) : rr.PN.camera.globalPosition;
-       return qr[0] = Lr[0] - tr[0] - sr.x, qr[1] = Lr[1] - tr[1] - sr.y, qr[2] = Lr[2] - tr[2] - sr.z, Cr().normalize(qr, qr), qr
+     function VU(UU, oU, yU) {
+       var DU;
+       console.error(oU), qU.NotificationProvider.showAlertPopup({
+         title: UU,
+         subtitle: null !== (DU = (0, RU.l)(oU)) && void 0 !== DU ? DU : yU,
+         confirmText: "OK"
+       })
```

#### 28. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3890-L3891` → after: `L341-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L341-L342) · [Before (L3890-L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3890-L3891)

```diff
-     function Yr(rr, Lr) {
-       return (0, br.g)(rr, Lr, br.d, (0, br.m)())
+     function kU(UU) {
+       VU(DU, UU, RU.d.cantOpen.text)
```

#### 29. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3894` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L345) · [Before (L3894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3894)

```diff
-   41327: (rr, Lr, tr) => {
+   36573: (UU, oU, yU) => {
```

#### 30. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3896` → after: `L347-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L347-L349) · [Before (L3896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3896)

```diff
-       d: () => yr
+       c: () => hU,
+       e: () => TU,
+       g: () => PU
```

#### 31. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3898-L3939` → after: `L351-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L351-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L351-L377) · [Before (L3898-L3939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3898-L3939)

```diff
-     var pr = tr(192),
-       sr = tr(397),
-       Kr = tr.n(sr),
-       Cr = tr(38562),
-       br = tr(38565),
-       kr = tr(2600);
-     const Sr = pr.i.xZ * pr.i.playerEyeToHeightRatio,
-       Rr = 250,
-       Nr = 1.1,
-       yr = new class {
-         constructor() {
-           this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
-         }
-         add(rr, Lr) {
-           this.entities.set(rr, Lr)
-         }
- ... (26 more removed lines; see GitHub link above)
+     var qU = yU(68),
+       RU = yU(2335),
+       DU = yU(36580),
+       VU = yU(411);
+     const kU = "Someone";
+     class MU {
+       constructor(UU, oU) {
+         this.found = UU, this.scope = oU, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = UU.me, this.myTeam = null === UU.me ? void 0 : UU.teams.get(UU.me), this.subject = UU.ownRecording || "me" === oU ? UU.me : null
+       }
+       shows(UU) {
+         const {
+           me: oU,
+           myTeam: yU
+         } = this, qU = "me" === this.scope;
+         switch (UU.kind) {
+           case "kill":
+ ... (11 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3941-L3954` → after: `L379-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L379-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L379-L439) · [Before (L3941-L3954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3941-L3954)

```diff
-         scan() {
-           const rr = (0, kr.g)();
-           if (!rr) return;
-           const Lr = rr.vY.ZH(rr.EX);
-           if (Lr)
-             for (const [tr, pr] of this.entities) {
-               if (!rr.vY.qpr(tr, "position")) continue;
-               const sr = rr.vY.ZH(tr),
-                 Cr = Kr().sqrDist(Lr, sr),
-                 br = this.playing.get(tr);
-               if (br) {
-                 const rr = pr.maxHearDist * Nr;
-                 Cr > rr * rr ? this.stopEntity(tr) : Kr().equals(sr, br.lastPos) || (br.sound.setPosition([sr[0], sr[1] + Sr, sr[2]]), Kr().copy(br.lastPos, sr))
-               } else Cr <= pr.maxHearDist * pr.maxHearDist && this.startEntity(tr, pr, sr)
+       }
+       marker(UU) {
+         const {
+           subject: oU
+         } = this, yU = null === oU ? void 0 : this.myTeam;
+         switch (UU.kind) {
+           case "kill": {
+             const yU = UU.streak > 0 ? ` \xb7 ${UU.streak} kill streak` : "",
+               qU = `${UU.finalKill?"Final kill: ":""}${this.name(UU.killer)} eliminated ${this.name(UU.victim,"you")}${yU}`;
+             if (UU.victim === oU) return {
+               NT: UU.NT,
+               icon: "skull",
+               tone: "bad",
+               label: qU
+             };
+             const RU = UU.finalKill ? "star" : UU.streak > 0 ? "fire" : "swords";
+ ... (45 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3958-L3975` → after: `L444-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L444-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L444-L579) · [Before (L3958-L3975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3958-L3975)

```diff
-   },
-   38432: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       c: () => kr
-     });
-     var pr = tr(10360),
-       sr = tr(7747),
-       Kr = tr(38439);
-     const Cr = {
-         seat: "seat_timeout",
-         socket_unopened: "socket_timeout_unopened",
-         socket: "socket_timeout"
-       },
-       br = {
-         seat: "seat_lost",
-         socket_unopened: "socket_unopened",
- ... (2 more removed lines; see GitHub link above)
+       name(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
+         return UU === this.me && this.found.ownRecording ? oU : this.found.names.get(UU) || kU
+       }
+     }
+     var ZU = yU(1567);
+     const nU = new class {
+       constructor(UU, oU, yU) {
+         this.scan = UU, this.replayId = oU, this.playbackMark = yU, this.listeners = new ZU.c, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
+       }
+       async open(UU, oU) {
+         var yU, qU;
+         const RU = ++this.opens;
+         this.opening.add(RU), this.crop = null;
+         const DU = this.startScan(UU, RU);
+         try {
+ ... (120 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3978-L3990` → after: `L582-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L582-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L582-L616) · [Before (L3978-L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3978-L3990)

```diff
-       if (rr instanceof sr.i) return {
-         at: Cr[Lr],
-         code: 0
-       };
-       const tr = (0, pr.d)(rr),
-         kr = "number" === typeof tr ? tr : 0;
-       return null !== (0, Kr.c)(kr).name ? {
-         at: "refused",
-         code: kr
-       } : {
-         at: br[Lr],
-         code: kr
-       }
+       return nU.open(UU, (() => (0, DU.d)().open(UU, oU)))
+     }
+ 
+     function hU(UU, oU, yU) {
+       nU.noteCrop(UU, oU, yU)
+     }
+ 
+     function PU(UU) {
+       const [, oU] = (0, qU.useReducer)((UU => UU + 1), 0);
+       (0, qU.useEffect)((() => (oU(), nU.subscribe(oU))), []), (0, qU.useEffect)((() => {
+         nU.noteReplayId(UU)
+       }), [UU]);
+       const yU = nU.momentsFor(UU),
+         RU = nU.openedMarkFor(UU),
+         DU = nU.scopeFor(UU),
+         VU = null === yU || null === yU.me ? "all" : null !== DU && void 0 !== DU ? DU : yU.ownRecording ? "me" : "all",
+ ... (19 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3993` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L619) · [Before (L3993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3993)

```diff
-   10360: (rr, Lr, tr) => {
+   36565: (UU, oU, yU) => {
```

#### 36. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L3996-L3999` → after: `L622-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L622-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L622-L623) · [Before (L3996-L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L3996-L3999)

```diff
-       d: () => Cr,
-       h: () => br,
-       k: () => Sr,
-       n: () => kr
+       c: () => mU,
+       e: () => CU
```

#### 37. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4001-L4002` → after: `L625-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L625-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L625-L635) · [Before (L4001-L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4001-L4002)

```diff
-     var pr = tr(192),
-       sr = tr(5780);
+     var qU = yU(2335),
+       RU = yU(2367),
+       DU = yU(10718),
+       VU = yU(10724),
+       kU = yU(5533),
+       MU = yU(36573),
+       ZU = yU(36587),
+       nU = yU(36592),
+       TU = yU(1980);
+     let hU = !1;
+     const PU = new Set;
```

#### 38. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4005` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L638) · [Before (L4005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4005)

```diff
-       return Cr(rr) === pr.e.gameOrPluginOnPlayerAuthRejected.code
+       return PU.has(UU)
```

#### 39. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4007-L4009` → after: `L640-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L640-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L640-L670) · [Before (L4007-L4009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4007-L4009)

```diff
- 
-     function Cr(rr) {
-       return "object" === typeof rr && null !== rr ? rr.code : void 0
+     async function mU(UU) {
+       await FU(await (0, DU.d)(UU))
+     }
+     async function CU(UU) {
+       if (!hU && wU(UU)) {
+         hU = !0;
+         try {
+           if (!await (0, ZU.c)() || !wU(UU)) return;
+           const yU = await (0, DU.d)(UU).catch((oU => {
+             var yU;
+             oU instanceof Error && oU.message === VU.d.matchNotKept.text && (PU.add(UU), (null === (yU = RU.d.values.matchReplay) || void 0 === yU ? void 0 : yU.key) === UU && RU.d.apply({
+               matchReplay: null
+             }));
+             throw oU
+           }));
+           if (!wU(UU)) return;
+ ... (15 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4014` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L675) · [Before (L4014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4014)

```diff
-       return null !== (Lr = Object.keys(sr.d).find((Lr => sr.d[Lr] === rr))) && void 0 !== Lr ? Lr : null
+       return (null === (oU = RU.d.values.matchReplay) || void 0 === oU ? void 0 : oU.key) === UU && KU() && !(0, kU.g)()
```

#### 41. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4017-L4018` → after: `L678-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L678-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L678-L683) · [Before (L4017-L4018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4017-L4018)

```diff
-     function kr(rr) {
-       return "notWhitelisted" === rr ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     function KU() {
+       const {
+         websocketUrl: UU,
+         replay: oU
+       } = qU.gameBridge.latest("connectedGame");
+       return null !== UU && !oU
```

#### 42. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4020-L4024` → after: `L685-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L685-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L685-L686) · [Before (L4020-L4024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4020-L4024)

```diff
-     const Sr = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+     async function FU(UU) {
+       (0, kU.j)(!0), await (0, MU.e)(UU.bytes, UU.source), qU.gameBridge.send("setReplayPlaying", !0)
```

#### 43. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4027` → after: `L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L689) · [Before (L4027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4027)

```diff
-   41367: (rr, Lr, tr) => {
+   36417: (UU, oU, yU) => {
```

#### 44. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4029` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L691) · [Before (L4029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4029)

```diff
-       e: () => Rr
+       b: () => DU
```

#### 45. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4031-L4037` → after: `L693-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L693-L694) · [Before (L4031-L4037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4031-L4037)

```diff
-     var pr = tr(1362),
-       sr = tr(1534),
-       Kr = tr(26),
-       Cr = tr(1504),
-       br = tr(1516),
-       kr = tr(1735),
-       Sr = tr(38690);
+     var qU = yU(5905),
+       RU = yU(5910);
```

#### 46. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4041-L4042` → after: `L698-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L698-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L698-L703) · [Before (L4041-L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4041-L4042)

```diff
-         Lt: Lr,
-         tt: tr
+         children: oU,
+         showing: yU,
+         globallyUniqueKey: DU,
+         alwaysMountChildren: VU = !1,
+         doGameplayStartStopOnShow: kU = !0,
+         keepsMovement: MU = !1
```

#### 47. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4044-L4047` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L705) · [Before (L4044-L4047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4044-L4047)

```diff
-       const Rr = null !== Lr && void 0 !== Lr ? Lr : (0, br.b)().gameNameWithVariation;
-       (0, pr.I)(Rr) && ((0, Sr.i)(), (0, Cr.Y)((() => {
-         console.log("Received matchmaking order from game server to game", Lr), (0, Kr.o)("inGameReplay"), (0, kr.navigatePreserveSearch)((0, sr.d)(Rr, null !== tr && void 0 !== tr ? tr : void 0))
-       }), "video_start"))
+       return (0, RU.e)(!0, yU, DU, MU), (0, qU.e)(kU, yU), yU || VU ? oU : null
```

#### 48. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4050` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L708) · [Before (L4050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4050)

```diff
-   41363: (rr, Lr, tr) => {
+   36608: (UU, oU, yU) => {
```

#### 49. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4055` → after: `L712-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L712-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L712-L714) · [Before (L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4055)

```diff
-       f: () => Nr
+       h: () => ZU,
+       l: () => nU,
+       n: () => pU
```

#### 50. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4057-L4068` → after: `L716-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L716-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L716-L722) · [Before (L4057-L4068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4057-L4068)

```diff
-     var pr = tr(2237),
-       sr = tr(33),
-       Kr = tr(1583),
-       Cr = tr(1399);
-     const br = new Map;
- 
-     function kr(rr, Lr) {
-       sr.l.qN("newUiRequest", {
-         id: rr,
-         clientParameters: Lr
-       }, !0)
-     }
+     var qU = yU(68),
+       RU = yU(4929),
+       DU = yU(3884),
+       VU = yU(28);
+     const kU = 8,
+       MU = "InGameHeaderContainer",
+       ZU = "TopRightElements";
```

#### 51. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4071-L4073` → after: `L725-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L725-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L725-L743) · [Before (L4071-L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4071-L4073)

```diff
-       sr.l.qN("removeUiRequest", rr, !0);
-       const Lr = br.get(rr);
-       Lr && (Lr.tearDownNotification(), br.delete(rr))
+       const [oU] = (0, RU.c)(), [yU, DU] = (0, qU.useState)(!1);
+       return (0, qU.useLayoutEffect)((() => {
+         if (!UU) return;
+         const oU = document.querySelector(`.${MU}`),
+           yU = document.querySelector(`.${ZU}`),
+           qU = () => {
+             const qU = UU.getBoundingClientRect(),
+               RU = oU ? oU.getBoundingClientRect().right : 0,
+               VU = yU ? yU.getBoundingClientRect().left : window.innerWidth,
+               MU = qU.left < RU + kU,
+               ZU = qU.right > VU - kU;
+             DU(MU || ZU)
+           };
+         qU();
+         const RU = new ResizeObserver(qU);
+         return RU.observe(UU), oU && RU.observe(oU), yU && RU.observe(yU), () => {
+ ... (3 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4076-L4080` → after: `L749-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L749-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L749-L759) · [Before (L4076-L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4076-L4080)

```diff
-     function Rr() {
-       sr.l.qN("clearUiRequests");
-       for (const rr of br.values()) rr.tearDownNotification();
-       br.clear()
-     }
+     function pU(UU) {
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU,
+         yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const [RU, MU] = (0, qU.useState)(null);
+       return (0, qU.useLayoutEffect)((() => {
+         if (!UU) return;
+         const qU = new ResizeObserver((() => {
+           ZU()
+         }));
+         qU.observe(UU), oU && oU !== UU && qU.observe(oU);
+         let RU = [];
```

#### 53. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4082-L4098` → after: `L761-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L761-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L761-L786) · [Before (L4082-L4098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4082-L4098)

```diff
-     function Nr(rr, Lr, tr, sr) {
-       const kr = "string" === typeof Lr ? {
-           translationKey: Lr
-         } : Lr,
-         Sr = Kr.NotificationProvider.showPromptPopup({
-           title: kr.translationKey,
-           textOpts: {
-             title: (0, Cr.i)(kr.params, pr.gameBridge.latest("hiddenPlayerNames"))
-           },
-           confirmText: "general:yes",
-           cancelText: "general:no",
-           destructive: tr,
-           unlockPointerKey: "uiRequestPopup"
-         });
-       br.set(rr, Sr), Sr.getResult().then((Lr => {
-         br.delete(rr), "notificationTornDown" !== Lr && sr(Lr)
- ... (1 more removed lines; see GitHub link above)
+         function ZU() {
+           var DU, VU, ZU;
+           const nU = UU.getBoundingClientRect(),
+             PU = function() {
+               const UU = hU.map((UU => document.querySelector(UU))).filter((UU => null !== UU));
+               for (const oU of UU) RU.includes(oU) || qU.observe(oU);
+               for (const oU of RU) UU.includes(oU) || qU.unobserve(oU);
+               return RU = UU, UU
+             }(),
+             pU = PU.filter((UU => {
+               const oU = UU.getBoundingClientRect();
+               return oU.width > 0 && oU.height > 0 && nU.left < oU.right + kU && nU.right > oU.left - kU
+             }));
+           if (0 === pU.length && !yU) return void MU(null);
+           const mU = PU.find((UU => UU.matches(TU))),
+             CU = Math.max(null !== (DU = null === mU || void 0 === mU ? void 0 : mU.getBoundingClientRect().bottom) && void 0 !== DU ? DU : 0, ...pU.map((UU => UU.getBoundingClientRect().bottom))),
+ ... (10 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4101` → after: `L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L789) · [Before (L4101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4101)

```diff
-   38439: (rr, Lr, tr) => {
+   10718: (UU, oU, yU) => {
```

#### 55. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4103-L4106` → after: `L791-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L791-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L791-L794) · [Before (L4103-L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4103-L4106)

```diff
-       b: () => Kr,
-       c: () => kr,
-       f: () => Cr,
-       j: () => sr
+       d: () => mU,
+       g: () => pU,
+       i: () => PU,
+       l: () => hU
```

#### 56. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4108` → after: `L796-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L796-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L796-L806) · [Before (L4108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4108)

```diff
-     var pr = tr(192);
+     const qU = {
+       reason: "matchNotKept"
+     };
+     const RU = "replays/m/",
+       DU = "A-Za-z0-9_",
+       VU = new RegExp(`^${RU.replace(/\//g,"\\/")}\\d{8}\\/[${DU}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
+     var kU = yU(183),
+       MU = yU(1860),
+       ZU = yU(116),
+       nU = yU(1377),
+       TU = yU(10724);
```

#### 57. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4110-L4115` → after: `L808-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L808-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L808-L812) · [Before (L4110-L4115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4110-L4115)

```diff
-     function sr(rr) {
-       const Lr = rr.endsWith(pr.q);
-       return {
-         text: (Lr ? rr.slice(0, -pr.q.length) : rr) || null,
-         dropsCache: Lr
-       }
+     function hU() {
+       const UU = ZU.currentUrl.getSearchParam(ZU.MATCH_REPLAY_PARAM);
+       return null === UU ? null : (ZU.currentUrl.removeSearchParam(ZU.MATCH_REPLAY_PARAM), function(UU) {
+         return "string" === typeof UU && VU.test(UU)
+       }(UU) ? UU : null)
```

#### 58. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4119-L4121` → after: `L815-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L815-L816) · [Before (L4119-L4121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4119-L4121)

```diff
-     function Cr(rr, Lr) {
-       const tr = kr(rr);
-       return null !== tr.name && "" === pr.e[tr.name].text && null !== Lr ? Lr : tr.reason
+     function PU() {
+       return ZU.currentUrl.getSearchParam(ZU.MATCH_REPLAY_PARAM)
```

#### 59. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4126-L4148` → after: `L820-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L820-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L820-L823) · [Before (L4126-L4148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4126-L4148)

```diff
-       var Lr;
-       let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const sr = null !== (Lr = Object.keys(pr.e).find((Lr => pr.e[Lr].code === rr))) && void 0 !== Lr ? Lr : null;
-       if (null === sr) return {
-         code: rr,
-         name: sr,
-         reason: null !== tr && void 0 !== tr ? tr : `${Kr}\nCode: ${rr}`,
-         canReconnect: !1,
-         automaticallyReconnect: !1,
-         requiresRefresh: !1
-       };
-       const {
-         text: Cr,
-         canReconnect: kr = !1
-       } = pr.e[sr], Sr = rr === pr.e.outdatedVersion.code || rr === pr.e.loadRecaptchaError.code;
-       return {
- ... (7 more removed lines; see GitHub link above)
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PU();
+       if (null === oU) return UU;
+       const yU = new URL(UU, window.location.origin);
+       return yU.searchParams.set(ZU.MATCH_REPLAY_PARAM, oU), yU.pathname + yU.search + yU.hash
```

#### 60. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4150-L4177` → after: `L825-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L825-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L825-L831) · [Before (L4150-L4177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4150-L4177)

```diff
-   },
-   41356: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => pr
-     });
-     class pr {
-       constructor() {
-         this.members = new Map
-       }
-       apply(rr) {
-         const Lr = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const pr of rr.vr) {
- ... (12 more removed lines; see GitHub link above)
+     async function mU(UU) {
+       (0, TU.j)(TU.d.matchDownloading);
+       try {
+         return {
+           bytes: await MU.b.getMatchReplay(await nU.userContextManager.getCurrentUserContext(), UU),
+           source: {
+             fileName: UU.slice(UU.lastIndexOf("/") + 1)
```

#### 61. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4180-L4209` → after: `L834-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L834-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L834-L840) · [Before (L4180-L4209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4180-L4209)

```diff
-         for (const pr of rr.lr) {
-           const rr = this.members.get(pr);
-           var tr;
-           if (rr) this.members.delete(pr), Lr.removed.push({
-             playerId: pr,
-             name: null !== (tr = rr.name) && void 0 !== tr ? tr : void 0
-           })
-         }
-         return Lr
-       }
-       has(rr) {
-         return this.members.has(rr)
-       }
-       ids() {
-         return [...this.members.keys()]
-       }
- ... (14 more removed lines; see GitHub link above)
+       } catch (yU) {
+         const UU = yU instanceof kU.b && 435 === yU.httpCode && ("object" === typeof(oU = yU.responseBody) && null !== oU && oU.reason === qU.reason) ? TU.d.matchNotKept : TU.d.matchDownloadFailed;
+         throw new Error(UU.text, {
+           cause: yU
+         })
+       } finally {
+         (0, TU.f)(TU.d.matchDownloading)
```

#### 62. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4213` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L845) · [Before (L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4213)

```diff
-   41386: (rr, Lr, tr) => {
+   36592: (UU, oU, yU) => {
```

#### 63. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4215` → after: `L847-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L847-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L847-L848) · [Before (L4215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4215)

```diff
-       e: () => pr,
+       c: () => kU,
+       d: () => DU,
```

#### 64. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4218` → after: `L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L851) · [Before (L4218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4218)

```diff
-     const pr = ["description", "label"];
+     let qU = "/";
```

#### 65. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4221-L4224` → after: `L854-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L854-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/188.js#L854-L881) · [Before (L4221-L4224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/188.js#L4221-L4224)

```diff
-       const Lr = rr.type;
-       return {
-         type: Lr,
-         params: rr[Lr]
+       qU = UU
+     }
+ 
+     function DU() {
+       return qU
+     }
+     let VU = !1;
+     async function kU(UU, oU) {
+       if (!VU) {
+         VU = !0;
+         try {
+           const [{
+             reloadBloxd: qU
+           }, {
+             NotificationProvider: RU
+           }] = await Promise.all([Promise.resolve().then((() => yU(2105))), Promise.resolve().then((() => yU(1687)))]);
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/189.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/189.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63)

#### 1. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L4)

```diff
-   36060: (rr, Lr, tr) => {
+   36401: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L8-L9` → after: `L7-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L7-L10) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L8-L9)

```diff
-       e: () => or,
-       h: () => Pr
+       g: () => VU,
+       h: () => MU,
+       j: () => ZU,
+       k: () => kU
```

#### 3. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L11-L22` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L12-L15) · [Before (L11-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L11-L22)

```diff
-     var pr = tr(72),
-       sr = tr(375),
-       Kr = tr(3644),
-       Cr = tr(1678),
-       br = tr(1554),
-       kr = tr(1317),
-       Sr = tr(26),
-       Rr = tr(2282),
-       Nr = tr(5270),
-       yr = tr(36063),
-       qr = tr(36095);
-     const Br = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
+     var qU = yU(99),
+       RU = yU(2111);
+     const DU = ".bloxdreplay",
+       VU = "application/octet-stream";
```

#### 4. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L24-L36` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L17-L18) · [Before (L24-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L24-L36)

```diff
-     function ar(rr, Lr) {
-       const tr = 0 === rr.kills ? null : Lr(1 === rr.kills && rr.finalKill ? "postMatch:potgFinalKill" : Br[Math.min(rr.kills, Br.length - 1)]);
-       if (0 === rr.beds) return null !== tr && void 0 !== tr ? tr : "";
-       if (null === tr) return 1 === rr.beds ? Lr("postMatch:potgBedBreak") : Lr("postMatch:potgBedBreaks", {
-         count: String(rr.beds)
-       });
-       const pr = 1 === rr.beds ? Lr("postMatch:potgBedBreakJoined") : Lr("postMatch:potgBedBreaks", {
-         count: String(rr.beds)
-       });
-       return Lr("postMatch:potgKillsAndBeds", {
-         kills: tr,
-         beds: pr
-       })
+     function kU() {
+       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${DU}`
```

#### 5. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L50-L61` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L21-L23) · [Before (L50-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L50-L61)

```diff
-     function Hr(rr, Lr) {
-       (0, pr.useLayoutEffect)((() => {
-         const tr = rr.current;
-         if (!Lr || null === tr) return;
-         const pr = new ResizeObserver((() => {
-           Cr()
-         }));
-         let sr = [];
- 
-         function Kr(rr) {
-           return rr.map((rr => document.querySelector(rr))).filter((rr => null !== rr))
-         }
+     function MU() {
+       return !(0, qU.isMobileApp)()
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L63-L103` → after: `L25-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L25-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L25-L29) · [Before (L63-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L63-L103)

```diff
-         function Cr() {
-           var rr;
-           const Lr = function() {
-               const rr = Kr(lr),
-                 Lr = [...rr, ...Kr(fr)];
-               for (const tr of Lr) sr.includes(tr) || pr.observe(tr);
-               for (const tr of sr) Lr.includes(tr) || pr.unobserve(tr);
-               return sr = Lr, rr
-             }(),
-             Cr = tr.offsetParent;
-           if (tr.style.removeProperty(gr), tr.removeAttribute(ur), null === Cr) return;
-           const br = tr.getBoundingClientRect(),
-             kr = Cr.getBoundingClientRect(),
-             Sr = function(rr, Lr, tr) {
-               const pr = Lr.filter((Lr => Lr.height > 0 && Lr.left < rr.right && Lr.right > rr.left));
-               let sr = rr.top,
- ... (25 more removed lines; see GitHub link above)
+     function ZU(UU) {
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kU();
+       return (0, RU.d)(new Blob([UU], {
+         type: VU
+       }), oU), oU
```

#### 7. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L105-L108` → after: `L31-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L31-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L31-L46) · [Before (L105-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L105-L108)

```diff
-     var Er = tr(2441),
-       Yr = (tr(2304), tr(1423));
-     let Fr = null;
-     const ir = new Set;
+   },
+   36580: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU,
+       e: () => DU
+     });
+     var qU = yU(10724);
+     let RU = {
+       open: async () => {
+         throw new Error(qU.d.viewerLoadFailed.text)
+       },
+       replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
+       encode: async () => null,
+       fileHandle: () => null,
+       markSaved: () => {}
+     };
```

#### 8. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L111-L112` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L49) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L111-L112)

```diff
-       Fr = rr;
-       for (const Lr of ir) Lr()
+       RU = UU
```

#### 9. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L116-L134` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L53) · [Before (L116-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L116-L134)

```diff
-       const rr = Pr(),
-         Lr = function() {
-           const [rr, Lr] = (0, pr.useState)(Fr);
-           return (0, pr.useEffect)((() => {
-             const rr = () => {
-               Lr(Fr)
-             };
-             return ir.add(rr), rr(), () => {
-               ir.delete(rr)
-             }
-           }), []), rr
-         }(),
-         tr = (0, er.h)(),
-         sr = (0, Nr.g)(),
-         Kr = null !== (0, Rr.i)("replay"),
-         {
- ... (3 more removed lines; see GitHub link above)
+       return RU
```

#### 10. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L137-L166` → after: `L177-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L177-L179) · [Before (L137-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L137-L166)

```diff
-     function Tr() {
-       const {
-         isTouchScreen: rr,
-         openEverythingMenuName: Lr
-       } = (0, Sr.q)(["isTouchScreen", "openEverythingMenuName"]);
-       return !rr && null !== Lr && Lr !== sr.o.SHOP
-     }
-     const Jr = (0, pr.memo)((function() {
-       const rr = Dr(),
-         Lr = Tr(),
-         tr = null !== rr && !Lr,
-         sr = (0, pr.useRef)(null);
-       Hr(sr, tr);
-       const [Kr, Cr] = (0, pr.useState)(null);
-       (0, Er.f)(Kr);
-       const br = (0, pr.useCallback)((rr => {
- ... (14 more removed lines; see GitHub link above)
+     function MU(UU) {
+       return UU instanceof Error && kU.has(UU.message) ? UU.message : void 0
+     }
```

#### 11. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L168-L181` → after: `L181-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L181-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L181-L191) · [Before (L168-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L168-L181)

```diff
-     function Wr() {
-       const rr = Dr(),
-         Lr = Tr(),
-         {
-           crosshairGameView: tr
-         } = (0, Sr.q)(["crosshairGameView"]);
-       return null === rr || !Lr || tr ? null : (0, Yr.jsx)("div", {
-         className: "MatchReplayMenuRow",
-         children: (0, Yr.jsx)(or, {
-           offer: rr,
-           close: () => {
-             nr(rr.key)
-           }
-         })
+     function ZU(UU) {
+       qU.m.MT("hideBottomMessage", UU.text)
+     }
+ 
+     function nU(UU) {
+       var oU;
+       const yU = null !== (oU = UU.timeoutMs) && void 0 !== oU ? oU : "Error" === UU.type ? RU : DU;
+       qU.m.MT("showBottomMessage", {
+         message: UU.text,
+         timeoutLength: yU,
+         type: UU.type
```

#### 12. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L186-L187` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L203) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L186-L187)

```diff
-       const rr = (0, Kr.g)("matchReplay");
-       return null !== rr && (0, yr.e)(rr.key) ? null : rr
+       return qU
```

#### 13. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L191-L235` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L207) · [Before (L191-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L191-L235)

```diff
-       let {
-         offer: Lr,
-         close: tr,
-         escHint: pr = !1,
-         wrapTitle: sr = !1
-       } = rr;
-       const {
-         t: Kr
-       } = (0, kr.z)(), Rr = (0, Zr.g)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
-         isTouchScreen: Nr
-       } = (0, Sr.q)(["isTouchScreen"]);
-       return (0, Yr.jsxs)("div", {
-         className: sr ? "MatchReplayCard MatchReplayCardWraps" : "MatchReplayCard",
-         children: [null !== Lr.play && (0, Yr.jsxs)("div", {
-           className: "MatchReplayCardText",
-           children: [(0, Yr.jsx)("div", {
- ... (29 more removed lines; see GitHub link above)
+       return qU !== UU && (qU = UU, !0)
```

#### 14. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L238` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L210) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L238)

```diff
-   36097: (rr, Lr, tr) => {
+   39671: (UU, oU, yU) => {
```

#### 15. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L241` → after: `L213-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L213-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L213-L229) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L241)

```diff
-       h: () => kr,
+       h: () => qU
+     });
+     const qU = 3,
+       RU = {
+         recording: !1,
+         clipping: !1,
+         hasClipBuffer: !1,
+         seconds: 0
+       }
+   },
+   39682: (UU, oU, yU) => {
+     yU.d(oU, {
+       C: () => aU,
+       D: () => rU,
+       F: () => OU,
+       c: () => ZU,
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L243` → after: `L231-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L231-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L231-L236) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L243)

```diff
-       l: () => qr
+       m: () => FU,
+       o: () => sU,
+       r: () => lU,
+       v: () => CU,
+       x: () => pU,
+       z: () => KU
```

#### 17. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L245-L249` → after: `L238-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L238-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L238-L247) · [Before (L245-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L245-L249)

```diff
-     var pr = tr(72),
-       sr = tr(1434),
-       Kr = tr(26);
-     let Cr = !1;
-     const br = new sr.d;
+     var qU = yU(1747),
+       RU = yU(39684),
+       DU = yU(28);
+     const VU = "clientGameCraftableMarksChanged",
+       kU = "clientGameCraftableLocksChanged",
+       MU = "clientGameCraftableOrderChanged",
+       ZU = "selectCraftable";
+     let nU = new Set,
+       TU = new Map,
+       hU = new Map;
```

#### 18. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L252-L253` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L250) · [Before (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L252-L253)

```diff
-       const [rr, Lr] = (0, pr.useState)(Cr);
-       return (0, pr.useEffect)((() => (Lr(Cr), br.add(Lr))), []), rr
+       return nU
```

#### 19. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L258-L270` → after: `L254-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L254-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L254-L259) · [Before (L258-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L258-L270)

```diff
-       return function(rr) {
-         const [Lr, tr] = (0, pr.useState)((() => performance.now() >= rr));
-         return (0, pr.useEffect)((() => {
-           const Lr = rr - performance.now();
-           if (Lr <= 0) return void tr(!0);
-           const pr = window.setTimeout((() => {
-             tr(!0)
-           }), Lr);
-           return () => {
-             window.clearTimeout(pr)
-           }
-         }), [rr]), Lr
-       }(rr + Sr)
+       const oU = new Set(UU);
+       (0, RU.d)(oU, nU) || (nU = oU, DU.m.MT(VU, nU))
+     }
+ 
+     function mU() {
+       return TU
```

#### 20. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L276-L280` → after: `L263-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L263-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L263-L267) · [Before (L276-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L276-L280)

```diff
-       (0, pr.useEffect)((() => {
-         if (rr) return ar(Nr + 1, yr), () => {
-           ar(Nr - 1, yr)
-         }
-       }), [rr])
+       0 === UU.size && 0 === TU.size || (TU = new Map(UU), DU.m.MT(kU, TU))
+     }
+ 
+     function wU() {
+       return hU
```

#### 21. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L284-L288` → after: `L271-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L271-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L271-L297) · [Before (L284-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L284-L288)

```diff
-       (0, pr.useEffect)((() => {
-         if (rr) return ar(Nr, yr + 1), () => {
-           ar(Nr, yr - 1)
-         }
-       }), [rr])
+       UU.length === hU.size && UU.every(((UU, oU) => hU.get(UU) === oU)) || (hU = new Map(UU.map(((UU, oU) => [UU, oU]))), DU.m.MT(MU, hU))
+     }
+ 
+     function FU(UU, oU, yU, qU) {
+       if (! function(UU, oU, yU) {
+           return UU.size > 0 || oU.size > 0 || yU.size > 0
+         }(oU, yU, qU)) return UU;
+       const RU = UU => {
+         const qU = yU.get(UU.name);
+         var RU;
+         return qU ? null !== (RU = qU.stepsAway) && void 0 !== RU ? RU : 1 : oU.has(UU.name) ? -1 : 0
+       };
+       return [...UU].sort(((UU, oU) => RU(UU) - RU(oU) || ((UU, oU) => {
+         const yU = qU.get(UU.name),
+           RU = qU.get(oU.name);
+         return void 0 === yU || void 0 === RU ? (void 0 === yU ? 1 : 0) - (void 0 === RU ? 1 : 0) : Number(oU.haveIngredients) - Number(UU.haveIngredients) || yU - RU
+ ... (11 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L292-L298` → after: `L301-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L301-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L301-L321) · [Before (L292-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L292-L298)

```diff
-       Nr = rr, yr = Lr, Kr.d.set({
-         isUiHiddenByPostMatch: rr > 0
-       });
-       const tr = rr + Lr > 0;
-       tr !== Cr && (Cr = tr, br.forEach((rr => {
-         rr(tr)
-       })))
+       const yU = {
+         variation: UU,
+         itemName: oU
+       };
+       DU.m.MT(ZU, yU)
+     }
+ 
+     function sU() {
+       pU([]), CU(new Map), KU([])
+     }
+ 
+     function rU() {
+       return (0, qU.d)(VU, PU)
+     }
+ 
+     function aU() {
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L301` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L324) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L301)

```diff
-   36082: (rr, Lr, tr) => {
+   39675: (UU, oU, yU) => {
```

#### 24. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L303` → after: `L326-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L326-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L326-L327) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L303)

```diff
-       d: () => Kr
+       e: () => DU,
+       f: () => RU
```

#### 25. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L305-L313` → after: `L329-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L329-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L329-L336) · [Before (L305-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L305-L313)

```diff
-     var pr = tr(2237),
-       sr = tr(1583);
-     async function Kr() {
-       if (null === pr.gameBridge.latest("connectedGame").websocketUrl) return !0;
-       return !0 === await sr.NotificationProvider.showPromptPopup({
-         title: "Leave current game and play recording?",
-         confirmText: "Yes",
-         cancelText: "No"
-       }).getResult()
+     let qU = () => null;
+ 
+     function RU(UU) {
+       qU = UU
+     }
+ 
+     function DU(UU, oU) {
+       return qU(UU, oU)
```

#### 26. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L316` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L339) · [Before (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L316)

```diff
-   36095: (rr, Lr, tr) => {
+   39513: (UU, oU, yU) => {
```

#### 27. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L320` → after: `L345-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L345-L346) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L320)

```diff
-       j: () => Cr
+       j: () => ZU,
+       l: () => hU
```

#### 28. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L322-L324` → after: `L348-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L348-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L348-L351) · [Before (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L322-L324)

```diff
-     var pr = tr(1583),
-       sr = tr(10371);
-     const Kr = "Failed to load recording";
+     var qU = yU(39521);
+     const RU = "data-camera-fade",
+       DU = "data-catches-game-presses",
+       VU = "data-camera-fade-layer";
```

#### 29. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L326-L332` → after: `L353-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L353-L354) · [Before (L326-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L326-L332)

```diff
-     function Cr(rr, Lr, tr) {
-       var Kr;
-       console.error(Lr), pr.NotificationProvider.showAlertPopup({
-         title: rr,
-         subtitle: null !== (Kr = (0, sr.k)(Lr)) && void 0 !== Kr ? Kr : tr,
-         confirmText: "OK"
-       })
+     function kU(UU) {
+       return UU instanceof Element && UU.hasAttribute(DU)
```

#### 30. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L336` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L359) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L336)

```diff
-       Cr(Kr, rr, sr.d.cantOpen.text)
+       MU = UU
```

#### 31. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L338-L441` → after: `L361-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L361-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L361-L367) · [Before (L338-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L338-L441)

```diff
-   },
-   36072: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => yr,
-       f: () => Nr,
-       g: () => qr
-     });
-     var pr = tr(72),
-       sr = tr(2237),
-       Kr = tr(36074),
-       Cr = tr(388);
-     const br = "Someone";
-     class kr {
-       constructor(rr, Lr) {
-         this.found = rr, this.scope = Lr, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = rr.me, this.myTeam = null === rr.me ? void 0 : rr.teams.get(rr.me), this.subject = rr.ownRecording || "me" === Lr ? rr.me : null
-       }
- ... (88 more removed lines; see GitHub link above)
+ 
+     function nU() {
+       const UU = document.createElement("div"),
+         {
+           style: oU
+         } = UU;
+       return oU.position = "absolute", oU.left = "0", oU.right = "0", oU.pointerEvents = "none", UU
```

#### 32. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L443-L446` → after: `L369-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L369-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L369-L382) · [Before (L443-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L443-L446)

```diff
-     var Sr = tr(1434);
-     const Rr = new class {
-       constructor(rr, Lr, tr) {
-         this.scan = rr, this.replayId = Lr, this.playbackMark = tr, this.listeners = new Sr.d, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
+ 
+     function TU(UU) {
+       const oU = nU();
+       return oU.style[UU] = "0", oU.style.height = 100 * qU.e + "%", oU.style.background = "#000000", oU.style.pointerEvents = "auto", hU(oU), oU
+     }
+ 
+     function hU(UU) {
+       UU.setAttribute(DU, "");
+       const oU = ["touchstart", "touchmove", "touchend", "touchcancel"];
+       UU.addEventListener("mousedown", pU), UU.addEventListener("contextmenu", PU);
+       for (const yU of oU) UU.addEventListener(yU, PU);
+       return () => {
+         UU.removeAttribute(DU), UU.removeEventListener("mousedown", pU), UU.removeEventListener("contextmenu", PU);
+         for (const yU of oU) UU.removeEventListener(yU, PU)
```

#### 33. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L448-L467` → after: `L384-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L384-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L384-L397) · [Before (L448-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L448-L467)

```diff
-       async open(rr, Lr) {
-         var tr, pr;
-         const sr = ++this.opens;
-         this.opening.add(sr), this.crop = null;
-         const Kr = this.startScan(rr, sr);
-         try {
-           await Lr()
-         } catch (Sr) {
-           var Cr;
-           throw this.opening.delete(sr), null === (Cr = this.scanning.get(sr)) || void 0 === Cr || Cr.abort(), this.showSettled(), Sr
-         }
-         this.opening.delete(sr);
-         const br = this.replayId(),
-           kr = this.playbackMark();
-         null !== br && sr > (null !== (tr = null === (pr = this.settled) || void 0 === pr ? void 0 : pr.open) && void 0 !== tr ? tr : this.shownOpen) && (this.settled = {
-           open: sr,
- ... (4 more removed lines; see GitHub link above)
+     }
+ 
+     function PU(UU) {
+       UU.preventDefault(), UU.stopPropagation()
+     }
+ 
+     function pU(UU) {
+       PU(UU);
+       const oU = document.activeElement;
+       oU instanceof HTMLElement && oU !== document.body && oU.blur()
+     }
+     class mU {
+       constructor(UU) {
+         this.getContainer = UU, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
```

#### 34. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L469` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L399) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L469)

```diff
-       noteCrop(rr, Lr, tr) {
+       setFade(UU, oU) {
```

#### 35. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L471-L481` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L401) · [Before (L471-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L471-L481)

```diff
-         const sr = (null === (pr = this.shown) || void 0 === pr ? void 0 : pr.replayId) === rr ? this.shown : null;
-         this.crop = sr && {
-           fromId: rr,
-           scan: sr.scan,
-           crops: [...sr.crops, {
-             start: Lr,
-             end: tr
-           }]
-         }, this.noteReplayId(this.replayId())
-       }
-       noteReplayId(rr) {
+         if (!this.elements && oU <= 0) return;
```

#### 36. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L483-L491` → after: `L403-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L403-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L403-L407) · [Before (L483-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L483-L491)

```diff
-           crop: Lr
-         } = this;
-         null !== Lr && null !== rr && rr !== Lr.fromId && (this.crop = null, this.show(rr, Lr.scan, Lr.crops, null))
-       }
-       momentsFor(rr) {
-         return null !== this.shown && this.shown.replayId === rr ? this.shown.moments : null
-       }
-       scopeFor(rr) {
-         return null !== this.shown && this.shown.replayId === rr ? this.shown.scan.scope : null
+           fade: qU
+         } = this.getElements(), RU = null !== (yU = MU) && void 0 !== yU ? yU : this.getContainer();
+         qU.parentElement !== RU && RU.appendChild(qU);
+         const DU = this.markHost(oU > 0 ? MU : null, oU >= 1);
+         (UU !== this.colour || oU !== this.alpha || DU) && (UU !== this.colour && (qU.style.background = UU), qU.style.opacity = String(oU), qU.style.display = oU > 0 ? "" : "none", this.fadeKeeperHosts(oU), this.colour = UU, this.alpha = oU)
```

#### 37. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L493-L496` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L409) · [Before (L493-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L493-L496)

```diff
-       openedMarkFor(rr) {
-         return null !== this.shown && this.shown.replayId === rr ? this.shown.openedMark : null
-       }
-       chooseScope(rr, Lr) {
+       fadeKeeperHosts(UU) {
```

#### 38. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L498-L501` → after: `L411-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L411-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L411-L413) · [Before (L498-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L498-L501)

```diff
-         (null === (tr = this.shown) || void 0 === tr ? void 0 : tr.replayId) === rr && (this.shown.scan.scope = Lr, this.changed())
-       }
-       subscribe(rr) {
-         return this.listeners.add(rr)
+         const yU = null === (oU = this.markedHost) || void 0 === oU ? void 0 : oU.parentElement;
+         if (yU)
+           for (const qU of yU.querySelectorAll("[data-camera-keeper-host]")) qU.style.setProperty("--camera-fade-alpha", String(UU))
```

#### 39. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L503-L516` → after: `L415-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L415-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L415-L424) · [Before (L503-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L503-L516)

```diff
-       startScan(rr, Lr) {
-         const tr = {
-             found: null,
-             scope: null
-           },
-           pr = new AbortController;
-         return this.scanning.set(Lr, pr), this.scan(rr, pr.signal).then((rr => {
-           var Lr;
-           tr.found = rr, (null === (Lr = this.shown) || void 0 === Lr ? void 0 : Lr.scan) === tr && this.show(this.shown.replayId, tr, this.shown.crops, this.shown.openedMark)
-         }), (rr => {
-           console.error(rr)
-         })).finally((() => {
-           this.scanning.delete(Lr)
-         })), tr
+       setLetterbox(UU, oU) {
+         if (UU === this.letterbox) return;
+         if (!this.elements && !UU) return;
+         const {
+           top: yU,
+           bottom: qU
+         } = this.getElements();
+         this.letterbox = UU;
+         const RU = !oU || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
+         yU.style.transition = RU, qU.style.transition = RU, yU.style.transform = UU ? "translateY(0)" : "translateY(-100%)", qU.style.transform = UU ? "translateY(0)" : "translateY(100%)"
```

#### 40. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L518` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L426) · [Before (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L518)

```diff
-       showSettled() {
+       clear() {
```

#### 41. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L520` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L428) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L520)

```diff
-           settled: rr
+           elements: UU
```

#### 42. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L522-L525` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L430) · [Before (L522-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L522-L525)

```diff
-         if (null !== rr && ![...this.opening].some((Lr => Lr > rr.open)) && (this.settled = null, this.replayId() === rr.replayId)) {
-           for (const [Lr, tr] of this.scanning) Lr < rr.open && tr.abort();
-           this.shownOpen = rr.open, this.show(rr.replayId, rr.scan, [], rr.openedMark)
-         }
+         UU && (this.markHost(null, !1), UU.fade.remove(), UU.top.remove(), UU.bottom.remove(), this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1)
```

#### 43. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L527-L544` → after: `L432-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L432-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L432-L438) · [Before (L527-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L527-L544)

```diff
-       show(rr, Lr, tr, pr) {
-         const sr = Lr.found && tr.reduce(((rr, Lr) => function(rr, Lr, tr) {
-           const pr = rr.moments.filter((rr => rr.ON >= Lr && rr.ON <= tr)).map((rr => ({
-             ...rr,
-             ON: rr.ON - Lr
-           })));
-           return {
-             ...rr,
-             moments: pr
-           }
-         }(rr, Lr.start, Lr.end)), Lr.found);
-         this.shown = {
-           replayId: rr,
-           scan: Lr,
-           crops: tr,
-           moments: sr,
- ... (2 more removed lines; see GitHub link above)
+       markHost(UU, oU) {
+         var yU;
+         const qU = UU !== this.markedHost;
+         if (!qU && oU === this.markedCovered) return !1;
+         var DU, VU;
+         qU && (null === (DU = this.markedHost) || void 0 === DU || null === (VU = DU.parentElement) || void 0 === VU || VU.removeAttribute(RU));
+         return null === UU || void 0 === UU || null === (yU = UU.parentElement) || void 0 === yU || yU.setAttribute(RU, oU ? "covered" : ""), this.markedHost = UU, this.markedCovered = oU, qU
```

#### 44. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L546-L549` → after: `L440-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L440-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L440-L452) · [Before (L546-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L546-L549)

```diff
-       changed() {
-         this.listeners.forEach((rr => {
-           rr()
-         }))
+       getElements() {
+         if (this.elements) return this.elements;
+         const UU = TU("top"),
+           oU = TU("bottom");
+         UU.style.transform = "translateY(-100%)", oU.style.transform = "translateY(100%)";
+         const yU = nU();
+         yU.style.top = "0", yU.style.bottom = "0", yU.style.display = "none", yU.setAttribute(VU, "");
+         const qU = this.getContainer();
+         return qU.appendChild(UU), qU.appendChild(oU), UU.getBoundingClientRect(), this.elements = {
+           fade: yU,
+           top: UU,
+           bottom: oU
+         }, this.elements
```

#### 45. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L551-L573` → after: `L454-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L454-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L454-L472) · [Before (L551-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L551-L573)

```diff
-     }((async function(rr, Lr) {
-       var pr;
-       if (rr.byteLength > (null !== (pr = (0, Kr.c)().maxBytes) && void 0 !== pr ? pr : 1 / 0)) return null;
-       const sr = rr.slice(),
-         Cr = await tr.e(253).then((() => tr(43794)));
-       if (Lr.aborted) return null;
-       const br = new Cr.default;
-       return new Promise(((rr, tr) => {
-         Lr.addEventListener("abort", (() => {
-           br.terminate(), rr(null)
-         })), br.onmessage = Lr => {
-           br.terminate(), rr(Lr.data)
-         }, br.onerror = rr => {
-           br.terminate(), tr(new Error(`Reading the replay's moments failed: ${rr.message}`))
-         }, br.postMessage(sr, [sr.buffer])
-       }))
- ... (7 more removed lines; see GitHub link above)
+     }
+   },
+   39600: (UU, oU, yU) => {
+     yU.d(oU, {
+       B: () => nU,
+       c: () => qU,
+       f: () => PU,
+       g: () => hU,
+       k: () => VU,
+       n: () => mU,
+       p: () => TU,
+       r: () => MU,
+       v: () => CU,
+       w: () => ZU,
+       x: () => kU
+     });
+ ... (3 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L576` → after: `L475-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L475-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L475-L480) · [Before (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L576)

```diff
-       return Rr.open(rr, (() => (0, Kr.c)().open(rr, Lr)))
+       oU.heading = UU.heading, oU.pitch = UU.pitch
+     }
+ 
+     function kU(UU, oU) {
+       const yU = oU - UU;
+       return yU - RU * Math.floor((yU + Math.PI) / RU)
```

#### 47. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L580` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L484) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L580)

```diff
-       Rr.noteCrop(rr, Lr, tr)
+       return UU + kU(UU, oU) * yU
```

#### 48. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L584-L610` → after: `L488-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L488-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L488-L520) · [Before (L584-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L584-L610)

```diff
-       const [, Lr] = (0, pr.useReducer)((rr => rr + 1), 0);
-       (0, pr.useEffect)((() => (Lr(), Rr.subscribe(Lr))), []), (0, pr.useEffect)((() => {
-         Rr.noteReplayId(rr)
-       }), [rr]);
-       const tr = Rr.momentsFor(rr),
-         sr = Rr.openedMarkFor(rr),
-         Kr = Rr.scopeFor(rr),
-         Cr = null === tr || null === tr.me ? "all" : null !== Kr && void 0 !== Kr ? Kr : tr.ownRecording ? "me" : "all",
-         Sr = (0, pr.useMemo)((() => null === tr ? [] : function(rr, Lr) {
-           const tr = new kr(rr, null === rr.me ? "all" : Lr);
-           return rr.moments.filter((rr => tr.shows(rr))).map((rr => tr.marker(rr)))
-         }(tr, Cr)), [tr, Cr]),
-         Nr = (0, pr.useCallback)((Lr => {
-           null !== rr && Rr.chooseScope(rr, Lr)
-         }), [rr]);
-       return (0, pr.useMemo)((() => {
- ... (11 more removed lines; see GitHub link above)
+       if (!Number.isFinite(UU)) return UU;
+       const oU = UU - RU * Math.floor(UU / RU);
+       return oU < RU ? oU : 0
+     }
+ 
+     function nU(UU, oU) {
+       return UU + kU(UU, oU)
+     }
+ 
+     function TU(UU) {
+       return UU < .5 ? 4 * UU * UU * UU : 1 - (-2 * UU + 2) ** 3 / 2
+     }
+ 
+     function hU(UU) {
+       return Math.max(-qU, Math.min(qU, UU))
+     }
+ ... (17 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L613` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L523) · [Before (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L613)

```diff
-   36063: (rr, Lr, tr) => {
+   39877: (UU, oU, yU) => {
```

#### 50. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L615-L617` → after: `L525-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L525-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L525-L531) · [Before (L615-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L615-L617)

```diff
-       e: () => Br,
-       i: () => ar,
-       j: () => er
+       b: () => VU,
+       d: () => RU,
+       g: () => DU,
+       k: () => qU,
+       n: () => nU,
+       r: () => TU,
+       s: () => MU
```

#### 51. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L619-L629` → after: `L533-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L533-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L533-L536) · [Before (L619-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L619-L629)

```diff
-     var pr = tr(2237),
-       sr = tr(2266),
-       Kr = tr(10366),
-       Cr = tr(10371),
-       br = tr(5270),
-       kr = tr(36072),
-       Sr = tr(36082),
-       Rr = tr(36086),
-       Nr = tr(1864);
-     let yr = !1;
-     const qr = new Set;
+     const qU = [0, 0, 1, 1],
+       RU = [.42, 0, 1, 1],
+       DU = [0, 0, .58, 1],
+       VU = [.42, 0, .58, 1];
```

#### 52. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L632-L662` → after: `L539-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L539-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L539-L567) · [Before (L632-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L632-L662)

```diff
-       return qr.has(rr)
-     }
-     async function ar(rr) {
-       await wr(await (0, Kr.e)(rr))
-     }
-     async function er(rr) {
-       if (!yr && Zr(rr)) {
-         yr = !0;
-         try {
-           if (!await (0, Sr.d)() || !Zr(rr)) return;
-           const tr = await (0, Kr.e)(rr).catch((Lr => {
-             var tr;
-             Lr instanceof Error && Lr.message === Cr.d.matchNotKept.text && (qr.add(rr), (null === (tr = sr.e.values.matchReplay) || void 0 === tr ? void 0 : tr.key) === rr && sr.e.apply({
-               matchReplay: null
-             }));
-             throw Lr
- ... (15 more removed lines; see GitHub link above)
+       return Math.min(1, Math.max(0, UU))
+     }
+ 
+     function MU(UU, oU, yU) {
+       const qU = 1 - yU,
+         RU = yU * yU;
+       return 3 * (qU * qU) * yU * UU + 3 * qU * RU * oU + RU * yU
+     }
+ 
+     function ZU(UU, oU, yU) {
+       const qU = 1 - yU;
+       return 3 * (qU * qU) * UU + 6 * qU * yU * (oU - UU) + 3 * (yU * yU) * (1 - oU)
+     }
+ 
+     function nU(UU, oU) {
+       const yU = kU(UU);
+ ... (13 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L668-L669` → after: `L587-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L587-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L587-L598) · [Before (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L668-L669)

```diff
-       var Lr;
-       return (null === (Lr = sr.e.values.matchReplay) || void 0 === Lr ? void 0 : Lr.key) === rr && vr() && !(0, br.d)()
+       switch (UU) {
+         case "linear":
+           return qU;
+         case "easeIn":
+           return RU;
+         case "easeOut":
+           return DU;
+         case "easeInOut":
+           return VU;
+         default:
+           return UU
+       }
```

#### 54. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L673-L677` → after: `L621-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L621-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L621-L622) · [Before (L673-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L673-L677)

```diff
-       const {
-         websocketUrl: rr,
-         replay: Lr
-       } = pr.gameBridge.latest("connectedGame");
-       return null !== rr && !Lr
+       var UU, oU;
+       return null !== (UU = null === (oU = screen.orientation) || void 0 === oU ? void 0 : oU.type) && void 0 !== UU ? UU : innerWidth > innerHeight ? "landscape" : "portrait"
```

#### 55. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L679-L680` → after: `L624-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L624-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L624-L659) · [Before (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L679-L680)

```diff
-     async function wr(rr) {
-       (0, br.e)(!0), await (0, kr.f)(rr.bytes, rr.source), pr.gameBridge.send("setReplayPlaying", !0)
+     const DU = new class {
+       constructor() {
+         this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
+           document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
+         }
+       }
+       isHeld() {
+         return this.holding && RU() !== this.heldOrientation && (this.holding = !1), this.holding
+       }
+       hold() {
+         this.heldOrientation = RU(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
+           this.holding && (0, qU.jm)(new Error("Game view size held for 60 s"))
+         }), 6e4)
+       }
+       release() {
+         clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
+ ... (20 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L683` → after: `L662-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L662-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L662-L666) · [Before (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L683)

```diff
-   35935: (rr, Lr, tr) => {
+   39423: (UU, oU, yU) => {
+     const qU = JSON.parse('{"classicGame":{"loseItemsIfLogOutTip":"You will lose your items if you log out when less than 80hp and hit by a player within the last 8 seconds.","protectLandWithProtectorsTip":"Protect your land and chests with protectors - craft them from diamonds", … [truncated]
+     (0, yU(1440).b)(qU)
+   },
+   39702: (UU, oU, yU) => {
```

#### 57. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L685` → after: `L668-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L668-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L668-L671) · [Before (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L685)

```diff
-       c: () => Kr
+       b: () => PU,
+       e: () => hU,
+       f: () => nU,
+       j: () => TU
```

#### 58. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L687-L688` → after: `L673-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L673-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L673-L679) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L687-L688)

```diff
-     var pr = tr(5678),
-       sr = tr(5684);
+     const qU = "Plugin|SeasonPass|RewardsCredited",
+       RU = 40;
+     var DU = yU(11112),
+       VU = yU(39711),
+       kU = yU(3924),
+       MU = yU(28);
+     let ZU = null;
```

#### 59. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L691-L699` → after: `L682-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L682-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L682-L754) · [Before (L691-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L691-L699)

```diff
-       let {
-         children: Lr,
-         showing: tr,
-         globallyUniqueKey: Kr,
-         alwaysMountChildren: Cr = !1,
-         doGameplayStartStopOnShow: br = !0,
-         keepsMovement: kr = !1
-       } = rr;
-       return (0, sr.d)(!0, tr, Kr, kr), (0, pr.c)(br, tr), tr || Cr ? Lr : null
+       ZU = UU
+     }
+ 
+     function TU() {
+       const UU = ZU;
+       return ZU = null, UU
+     }
+ 
+     function hU(UU) {
+       return "refetchCode" === UU || "devDownloadJson" === UU || UU.startsWith("Plugin")
+     }
+ 
+     function PU(UU, oU) {
+       if ("refetchCode" !== UU)
+         if ("Plugin|WorldBuilder|WorldLinked" !== UU)
+           if ("Plugin|MobAiPlugin|ShowPetUi" !== UU)
+ ... (57 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L702` → after: `L757-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L757-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L757-L760) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L702)

```diff
-   36100: (rr, Lr, tr) => {
+   39684: (UU, oU, yU) => {
+     function qU(UU, oU) {
+       return UU.size === oU.size && [...UU].every((UU => oU.has(UU)))
+     }
```

#### 61. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L704-L708` → after: `L762-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L762-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L762-L769) · [Before (L704-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L704-L708)

```diff
-       e: () => kr,
-       g: () => Sr,
-       i: () => Rr,
-       k: () => Nr,
-       o: () => ar
+       d: () => qU
+     })
+   },
+   39711: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => RU,
+       h: () => qU,
+       j: () => kU
```

#### 62. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L710-L717` → after: `L771-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L771-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L771-L773) · [Before (L710-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L710-L717)

```diff
-     var pr = tr(72),
-       sr = tr(4643),
-       Kr = tr(2441),
-       Cr = tr(3754),
-       br = tr(33);
-     const kr = 8,
-       Sr = "InGameHeaderContainer",
-       Rr = "TopRightElements";
+     const qU = "Plugin|Achievements",
+       RU = 8,
+       DU = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
```

#### 63. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L720-L740` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L776) · [Before (L720-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L720-L740)

```diff
-       const [Lr] = (0, sr.d)(), [tr, Cr] = (0, pr.useState)(!1);
-       return (0, pr.useLayoutEffect)((() => {
-         if (!rr) return;
-         const Lr = document.querySelector(`.${Sr}`),
-           tr = document.querySelector(`.${Rr}`),
-           pr = () => {
-             const pr = rr.getBoundingClientRect(),
-               sr = Lr ? Lr.getBoundingClientRect().right : 0,
-               Kr = tr ? tr.getBoundingClientRect().left : window.innerWidth,
-               br = pr.left < sr + kr,
-               Sr = pr.right > Kr - kr;
-             Cr(br || Sr)
-           };
-         pr();
-         const sr = new ResizeObserver(pr);
-         return sr.observe(rr), Lr && sr.observe(Lr), tr && sr.observe(tr), () => {
- ... (5 more removed lines; see GitHub link above)
+       return "object" === typeof UU && null !== UU && !Array.isArray(UU)
```

#### 64. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L747-L785` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L780) · [Before (L747-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L747-L785)

```diff
-       let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr,
-         tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const [sr, Sr] = (0, pr.useState)(null);
-       return (0, pr.useLayoutEffect)((() => {
-         if (!rr) return;
-         const pr = new ResizeObserver((() => {
-           Kr()
-         }));
-         pr.observe(rr), Lr && Lr !== rr && pr.observe(Lr);
-         let sr = [];
- 
-         function Kr() {
-           var Kr, Cr, br;
-           const Rr = rr.getBoundingClientRect(),
-             Nr = function() {
-               const rr = qr.map((rr => document.querySelector(rr))).filter((rr => null !== rr));
- ... (23 more removed lines; see GitHub link above)
+       return VU(UU) && DU.includes(UU.achKind) ? UU : (console.warn("Ignored a malformed achievements message"), null)
```

#### 65. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L788` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L783) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L788)

```diff
-   10366: (rr, Lr, tr) => {
+   36434: (UU, oU, yU) => {
```

#### 66. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L791-L793` → after: `L786-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L786-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L786-L790) · [Before (L791-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L791-L793)

```diff
-       g: () => Br,
-       k: () => qr,
-       l: () => yr
+       i: () => hU,
+       l: () => TU,
+       m: () => VU,
+       q: () => ZU,
+       s: () => MU
```

#### 67. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L796` → after: `L876-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L876-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L876-L925) · [Before (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L796)

```diff
-       reason: "matchNotKept"
+       "Wood Enchanting Table": [{
+         min: 1,
+         max: 2
+       }, {
+         min: 3,
+         max: 4
+       }, {
+         min: 5,
+         max: 6
+       }],
+       "Stone Enchanting Table": [{
+         min: 2,
+         max: 4
+       }, {
+         min: 5,
+         max: 10
+ ... (34 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L807-L811` → after: `L928-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L928-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L928-L929) · [Before (L807-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L807-L811)

```diff
-     function yr() {
-       const rr = Sr.currentUrl.getSearchParam(Sr.MATCH_REPLAY_PARAM);
-       return null === rr ? null : (Sr.currentUrl.removeSearchParam(Sr.MATCH_REPLAY_PARAM), function(rr) {
-         return "string" === typeof rr && Cr.test(rr)
-       }(rr) ? rr : null)
+     function MU(UU) {
+       return RU.includes(UU)
```

#### 69. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L814-L815` → after: `L932-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L932-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L932-L941) · [Before (L814-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L814-L815)

```diff
-     function qr() {
-       return Sr.currentUrl.getSearchParam(Sr.MATCH_REPLAY_PARAM)
+     function ZU(UU) {
+       var oU;
+       return !0 === (null === UU || void 0 === UU || null === (oU = UU.customAttributes) || void 0 === oU ? void 0 : oU.cannotEnchant)
+     }
+ 
+     function nU(UU, oU) {
+       const {
+         max: yU
+       } = kU[UU].at(-1);
+       return oU <= yU
```

#### 70. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L819-L830` → after: `L945-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L945-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L945-L952) · [Before (L819-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L819-L830)

```diff
-       let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qr();
-       if (null === Lr) return rr;
-       const tr = new URL(rr, window.location.origin);
-       return tr.searchParams.set(Sr.MATCH_REPLAY_PARAM, Lr), tr.pathname + tr.search + tr.hash
-     }
-     async function ar(rr) {
-       (0, Nr.h)(Nr.d.matchDownloading);
-       try {
-         return {
-           bytes: await kr.c.getMatchReplay(await Rr.userContextManager.getCurrentUserContext(), rr),
-           source: {
-             fileName: rr.slice(rr.lastIndexOf("/") + 1)
+       const oU = Math.sin(UU / 80),
+         yU = UU => {
+           if (UU <= 0) return 0;
+           if (UU > 1) return 1;
+           let oU = 0;
+           const yU = [1, 7, 21, 35, 35, 21, 7, 1];
+           for (let qU = 0; qU < yU.length; qU++) {
+             oU += (qU % 2 === 0 ? 1 : -1) * yU[qU] * Math.pow(UU, 2 + qU) / (2 + qU)
```

#### 71. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L832-L839` → after: `L954-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L954-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L954-L981) · [Before (L832-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L832-L839)

```diff
-         }
-       } catch (tr) {
-         const rr = tr instanceof br.d && 435 === tr.httpCode && ("object" === typeof(Lr = tr.responseBody) && null !== Lr && Lr.reason === pr.reason) ? Nr.d.matchNotKept : Nr.d.matchDownloadFailed;
-         throw new Error(rr.text, {
-           cause: tr
-         })
-       } finally {
-         (0, Nr.g)(Nr.d.matchDownloading)
+           return 72 * oU
+         },
+         qU = .3 - .78 * oU,
+         RU = .5 - .78 * oU,
+         DU = .6 - .7 * oU,
+         VU = .8 - .6 * oU;
+       let kU = yU(qU),
+         MU = yU(RU) - kU,
+         ZU = yU(DU) - MU - kU,
+         nU = yU(VU) - ZU - MU - kU;
+       qU < .041 && (MU /= 1 - kU, ZU /= 1 - kU, nU /= 1 - kU, kU = 0), RU < .041 && (kU /= 1 - MU, ZU /= 1 - MU, nU /= 1 - MU, MU = 0), DU < .041 && (kU /= 1 - ZU, MU /= 1 - ZU, nU /= 1 - ZU, ZU = 0), VU < .041 && (kU /= 1 - nU, MU /= 1 - nU, ZU /= 1 - nU, nU = 0);
+       return {
+         commonProb: kU,
+         uncommonProb: MU,
+         rareProb: ZU,
+         epicProb: nU,
+ ... (12 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L844` → after: `L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L985) · [Before (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L844)

```diff
-   36086: (rr, Lr, tr) => {
+   11112: (UU, oU, yU) => {
```

#### 73. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L847-L848` → after: `L988-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L988-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L988-L989) · [Before (L847-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L847-L848)

```diff
-       c: () => Kr,
-       f: () => sr
+       e: () => VU,
+       g: () => qU
```

#### 74. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L850` → after: `L991-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L991-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L991-L995) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L850)

```diff
-     let pr = "/";
+     const qU = "Plugin|RankBenefits|Popup",
+       RU = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
+       DU = 32,
+       VU = 4e3,
+       kU = 200;
```

#### 75. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L853-L880` → after: `L998-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L998-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/189.js#L998-L1037) · [Before (L853-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/189.js#L853-L880)

```diff
-       pr = rr
-     }
- 
-     function Kr() {
-       return pr
-     }
-     let Cr = !1;
-     async function br(rr, Lr) {
-       if (!Cr) {
-         Cr = !0;
-         try {
-           const [{
-             reloadBloxd: pr
-           }, {
-             NotificationProvider: sr
-           }] = await Promise.all([Promise.resolve().then((() => tr(1995))), Promise.resolve().then((() => tr(1583)))]);
- ... (12 more removed lines; see GitHub link above)
+       if ("object" !== typeof UU || null === UU) return null;
+       const {
+         benefit: oU,
+         titleKey: yU,
+         textKey: qU,
+         params: VU,
+         lapsed: MU,
+         textKeyNoPurchase: ZU,
+         details: nU,
+         noteKey: TU,
+         onlyWhereSold: hU,
+         limitLine: PU
+       } = UU;
+       if (pU = oU, !RU.includes(pU) || "string" !== typeof yU || "string" !== typeof qU || "boolean" !== typeof MU) return null;
+       var pU;
+       const mU = {};
+ ... (24 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/190.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/190.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f)

#### 1. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/190.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/190.js#L4)

```diff
-   39120: (rr, Lr, tr) => {
+   10742: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L6-L198` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/190.js#L6-L7) · [Before (L6-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/190.js#L6-L198)

```diff
-       d: () => Kr,
-       g: () => Cr,
-       k: () => kr,
-       o: () => Sr,
-       p: () => br
-     });
-     var pr = tr(107),
-       sr = tr(2017);
-     const Kr = ".bloxdreplay",
-       Cr = "application/octet-stream";
- 
-     function br() {
-       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Kr}`
-     }
- 
-     function kr() {
- ... (177 more removed lines; see GitHub link above)
+       e: () => RU,
+       f: () => VU
```

#### 3. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L200-L203` → after: `L9-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/190.js#L9-L26) · [Before (L200-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/190.js#L200-L203)

```diff
-     let pr = !1;
- 
-     function sr() {
-       return pr
+     var qU = yU(213);
+     class RU {
+       constructor() {
+         this.marks = new Map, this.fromTap = !1
+       }
+       mark(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+         this.marks.has(UU) || this.marks.set(UU, oU)
+       }
+       marked() {
+         return qU.L.flatMap((UU => {
+           var oU;
+           const yU = null !== (oU = this.marks.get(UU)) && void 0 !== oU ? oU : DU.marks.get(UU);
+           return void 0 === yU ? [] : [
+             [UU, yU]
+           ]
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L207` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/190.js#L31) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/190.js#L207)

```diff
-       return pr !== rr && (pr = rr, !0)
+       DU.mark(UU)
```

#### 5. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L210-L236` → after: `L34-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L34-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/190.js#L34-L39) · [Before (L210-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/190.js#L210-L236)

```diff
-   38957: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => sr,
-       c: () => pr
-     });
-     const pr = 3,
-       sr = {
-         recording: !1,
-         clipping: !1,
-         hasClipBuffer: !1,
-         seconds: 0
-       }
-   },
-   38971: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       B: () => vr,
- ... (11 more removed lines; see GitHub link above)
+   10733: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       importClientLoad: () => TU,
+       loadWasmPlay: () => pU,
+       loadWasmPlayAhead: () => mU,
+       loadWasmPreviews: () => CU
```

#### 6. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L238-L310` → after: `L41-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L41-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/190.js#L41-L48) · [Before (L238-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/190.js#L238-L310)

```diff
-     var pr = tr(1627),
-       sr = tr(38976),
-       Kr = tr(33);
-     const Cr = "clientGameCraftableMarksChanged",
-       br = "clientGameCraftableLocksChanged",
-       kr = "clientGameCraftableOrderChanged",
-       Sr = "selectCraftable";
-     let Rr = new Set,
-       Nr = new Map,
-       yr = new Map;
- 
-     function qr() {
-       return Rr
-     }
- 
-     function Br(rr) {
- ... (57 more removed lines; see GitHub link above)
+     var qU = yU(5001),
+       RU = yU(3403),
+       DU = yU(2708),
+       VU = yU(6039),
+       kU = yU(5414),
+       MU = yU(6078),
+       ZU = yU(10742);
+     let nU = null;
```

#### 7. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L313` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/190.js#L51) · [Before (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/190.js#L313)

```diff
-       return (0, pr.c)(Cr, qr)
+       return Promise.all([yU.e(97), yU.e(114), yU.e(140), yU.e(264), yU.e(159), yU.e(158), yU.e(270), yU.e(76)]).then((() => yU(44042)))
```

#### 8. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L317` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/190.js#L55) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/190.js#L317)

```diff
-       return (0, pr.c)(br, ar)
+       return Promise.all([yU.e(93), yU.e(97), yU.e(114), yU.e(140), yU.e(264), yU.e(159), yU.e(158), yU.e(238), yU.e(186), yU.e(266), yU.e(112), yU.e(253), yU.e(270), yU.e(81)]).then((() => yU(44063)))
```

#### 9. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L321-L359` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/190.js#L59) · [Before (L321-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/190.js#L321-L359)

```diff
-       return (0, pr.c)(kr, Zr)
-     }
-   },
-   38962: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       d: () => Kr,
-       f: () => sr
-     });
-     let pr = () => null;
- 
-     function sr(rr) {
-       pr = rr
-     }
- 
-     function Kr(rr, Lr) {
-       return pr(rr, Lr)
- ... (23 more removed lines; see GitHub link above)
+       Promise.all([yU.e(90), yU.e(94), yU.e(91), yU.e(95), yU.e(92), yU.e(93), yU.e(114), yU.e(111), yU.e(332), yU.e(225), yU.e(305), yU.e(268), yU.e(253), yU.e(59)]).then((() => yU(44210))).catch((() => {}))
```

#### 10. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L363-L365` → after: `L63-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/190.js#L63-L65) · [Before (L363-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/190.js#L363-L365)

```diff
-       const rr = document.createElement("div"),
-         {
-           style: Lr
+       return VU.b.cancelDownloadForJoin(), (0, kU.e)(), (0, RU.e)(), (0, MU.e)(), (0, DU.j)(), PU(), TU().then((UU => {
+         let {
+           startJoinLoad: oU
```

#### 11. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L367-L383` → after: `L67-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L67-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/190.js#L67-L72) · [Before (L367-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/190.js#L367-L383)

```diff
-       return Lr.position = "absolute", Lr.left = "0", Lr.right = "0", Lr.pointerEvents = "none", rr
-     }
- 
-     function Nr(rr) {
-       const Lr = Rr();
-       return Lr.style[rr] = "0", Lr.style.height = 100 * pr.e + "%", Lr.style.background = "#000000", Lr.style.pointerEvents = "auto", yr(Lr), Lr
-     }
- 
-     function yr(rr) {
-       rr.setAttribute(Kr, "");
-       const Lr = ["touchstart", "touchmove", "touchend", "touchcancel"];
-       rr.addEventListener("mousedown", Br), rr.addEventListener("contextmenu", qr);
-       for (const tr of Lr) rr.addEventListener(tr, qr);
-       return () => {
-         rr.removeAttribute(Kr), rr.removeEventListener("mousedown", Br), rr.removeEventListener("contextmenu", qr);
-         for (const tr of Lr) rr.removeEventListener(tr, qr)
- ... (1 more removed lines; see GitHub link above)
+         oU()
+       }), (() => {})), nU ??= hU().then((UU => ((0, ZU.f)("phase_chunk"), UU.startWasmPlay(), (0, ZU.f)("phase_start"), UU.followPageUiPack((UU => {
+         qU.d.showGamePack(UU)
+       })), UU)), (UU => {
+         throw nU = null, UU
+       })), nU
```

#### 12. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L621-L722` → after: `L76-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/190.js#L76-L78) · [Before (L621-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/190.js#L621-L722)

```diff
-       var rr, Lr;
-       return null !== (rr = null === (Lr = screen.orientation) || void 0 === Lr ? void 0 : Lr.type) && void 0 !== rr ? rr : innerWidth > innerHeight ? "landscape" : "portrait"
-     }
-     const Kr = new class {
-       constructor() {
-         this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
-           document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
-         }
-       }
-       isHeld() {
-         return this.holding && sr() !== this.heldOrientation && (this.holding = !1), this.holding
-       }
-       hold() {
-         this.heldOrientation = sr(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
-           this.holding && (0, pr.Xa)(new Error("Game view size held for 60 s"))
-         }), 6e4)
- ... (86 more removed lines; see GitHub link above)
+       return PU(), yU.e(133).then((() => yU(44258))).catch((() => {})), hU().then((() => {
+         (0, ZU.f)("phase_chunk")
+       }))
```

#### 13. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L726-L993` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/190.js#L82-L84) · [Before (L726-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/190.js#L726-L993)

```diff
-       const rr = Rr;
-       return Rr = null, rr
-     }
- 
-     function qr(rr) {
-       return "refetchCode" === rr || "devDownloadJson" === rr || rr.startsWith("Plugin")
-     }
- 
-     function Br(rr, Lr) {
-       if ("refetchCode" !== rr)
-         if ("Plugin|MobAiPlugin|ShowPetUi" !== rr)
-           if (rr !== pr)
-             if (rr !== Kr) Promise.all([tr.e(126), tr.e(127), tr.e(123), tr.e(124), tr.e(264)]).then((() => tr(54792))).then((tr => {
-               let {
-                 runClientGameMessage: pr
-               } = tr;
- ... (252 more removed lines; see GitHub link above)
+       return hU().then((UU => {
+         UU.startWasmPreviews(), UU.prefetchWasmPreviews()
+       }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/191.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/191.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f)

#### 1. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/191.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/191.js#L4-L7)

```diff
-   10378: (rr, Lr, tr) => {
-     tr.d(Lr, {
-       b: () => sr,
-       c: () => Cr
+   10780: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       pageBody: () => qU
```

#### 2. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L9-L84` → after: `L8-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/191.js#L8-L41) · [Before (L9-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/191.js#L9-L84)

```diff
-     var pr = tr(183);
-     class sr {
-       constructor() {
-         this.marks = new Map, this.fromTap = !1
-       }
-       mark(rr) {
-         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         this.marks.has(rr) || this.marks.set(rr, Lr)
-       }
-       marked() {
-         return pr.L.flatMap((rr => {
-           var Lr;
-           const tr = null !== (Lr = this.marks.get(rr)) && void 0 !== Lr ? Lr : Kr.marks.get(rr);
-           return void 0 === tr ? [] : [
-             [rr, tr]
-           ]
- ... (60 more removed lines; see GitHub link above)
+     const qU = {
+       whatIs: ["Protect your bed, destroy theirs. That's the whole idea of Bedwars, the team PvP strategy mode that's free to play online. Every team starts on its own floating island with a bed to protect. Collect resources, buy gear and team upgrades, then bridge across to the  … [truncated]
+       howToPlay: ["Play Bedwars Solos, Duos, Trios, 4v4, 4v4v4v4 or 1v1. Generators on your island drop Coal, Iron Bars and Diamond. Spend them at the Item Shop on blocks, weapons, armour and tools, or at the Upgrades shopkeeper on team upgrades like Protection, Damage, Feather F … [truncated]
+       features: ["Solos, Duos, Trios, 4v4v4v4 and 4v4", "Ranked Bedwars Lobby", "Team Upgrades: Protection, Damage, Feather Falling, Health Regeneration and Alarm", "Match Modifiers like Lucky Chaos, Weapon Roulette, Treasure Guardians and Specialists", "Dozens of Maps", "Leaderb … [truncated]
+       tips: ["Rush other teams' beds before they can upgrade their defences", "Split up attack and defence with your team", "Upgrade your gear in the shop before leaving your island", "Bridging backwards is faster than ez bridging", "Fight for the centre generators, because Diamo … [truncated]
+       similarGames: ["luckyBedwars", "skywars", "luckyTowers"],
+       faq: [{
+         question: "What is Bedwars?",
+         answer: "Bedwars is a team PvP strategy game where you protect your bed and destroy everyone else's. Bloxd's version adds team upgrades, match modifiers and a Ranked lobby."
+       }, {
+         question: "How do you win Bedwars?",
+         answer: "Be the last team standing. Destroy the other teams' beds so they can't respawn, then eliminate them before the arena shrinks."
+       }, {
+         question: "What happens after your bed is destroyed?",
+         answer: "You can't respawn. If you die after your bed is gone, you become a spectator."
+       }, {
+ ... (18 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/192.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/192.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4)

#### 1. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/192.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/192.js#L4)

```diff
-   10406: (rr, Lr, tr) => {
+   10783: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/192.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/192.js#L9-L13)

```diff
-       whatIs: ["Protect your bed, destroy theirs. That's the whole idea of Bedwars, the team PvP strategy mode that's free to play online. Every team starts on its own floating island with a bed to protect. Collect resources, buy gear and team upgrades, then bridge across to the  … [truncated]
-       howToPlay: ["Play Bedwars Solos, Duos, Trios, 4v4, 4v4v4v4 or 1v1. Generators on your island drop Coal, Iron Bars and Diamond. Spend them at the Item Shop on blocks, weapons, armour and tools, or at the Upgrades shopkeeper on team upgrades like Protection, Damage, Feather F … [truncated]
-       features: ["Solos, Duos, Trios, 4v4v4v4 and 4v4", "Ranked Bedwars Lobby", "Team Upgrades: Protection, Damage, Feather Falling, Health Regeneration and Alarm", "Match Modifiers like Lucky Chaos, Weapon Roulette, Treasure Guardians and Specialists", "Dozens of Maps", "Leaderb … [truncated]
-       tips: ["Rush other teams' beds before they can upgrade their defences", "Split up attack and defence with your team", "Upgrade your gear in the shop before leaving your island", "Bridging backwards is faster than ez bridging", "Fight for the centre generators, because Diamo … [truncated]
-       similarGames: ["luckyBedwars", "skywars", "luckyTowers"],
+       whatIs: ["What if every sword, block and piece of armour came from a Lucky Block? Lucky Bedwars is the Bedwars mode where they do. Four teams of up to four players each get their own base and a bed to protect. Open Lucky Blocks for random weapons, armour, blocks and wild su … [truncated]
+       howToPlay: ["Before the match, your lobby votes on a map. You start with four Lucky Blocks. The first Basic Building and Basic Weapon blocks you open give you team wool and a weapon, so you're ready to go. Generators at your base and in the centre of the map keep the loot c … [truncated]
+       features: ["4 Teams of up to 4 Players", "Building, Weapon, Armour and Food Lucky Blocks in Basic, Rare and Super Rarities", "Evil Lucky Blocks with Nasty Surprises", "Wild Items: Lucky Bombs, Swap Orbs, Fireballs, Iceballs, Toxin Balls and Void Nets", "Random Events: Blood … [truncated]
+       tips: ["Open your four starting Lucky Blocks straight away to get wool and a weapon", "Chip in for the Bed Trap early. Evil Lucky Blocks around your bed can seal raiders in obsidian, poison them or send them home", "Save any Obsidian from Super Building blocks for your bed, … [truncated]
+       similarGames: ["bedwars", "luckyTowers", "skywars"],
```

#### 3. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/192.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/192.js#L15-L16)

```diff
-         question: "What is Bedwars?",
-         answer: "Bedwars is a team PvP strategy game where you protect your bed and destroy everyone else's. Bloxd's version adds team upgrades, match modifiers and a Ranked lobby."
+         question: "What is Bloxd Lucky Bedwars?",
+         answer: "It's Bedwars with a twist: all your gear comes from Lucky Blocks. Four teams of up to four players defend their beds and try to be the last team standing."
```

#### 4. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/192.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/192.js#L18-L19)

```diff
-         question: "How do you win Bedwars?",
-         answer: "Be the last team standing. Destroy the other teams' beds so they can't respawn, then eliminate them before the arena shrinks."
+         question: "How do you play Lucky Bedwars?",
+         answer: "Open Lucky Blocks for weapons, armour and blocks, protect your bed and break the other teams' beds. You respawn while your bed stands. Without it, one death makes you a spectator."
```

#### 5. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/192.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/192.js#L21-L22)

```diff
-         question: "What happens after your bed is destroyed?",
-         answer: "You can't respawn. If you die after your bed is gone, you become a spectator."
+         question: "How is Lucky Bedwars different from normal Bedwars?",
+         answer: "Your loot comes from Lucky Blocks, so every match is random. You earn Clovers to buy more Lucky Blocks and team upgrades, and random events change up each game."
```

#### 6. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/192.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/192.js#L24-L25)

```diff
-         question: "What do the Bedwars generators do?",
-         answer: "Your island's generators drop Coal, Iron Bars and Diamond for items and upgrades. The generators in the centre drop Diamond and Moonstone for the most powerful items."
+         question: "What are Clovers in Lucky Bedwars?",
+         answer: "Clovers are the in-game currency. Earn them by opening Lucky Blocks, getting kills, breaking beds, recycling loot and surviving events. Spend them at the Lucky Trader or on team upgrades."
```

#### 7. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/192.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/192.js#L27-L28)

```diff
-         question: "What modes can I play in Bloxd Bedwars?",
-         answer: "Solos, Duos, Trios, 4v4, 4v4v4v4 and 1v1. There's also a Ranked Bedwars lobby if you want to climb the leaderboards."
+         question: "What's inside Evil Lucky Blocks?",
+         answer: "Bad luck! The Bed Trap upgrade puts Evil Lucky Blocks around your bed. Anyone who opens one could get trapped in obsidian, dropped in lava, webbed, poisoned, blinded, chased by guard dogs or sent home."
```

#### 8. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L30-L40` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/192.js#L30-L31) · [Before (L30-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/192.js#L30-L40)

```diff
-         question: "What are match modifiers?",
-         answer: "Some matches add a twist. In Supercharged, every generator starts at Level 2. In Boom, explosives are half price. Weapon Roulette gives you a new random weapon every respawn, and in Specialists you pick a role with special perks."
-       }, {
-         question: "Can I attack my teammates?",
-         answer: "No, you can't attack players on your own team."
-       }, {
-         question: "How many Bedwars maps are there?",
-         answer: "Dozens, including Scary Hollow, Wood Factory, Ahoy!, Colosseum and Rooftops."
-       }, {
-         question: "What's the difference between Bedwars and Lucky Bedwars?",
-         answer: "In Bedwars you collect Coal, Iron Bars, Diamond and Moonstone from generators and choose what to buy. Lucky Bedwars hands out gear through Lucky Blocks instead, so no two matches play out the same."
+         question: "What are the Lucky Bedwars events?",
+         answer: "Twice a match a random event starts: Blood Moon, Lucky Crown, Masquerade, Simon Says, Lucky Storm or Tiny Titans. You get a 30-second warning, and beds can't be broken while an event runs."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/193.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/193.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2)

#### 1. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/193.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/193.js#L4)

```diff
-   10412: (rr, Lr, tr) => {
+   10792: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/193.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/193.js#L9-L13)

```diff
-       whatIs: ["What if every sword, block and piece of armour came from a Lucky Block? Lucky Bedwars is the Bedwars mode where they do. Four teams of up to four players each get their own base and a bed to protect. Open Lucky Blocks for random weapons, armour, blocks and wild su … [truncated]
-       howToPlay: ["Before the match, your lobby votes on a map. You start with four Lucky Blocks. The first Basic Building and Basic Weapon blocks you open give you team wool and a weapon, so you're ready to go. Generators at your base and in the centre of the map keep the loot c … [truncated]
-       features: ["4 Teams of up to 4 Players", "Building, Weapon, Armour and Food Lucky Blocks in Basic, Rare and Super Rarities", "Evil Lucky Blocks with Nasty Surprises", "Wild Items: Lucky Bombs, Swap Orbs, Fireballs, Iceballs, Toxin Balls and Void Nets", "Random Events: Blood … [truncated]
-       tips: ["Open your four starting Lucky Blocks straight away to get wool and a weapon", "Chip in for the Bed Trap early. Evil Lucky Blocks around your bed can seal raiders in obsidian, poison them or send them home", "Save any Obsidian from Super Building blocks for your bed, … [truncated]
-       similarGames: ["bedwars", "luckyTowers", "skywars"],
+       whatIs: ["In Bloxd Skywars, everyone starts on their own island in the sky. Only one player is still there at the end. Loot your chests for weapons, armour and blocks, bridge over to your rivals and knock them into the void. It's free-for-all PvP for up to 12 players, and t … [truncated]
+       howToPlay: ["Each match starts with you in a glass cage on your own island. The cage opens after about 3 seconds, and you can't use items while you're stuck inside. Once you're out, loot your island's chests quickly, because your gear is split between them. Then build a bri … [truncated]
+       features: ["Free-for-All Matches for Up to 12 Players", "Around 30 Kits, from Archer and Builder to Ghost, Sniper, Catapult and Salmon", "Killstreak Perks You Can Buy and Upgrade, like Bridger, Leech and Inferno", "Chests That Refill Every 2.5 Minutes", "A Compass That Trac … [truncated]
+       tips: ["Open every chest on your island before you leave, since your gear is spread across them", "Take your time bridging. One wrong step and you're in the void", "When the chests refill, try to get back to them before your rivals do", "Fight near the edges and use knockba … [truncated]
+       similarGames: ["bedwars", "luckyTowers", "skyIslands"],
```

#### 3. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/193.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/193.js#L15-L16)

```diff
-         question: "What is Bloxd Lucky Bedwars?",
-         answer: "It's Bedwars with a twist: all your gear comes from Lucky Blocks. Four teams of up to four players defend their beds and try to be the last team standing."
+         question: "What is Bloxd Skywars?",
+         answer: "It's a PvP mode on Bloxd.io where every player starts on a floating island. You loot chests, bridge across to your rivals and try to be the last one standing."
```

#### 4. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/193.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/193.js#L18-L19)

```diff
-         question: "How do you play Lucky Bedwars?",
-         answer: "Open Lucky Blocks for weapons, armour and blocks, protect your bed and break the other teams' beds. You respawn while your bed stands. Without it, one death makes you a spectator."
+         question: "How do you win in Skywars?",
+         answer: "Be the last player alive. Knock everyone else out, or push them off their islands into the void. Winning gets you 20 Gold."
```

#### 5. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/193.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/193.js#L21-L22)

```diff
-         question: "How is Lucky Bedwars different from normal Bedwars?",
-         answer: "Your loot comes from Lucky Blocks, so every match is random. You earn Clovers to buy more Lucky Blocks and team upgrades, and random events change up each game."
+         question: "Can I play Skywars in my browser?",
+         answer: "Yep. Bloxd.io Skywars runs right in your browser, so you can jump into a match without installing anything."
```

#### 6. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/193.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/193.js#L24-L25)

```diff
-         question: "What are Clovers in Lucky Bedwars?",
-         answer: "Clovers are the in-game currency. Earn them by opening Lucky Blocks, getting kills, breaking beds, recycling loot and surviving events. Spend them at the Lucky Trader or on team upgrades."
+         question: "What are the best Skywars kits?",
+         answer: "Honestly, it depends how you like to play. Sniper has a one-shot crossbow and Catapult can knock enemies off the map. Ghost can turn invisible, and Builder starts with extra blocks for bridging. You unlock more kits with Gold and Gems."
```

#### 7. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/193.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/193.js#L27-L28)

```diff
-         question: "What's inside Evil Lucky Blocks?",
-         answer: "Bad luck! The Bed Trap upgrade puts Evil Lucky Blocks around your bed. Anyone who opens one could get trapped in obsidian, dropped in lava, webbed, poisoned, blinded, chased by guard dogs or sent home."
+         question: "What do perks do in Bloxd Skywars?",
+         answer: "Perks give you bonuses while you play. Maniac gives you more damage after kills, Bridger gives you a chance to get placed blocks back and Leech heals you after kills. You can upgrade them to make them stronger."
```

#### 8. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L30-L31` → after: `L30-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L30-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/193.js#L30-L37) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/193.js#L30-L31)

```diff
-         question: "What are the Lucky Bedwars events?",
-         answer: "Twice a match a random event starts: Blood Moon, Lucky Crown, Masquerade, Simon Says, Lucky Storm or Tiny Titans. You get a 30-second warning, and beds can't be broken while an event runs."
+         question: "How do I get Gold in Skywars?",
+         answer: "Every kill earns Gold, and you get an extra 20 Gold for winning a match."
+       }, {
+         question: "How many players fit in one Skywars match?",
+         answer: "Up to 12 players fight it out in each free-for-all match."
+       }, {
+         question: "What does the compass do in Skywars?",
+         answer: "After 7 minutes, or once only two players are left, everyone still alive gets a compass that points to the nearest player."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/194.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/194.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27)

#### 1. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/194.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/194.js#L4)

```diff
-   10419: (rr, Lr, tr) => {
+   10799: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/194.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/194.js#L9-L13)

```diff
-       whatIs: ["In Bloxd Skywars, everyone starts on their own island in the sky. Only one player is still there at the end. Loot your chests for weapons, armour and blocks, bridge over to your rivals and knock them into the void. It's free-for-all PvP for up to 12 players, and t … [truncated]
-       howToPlay: ["Each match starts with you in a glass cage on your own island. The cage opens after about 3 seconds, and you can't use items while you're stuck inside. Once you're out, loot your island's chests quickly, because your gear is split between them. Then build a bri … [truncated]
-       features: ["Free-for-All Matches for Up to 12 Players", "Around 30 Kits, from Archer and Builder to Ghost, Sniper, Catapult and Salmon", "Killstreak Perks You Can Buy and Upgrade, like Bridger, Leech and Inferno", "Chests That Refill Every 2.5 Minutes", "A Compass That Trac … [truncated]
-       tips: ["Open every chest on your island before you leave, since your gear is spread across them", "Take your time bridging. One wrong step and you're in the void", "When the chests refill, try to get back to them before your rivals do", "Fight near the edges and use knockba … [truncated]
-       similarGames: ["bedwars", "luckyTowers", "skyIslands"],
+       whatIs: ["Your gear is completely random, and only one player makes it out of the madness. Bloxd Lucky Towers is a last-player-standing PvP mode where everyone spawns on their own pillar. Rounds are quick, chaotic and pretty unpredictable. There are no Lucky Blocks to open  … [truncated]
+       howToPlay: ["Up to 15 players spawn on pillars spaced out across the map. You start in a glass cage for 3 seconds. After that, everyone gets a random item every 3 seconds. It could be blocks, food, a weapon, armour, a potion or something that explodes. Build bridges over to … [truncated]
+       features: ["Up to 15 Players per Match", "A Random Item Every 3 Seconds", "Weapons, Armour, Potions, Arrows and Explosives", "Special Items Like Updraft, SnowDash, Steal Ball, Bouncy Bomb and Chaos Potion", "Respawn Totems for an Extra Life", "Five Random Events, From Chest … [truncated]
+       tips: ["Use your first few blocks to wall up your pillar", "Hang on to explosives for breaking your rivals' bridges", "If a chest drops, race for it. There's a guaranteed weapon and two pieces of armour inside", "When the ground starts rising, build upwards", "Get under cov … [truncated]
+       similarGames: ["skywars", "luckyBedwars", "luckyBattlegrounds", "bedwars"],
```

#### 3. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/194.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/194.js#L15-L16)

```diff
-         question: "What is Bloxd Skywars?",
-         answer: "It's a PvP mode on Bloxd.io where every player starts on a floating island. You loot chests, bridge across to your rivals and try to be the last one standing."
+         question: "What is Lucky Towers?",
+         answer: "A fast PvP mode for up to 15 players. Everyone starts on their own pillar, gets a random item every 3 seconds and fights to be the last one standing."
```

#### 4. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/194.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/194.js#L18-L19)

```diff
-         question: "How do you win in Skywars?",
-         answer: "Be the last player alive. Knock everyone else out, or push them off their islands into the void. Winning gets you 20 Gold."
+         question: "How do you win in Bloxd Lucky Towers?",
+         answer: "Be the last player alive. Use whatever random items you get to knock rivals off their pillars or take them out. If you're eliminated, you can spectate untill the match ends."
```

#### 5. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/194.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/194.js#L21-L22)

```diff
-         question: "Can I play Skywars in my browser?",
-         answer: "Yep. Bloxd.io Skywars runs right in your browser, so you can jump into a match without installing anything."
+         question: "How often do you get items in Lucky Towers?",
+         answer: "Every 3 seconds. During the Double Speed event they spawn twice as fast for a short while."
```

#### 6. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/194.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/194.js#L24-L25)

```diff
-         question: "What are the best Skywars kits?",
-         answer: "Honestly, it depends how you like to play. Sniper has a one-shot crossbow and Catapult can knock enemies off the map. Ghost can turn invisible, and Builder starts with extra blocks for bridging. You unlock more kits with Gold and Gems."
+         question: "What items can you get in Lucky Towers?",
+         answer: "Blocks, seedlings, beds, food, potions, weapons, arrows, armour and explosives. There are special items too, like the Bouncy Bomb, Respawn Totem, Floor Creator, SnowDash, Updraft, Steal Ball, Chaos Potion and Moonstone Remote Explosive."
```

#### 7. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/194.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/194.js#L27-L28)

```diff
-         question: "What do perks do in Bloxd Skywars?",
-         answer: "Perks give you bonuses while you play. Maniac gives you more damage after kills, Bridger gives you a chance to get placed blocks back and Leech heals you after kills. You can upgrade them to make them stronger."
+         question: "Which random events can happen in Lucky Towers?",
+         answer: "Chest Drop, Jump Boost, Double Speed, Lava Rise and Bombardment. You'll get an announcement when each one starts."
```

#### 8. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/194.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/194.js#L30-L31)

```diff
-         question: "How do I get Gold in Skywars?",
-         answer: "Every kill earns Gold, and you get an extra 20 Gold for winning a match."
+         question: "Which maps are in Lucky Towers?",
+         answer: "The OG, Desert, Icy, Space and Forest. There's also a Spooky map in October and a Holiday map in December and January."
```

#### 9. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L33-L37` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/194.js#L33-L34) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/194.js#L33-L37)

```diff
-         question: "How many players fit in one Skywars match?",
-         answer: "Up to 12 players fight it out in each free-for-all match."
-       }, {
-         question: "What does the compass do in Skywars?",
-         answer: "After 7 minutes, or once only two players are left, everyone still alive gets a compass that points to the nearest player."
+         question: "How is Lucky Towers different from Lucky Blocks Battlegrounds?",
+         answer: "Lucky Towers is last player standing. Items arrive on their own, and once you're knocked out you spectate. Lucky Blocks Battlegrounds is a kills race in a shared arena where you open Lucky Blocks, and the top player wins when it resets."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/195.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/195.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985)

#### 1. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/195.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/195.js#L4)

```diff
-   10421: (rr, Lr, tr) => {
+   10805: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/195.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/195.js#L9-L13)

```diff
-       whatIs: ["Your gear is completely random, and only one player makes it out of the madness. Bloxd Lucky Towers is a last-player-standing PvP mode where everyone spawns on their own pillar. Rounds are quick, chaotic and pretty unpredictable. There are no Lucky Blocks to open  … [truncated]
-       howToPlay: ["Up to 15 players spawn on pillars spaced out across the map. You start in a glass cage for 3 seconds. After that, everyone gets a random item every 3 seconds. It could be blocks, food, a weapon, armour, a potion or something that explodes. Build bridges over to … [truncated]
-       features: ["Up to 15 Players per Match", "A Random Item Every 3 Seconds", "Weapons, Armour, Potions, Arrows and Explosives", "Special Items Like Updraft, SnowDash, Steal Ball, Bouncy Bomb and Chaos Potion", "Respawn Totems for an Extra Life", "Five Random Events, From Chest … [truncated]
-       tips: ["Use your first few blocks to wall up your pillar", "Hang on to explosives for breaking your rivals' bridges", "If a chest drops, race for it. There's a guaranteed weapon and two pieces of armour inside", "When the ground starts rising, build upwards", "Get under cov … [truncated]
-       similarGames: ["skywars", "luckyBedwars", "luckyBattlegrounds", "bedwars"],
+       whatIs: ["Smash Lucky Blocks for random loot, funny surprises and some genuinely wild outcomes, then take on everyone else in a chaotic multiplayer PvP arena. In Bloxd Lucky Blocks Battlegrounds, whoever has the most kills when the arena resets wins the round. Lucky Bedwars … [truncated]
+       howToPlay: ["You start in your own safe base, and nobody else can get in. Step out into the arena and a free Lucky Block lands with you every 15 seconds. Crack them open for weapons, armour, pets and surprises, then go and fight.", "Lucky Blocks, Weapon Lucky Blocks and Pet … [truncated]
+       features: ["Multiplayer Lucky Block PvP Arena", "A Free Lucky Block Every 15 Seconds", "Weapon and Pet Lucky Blocks on Pads Around the Map", "Ultra Lucky Block in the Centre Every 90 Seconds", "Your Own Ultra Lucky Block Every 5 Minutes", "Safe Personal Base Nobody Else Can … [truncated]
+       tips: ["Stay out in the arena. You don't get free Lucky Blocks while you're in your base", "The second the Ultra Lucky Block appears, head for the centre", "Open Pet Lucky Blocks for a pet that'll defend you from anyone who attacks you", "Need a breather? Go back to your ba … [truncated]
+       similarGames: ["luckyBedwars", "luckyTowers", "skywars", "bedwars"],
```

#### 3. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/195.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/195.js#L15-L16)

```diff
-         question: "What is Lucky Towers?",
-         answer: "A fast PvP mode for up to 15 players. Everyone starts on their own pillar, gets a random item every 3 seconds and fights to be the last one standing."
+         question: "What is Lucky Blocks Battlegrounds?",
+         answer: "A multiplayer lucky block PvP arena. You open Lucky Blocks for random loot, fight other players and try to end each 15-minute round with the most kills."
```

#### 4. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/195.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/195.js#L18-L19)

```diff
-         question: "How do you win in Bloxd Lucky Towers?",
-         answer: "Be the last player alive. Use whatever random items you get to knock rivals off their pillars or take them out. If you're eliminated, you can spectate untill the match ends."
+         question: "How do you win Lucky Blocks Battlegrounds?",
+         answer: "Get the most kills before the arena resets. That happens every 15 minutes, and the top player wins the round."
```

#### 5. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/195.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/195.js#L21-L22)

```diff
-         question: "How often do you get items in Lucky Towers?",
-         answer: "Every 3 seconds. During the Double Speed event they spawn twice as fast for a short while."
+         question: "How do I get Lucky Blocks?",
+         answer: "You get a free one every 15 seconds while you're out in the arena. More spawn on pads around the map, and there's an Ultra Lucky Block in the centre every 90 seconds."
```

#### 6. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/195.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/195.js#L24-L25)

```diff
-         question: "What items can you get in Lucky Towers?",
-         answer: "Blocks, seedlings, beds, food, potions, weapons, arrows, armour and explosives. There are special items too, like the Bouncy Bomb, Respawn Totem, Floor Creator, SnowDash, Updraft, Steal Ball, Chaos Potion and Moonstone Remote Explosive."
+         question: "What is the Ultra Lucky Block?",
+         answer: "An extra-special Lucky Block. One shows up in the middle of the arena every 90 seconds for everyone to race for, and you get your own in your base every 5 minutes as well."
```

#### 7. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/195.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/195.js#L27-L28)

```diff
-         question: "Which random events can happen in Lucky Towers?",
-         answer: "Chest Drop, Jump Boost, Double Speed, Lava Rise and Bombardment. You'll get an announcement when each one starts."
+         question: "What's inside Bloxd lucky blocks?",
+         answer: "Pretty much anything, from weapons and armour to pets and funny surprises. Weapon Lucky Blocks and Pet Lucky Blocks give you a better chance of a weapon or a pet."
```

#### 8. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/195.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/195.js#L30-L31)

```diff
-         question: "Which maps are in Lucky Towers?",
-         answer: "The OG, Desert, Icy, Space and Forest. There's also a Spooky map in October and a Holiday map in December and January."
+         question: "Can other players attack me in my base?",
+         answer: "Nope. Other players can't get into your base, break its blocks or open its chests."
```

#### 9. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L33-L34` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/195.js#L33-L34) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/195.js#L33-L34)

```diff
-         question: "How is Lucky Towers different from Lucky Blocks Battlegrounds?",
-         answer: "Lucky Towers is last player standing. Items arrive on their own, and once you're knocked out you spectate. Lucky Blocks Battlegrounds is a kills race in a shared arena where you open Lucky Blocks, and the top player wins when it resets."
+         question: "Do I lose my items when the Lucky Block Battlegrounds arena resets?",
+         answer: "No, your inventory stays with you. Everyone's kills go back to zero for the new round, though."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/196.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/196.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38)

#### 1. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/196.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/196.js#L4)

```diff
-   10426: (rr, Lr, tr) => {
+   10812: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/196.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/196.js#L9-L13)

```diff
-       whatIs: ["Smash Lucky Blocks for random loot, funny surprises and some genuinely wild outcomes, then take on everyone else in a chaotic multiplayer PvP arena. In Bloxd Lucky Blocks Battlegrounds, whoever has the most kills when the arena resets wins the round. Lucky Bedwars … [truncated]
-       howToPlay: ["You start in your own safe base, and nobody else can get in. Step out into the arena and a free Lucky Block lands with you every 15 seconds. Crack them open for weapons, armour, pets and surprises, then go and fight.", "Lucky Blocks, Weapon Lucky Blocks and Pet … [truncated]
-       features: ["Multiplayer Lucky Block PvP Arena", "A Free Lucky Block Every 15 Seconds", "Weapon and Pet Lucky Blocks on Pads Around the Map", "Ultra Lucky Block in the Centre Every 90 Seconds", "Your Own Ultra Lucky Block Every 5 Minutes", "Safe Personal Base Nobody Else Can … [truncated]
-       tips: ["Stay out in the arena. You don't get free Lucky Blocks while you're in your base", "The second the Ultra Lucky Block appears, head for the centre", "Open Pet Lucky Blocks for a pet that'll defend you from anyone who attacks you", "Need a breather? Go back to your ba … [truncated]
-       similarGames: ["luckyBedwars", "luckyTowers", "skywars", "bedwars"],
+       whatIs: ["Mine, craft and survive in a huge block world that keeps running even when you log off. Bloxd Survival is an online multiplayer SMP. You explore, dig for ores, craft tools and armour, and build a base alongside everyone else on the server. It's free and runs strai … [truncated]
+       howToPlay: ["Gather some resources and craft your first tools. Then dig deeper for iron, gold, diamonds and moonstone to make better gear. Keep an eye out for mobs. Draugr Zombies, Skeletons and Knights, Frost Zombies and Skeletons, Cave Golems and Frost Golems all roam the … [truncated]
+       features: ["Persistent SMP Worlds That Save Your Progress", "Mining, Crafting and Base Building", "PvP, Looting and Raiding", "Land Protection with Protectors and Tribe Protectors", "Draugr, Golems, Frost Mobs and Wild Animals to Battle", "Free Private Servers with Owner Co … [truncated]
+       tips: ["Build away from spawn, or your base will get reset", "Get a Protector crafted from diamonds as soon as you can, to keep griefers out", "Don't log out mid-fight. If you're under 80 health and a player hit you in the last 8 seconds, you'll lose your items", "Log in to … [truncated]
+       similarGames: ["classic_smp2", "classic_survivalDayNight", "classic_survivalGuns", "survivalFactory", "skyblock", "classic"],
```

#### 3. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/196.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/196.js#L15-L16)

```diff
-         question: "What is Lucky Blocks Battlegrounds?",
-         answer: "A multiplayer lucky block PvP arena. You open Lucky Blocks for random loot, fight other players and try to end each 15-minute round with the most kills."
+         question: "What is Bloxd Survival?",
+         answer: "A multiplayer survival game on Bloxd.io. You mine, craft, build and fight to survive in a shared block world that carries on while you're away."
```

#### 4. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/196.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/196.js#L18-L19)

```diff
-         question: "How do you win Lucky Blocks Battlegrounds?",
-         answer: "Get the most kills before the arena resets. That happens every 15 minutes, and the top player wins the round."
+         question: "How do I protect my base in Bloxd Survival?",
+         answer: "Craft a Protector from diamonds and place it in your base. Other players then can't change blocks or open chests in that chunk. Tribes can use Tribe Protectors instead. Protectors disappear if you're away for more than 30 days."
```

#### 5. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/196.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/196.js#L21-L22)

```diff
-         question: "How do I get Lucky Blocks?",
-         answer: "You get a free one every 15 seconds while you're out in the arena. More spawn on pads around the map, and there's an Ultra Lucky Block in the centre every 90 seconds."
+         question: "Why did my build disappear?",
+         answer: "Blocks near spawn reset every few hours, so build outside that area. Private lobbies reset only if their owner turns on Enable Spawn Reset."
```

#### 6. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/196.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/196.js#L24-L25)

```diff
-         question: "What is the Ultra Lucky Block?",
-         answer: "An extra-special Lucky Block. One shows up in the middle of the arena every 90 seconds for everyone to race for, and you get your own in your base every 5 minutes as well."
+         question: "Is stealing and griefing allowed in Bloxd Survival?",
+         answer: "It is. Raiding, stealing and griefing are all part of the game, so protect your chests and only share your base with people you trust."
```

#### 7. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/196.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/196.js#L27-L28)

```diff
-         question: "What's inside Bloxd lucky blocks?",
-         answer: "Pretty much anything, from weapons and armour to pets and funny surprises. Weapon Lucky Blocks and Pet Lucky Blocks give you a better chance of a weapon or a pet."
+         question: "Can I make a private server in Bloxd Survival?",
+         answer: "Yes. You can make a private server for free, invite your friends and use owner commands to run it however you like."
```

#### 8. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/196.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/196.js#L30-L31)

```diff
-         question: "Can other players attack me in my base?",
-         answer: "Nope. Other players can't get into your base, break its blocks or open its chests."
+         question: "What happens if I log out during a fight?",
+         answer: "Log out with less than 80 health within 8 seconds of being hit by a player and you'll lose your items. Get somewhere safe and heal up before you leave."
```

#### 9. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L33-L34` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/196.js#L33-L37) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/196.js#L33-L34)

```diff
-         question: "Do I lose my items when the Lucky Block Battlegrounds arena resets?",
-         answer: "No, your inventory stays with you. Everyone's kills go back to zero for the new round, though."
+         question: "Will my world still be there tomorrow?",
+         answer: "Yes. Survival worlds are persistent and keep running while you're gone. Signing in to an account keeps your progress safe even if your browser data gets cleared."
+       }, {
+         question: "Which Bloxd survival mode should I play?",
+         answer: "Survival is the classic one, with mobs, PvP and raiding. Peaceful is much calmer: no hostile mobs, no PvP and no health bar. Day & Night Survival is all about the day-night cycle and a Days Survived leaderboard. Survival with Guns adds craftable guns and armed mo … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/197.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/197.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b)

#### 1. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/197.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/197.js#L4)

```diff
-   10428: (rr, Lr, tr) => {
+   10820: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/197.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/197.js#L9-L13)

```diff
-       whatIs: ["Mine, craft and survive in a huge block world that keeps running even when you log off. Bloxd Survival is an online multiplayer SMP. You explore, dig for ores, craft tools and armour, and build a base alongside everyone else on the server. It's free and runs strai … [truncated]
-       howToPlay: ["Gather some resources and craft your first tools. Then dig deeper for iron, gold, diamonds and moonstone to make better gear. Keep an eye out for mobs. Draugr Zombies, Skeletons and Knights, Frost Zombies and Skeletons, Cave Golems and Frost Golems all roam the … [truncated]
-       features: ["Persistent SMP Worlds That Save Your Progress", "Mining, Crafting and Base Building", "PvP, Looting and Raiding", "Land Protection with Protectors and Tribe Protectors", "Draugr, Golems, Frost Mobs and Wild Animals to Battle", "Free Private Servers with Owner Co … [truncated]
-       tips: ["Build away from spawn, or your base will get reset", "Get a Protector crafted from diamonds as soon as you can, to keep griefers out", "Don't log out mid-fight. If you're under 80 health and a player hit you in the last 8 seconds, you'll lose your items", "Log in to … [truncated]
-       similarGames: ["classic_smp2", "classic_survivalDayNight", "classic_survivalGuns", "survivalFactory", "skyblock", "classic"],
+       whatIs: ["All the fun of survival with none of the stress. Bloxd Peaceful Survival is a calm sandbox where you explore a shared block world with other players. You mine, gather, craft and build, and there are no hostile mobs, no PvP and no health bar. Basically it's Surviva … [truncated]
+       howToPlay: ["Spawn into the shared world and start collecting resources. Chop some trees, mine for ores, craft better tools and get building on your dream base. Only passive animals spawn, and they've got so little health you can beat them with your fist. Health is switched … [truncated]
+       features: ["No Hostile Mobs, No PvP and No Health Bar", "Shared Multiplayer World to Explore with Friends", "Mining, Crafting and Base Building", "Protect Your Land and Chests with Protectors", "Relaxing and Great for New Players and Builders"],
+       tips: ["Pick a spot to build 200+ blocks out, where blocks don't reset every few hours", "Craft a Protector from diamonds to keep your builds and chests safe", "Don't bother with a sword. Passive animals are weak enough to beat with your fist", "Just starting out? Practise  … [truncated]
+       similarGames: ["classic_survival", "classic_survivalDayNight", "classic_creative", "skyblock", "oneBlock"],
```

#### 3. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/197.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/197.js#L15-L16)

```diff
-         question: "What is Bloxd Survival?",
-         answer: "A multiplayer survival game on Bloxd.io. You mine, craft, build and fight to survive in a shared block world that carries on while you're away."
+         question: "What is Bloxd Peaceful?",
+         answer: "It's Bloxd's no-danger survival mode. You explore, build and gather in a shared block world, with no hostile mobs and no health bar."
```

#### 4. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/197.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/197.js#L18-L19)

```diff
-         question: "How do I protect my base in Bloxd Survival?",
-         answer: "Craft a Protector from diamonds and place it in your base. Other players then can't change blocks or open chests in that chunk. Tribes can use Tribe Protectors instead. Protectors disappear if you're away for more than 30 days."
+         question: "Can you die in Bloxd Peaceful?",
+         answer: "No. There's no health bar, so mobs and other players can't hurt you."
```

#### 5. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/197.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/197.js#L21-L22)

```diff
-         question: "Why did my build disappear?",
-         answer: "Blocks near spawn reset every few hours, so build outside that area. Private lobbies reset only if their owner turns on Enable Spawn Reset."
+         question: "Is there PvP in Bloxd Peaceful?",
+         answer: "There isn't. Players can't attack each other in Peaceful."
```

#### 6. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/197.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/197.js#L24-L25)

```diff
-         question: "Is stealing and griefing allowed in Bloxd Survival?",
-         answer: "It is. Raiding, stealing and griefing are all part of the game, so protect your chests and only share your base with people you trust."
+         question: "Are there mobs in Bloxd Peaceful?",
+         answer: "Only passive animals. None of them can attack you, and you can beat them with your fist."
```

#### 7. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/197.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/197.js#L27-L28)

```diff
-         question: "Can I make a private server in Bloxd Survival?",
-         answer: "Yes. You can make a private server for free, invite your friends and use owner commands to run it however you like."
+         question: "What's the difference between Peaceful and Survival in Bloxd?",
+         answer: "The world works the same way, with the same mining, crafting and building. Survival has hostile mobs, PvP and a health bar. Peaceful takes all of that away so you can explore and build without worrying."
```

#### 8. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/197.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/197.js#L30-L31)

```diff
-         question: "What happens if I log out during a fight?",
-         answer: "Log out with less than 80 health within 8 seconds of being hit by a player and you'll lose your items. Get somewhere safe and heal up before you leave."
+         question: "Is Bloxd Peaceful good for beginners?",
+         answer: "Definitely. It's a safe place to learn the basics. If you die early on in Survival, the game will even offer to move you over to Peaceful."
```

#### 9. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L33-L34` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/197.js#L33-L34) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/197.js#L33-L34)

```diff
-         question: "Will my world still be there tomorrow?",
-         answer: "Yes. Survival worlds are persistent and keep running while you're gone. Signing in to an account keeps your progress safe even if your browser data gets cleared."
+         question: "Can I play Bloxd Peaceful with friends?",
+         answer: "Yes. Everyone's in the same shared world, so you can meet up and build together."
```

#### 10. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L36-L37` → after: `L36-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L36-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/197.js#L36-L40) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/197.js#L36-L37)

```diff
-         question: "Which Bloxd survival mode should I play?",
-         answer: "Survival is the classic one, with mobs, PvP and raiding. Peaceful is much calmer: no hostile mobs, no PvP and no health bar. Day & Night Survival is all about the day-night cycle and a Days Survived leaderboard. Survival with Guns adds craftable guns and armed mo … [truncated]
+         question: "How do I keep my builds safe in Peaceful?",
+         answer: "Blocks near spawn reset every few hours, so build outside that area (a message shows when you cross its edge). Then put down a Protector and other players won't be able to break your builds or open your chests."
+       }, {
+         question: "How do I save my progress in Bloxd Peaceful?",
+         answer: "Sign in to an account. If you don't, your progress can be lost when your browser's cookies get cleared."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/198.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/198.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31)

#### 1. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/198.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/198.js#L4)

```diff
-   10431: (rr, Lr, tr) => {
+   10827: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/198.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/198.js#L9-L13)

```diff
-       whatIs: ["All the fun of survival with none of the stress. Bloxd Peaceful Survival is a calm sandbox where you explore a shared block world with other players. You mine, gather, craft and build, and there are no hostile mobs, no PvP and no health bar. Basically it's Surviva … [truncated]
-       howToPlay: ["Spawn into the shared world and start collecting resources. Chop some trees, mine for ores, craft better tools and get building on your dream base. Only passive animals spawn, and they've got so little health you can beat them with your fist. Health is switched … [truncated]
-       features: ["No Hostile Mobs, No PvP and No Health Bar", "Shared Multiplayer World to Explore with Friends", "Mining, Crafting and Base Building", "Protect Your Land and Chests with Protectors", "Relaxing and Great for New Players and Builders"],
-       tips: ["Pick a spot to build 200+ blocks out, where blocks don't reset every few hours", "Craft a Protector from diamonds to keep your builds and chests safe", "Don't bother with a sword. Passive animals are weak enough to beat with your fist", "Just starting out? Practise  … [truncated]
-       similarGames: ["classic_survival", "classic_survivalDayNight", "classic_creative", "skyblock", "oneBlock"],
+       whatIs: ["When the sun goes down, the monsters come out. Bloxd Day & Night Survival is a survival mode built around the clock. You mine, craft and build while it's light, then protect your base once it gets dark. Light up your world with torches and see if you can make it t … [truncated]
+       howToPlay: ["Use the daylight to gather resources, craft tools and build somewhere safe. Time goes from dawn to day, then dusk to night. The game announces the time, and there's a progress bar showing how far through the cycle you are. Once dusk hits, get ready. At night it … [truncated]
+       features: ["Dawn, Day, Dusk and Night Cycle with Time Announcements", "Hostile Mobs That Spawn on the Surface at Night", "Torches to Keep Monsters Away from Your Base", "Free Torches When You First Join", "Sleep in a Bed to Skip the Night", "Days Survived and Days Played Le … [truncated]
+       tips: ["Get torches up around your base before dusk", "Use the free torches you start with straight away", "Keep an eye on the progress bar so the night doesn't sneak up on you", "Not ready to fight? Stay inside at night", "Wait for sunrise, because monsters left out in the … [truncated]
+       similarGames: ["classic_survival", "classic", "classic_survivalGuns", "skyblock"],
```

#### 3. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/198.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/198.js#L15-L16)

```diff
-         question: "What is Bloxd Peaceful?",
-         answer: "It's Bloxd's no-danger survival mode. You explore, build and gather in a shared block world, with no hostile mobs and no health bar."
+         question: "What is Bloxd Day and Night Survival?",
+         answer: "A survival mode on Bloxd.io with a day-night cycle. You build and explore during the day, then use torches to protect your base from the monsters that come out at night."
```

#### 4. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/198.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/198.js#L18-L19)

```diff
-         question: "Can you die in Bloxd Peaceful?",
-         answer: "No. There's no health bar, so mobs and other players can't hurt you."
+         question: "How do I stop monsters spawning near my base in Bloxd?",
+         answer: "Torches. Hostile mobs won't spawn near light, so light up your base and the area around it before night falls."
```

#### 5. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/198.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/198.js#L21-L22)

```diff
-         question: "Is there PvP in Bloxd Peaceful?",
-         answer: "There isn't. Players can't attack each other in Peaceful."
+         question: "How do I skip the night in Day & Night Survival?",
+         answer: "Sleep in a bed. By default the night gets skipped once more than half the players are asleep. Private-server owners can change that or turn sleeping off."
```

#### 6. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/198.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/198.js#L24-L25)

```diff
-         question: "Are there mobs in Bloxd Peaceful?",
-         answer: "Only passive animals. None of them can attack you, and you can beat them with your fist."
+         question: "What happens to monsters when the sun comes up?",
+         answer: "Hostile mobs standing in direct sunlight start to burn. Mobs in caves or under cover are safe, so stay alert if you're underground."
```

#### 7. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/198.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/198.js#L27-L28)

```diff
-         question: "What's the difference between Peaceful and Survival in Bloxd?",
-         answer: "The world works the same way, with the same mining, crafting and building. Survival has hostile mobs, PvP and a health bar. Peaceful takes all of that away so you can explore and build without worrying."
+         question: "How are Days Survived counted?",
+         answer: "One day is a full cycle of day, dusk, night and dawn. Days Survived is how many days in a row you've stayed alive, and it resets when you die. Days Played keeps going no matter what. You'll see both on the lobby leaderboard."
```

#### 8. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L30-L40` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/198.js#L30-L31) · [Before (L30-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/198.js#L30-L40)

```diff
-         question: "Is Bloxd Peaceful good for beginners?",
-         answer: "Definitely. It's a safe place to learn the basics. If you die early on in Survival, the game will even offer to move you over to Peaceful."
-       }, {
-         question: "Can I play Bloxd Peaceful with friends?",
-         answer: "Yes. Everyone's in the same shared world, so you can meet up and build together."
-       }, {
-         question: "How do I keep my builds safe in Peaceful?",
-         answer: "Blocks near spawn reset every few hours, so build outside that area (a message shows when you cross its edge). Then put down a Protector and other players won't be able to break your builds or open your chests."
-       }, {
-         question: "How do I save my progress in Bloxd Peaceful?",
-         answer: "Sign in to an account. If you don't, your progress can be lost when your browser's cookies get cleared."
+         question: "Can I change the day and night settings on my own server?",
+         answer: "Yes. On your free private server you can pause the cycle, set the time, pick how many players need to sleep and turn the leaderboard on or off, plus a few other options."
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/199.js` (31brog.767ccb17 → rnibpp.06cc369f)

- **File**: `bundles/bloxd.io/chunks/js/199.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93)

#### 1. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/199.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/199.js#L4)

```diff
-   10436: (rr, Lr, tr) => {
+   10836: (UU, oU, yU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08...build/bloxd.io/rnibpp.06cc369f#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rnibpp.06cc369f/bundles/bloxd.io/chunks/js/199.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bacd5a2285e9611ddcd6ea13452d9aa6e0792e08/bundles/bloxd.io/chunks/js/199.js#L9-L13)

```diff
-       whatIs: ["When the sun goes down, the monsters come out. Bloxd Day & Night Survival is a survival mode built around the clock. You mine, craft and build while it's light, then protect your base once it gets dark. Light up your world with torches and see if you can make it t … [truncated]
-       howToPlay: ["Use the daylight to gather resources, craft tools and build somewhere safe. Time goes from dawn to day, then dusk to night. The game announces the time, and there's a progress bar showing how far through the cycle you are. Once dusk hits, get ready. At night it … [truncated]
-       features: ["Dawn, Day, Dusk and Night Cycle with Time Announcements", "Hostile Mobs That Spawn on the Surface at Night", "Torches to Keep Monsters Away from Your Base", "Free Torches When You First Join", "Sleep in a Bed to Skip the Night", "Days Survived and Days Played Le … [truncated]
-       tips: ["Get torches up around your base before dusk", "Use the free torches you start with straight away", "Keep an eye on the progress bar so the night doesn't sneak up on you", "Not ready to fight? Stay inside at night", "Wait for sunrise, because monsters left out in the … [truncated]
-       similarGames: ["classic_survival", "classic", "classic_survivalGuns", "skyblock"],
+       whatIs: ["What if the mobs had guns, and so did you? Bloxd Survival with Guns takes the classic Bloxd Survival world and adds craftable guns and armed mobs. You still mine, craft and build in a shared multiplayer world. The difference is you can also craft guns and vehicles … [truncated]
+       howToPlay: ["Start off by gathering wood. Your first gun, the M1911, only takes 10 Maple Wood Planks. Mine Messy Stone, iron, gold, diamonds and moonstone to craft stronger Bloxd guns, like the AK-47, the Striker-12, the AWP and even the Minigun.", "Be careful, because the  … [truncated]
+       features: ["17 Craftable Guns, from the M1911 to the Minigun", "Armed Mobs That Fight Back", "Tame Pets That Fight with Guns", "Craftable Vehicles: Cars, Karts, Speedboats and Hovercraft", "Salvage Guns Back into Materials", "Gunfights on Top of Mining, Crafting and Base Bu … [truncated]
+       tips: ["Make an M1911 from 10 Maple Wood Planks as soon as you spawn", "Mine iron and gold early on to unlock better guns", "Feed a Sheep an Apple to tame it and get your first armed pet", "Save up Diamonds and Gold Bars for a Deagle", "Got guns you don't use anymore? Salva … [truncated]
+       similarGames: ["classic_survival", "shooting", "classic_survivalDayNight", "classic"],
```
