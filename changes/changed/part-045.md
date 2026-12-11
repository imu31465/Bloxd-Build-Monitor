# Changed — Bundle Modifications Report (Part 045 / 118)

- **Updated at**: `2026-12-12T01:22 JST`
- **Part**: `45 / 118` (**290** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 044](part-044.md) · [Part 046 →](part-046.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/270.js` (u5xdw.1043d2f9 → bvbs3a.145410a6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/270.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0)

#### 7. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L465` → after: `L48-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L48-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/270.js#L48-L118) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/270.js#L465)

```diff
-       return rr.name || `node${rr.index}`
+       let {
+         view: Ex,
+         context: Hx
+       } = xx;
+       const {
+         t: Kx,
+         selectedLanguage: rx
+       } = (0, cx.J)(), Bx = null === Ex.unlockedAt, ox = (0, ax.g)(Kx, Ex), fx = Bx || Ex.toClaim ? (0, ax.I)(Kx, rx.code, Ex.xp) : null, Tx = Hx.rarities.get(Ex.key), hx = (0, Gx.k)(Kx, rx.code, Ex, Date.now()), Zx = null === Hx.claims && Ex.scope !== Yx.eb ? Kx("achievements:cl … [truncated]
+         game: (0, ax.t)(Kx, Ex.scope)
+       }) : Kx("achievements:toClaimTag");
+       return (0, Rx.jsxs)(px.b, {
+         level: 2,
+         surface: Bx ? "panel" : "card",
+         className: vx()("AchievementRow", (0, dx.f)(Ex.difficulty), {
+           Locked: Bx
+         }),
+ ... (55 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L488-L495` → after: `L122-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L122-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/270.js#L122-L162) · [Before (L488-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/270.js#L488-L495)

```diff
-       var Wr, or, mr, xr;
-       const Vr = null !== (Wr = rr.minFilter) && void 0 !== Wr ? Wr : 9987;
-       return 9729 === (null !== (or = rr.magFilter) && void 0 !== or ? or : 9729) ? null !== (mr = sr[Vr]) && void 0 !== mr ? mr : 3 : null !== (xr = yr[Vr]) && void 0 !== xr ? xr : 4
-     }
-     const Pr = {
-       33071: 0,
-       33648: 2
-     };
+       let {
+         secrets: Ex
+       } = xx;
+       const {
+         t: Hx,
+         selectedLanguage: Kx
+       } = (0, cx.J)();
+       return (0, Rx.jsxs)(px.b, {
+         level: 2,
+         surface: "panel",
+         className: "AchievementRow Locked AchievementSecretsRow",
+         children: [(0, Rx.jsx)(Sx.e, {
+           className: "AchievementRowIcon",
+           scope: Ex[0].scope,
+           id: Ex[0].id,
+           locked: !0,
+ ... (25 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L518-L520` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/270.js#L167-L168) · [Before (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/270.js#L518-L520)

```diff
-         translation: or,
-         rotation: mr,
-         scale: xr
+         gameNameWithVariation: Hx,
+         inEventPanel: Kx
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L522-L550` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/270.js#L170) · [Before (L522-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/270.js#L522-L550)

```diff
-       const Vr = new Float32Array(16);
-       return (0, wr.c)(xr, 0, mr, 0, or, 0, Vr), Wr && (0, wr.j)(Vr, Wr, 0, Vr), Vr
-     }
-     class mW {
-       constructor(rr, Wr, or, mr) {
-         this.model = rr, this.decode = Wr, this.fileInfo = or, this.uniqueRootUrl = mr, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
-         const xr = new Set,
-           Vr = (Wr, or) => {
-             const mr = rr.nodes[Wr];
-             if (this.parents.has(mr)) throw new kr.l(`/nodes/${Wr}: Invalid recursive node hierarchy`);
-             this.parents.set(mr, or);
-             const Zr = null === mr.mesh ? [] : rr.meshes[mr.mesh].primitives,
-               dr = Zr.map((rr => {
-                 const Wr = Zr.length > 1;
-                 return {
-                   name: Wr ? `${Tr(mr)}_primitive${rr.index}` : Tr(mr),
- ... (13 more removed lines; see GitHub link above)
+       const rx = function(xx) {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L552-L695` → after: `L172-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L172-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/270.js#L172-L182) · [Before (L552-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/270.js#L552-L695)

```diff
-           return null !== (Wr = this.own.get(rr)) && void 0 !== Wr ? Wr : []
-         }))
-       }
-       decodeGeometries() {
-         const rr = new Map;
-         return Promise.all(this.primitives.map((async Wr => {
-           const {
-             primitive: or
-           } = Wr, mr = or.draco;
-           let xr = mr ? rr.get(mr.bufferView.index) : Promise.resolve(Mr(or));
-           xr || (xr = Gr(or, this.decode).then((rr => qr(or, rr))), rr.set(mr.bufferView.index, xr)), Wr.geometry = await xr
-         })))
-       }
-       parentOf(rr) {
-         var Wr;
-         return null !== (Wr = this.parents.get(rr)) && void 0 !== Wr ? Wr : null
- ... (128 more removed lines; see GitHub link above)
+           return null !== (Ex = ox.c.getAchievementSetsForGame((0, Bx.h)(xx, !0))[0]) && void 0 !== Ex ? Ex : null
+         }(Hx),
+         vx = (0, nx.h)(rx && {
+           achScope: rx.scope
+         }),
+         cx = "loaded" === vx.status ? vx.response : null;
+       return rx && null !== (null === cx || void 0 === cx ? void 0 : cx.achView) && (0, fx.j)(null !== (Ex = null === cx || void 0 === cx ? void 0 : cx.achReleasedScopes) && void 0 !== Ex ? Ex : fx.c.releasedSets, rx.scope) ? (0, Rx.jsx)(Fx, {
+         set: rx,
+         response: cx,
+         inEventPanel: Kx
+       }) : null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L702-L1006` → after: `L186-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L186-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/270.js#L186-L252) · [Before (L702-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/270.js#L702-L1006)

```diff
-       if (null === rr || void 0 === rr || !rr.min || !rr.max) return null;
-       const [Wr, or, mr] = rr.min, [xr, Vr, Zr] = rr.max, {
-         BoundingInfo: dr,
-         uC: Rr
-       } = (0, VW.d)();
-       return new dr(new Rr(Wr, or, mr), new Rr(xr, Vr, Zr))
-     }
- 
-     function gW(rr) {
-       (0, ZW.g)(rr) || (rr.geometry && rr.geometry.useBoundingInfoFromGeometry ? rr._updateBoundingInfo() : rr.refreshBoundingInfo(!0, !0))
-     }
-     class XW {
-       constructor(rr, Wr) {
-         this.xx = rr, this.decode = Wr, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
-       }
-       viewBytes(rr) {
- ... (289 more removed lines; see GitHub link above)
+       let {
+         set: Ex,
+         response: Hx,
+         inEventPanel: rx
+       } = xx;
+       const {
+         t: Bx,
+         selectedLanguage: ox
+       } = (0, cx.J)(), [Yx, Sx] = (0, Kx.useState)(!1), dx = (0, Kx.useMemo)((() => function(xx) {
+         var Ex, Hx, Kx, rx, vx, Bx, ox, cx;
+         return (0, Tx.b)({
+           hasRecord: null !== xx,
+           releasedScopes: null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.achReleasedScopes) && void 0 !== Ex ? Ex : fx.c.releasedSets,
+           scopes: [],
+           rewardScopes: [],
+           unlocks: null !== (Hx = null === xx || void 0 === xx || null === (Kx = xx.achOwnSet) || void 0 === Kx ? void 0 : Kx.achUnlocks) && void 0 !== Hx ? Hx : {},
+ ... (51 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1008-L1080` → after: `L254-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L254-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/270.js#L254-L259) · [Before (L1008-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/270.js#L1008-L1080)

```diff
-             unrendered: !0
-           });
-           return Vr = Zr.model, Zr.mirror
-         }));
-         let dr = Promise.resolve();
-         if (rr) {
-           const Wr = `/materials/${rr.index}`,
-             mr = Vr.diffuseTexture;
-           if (mr && !mr.mirror) dr = new Promise((rr => setTimeout(rr)));
-           else if (mr) {
-             const xr = mr.mirror;
-             xr._parentContainer = this.container, xr.name = `${or} (Base Color)`, pW(xr, `${Wr}${rr.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(xr), dr = (0, UW.n)(mr)
-           }
-           KW(Zr, rr.extras), pW(Zr, Wr)
-         }
-         return this.tree.materials.push(Zr), {
- ... (57 more removed lines; see GitHub link above)
+             children: Yx ? Bx("achievements:showLess") : Bx("achievements:showAll", {
+               count: Gx.length.toLocaleString(ox.code)
+             })
+           })]
+         })
+       })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L1083-L1087` → after: `L262-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L262-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/270.js#L262-L266) · [Before (L1083-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/270.js#L1083-L1087)

```diff
-   63781: (rr, Wr, or) => {
-     rr.exports = or.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
-   },
-   63774: (rr, Wr, or) => {
-     rr.exports = or.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
+   37593: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => Kx
+     });
+     const Kx = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/271.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/271.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136)

#### 1. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/271.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/271.js#L4)

```diff
-   63789: (rr, Wr, or) => {
+   53365: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/271.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/271.js#L6)

```diff
-       default: () => Vr
+       CharacterCustomisationUI: () => dE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L8-L12` → after: `L8-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L8-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/271.js#L8-L61) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/271.js#L8-L12)

```diff
-     var mr = or(39525),
-       xr = or.n(mr);
- 
-     function Vr() {
-       return xr()('/*! For license information please see u5xdw.procGen.worker.c3b235aa.worker.js.LICENSE.txt */\n(()=>{var rr={61:rr=>{const Wr="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,or=()=>Wr.now(),mr=rr=>rr===1/0||(rr=> … [truncated]
+     var Kx = Hx(76),
+       rx = Hx(3741),
+       vx = Hx(5966),
+       Bx = Hx(5945),
+       ox = Hx(1326),
+       fx = Hx(1331),
+       cx = Hx(1311),
+       Tx = Hx.n(cx),
+       px = Hx(759),
+       hx = Hx(720),
+       Px = Hx(707),
+       Zx = Hx(452),
+       jx = Hx(1391),
+       Yx = Hx(3058),
+       Sx = Hx(1891),
+       dx = Hx(4293),
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L14-L20` → after: `L63-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L63-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/271.js#L63-L92) · [Before (L14-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/271.js#L14-L20)

```diff
-   },
-   39525: rr => {
-     rr.exports = function(rr, Wr, or, mr) {
-       var xr = self || window;
-       try {
-         try {
-           var Vr;
+     class Ux extends Vx.c {
+       constructor() {
+         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new yx;
+         super("saved outfits", (async Ex => {
+           const Hx = xx.isFor(Ex.whamm),
+             Kx = new Map(xx.slots),
+             rx = await Ix.d.getSavedOutfits(Ex);
+           return Hx ? xx.overlay(rx, Kx) : rx
+         })), this.unsaved = xx, this.started = !1, this.sending = !1
+       }
+       ensureLoaded() {
+         if (this.started) {
+           if (!this.getState().failed) return
+         } else this.started = !0, this.watchAccount();
+         this.refresh()
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L22` → after: `L94-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L94-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/271.js#L94-L107) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/271.js#L22)

```diff
-             Vr = new xr.Blob([rr])
+             const xx = await fx.userContextManager.getCurrentUserContext();
+             if (Kx = xx.whamm, this.unsaved.moveTo(xx.whamm), 0 === this.unsaved.slots.size) {
+               this.refresh();
+               break
+             }
+             const {
+               accountId: Ex,
+               data: rx
+             } = this.getState();
+             let vx = rx;
+             Ex === xx.whamm && null !== vx || (vx = this.unsaved.overlay(await Ix.d.getSavedOutfits(xx)), this.refresh()), await Ix.d.setSavedOutfits(xx, vx), this.unsaved.isFor(xx.whamm) && vx.forEach(((xx, Ex) => {
+               const Kx = this.unsaved.slots.get(Ex);
+               void 0 === Kx || Kx === Hx.get(Ex) ? this.unsaved.before.delete(Ex) : this.unsaved.before.set(Ex, xx)
+             }))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L24` → after: `L109-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L109-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/271.js#L109-L738) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/271.js#L24)

```diff
-             (Vr = new(xr.BlobBuilder || xr.WebKitBlobBuilder || xr.MozBlobBuilder || xr.MSBlobBuilder)).append(rr), Vr = Vr.getBlob()
+             if (console.error("Failed to save outfits", Ex), this.getState().accountId === Kx && [...this.unsaved.slots].every((xx => {
+                 let [Ex, Kx] = xx;
+                 return Hx.get(Ex) === Kx
+               }))) {
+               const Ex = [...Hx.values()].every(Gx.k);
+               lx.l.showMessage({
+                 translationKey: Ex ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
+               });
+               const Kx = new Map(this.unsaved.before);
+               this.unsaved.before.clear(), this.update((xx => xx.map(((xx, Ex) => {
+                 var Hx;
+                 return null !== (Hx = Kx.get(Ex)) && void 0 !== Hx ? Hx : xx
+               })))), xx = !0
+             }
+           }
+           for (const [xx, Ex] of Hx) this.unsaved.slots.get(xx) === Ex && this.unsaved.slots.delete(xx)
+ ... (614 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L26-L31` → after: `L740-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L740-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/271.js#L740-L748) · [Before (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/271.js#L26-L31)

```diff
-           var Zr = xr.URL || xr.webkitURL,
-             dr = Zr.createObjectURL(Vr),
-             Rr = new xr[Wr](dr, or);
-           return Zr.revokeObjectURL(dr), Rr
-         } catch (gr) {
-           return new xr[Wr]("data:application/javascript,".concat(encodeURIComponent(rr)), or)
+           of xx) {
+           if (!Hx) return;
+           Ex = !0, SE.current || DE(Kx, rx, !1), kx()
+         }
+         Ex && (SE.current = !0)
+       })), (0, Kx.useEffect)((() => {
+         if (!Ux) {
+           for (const [xx, Ex] of Object.entries(yx.getPlayerCosmetics())) DE(xx, Ex, !1);
+           kx()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L33-L35` → after: `L750-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L750-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/271.js#L750-L949) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/271.js#L33-L35)

```diff
-       } catch (gr) {
-         if (!mr) throw Error("Inline worker is not supported");
-         return new xr[Wr](mr, or)
+       }), [Ux]), (0, Kx.useEffect)((() => () => {
+         wE()
+       }), []);
+       const qE = yx.getOwnedCosmeticPacks(),
+         gE = (0, jE.d)(yx.dailyDrop, qE),
+         VE = (xx, Ex) => (0, jE.h)(gE, xx, Ex),
+         IE = (0, Xx.usePurchasesAllowed)(),
+         lE = (0, Kx.useMemo)((() => {
+           const xx = new Map;
+           for (const Ex of cx) "characters" !== Ex && xx.set(Ex, HE(Ex, qE, IE, vE));
+           return xx
+         }), [cx, qE, IE, vE]),
+         yE = yx.getPlayerRanks(),
+         UE = yx === fx.NULL_USER_CONTEXT ? "" : yx.getPlayerName(),
+         kE = null !== (Ex = null !== (Hx = Ox.nameColour) && void 0 !== Hx ? Hx : yx.getPlayerCosmetics().nameColour) && void 0 !== Ex ? Ex : hx.b,
+         ME = (0, Kx.useMemo)((() => ({
+ ... (184 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/272.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/272.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L4-L19` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L4) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L4-L19)

```diff
-   39610: (rr, Wr, or) => {
-     function mr(rr, Wr, or) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(rr, Wr).getContext("2d", or);
-       const mr = document.createElement("canvas");
-       return mr.width = rr, mr.height = Wr, mr.getContext("2d", or)
-     }
- 
-     function xr(rr, Wr) {
-       return rr.getContext("2d", Wr)
-     }
-     or.d(Wr, {
-       d: () => xr,
-       e: () => mr
-     })
-   },
-   39851: (rr, Wr, or) => {
+   37696: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L21` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L6-L7) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L21)

```diff
-       b: () => dr
+       b: () => rx,
+       c: () => vx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L23-L26` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L9) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L23-L26)

```diff
-     const mr = 1 << 20,
-       xr = 1 << 21,
-       Vr = 1024,
-       Zr = 2048;
+     var Kx = Hx(5694);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L28-L32` → after: `L11-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L11-L27) · [Before (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L28-L32)

```diff
-     function dr(rr, Wr, or) {
-       const dr = rr + mr,
-         Rr = Wr + Vr,
-         gr = or + mr;
-       return dr < 0 || dr >= xr || gr < 0 || gr >= xr || Rr < 0 || Rr >= Zr ? -1 : (dr * xr + gr) * Zr + Rr
+     function rx() {
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const xx = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       try {
+         const Ex = new BroadcastChannel(Kx.h);
+         Ex.postMessage({
+           stored: xx
+         }), Ex.close()
+       } catch {
+         return null
+       }
+       return xx
+     }
+ 
+     function vx(xx) {
+       const Ex = "object" === typeof xx && null !== xx ? xx.stored : null;
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L35` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L30) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L35)

```diff
-   39849: (rr, Wr, or) => {
+   37690: (xx, Ex, Hx) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L37` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L32) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L37)

```diff
-       b: () => mr,
+       c: () => Bx,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L39-L44` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L34) · [Before (L39-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L39-L44)

```diff
-       i: () => xr,
-       m: () => Vr,
-       p: () => Xr,
-       s: () => gr,
-       t: () => Rr,
-       w: () => dr
+       g: () => vx
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L46-L59` → after: `L36-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L36-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L36-L48) · [Before (L46-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L46-L59)

```diff
-     or(5192);
-     or(39851);
- 
-     function mr(rr) {}
- 
-     function xr(rr) {}
- 
-     function Vr(rr) {}
- 
-     function Zr(rr) {}
- 
-     function dr(rr) {}
- 
-     function Rr(rr, Wr, or) {}
+     var Kx = Hx(5694);
+     async function rx(xx, Ex, Hx) {
+       let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
+       const vx = Bx(await xx.getItem(Kx.e, Ex));
+       if (null === vx || rx()) return null;
+       const ox = await xx.getItem(Kx.g, Ex);
+       return rx() ? null : (await async function(xx) {
+         await Promise.all([xx.removeItem(Kx.e), xx.removeItem(Kx.g)])
+       }(xx).catch(Hx), {
+         pack: vx,
+         source: "string" === typeof ox ? ox : null
+       })
+     }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L61` → after: `L50-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L50-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L50-L54) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L61)

```diff
-     function gr(rr) {}
+     function vx(xx) {
+       return (0, Kx.l)() ? Promise.resolve(null) : rx(xx, !1, (xx => {
+         console.error("Error removing temporary texture pack: ", xx)
+       }), Kx.l)
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L63` → after: `L56-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L56-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L56-L60) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L63)

```diff
-     function Xr(rr) {}
+     function Bx(xx) {
+       if ("object" !== typeof xx || null === xx) return null;
+       const Ex = xx.metaData;
+       return "object" !== typeof Ex || null === Ex || "string" !== typeof Ex.id ? null : xx
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L65` → after: `L62-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L62-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L62-L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L65)

```diff
-   39837: (rr, Wr, or) => {
+   54429: (xx, Ex, Hx) => {
+     function Kx(xx) {
+       return null === xx.gameSource ? "player" : "customGame"
+     }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L68-L83` → after: `L68-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L68-L70) · [Before (L68-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L68-L83)

```diff
-       f: () => Ur,
-       i: () => yr,
-       j: () => wr,
-       m: () => Tr,
-       n: () => hr,
-       p: () => cr,
-       t: () => Kr,
-       u: () => Dr,
-       x: () => pr,
-       y: () => fr,
-       C: () => qr,
-       G: () => Fr,
-       J: () => Ir,
-       N: () => sr,
-       Q: () => br,
-       U: () => tr
+       g: () => jx,
+       k: () => Zx,
+       n: () => Kx
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L85-L183` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L72) · [Before (L85-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L85-L183)

```diff
-     var mr = or(6995),
-       xr = or(39841),
-       Vr = (or(39849), or(8));
-     class Zr {
-       constructor(rr, Wr) {
-         this.memory = rr, this.access = Wr, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new Vr.l(0), this.f32 = new Vr.f(0), this.u8 = new Vr.e(0), this.dataView = new Vr.h(new ArrayBuffer(0)), this.refresh()
-       }
-       refresh() {
-         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, Vr.I)(this.memory()), this.u32 = new Vr.l(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new Vr.f(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new Vr.e(this.buffer,  … [truncated]
-       }
-       ensureViews() {
-         (0, Vr.I)(this.memory()) !== this.buffer && this.refresh()
-       }
-       get view() {
-         return this.ensureViews(), this.dataView
-       }
- ... (83 more removed lines; see GitHub link above)
+     const rx = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L186-L189` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L75) · [Before (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L186-L189)

```diff
-       if (0 === rr) return dr;
-       const Wr = new Vr.e(mr.kc);
-       for (let or = 0; or < mr.kc; or++) Wr[or] = rr >>> 8 * or & 255;
-       return Wr
+       return "" === xx || "string" === typeof xx && rx.test(xx)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L191-L213` → after: `L77-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L77-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L77-L82) · [Before (L191-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L191-L213)

```diff
-     class gr {
-       constructor(rr, Wr) {
-         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Zr(Wr, {
-           ptr: () => rr.iS(),
-           capacity: () => rr.Qrr(),
-           reserve: Wr => rr.jrr(Wr)
-         }), this.net = new Zr(Wr, {
-           ptr: () => rr.trr(),
-           capacity: () => rr.Grr(),
-           reserve: Wr => rr.rWr(Wr)
-         }), this.worker = new Zr(Wr, {
-           ptr: () => rr.fWr(),
-           capacity: () => rr.AWr(),
-           reserve: Wr => rr.WWr(Wr)
-         }), this.cmd = new Zr(Wr, {
-           ptr: () => rr.Zrr(),
- ... (7 more removed lines; see GitHub link above)
+ 
+     function Bx(xx) {
+       return "object" === typeof xx && null !== xx && ("earth" === xx.type || Object.entries(xx).every((xx => {
+         let [Ex, Hx] = xx;
+         return "type" === Ex || vx(Hx)
+       })))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L215-L238` → after: `L84-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L84-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L84-L89) · [Before (L215-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L215-L238)

```diff
-     var Xr = or(5342),
-       nr = or(39539),
-       Sr = or(3911),
-       Er = or(6992),
-       Br = or(39857);
-     const Nr = 1 << 24,
-       Ur = "coreFrame",
-       zr = "fatalStatus",
-       Dr = "otherCall",
-       pr = "coreRings",
-       Kr = "netIn",
-       Lr = "abi",
-       lr = "netOut",
-       Qr = "workerOut",
-       Fr = "worldgenHost",
-       ar = "eventWalker",
- ... (8 more removed lines; see GitHub link above)
+     const ox = /(?:src|image|image-set|cross-fade)\(/i,
+       fx = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
+       cx = /url\(/gi,
+       Tx = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
+       px = new Set([...Tx.map((xx => new URL(xx).origin)), "https://fonts.gstatic.com"]),
+       hx = new Set(["https://i.imgur.com/MEcjBFQ.png"]);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L240-L252` → after: `L91-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L91-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L91-L109) · [Before (L240-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L240-L252)

```diff
-     function br(rr, Wr) {
-       rr.forEachWorkerOut(((or, xr, Vr) => {
-         if ((0, mr.ue)(or)) try {
-           var Zr;
-           null === (Zr = Wr.worldgen) || void 0 === Zr || Zr.take(or, Vr)
-         } catch (Rr) {
-           rr.crash(Fr, Rr)
-         } else try {
-           var dr;
-           null === (dr = Wr.mesh) || void 0 === dr || dr.take(or, xr, Vr)
-         } catch (Rr) {
-           rr.crash(cr, Rr)
-         }
+     function Px(xx) {
+       var Ex, Hx;
+       if (xx.includes("\\") || ox.test(xx)) return !0;
+       const Kx = [...xx.matchAll(fx)];
+       return Kx.length !== (null !== (Ex = null === (Hx = xx.match(cx)) || void 0 === Hx ? void 0 : Hx.length) && void 0 !== Ex ? Ex : 0) || !Kx.every((xx => {
+         var Ex, Hx, Kx;
+         let {
+           groups: rx
+         } = xx;
+         return function(xx) {
+           try {
+             return Tx.every((Ex => {
+               const Hx = new URL(xx, Ex);
+               return "data:" === Hx.protocol || px.has(Hx.origin) || hx.has(Hx.href)
+             }))
+           } catch {
+ ... (3 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L255` → after: `L112-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L112-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L112-L118) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L255)

```diff
-     const Gr = 1048576;
+ 
+     function Zx(xx) {
+       var Ex, Hx, Kx, rx, ox, fx, cx;
+       const Tx = [...Object.values(null !== (Ex = xx.textureOverrides) && void 0 !== Ex ? Ex : {}), ...Object.values(null !== (Hx = xx.modelOverrides) && void 0 !== Hx ? Hx : {})],
+         px = [...Object.values(null !== (Kx = null === (rx = xx.customCss) || void 0 === rx ? void 0 : rx.fontFaces) && void 0 !== Kx ? Kx : {}), ...Object.values(null !== (ox = null === (fx = xx.customCss) || void 0 === fx ? void 0 : fx.classStyles) && void 0 !== ox ? ox : {})]. … [truncated]
+       return !Tx.every(vx) || !Object.values(null !== (cx = xx.skyBoxes) && void 0 !== cx ? cx : {}).every(Bx) || px.some((xx => "string" === typeof xx && Px(xx)))
+     }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L258-L260` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L121-L123) · [Before (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L258-L260)

```diff
-       let or = !1;
-       const mr = () => {
-         or = !1, Wr()
+       if (null === xx || "player" === Ex || !Zx(xx)) return xx;
+       const Hx = {
+         ...xx
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L262-L264` → after: `L125-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L125-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L125-L137) · [Before (L262-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L262-L264)

```diff
-       return () => {
-         !or && rr.cursor >= Gr && (or = !0, queueMicrotask(mr))
-       }
+       return xx.textureOverrides && (Hx.textureOverrides = Sx(xx.textureOverrides, vx, "texture")), xx.modelOverrides && (Hx.modelOverrides = Sx(xx.modelOverrides, vx, "model")), xx.skyBoxes && (Hx.skyBoxes = Sx(xx.skyBoxes, Bx, "sky")), xx.customCss && (Hx.customCss = function(x … [truncated]
+         const Ex = xx => Sx(xx, (xx => "string" === typeof xx && !Px(xx)), "CSS"),
+           {
+             fontFaces: Hx,
+             classStyles: Kx
+           } = Yx(xx) ? xx : {},
+           rx = {};
+         for (const [vx, Bx] of Object.entries(Yx(Kx) ? Kx : {})) rx[vx] = Ex(Bx);
+         return {
+           fontFaces: (Array.isArray(Hx) ? Hx : []).map(Ex),
+           classStyles: rx
+         }
+       }(xx.customCss)), Hx
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L269` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L141) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L269)

```diff
-       return kr.has(rr.site) ? rr.error instanceof WebAssembly.RuntimeError || (0, xr.k)(rr.error) : !er.has(rr.site) && rr.error instanceof Error
+       return "object" === typeof xx && null !== xx && !Array.isArray(xx)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L284-L298` → after: `L144-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L144-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L144-L160) · [Before (L284-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L284-L298)

```diff
-     function sr(rr, Wr) {
-       const {
-         site: or,
-         error: xr,
-         header: Vr
-       } = rr, Zr = Vr ? (0, mr.ne)(Vr.lastError) : "noFrame", dr = `CORE-${or===zr?Zr:or}`, Rr = null === xr || void 0 === xr ? "" : ` ${(0,nr.j)(xr)}`, gr = {
-         site: or,
-         wasmBuild: Wr.wasm,
-         clientVersion: Wr.client
-       };
-       return Vr && (gr.status = String(Vr.status), gr.lastError = Zr, gr.lastErrorCode = String(Vr.lastError), gr.lastErrorDetail = String(Vr.lastErrorDetail), gr.errorCount = String(Vr.errorCount), gr.frameIndex = String(Vr.frameIndex), gr.tickIndex = String(Vr.tickIndex)), {
-         code: dr,
-         message: `core ${or}, last error ${Zr};${Rr}`,
-         details: gr
-       }
+     function Sx(xx, Ex, Hx) {
+       const Kx = Object.entries(Yx(xx) ? xx : {}),
+         rx = Kx.filter((xx => {
+           let [, Hx] = xx;
+           return !Ex(Hx)
+         }));
+       if (rx.length > 0) {
+         const xx = rx.map((xx => {
+           let [Ex] = xx;
+           return Ex
+         }));
+         console.warn(`Ignoring a custom game texture pack's ${Hx} files that name another site: ${xx.join(", ")}`)
+       }
+       return Object.fromEntries(Kx.filter((xx => {
+         let [, Hx] = xx;
+         return Ex(Hx)
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L301-L312` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L184-L185) · [Before (L301-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L301-L312)

```diff
-       constructor(rr, Wr, or) {
-         let mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this.core = rr, this.memory = Wr, this.handlers = or, this.webGpu = mr, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new … [truncated]
-           ptr: 0,
-           len: 0,
-           net: Mr,
-           netOffsets: this.netOffsets,
-           kind: "none"
-         }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new gr(rr, Wr)
-       }
-       get netKeptFrames() {
-         return this.keptFrames
+       constructor(xx) {
+         this.host = xx, this.ready = void 0, this.state = Px, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks =  … [truncated]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L314-L315` → after: `L187-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L187-L190) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L314-L315)

```diff
-       get netWrittenSinceFrame() {
-         return this.rings.net.cursor - this.netKept
+       readyWithin(xx) {
+         return Promise.race([this.ready, new Promise((Ex => {
+           setTimeout(Ex, xx)
+         }))])
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L317-L318` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L192-L193) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L317-L318)

```diff
-       hasPendingCommands() {
-         return this.rings.cmd.cursor > 0
+       current() {
+         return this.state
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L320-L325` → after: `L195-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L195-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L195-L198) · [Before (L320-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L320-L325)

```diff
-       framePaces(rr) {
-         if (this.stopped || this.drawsHeld) return !1;
-         try {
-           return this.core.Lrr(rr)
-         } catch (Wr) {
-           return this.crash(Ur, Wr), !1
+       playerState() {
+         return {
+           pack: this.playerPack,
+           gameSource: null
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L328-L333` → after: `L201-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L201-L203) · [Before (L328-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L328-L333)

```diff
-       renderMid(rr) {
-         if (this.stopped || this.drawsHeld || !this.writePendingInput()) return mr.$b.Refused;
-         try {
-           return this.core.mE(rr, this.rings.input.cursor)
-         } catch (Wr) {
-           return this.crash(Ur, Wr), mr.$b.Refused
+       onPlayerPackChange(xx) {
+         return this.ownListeners.add(xx), () => {
+           this.ownListeners.delete(xx)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L336-L342` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L206-L207) · [Before (L336-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L336-L342)

```diff
-       midRefusal(rr) {
-         if (this.stopped || this.drawsHeld || void 0 === this.core.hrr) return Nr;
-         try {
-           return this.core.hrr(rr)
-         } catch (Wr) {
-           return this.crash(Ur, Wr), Nr
-         }
+       isUsingCustomGameTexturePack(xx) {
+         return (0, px.d)(this.state, xx)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L344-L345` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L209-L210) · [Before (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L344-L345)

```diff
-       get isStopped() {
-         return this.stopped
+       setGamePackConfirm(xx) {
+         this.confirmGamePack = xx
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L347-L425` → after: `L212-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L212-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L212-L216) · [Before (L347-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L347-L425)

```diff
-       frame(rr, Wr) {
-         var or;
-         let Vr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.stopped) return !1;
-         if (!this.writePendingInput()) return !1;
-         const {
-           input: Zr,
-           net: dr,
-           worker: Rr,
-           cmd: gr
-         } = this.rings, Xr = dr.cursor, nr = Wr && !this.drawsHeld;
-         let Sr = mr.Q.Fatal;
-         const Nr = Zr.cursor,
-           Dr = Rr.cursor,
-           pr = gr.cursor;
-         let Lr, lr = null;
- ... (63 more removed lines; see GitHub link above)
+       subscribe(xx) {
+         return this.listeners.set(xx, null), this.ready.then((() => {
+           this.deliver(xx)
+         })), () => {
+           this.listeners.delete(xx)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L429-L436` → after: `L219-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L219-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L219-L251) · [Before (L429-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L429-L436)

```diff
-       handEnvEvents() {
-         for (const Vr of this.graceEvents) {
-           if (this.stopped) return !1;
-           try {
-             var rr, Wr;
-             null === (rr = (Wr = this.handlers).onReconnectGrace) || void 0 === rr || rr.call(Wr, Vr)
-           } catch (xr) {
-             return this.crashOn(Cr, xr), !1
+       async setPlayerPack(xx) {
+         const Ex = Yx(xx) ? null : xx;
+         this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(Ex), this.change({
+           pack: Ex,
+           gameSource: null
+         }, !1);
+         const Hx = await this.storePlayerPack(Ex);
+         return Hx && this.announce(), Hx
+       }
+       async packForGame(xx, Ex, Hx) {
+         let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
+         await this.readyWithin(Math.max(0, (null !== Hx && void 0 !== Hx ? Hx : performance.now() + Tx.c) - performance.now()));
+         const vx = ++this.picks,
+           Bx = () => this.hP || this.picks !== vx || !rx(),
+           ox = () => {
+             this.hP || this.picks !== vx || rx() || this.usePlayerPack()
+ ... (17 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L438-L445` → after: `L253-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L253-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L253-L262) · [Before (L438-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L438-L445)

```diff
-         }
-         for (const Vr of this.envEvents) {
-           if (this.stopped) return !1;
-           try {
-             var or, mr;
-             null === (or = (mr = this.handlers).onEnvEvent) || void 0 === or || or.call(mr, Vr)
-           } catch (xr) {
-             return this.crashOn(Ar, xr), !1
+         }(2e4);
+         try {
+           const xx = await Promise.race([Ex.packKey(fx), Zx.passed]);
+           if (null !== xx && this.onGamePack && this.state.gameSource === xx) return void ox();
+           if (null !== xx && xx === this.skippedKey) return void(this.hP || this.picks !== vx || this.usePlayerPack());
+           px = null === xx ? null : await Promise.race([jx(fx, xx, Ex), Zx.passed])
+         } catch (dx) {
+           const xx = !this.hP && this.picks === vx && this.holdsOtherGamePack(fx);
+           this.host.warn(`the texture pack of ${fx} didn't load: ${xx?"the player's own shows":"the pack in play stays"}`, dx), xx && this.usePlayerPack(), ox(), Px = {
+             error: dx
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L448-L457` → after: `L267-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L267-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L267-L285) · [Before (L448-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L448-L457)

```diff
-         return !this.stopped
-       }
-       setEventWalker(rr) {
-         this.eventWalker = rr
-       }
-       writePendingInput() {
-         if (this.stopped) return !1;
-         const {
-           input: rr
-         } = this.rings;
+         if (null !== Px) return void(Bx() || this.isUsingCustomGameTexturePack(fx) || !await this.retryAfterFailure(fx, Px.error) || Bx() || await this.packForGame(xx, Ex, void 0, rx));
+         if (Bx()) return void ox();
+         null !== px && (0, cx.k)(px.pack) && (this.host.warn(`the texture pack of ${fx} names files on other sites: the player's own shows`, null), px = null);
+         const Yx = null !== px && null !== this.playerPack && (0, hx.e)(px.pack, this.playerPack),
+           Sx = null === px || Yx || await this.confirmed(px.pack, fx) ? null : px.key;
+         Bx() ? ox() : (null !== Sx && (this.skippedKey = Sx, px = null), null === px ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
+           pack: px.pack,
+           gameSource: px.key
+         }, !0)))
+       }
+       endGamePack() {
+         this.picks++, this.usePlayerPack()
+       }
+       holdsOtherGamePack(xx) {
+         return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(xx)
+       }
+ ... (3 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L459-L477` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L287) · [Before (L459-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L459-L477)

```diff
-           const Wr = this.unsentUiPrefs;
-           Wr && rr.writeRecord(mr.Ib.UiPrefs, 0, Wr.nametagCutDistance, 0, (0, mr.Oe)(Wr)) && (this.unsentUiPrefs = null);
-           const or = this.unsentEnvPrefs;
-           or && rr.writeRecord(mr.Ib.EnvPrefs, (0, mr.qe)(or), or.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
-           const xr = this.unsentLookPrefs;
-           xr && rr.writeRecord(mr.Ib.Sensitivity, 0, xr.mouse, xr.touch, (0, Sr.g)(xr.fovPercent)) && (this.unsentLookPrefs = null);
-           let Vr = 0;
-           for (const {
-               aux: mr,
-               payload: Zr
-             }
-             of this.unsentOptions) {
-             if (!rr.writeOptions(mr, Zr)) {
-               if (rr.cursor > 0) break;
-               this.optionsDropped++
-             }
- ... (3 more removed lines; see GitHub link above)
+           return await Hx(xx, Ex)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L479` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L289) · [Before (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L479)

```diff
-           return this.crash(pr, Wr), !1
+           return this.host.warn(`the texture pack prompt of ${Ex} failed: the pack is skipped`, Kx), !1
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L483-L493` → after: `L292-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L292-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L292-L299) · [Before (L483-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L483-L493)

```diff
-       setHoldDraws(rr) {
-         this.drawsHeld = rr
-       }
-       setUiPrefs(rr) {
-         this.unsentUiPrefs = {
-           ...rr
-         }
-       }
-       setEnvPrefs(rr) {
-         this.unsentEnvPrefs = {
-           ...rr
+       async retryAfterFailure(xx, Ex) {
+         var Hx;
+         const Kx = null === (Hx = this.confirmGamePack) || void 0 === Hx ? void 0 : Hx.failed;
+         if (void 0 === Kx) return !1;
+         try {
+           return await Kx(xx, Ex)
+         } catch (Ex) {
+           return this.host.warn(`the texture pack failure prompt of ${xx} failed: the pack is skipped`, Ex), !1
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L496-L498` → after: `L302-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L302-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L302-L311) · [Before (L496-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L496-L498)

```diff
-       setLookPrefs(rr) {
-         this.unsentLookPrefs = {
-           ...rr
+       async readPlayerPack() {
+         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (null !== xx && this.ownAnnouncements.delete(xx)) return;
+         await this.ready;
+         const Ex = this.ownChanges;
+         let Hx;
+         try {
+           Hx = await this.host.store.getItem(Bx.c, !0)
+         } catch (rx) {
+           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", rx)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L501-L600` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L320-L321) · [Before (L501-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L501-L600)

```diff
-       queueOptions(rr, Wr) {
-         return !this.isStopped && (Wr.byteLength > mr.tc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
-           aux: rr,
-           payload: Wr
-         }), !0))
-       }
-       setChunkCap(rr) {
-         return this.callCore("setChunkCap", null, (Wr => Wr.XWr(rr)))
-       }
-       shedMemory(rr) {
-         const Wr = this.callCore("shedMemory", null, (Wr => Wr.LWr(rr)));
-         return 0 === Wr ? null : Wr
-       }
-       releaseLeftGame() {
-         this.callCore("releaseLeftGame", void 0, (rr => {
-           rr.urr()
- ... (84 more removed lines; see GitHub link above)
+       joinedWithout() {
+         this.picks++
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L602-L606` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L323-L324) · [Before (L602-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L602-L606)

```diff
-       takeSunShadowWarnings() {
-         return this.callCore(Hr, [], (rr => {
-           var Wr, or;
-           return null !== (Wr = null === (or = rr.FWr) || void 0 === or ? void 0 : or.call(rr)) && void 0 !== Wr ? Wr : []
-         }))
+       dispose() {
+         this.hP = !0, this.listeners.clear()
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L608-L611` → after: `L326-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L326-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L326-L347) · [Before (L608-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L608-L611)

```diff
-       sunShadowsHeld() {
-         return this.callCore(Hr, null, (rr => {
-           var Wr, or;
-           return null !== (Wr = null === (or = rr.QWr) || void 0 === or ? void 0 : or.call(rr)) && void 0 !== Wr ? Wr : null
+       async readStored() {
+         const {
+           store: xx,
+           warn: Ex
+         } = this.host;
+         await Promise.all([!1 === this.host.oneShot ? void 0 : (0, fx.e)(xx, !0, (xx => {
+           Ex("the custom game's texture pack wasn't removed from storage", xx)
+         })).then((xx => {
+           this.takeOneShot(xx)
+         }), (xx => {
+           Ex("the custom game's texture pack didn't read: the player's own shows", xx)
+         })), xx.getItem(Bx.c, !0).then((xx => {
+           this.takeStoredOwn(xx)
+         }), (xx => {
+           Ex("the stored texture pack didn't read: the default pack shows", xx), this.takeStoredOwn(null)
+         }))]), this.update()
+ ... (6 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L614-L615` → after: `L350-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L350-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L350-L365) · [Before (L614-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L614-L615)

```diff
-       callCore(rr, Wr, or) {
-         if (this.stopped) return Wr;
+       takeStoredOwn(xx) {
+         if (this.playerPicked || this.hP) return;
+         if (this.ownChanges++, this.setOwn(Sx(xx)), this.onGamePack) return;
+         const Ex = {
+           pack: this.playerPack,
+           gameSource: null
+         };
+         0 === this.changes ? this.state = Ex : this.change(Ex, !1)
+       }
+       async update() {
+         const xx = this.playerPack,
+           Ex = null === xx || void 0 === xx ? void 0 : xx.metaData.id;
+         if (!xx || !Ex || !this.host.fetchLatest || Ex === rx.b || Ex === rx.l.CUSTOM) return;
+         const Hx = rx.m[Ex];
+         if (void 0 === Hx || xx.metaData.version >= Hx) return;
+         let Kx;
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L617` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L367) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L617)

```diff
-           return or(this.core)
+           Kx = Sx(await this.host.fetchLatest(Ex))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L619` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L369) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L619)

```diff
-           return this.crash(rr, mr), Wr
+           return void this.host.warn(`texture pack ${Ex} didn't update to version ${Hx}`, vx)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L621-L731` → after: `L371-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L371-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L371-L382) · [Before (L621-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L621-L731)

```diff
-       }
-       readEvents(rr) {
-         this.netOffsets.length = 0;
-         const Wr = this.headerView(),
-           or = Wr[mr.wb.EventsPtr],
-           xr = Wr[mr.wb.EventsLen];
-         if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === xr) return Mr;
-         const Vr = [],
-           Zr = this.memory().buffer;
-         if (or % 4 !== 0 || or + xr > Zr.byteLength) return this.crash(vr, `events of ${xr} bytes at ${or} outside ${Zr.byteLength} bytes of memory`), Mr;
-         const dr = new DataView(Zr, or, xr),
-           Rr = this.rings.net,
-           gr = (Wr, or) => Wr + or <= rr ? Rr.copyWritten(Wr, or) : null;
-         let Xr = 0;
-         for (; Xr < xr;) {
-           const rr = Xr + mr.bb,
- ... (95 more removed lines; see GitHub link above)
+         null === Kx || this.hP || this.playerPack !== xx || (this.ownChanges++, this.setOwn(Kx), this.onGamePack || this.change({
+           pack: Kx,
+           gameSource: null
+         }, !1), await this.storePlayerPack(Kx) && this.announce())
+       }
+       announce() {
+         const xx = (0, ox.b)();
+         null !== xx && this.ownAnnouncements.add(xx)
+       }
+       setOwn(xx) {
+         this.playerPack = xx;
+         for (const Hx of [...this.ownListeners]) try {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L734-L736` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L385) · [Before (L734-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L734-L736)

```diff
-           this.crashOn(Or, Wr)
-         } finally {
-           this.atSendsStop = !1
+           this.host.warn("a texture pack listener threw", Ex)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L740-L744` → after: `L388-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L388-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L388-L392) · [Before (L740-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L740-L744)

```diff
-       forEachNetOut(rr) {
-         this.forEachOut(lr, "net-out", mr.wb.NetOutPtr, mr.wb.NetOutLen, mr.nc, 0, ((Wr, or, xr, Vr) => {
-           const Zr = (0, mr.Ce)(or);
-           Zr === mr.oc.Frame ? rr((0, mr.ye)(or), xr) : this.crash(lr, `net-out record at ${Vr} is kind ${Zr}, not a frame`)
-         }))
+       usePlayerPack() {
+         this.onGamePack && this.change({
+           pack: this.playerPack,
+           gameSource: null
+         }, !1)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L746-L776` → after: `L394-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L394-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L394-L398) · [Before (L746-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L746-L776)

```diff
-       forEachWorkerOut(rr) {
-         this.forEachOut(Qr, "worker-out", mr.wb.WorkerOutPtr, mr.wb.WorkerOutLen, mr.Td, 4, ((Wr, or, xr, Vr) => {
-           const Zr = 255 & Wr,
-             dr = Zr === mr.ge.Init ? this.initOf(xr, Vr) : xr;
-           null !== dr && rr(Zr, Wr >>> 8 & 16777215, dr)
-         }))
-       }
-       initOf(rr, Wr) {
-         const or = this.memory().buffer;
-         if (rr.byteLength !== mr.Ab) return this.crash(Qr, `worker-out Init record at ${Wr} is ${rr.byteLength} bytes, not a view`), null;
-         const xr = new DataView(rr.buffer, rr.byteOffset, mr.Ab),
-           Vr = xr.getUint32(0, !0),
-           Zr = xr.getUint32(4, !0);
-         return Vr + Zr > or.byteLength ? (this.crash(Qr, `worker-out Init record at ${Wr} names ${Zr} bytes at ${Vr} outside ${or.byteLength} bytes of memory`), null) : new Uint8Array(or, Vr, Zr)
-       }
-       forEachOut(rr, Wr, or, xr, Vr, Zr, dr) {
- ... (15 more removed lines; see GitHub link above)
+       async storePlayerPack(xx) {
+         try {
+           return null === xx ? (await this.host.store.removeItem(Bx.c), !0) : await this.host.store.setItem(Bx.c, xx)
+         } catch (Ex) {
+           return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", Ex), !1
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L779-L794` → after: `L401-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L401-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L401-L404) · [Before (L779-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L779-L794)

```diff
-       forEachEvent(rr) {
-         if (this.stopped || null === this.lastHeader) return;
-         const Wr = this.headerView(),
-           or = Wr[mr.wb.EventsPtr],
-           xr = Wr[mr.wb.EventsLen];
-         if (0 === xr) return;
-         const Vr = this.memory().buffer;
-         if (or % 4 !== 0 || or + xr > Vr.byteLength) return void this.crash(vr, `events of ${xr} bytes at ${or} outside ${Vr.byteLength} bytes of memory`);
-         const Zr = new DataView(Vr, or, xr);
-         let dr = 0;
-         for (; dr < xr;) {
-           const Wr = dr + mr.bb,
-             or = Wr <= xr ? Zr.getUint32(dr, !0) : -1,
-             Vr = or >>> 16;
-           if (or < 0 || Vr > xr - Wr) return void this.crash(vr, `event record at ${dr} overruns its ${xr} bytes`);
-           rr(65535 & or, Zr, Wr, Vr), dr = Wr + (0, mr.Je)(Vr)
+       change(xx, Ex) {
+         if (!this.hP) {
+           this.changes++, this.onGamePack = Ex, this.state = xx;
+           for (const xx of [...this.listeners.keys()]) this.deliver(xx)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L797-L838` → after: `L407-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L407-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L407-L415) · [Before (L797-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L797-L838)

```diff
-       crashOn(rr, Wr) {
-         Wr instanceof xr.e ? this.crash(vr, Wr.message) : this.crash(rr, Wr)
-       }
-       retire() {
-         this.stopped = !0
-       }
-       crash(rr, Wr) {
-         this.stopped || (this.stopped = !0, this.handlers.onCrash({
-           site: rr,
-           error: Wr,
-           header: this.lastHeader
-         }))
-       }
-       headerWord(rr) {
-         return this.headerReadable() ? this.headerView()[rr] : 0
-       }
- ... (26 more removed lines; see GitHub link above)
+       deliver(xx) {
+         if (!this.hP && this.listeners.has(xx) && this.listeners.get(xx) !== this.state) {
+           this.listeners.set(xx, this.state);
+           try {
+             xx(this.state)
+           } catch (Ex) {
+             this.host.warn("a texture pack listener threw", Ex)
+           }
+         }
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L841-L852` → after: `L418-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L418-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L418-L422) · [Before (L841-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L841-L852)

```diff
-   },
-   39857: (rr, Wr, or) => {
-     or.d(Wr, {
-       c: () => Zr,
-       d: () => Vr
-     });
-     var mr = or(6820);
-     let xr = null;
- 
-     function Vr(rr) {
-       xr = {
-         scanned: !1
+     async function jx(xx, Ex, Hx) {
+       const Kx = (0, fx.c)(await Hx.fetchPack(Ex));
+       if (null !== Kx) return {
+         pack: Kx,
+         key: Ex
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L854-L857` → after: `L424-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L424-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L424-L430) · [Before (L854-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L854-L857)

```diff
-       try {
-         return rr()
-       } finally {
-         xr = null
+       const rx = await Hx.packKey(xx);
+       if (null === rx) return null;
+       const vx = (0, fx.c)(await Hx.fetchPack(rx));
+       if (null === vx) throw new Error(`no texture pack at ${rx}`);
+       return {
+         pack: vx,
+         key: rx
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L888` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L435) · [Before (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L888)

```diff
-       return ["pl", "ru", "tr", "uk", "vi"].includes(rr)
+       return null === xx || xx.metaData.id === rx.b
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L906-L908` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L439-L440) · [Before (L906-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L906-L908)

```diff
-       if (rr instanceof WebAssembly.RuntimeError) return !0;
-       const Wr = rr instanceof Error ? rr.stack : void 0;
-       return "string" === typeof Wr && xr.test(Wr)
+       const Ex = (0, fx.c)(xx);
+       return Yx(Ex) ? null : Ex
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L910-L921` → after: `L442-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L442-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L442-L448) · [Before (L910-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L910-L921)

```diff
-     const Zr = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
- 
-     function dr(rr) {
-       var Wr;
-       let or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
-       if (!(rr instanceof Error) || !Zr.test(rr.message)) return {};
-       if (!("detached" in or)) return {
-         arrayBufferDetached: "absent"
-       };
-       return {
-         arrayBufferDetached: (0, mr.T)(null === (Wr = (0, mr.O)(or, "detached")) || void 0 === Wr ? void 0 : Wr.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
-       }
+     async function dx(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vx.e;
+       if (null === xx.pack) return null;
+       const {
+         packAssets: Kx
+       } = await Promise.all([Hx.e(274), Hx.e(59)]).then((() => Hx(64974)));
+       return Kx(xx, Ex)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L926-L936` → after: `L452-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L452-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/272.js#L452-L457) · [Before (L926-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/272.js#L926-L936)

```diff
-       let Wr = "[object Object]";
-       try {
-         Wr = String(rr)
-       } catch {}
-       if ("[object Object]" !== Wr) return Wr;
-       try {
-         var or, mr;
-         return null !== (or = null === (mr = JSON.stringify(rr)) || void 0 === mr ? void 0 : mr.slice(0, Rr)) && void 0 !== or ? or : Wr
-       } catch {
-         return Wr
-       }
+       const Ex = (0, Bx.n)();
+       return null === Ex ? () => {} : (Ex.onmessage = Ex => {
+         xx.readPlayerPack((0, ox.c)(Ex.data))
+       }, () => {
+         Ex.close()
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/273.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/273.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L4` → after: `L4-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L4-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/273.js#L4-L150) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/273.js#L4)

```diff
-   39555: (rr, Wr, or) => {
+   37712: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => jx,
+       d: () => Zx,
+       g: () => Sx,
+       j: () => Bx,
+       l: () => ox,
+       m: () => vx,
+       o: () => Yx,
+       q: () => hx,
+       s: () => Px,
+       u: () => fx,
+       v: () => px
+     });
+     const Kx = 1179937895,
+       rx = 1313821514;
+ ... (131 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L6-L10` → after: `L152-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/273.js#L152-L155) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/273.js#L6-L10)

```diff
-       ITEM_FILES_WITHOUT_SPRITE: () => dr,
-       ITEM_SPRITES: () => Vr,
-       ITEM_SPRITES_WITHOUT_FILE: () => Zr,
-       ITEM_SPRITE_RUNS: () => xr,
-       MAX_SPRITE_ITEM_ID: () => mr
+       packDisplayName: () => jx,
+       packModelMessage: () => Yx,
+       packModelSummary: () => dx,
+       refusedPackModels: () => Sx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L12-L16` → after: `L157-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L157-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/273.js#L157-L308) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/273.js#L12-L16)

```diff
-     const mr = 10217,
-       xr = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       Vr = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       Zr = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       dr = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     var Kx = Hx(37709),
+       rx = Hx(37712);
+     const vx = "DRACO",
+       Bx = 0,
+       ox = 1,
+       fx = 0,
+       cx = 1,
+       Tx = 32768;
+ 
+     function px(xx) {
+       const Ex = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
+       let Hx = 0;
+       const Kx = () => {
+           if (Hx >= xx.byteLength) throw new RangeError("past the stream");
+           return xx[Hx++]
+         },
+ ... (136 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/274.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/274.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L4-L207` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/274.js#L4) · [Before (L4-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/274.js#L4-L207)

```diff
-   39599: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       rasterNametag: () => Zr
-     });
-     var mr = or(39603),
-       xr = or(39607),
-       Vr = or(39682);
-     async function Zr(rr) {
-       var Wr;
-       await Vr.m.load();
-       const or = {
-           name: rr.name,
-           info: null,
-           colour: null !== (Wr = rr.nameColour) && void 0 !== Wr ? Wr : "default",
-           ranks: rr.ranks,
-           effects: [],
- ... (188 more removed lines; see GitHub link above)
+   37709: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L209` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/274.js#L6-L7) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/274.js#L209)

```diff
-       e: () => mr,
+       d: () => Xx,
+       g: () => Fx,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L212-L213` → after: `L10-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L10-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/274.js#L10-L71) · [Before (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/274.js#L212-L213)

```diff
-     const mr = 4e5,
-       xr = 2;
+     var Kx = Hx(37712);
+     const rx = {
+         fileBytes: 4194304,
+         vertices: 65535,
+         indices: 196608,
+         accessorElements: 196608,
+         primitives: 64,
+         nodes: 128,
+         meshes: 64,
+         materials: 8,
+         images: 8,
+         imageSide: 1024
+       },
+       vx = {
+         items: 1024,
+         perFile: 1024,
+ ... (46 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L216-L218` → after: `L74-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L74-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/274.js#L74-L395) · [Before (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/274.js#L216-L218)

```diff
-       let [Vr, Zr] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [rr, Wr], dr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : mr, Rr = Math.min(Number.isFinite(or) && or > 0 ? or : 1, xr);
-       const gr = Math.max(0, Vr, rr) * Math.max(0, Zr, Wr) * Rr * Rr;
-       return gr > dr && (Rr *= Math.sqrt(dr / gr)), [Math.max(1, Math.floor(Math.max(0, rr) * Rr)), Math.max(1, Math.floor(Math.max(0, Wr) * Rr))]
+       return xx > Ex ? `has ${Yx(xx)} ${Hx} (the limit is ${Yx(Ex)})` : null
+     }
+ 
+     function dx(xx, Ex) {
+       return Number.isInteger(xx) && xx >= 0 && xx < (null !== Ex && void 0 !== Ex ? Ex : 0)
+     }
+ 
+     function Gx(xx) {
+       return Number.isInteger(xx) && xx >= 0
+     }
+ 
+     function ux(xx, Ex) {
+       return void 0 !== xx && (!Array.isArray(xx) || xx.length > Ex)
+     }
+ 
+     function ax(xx, Ex) {
+ ... (306 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/275.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/275.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896)

#### 1. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L4-L92` → after: `L5-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L5-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L5-L7) · [Before (L4-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L4-L92)

```diff
-   42200: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => Zr,
-       c: () => Vr
-     });
-     var mr = or(2670),
-       xr = or(707);
- 
-     function Vr(rr, Wr) {
-       return null !== rr.gameSource && (0, mr.m)(Wr, rr.gameSource)
-     }
- 
-     function Zr(rr, Wr) {
-       if (null === rr.gameSource || "" === rr.gameSource || null === Wr) return !0;
-       const or = (0, xr.l)(Wr) ? (0, xr.n)(Wr) : null;
-       return null !== or && Vr(rr, or)
- ... (73 more removed lines; see GitHub link above)
+   41010: (xx, Ex, Hx) => {
+     function Kx() {
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L130-L301` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L11) · [Before (L130-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L130-L301)

```diff
-       const Wr = (0, mr.o)();
-       Wr.catch((() => {}));
-       let xr = null;
-       return {
-         glbUrl: rr,
-         lifeformAtlasUrl: async rr => (await Wr).lifeformAtlasUrl(rr),
-         armourAtlasUrl: async () => (await or.e(10).then((() => or(37635)))).armourAtlasUrl,
-         capeUrl: async rr => (await Wr).capeUrl(rr),
-         attachmentImageUrl: async rr => (await Wr).attachmentImageUrl(rr),
-         blockImageUrl: async rr => (await Wr).blockImageUrl(rr),
-         groupAtlasUrl: async rr => (await Wr).groupAtlasUrl(rr),
-         particleTextureUrl: async rr => (await Wr).particleTextureUrl(rr),
-         particleItemUrl: async rr => (xr ??= or.e(50).then((() => or(54300))).catch((rr => {
-           throw xr = null, rr
-         })), (await xr).particleItemUrl(rr))
-       }
- ... (156 more removed lines; see GitHub link above)
+       return xx instanceof Uint8Array && (!Kx() || !Buffer.isBuffer(xx))
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L305-L317` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L15) · [Before (L305-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L305-L317)

```diff
-       let {
-         kind: Wr,
-         index: or,
-         word: mr
-       } = rr;
-       return `${Wr}:${or}:${mr}`
-     }
- 
-     function Dr(rr, Wr) {
-       if (null === rr) throw new Vr.b("fetch", `no URL for image ${zr(Wr)}`, {
-         cause: null
-       });
-       return rr
+       return xx instanceof ArrayBuffer
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L331-L338` → after: `L19-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L19-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L19-L35) · [Before (L331-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L331-L338)

```diff
-       var Wr;
-       const or = new DataView(rr.buffer, rr.byteOffset, rr.byteLength);
-       if (rr.byteLength < 20 || or.getUint32(0, !0) !== Kr || or.getUint32(16, !0) !== Lr) return [];
-       let mr, xr = 20 + or.getUint32(12, !0);
-       try {
-         mr = JSON.parse((new TextDecoder).decode(rr.subarray(20, xr)))
-       } catch {
-         return []
+       return !!Kx() && Buffer.isBuffer(xx)
+     }
+     var ox = Hx(41018).e,
+       fx = Hx(41025).d,
+       cx = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
+     Ex.c = function(xx) {
+       if (!rx(xx) && !vx(xx) && !Bx(xx)) throw new TypeError(cx);
+       var Ex = !1,
+         Hx = !1;
+       rx(xx) ? Ex = !0 : vx(xx) && (Hx = !0, xx = new Uint8Array(xx));
+       var Kx, ox, Tx, px = new fx(xx),
+         hx = px.maxCompressedLength();
+       if (Ex ? (Kx = new Uint8Array(hx), Tx = px.compressToBuffer(Kx)) : Hx ? (Kx = new ArrayBuffer(hx), ox = new Uint8Array(Kx), Tx = px.compressToBuffer(ox)) : (Kx = Buffer.alloc(hx), Tx = px.compressToBuffer(Kx)), !Kx.slice) {
+         var Px = new Uint8Array(Array.prototype.slice.call(Kx, 0, Tx));
+         if (Ex) return Px;
+         if (Hx) return Px.buffer;
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L340-L351` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L37) · [Before (L340-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L340-L351)

```diff
-       for (; xr + 8 <= rr.byteLength && or.getUint32(xr + 4, !0) !== lr;) xr += 8 + or.getUint32(xr, !0);
-       const Vr = null !== (Wr = mr.images) && void 0 !== Wr ? Wr : [];
-       if (0 === Vr.length || xr + 8 > rr.byteLength) return Vr.map((() => null));
-       const Zr = rr.subarray(xr + 8, Math.min(rr.byteLength, xr + 8 + or.getUint32(xr, !0)));
-       return Vr.map((rr => {
-         var Wr, or, xr;
-         const Vr = void 0 === rr.bufferView || null === (Wr = mr.bufferViews) || void 0 === Wr ? void 0 : Wr[rr.bufferView];
-         if (!Vr || 0 !== (null !== (or = Vr.buffer) && void 0 !== or ? or : 0) || void 0 === Vr.byteLength) return null;
-         const dr = null !== (xr = Vr.byteOffset) && void 0 !== xr ? xr : 0,
-           Rr = dr + Vr.byteLength;
-         return Rr <= Zr.byteLength ? Zr.slice(dr, Rr) : null
-       }))
+       return Kx.slice(0, Tx)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L354-L419` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L40-L41) · [Before (L354-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L354-L419)

```diff
-   42189: (rr, Wr, or) => {
-     or.d(Wr, {
-       c: () => Xr,
-       f: () => Vr,
-       h: () => nr,
-       k: () => Zr
-     });
-     var mr = or(42149),
-       xr = or(39934);
-     const Vr = new class {
-       constructor() {
-         this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
-       }
-       get current() {
-         return void 0 === this.session ? this.page : this.session
-       }
- ... (50 more removed lines; see GitHub link above)
+   41025: (xx, Ex) => {
+     var Hx = new Array(15);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L422-L438` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L44) · [Before (L422-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L422-L438)

```diff
-       return {
-         ...rr,
-         armourAtlasUrl: () => {
-           var or, mr;
-           return null !== (or = null === (mr = Wr()) || void 0 === mr ? void 0 : mr.armourAtlasUrl()) && void 0 !== or ? or : rr.armourAtlasUrl()
-         },
-         lifeformAtlasUrl: or => Rr(Wr(), (rr => rr.LIFEFORM_ATLAS_PATHS[or]), (() => rr.lifeformAtlasUrl(or))),
-         groupAtlasUrl: or => Rr(Wr(), (rr => rr.GROUP_ATLAS_PATHS[or]), (() => rr.groupAtlasUrl(or))),
-         particleItemUrl: mr => gr(Wr(), (async () => {
-           const rr = await or.e(50).then((() => or(54300))).catch((() => null));
-           return (null === rr || void 0 === rr ? void 0 : rr.particleItemSprite(mr)) || null
-         }), (() => rr.particleItemUrl(mr))),
-         blockImageUrl: or => gr(Wr(), (async () => {
-           var rr, Wr;
-           return null !== (rr = null === (Wr = await dr()) || void 0 === Wr ? void 0 : Wr.blockImageName(or)) && void 0 !== rr ? rr : null
-         }), (() => rr.blockImageUrl(or)))
- ... (1 more removed lines; see GitHub link above)
+       return 506832829 * xx >>> Ex
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L441-L442` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L47-L48) · [Before (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L441-L442)

```diff
-     function dr() {
-       return (0, xr.o)().catch((() => null))
+     function rx(xx, Ex) {
+       return xx[Ex] + (xx[Ex + 1] << 8) + (xx[Ex + 2] << 16) + (xx[Ex + 3] << 24)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L446-L490` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L52) · [Before (L446-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L446-L490)

```diff
-       return gr(rr, (async () => {
-         var rr;
-         const or = await dr(),
-           mr = null === or ? null : Wr(or),
-           xr = null !== (rr = null === mr || void 0 === mr ? void 0 : mr.slice(mr.lastIndexOf("/") + 1)) && void 0 !== rr ? rr : null;
-         return "Player_Atlas" === xr ? null : xr
-       }), or)
-     }
-     async function gr(rr, Wr, or) {
-       if (null !== rr) {
-         const or = await Wr(),
-           mr = null === or ? null : rr.textureUrl(or);
-         if (null !== mr) return mr
-       }
-       return or()
-     }
- ... (29 more removed lines; see GitHub link above)
+       return xx[Ex] === xx[Hx] && xx[Ex + 1] === xx[Hx + 1] && xx[Ex + 2] === xx[Hx + 2] && xx[Ex + 3] === xx[Hx + 3]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L493-L494` → after: `L55-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L55-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L55-L60) · [Before (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L493-L494)

```diff
-     function Vr() {
-       return new Promise((() => {}))
+     function Bx(xx, Ex, Hx, Kx, rx) {
+       return Hx <= 60 ? (Kx[rx] = Hx - 1 << 2, rx += 1) : Hx < 256 ? (Kx[rx] = 240, Kx[rx + 1] = Hx - 1, rx += 2) : (Kx[rx] = 244, Kx[rx + 1] = Hx - 1 & 255, Kx[rx + 2] = Hx - 1 >>> 8, rx += 3),
+         function(xx, Ex, Hx, Kx, rx) {
+           var vx;
+           for (vx = 0; vx < rx; vx++) Hx[Kx + vx] = xx[Ex + vx]
+         }(xx, Ex, Kx, rx, Hx), rx + Hx
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L497-L500` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L63-L64) · [Before (L497-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L497-L500)

```diff
-     function Zr(rr) {
-       Rr((() => {
-         window.location.replace(rr(window.location.href))
-       }))
+     function ox(xx, Ex, Hx, Kx) {
+       return Kx < 12 && Hx < 2048 ? (xx[Ex] = 1 + (Kx - 4 << 2) + (Hx >>> 8 << 5), xx[Ex + 1] = 255 & Hx, Ex + 2) : (xx[Ex] = 2 + (Kx - 1 << 2), xx[Ex + 1] = 255 & Hx, xx[Ex + 2] = Hx >>> 8, Ex + 3)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L503-L511` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L67-L69) · [Before (L503-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L503-L511)

```diff
-     function dr(rr) {
-       Promise.resolve().then((() => or(113))).then((Wr => {
-         let {
-           currentUrl: or
-         } = Wr;
-         Zr((() => or.mergeSearchParamsInto(rr)))
-       }), (() => {
-         Zr((() => rr))
-       }))
+     function fx(xx, Ex, Hx, Kx) {
+       for (; Kx >= 68;) Ex = ox(xx, Ex, Hx, 64), Kx -= 64;
+       return Kx > 64 && (Ex = ox(xx, Ex, Hx, 60), Kx -= 60), ox(xx, Ex, Hx, Kx)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L514-L522` → after: `L72-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L72-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L72-L103) · [Before (L514-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L514-L522)

```diff
-     function Rr(rr) {
-       null !== window.onbeforeunload ? Promise.resolve().then((() => or(2083))).then((Wr => {
-         let {
-           prepareForUnloadWithoutConfirmation: or
-         } = Wr;
-         try {
-           or()
-         } catch (mr) {
-           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", mr), window.onbeforeunload = null
+     function cx(xx, Ex, ox, cx, Tx) {
+       for (var px = 1; 1 << px <= ox && px <= 14;) px += 1;
+       var hx = 32 - (px -= 1);
+       "undefined" === typeof Hx[px] && (Hx[px] = new Uint16Array(1 << px));
+       var Px, Zx = Hx[px];
+       for (Px = 0; Px < Zx.length; Px++) Zx[Px] = 0;
+       var jx, Yx, Sx, dx, Gx, ux, ax, Rx, tx, Ax, bx = Ex + ox,
+         Qx = Ex,
+         nx = Ex,
+         wx = !0;
+       if (ox >= 15)
+         for (jx = bx - 15, Sx = Kx(rx(xx, Ex += 1), hx); wx;) {
+           ux = 32, dx = Ex;
+           do {
+             if (Yx = Sx, ax = ux >>> 5, ux += 1, dx = (Ex = dx) + ax, Ex > jx) {
+               wx = !1;
+ ... (16 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L524-L568` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L105) · [Before (L524-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L524-L568)

```diff
-         rr()
-       }), (() => {
-         window.onbeforeunload = null, rr()
-       })) : rr()
-     }
-   },
-   39570: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => Dr,
-       d: () => nr,
-       f: () => Nr,
-       g: () => Er,
-       k: () => Sr,
-       n: () => pr,
-       q: () => Ur,
-       t: () => zr,
- ... (29 more removed lines; see GitHub link above)
+       return nx < bx && (Tx = Bx(xx, nx, bx - nx, cx, Tx)), Tx
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L572` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L109) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L572)

```diff
-       rr && (Rr = !0)
+       this.array = xx
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L574-L575` → after: `L111-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L111-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L111-L124) · [Before (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L574-L575)

```diff
- 
-     function Br() {
+     Tx.prototype.maxCompressedLength = function() {
+       var xx = this.array.length;
+       return 32 + xx + Math.floor(xx / 6)
+     }, Tx.prototype.compressToBuffer = function(xx) {
+       var Ex, Hx = this.array,
+         Kx = Hx.length,
+         rx = 0,
+         vx = 0;
+       for (vx = function(xx, Ex, Hx) {
+           do {
+             Ex[Hx] = 127 & xx, (xx >>>= 7) > 0 && (Ex[Hx] += 128), Hx += 1
+           } while (xx > 0);
+           return Hx
+         }(Kx, xx, vx); rx < Kx;) vx = cx(Hx, rx, Ex = Math.min(Kx - rx, 65536), xx, vx), rx += Ex;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L577` → after: `L126-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L126-L129) · [Before (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L577)

```diff
-     }
+     }, Ex.d = Tx
+   },
+   41018: (xx, Ex) => {
+     var Hx = [0, 255, 65535, 16777215, 4294967295];
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L579-L580` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L131-L133) · [Before (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L579-L580)

```diff
-     function Nr(rr) {
-       dr = rr
+     function Kx(xx, Ex, Hx, Kx, rx) {
+       var vx;
+       for (vx = 0; vx < rx; vx++) Hx[Kx + vx] = xx[Ex + vx]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L583-L584` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L136-L138) · [Before (L583-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L583-L584)

```diff
-     function Ur() {
-       return Vr > 0
+     function rx(xx, Ex, Hx, Kx) {
+       var rx;
+       for (rx = 0; rx < Kx; rx++) xx[Ex + rx] = xx[Ex - Hx + rx]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L588` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L142) · [Before (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L588)

```diff
-       return !(Vr + Zr.length > 0 && (dr || rr - gr < 1e3 / Math.min(Vr > 0 ? mr : 1 / 0, ...Zr.map((rr => rr.fps))) - xr)) && (gr = rr, !0)
+       this.array = xx, this.pos = 0
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L590-L593` → after: `L144-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L144-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L144-L148) · [Before (L590-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L590-L593)

```diff
- 
-     function Dr(rr) {
-       return Xr.push(rr), () => {
-         Xr = Xr.filter((Wr => Wr !== rr))
+     vx.prototype.readUncompressedLength = function() {
+       for (var xx, Ex, Hx = 0, Kx = 0; Kx < 32 && this.pos < this.array.length;) {
+         if (xx = this.array[this.pos], this.pos += 1, (Ex = 127 & xx) << Kx >>> Kx !== Ex) return -1;
+         if (Hx |= Ex << Kx, xx < 128) return Hx;
+         Kx += 7
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L595-L602` → after: `L150-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L150-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L150-L195) · [Before (L595-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L595-L602)

```diff
-     }
- 
-     function pr() {
-       if (0 === Xr.length) return;
-       const rr = Xr;
-       Xr = [];
-       for (const or of rr) try {
-         or()
+       return -1
+     }, vx.prototype.uncompressToBuffer = function(xx) {
+       for (var Ex, vx, Bx, ox, fx = this.array, cx = fx.length, Tx = this.pos, px = 0; Tx < fx.length;)
+         if (Ex = fx[Tx], Tx += 1, 0 === (3 & Ex)) {
+           if ((vx = 1 + (Ex >>> 2)) > 60) {
+             if (Tx + 3 >= cx) return !1;
+             Bx = vx - 60, vx = 1 + ((vx = fx[Tx] + (fx[Tx + 1] << 8) + (fx[Tx + 2] << 16) + (fx[Tx + 3] << 24)) & Hx[Bx]), Tx += Bx
+           }
+           if (Tx + vx > cx) return !1;
+           Kx(fx, Tx, xx, px, vx), Tx += vx, px += vx
+         } else {
+           switch (3 & Ex) {
+             case 1:
+               vx = 4 + (Ex >>> 2 & 7), ox = fx[Tx] + (Ex >>> 5 << 8), Tx += 1;
+               break;
+             case 2:
+ ... (30 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L604` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L197-L198) · [Before (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L604)

```diff
-         console.warn("[bloxd-previews] an after-draw callback threw", Wr)
+         if (!Kx) throw Error("Inline worker is not supported");
+         return new rx[Ex](Kx, Hx)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L608` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L202) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L608)

```diff
-   42093: (rr, Wr, or) => {
+   41181: (xx, Ex, Hx) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L614-L615` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L209) · [Before (L614-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L614-L615)

```diff
-       s: () => Kr,
-       u: () => Qr
+       s: () => Zx
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L617-L634` → after: `L211-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L211-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L211-L236) · [Before (L617-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L617-L634)

```diff
-     var mr = or(832),
-       xr = or(20),
-       Vr = or(25),
-       Zr = or(5294),
-       dr = or(1443),
-       Rr = or(37293),
-       gr = or(922),
-       Xr = or(103),
-       nr = or(826);
- 
-     function Sr() {
-       var rr;
-       const Wr = (0, Zr.C)(),
-         or = function(rr, Wr) {
-           return {
-             sampleCount: rr.antiAliasing ? 4 : 1,
- ... (2 more removed lines; see GitHub link above)
+     var Kx = Hx(41184);
+     const rx = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
+       vx = [-1, 1, 2, 3, 4, 5, 6, 8],
+       Bx = xx => {
+         if (!xx || xx.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
+         const Ex = new Kx.b(xx),
+           Hx = ox(Ex),
+           {
+             frequencyIndex: rx,
+             sampleRate: Bx
+           } = fx(Ex),
+           cx = Ex.readBits(4);
+         let Tx = null;
+         cx >= 1 && cx <= 7 && (Tx = vx[cx]);
+         let px = Hx,
+           hx = !1,
+ ... (10 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L636-L651` → after: `L238-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L238-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L238-L301) · [Before (L636-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L636-L651)

```diff
-         }(xr.d.get("clientEscMenuOptions"), Wr);
-       return or.sampleCount > 1 && (0, Rr.c)() && (or.sampleCount = 1), or.n = null !== (rr = (0, Rr.q)()) && void 0 !== rr ? rr : or.n, mr.h.includes((0, Xr.getSoftwareRenderer)()) && (or.sampleCount = 1, or.n = Math.max(or.n, (0, Zr.u)(nr.n.pixelScale, Wr))), or
-     }
-     let Er = null,
-       Br = null;
-     const Nr = new Set;
-     let Ur = null;
- 
-     function zr() {
-       for (const rr of Nr) rr()
-     }
- 
-     function Dr() {
-       if (null === Er) {
-         const rr = document.createElement("div");
-         rr.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", rr.setAttribute("aria-hidden", "true"), document.body.append(rr), Br = rr, Er = new Zr.d(rr, zr)
+         return null !== Tx && Tx > 1 && (hx = !1), {
+           objectType: Hx,
+           coreObjectType: px,
+           frequencyIndex: rx,
+           channelConfiguration: cx,
+           outputSampleRate: Px,
+           outputNumberOfChannels: hx && 1 === Tx ? 2 : Tx
+         }
+       },
+       ox = xx => {
+         const Ex = xx.readBits(5);
+         return 31 === Ex ? 32 + xx.readBits(6) : Ex
+       },
+       fx = xx => {
+         const Ex = xx.readBits(4);
+         return 15 === Ex ? {
+ ... (48 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L653-L661` → after: `L303-L2952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L303-L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L303-L2952) · [Before (L653-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L653-L661)

```diff
-       return Er
-     }
- 
-     function pr(rr) {
-       const Wr = (0, Zr.l)(),
-         [or, mr] = Dr().size(Wr);
-       return (0, Zr.h)(or, mr, Wr, rr.n)
-     }
- 
+   },
+   41184: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Kx
+     });
+     class Kx {
+       constructor(xx) {
+         this.bytes = xx, this.pos = 0
+       }
+       seekToByte(xx) {
+         this.pos = 8 * xx
+       }
+       readBit() {
+         const xx = Math.floor(this.pos / 8),
+           Ex = this.bytes[xx] ?? 0,
+           Hx = 7 - (7 & this.pos),
+ ... (2634 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L663-L668` → after: `L2954-L6089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R2954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L2954-L6089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L2954-L6089) · [Before (L663-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L663-L668)

```diff
-       var Wr, or, mr, xr;
-       const Vr = (0, Zr.l)(),
-         [Rr, gr] = Dr().size(Vr);
-       if (Rr <= 0 || gr <= 0) return null;
-       const Xr = (0, Zr.h)(Rr, gr, Vr, Sr().n);
-       return (0, Zr.g)(rr, Xr), rr.style.left = `${null!==(Wr=null===(or=Ur)||void 0===or?void 0:or.rect.left)&&void 0!==Wr?Wr:0}px`, rr.style.top = `${null!==(mr=null===(xr=Ur)||void 0===xr?void 0:xr.rect.top)&&void 0!==mr?mr:0}px`, (0, dr.jb)(rr.style, Ur), Xr
+       if (!xx) throw new Error("Assertion failed.")
+     }
+     Hx.d(Ex, {
+       $: () => yE,
+       $b: () => AE,
+       $c: () => ex,
+       Ab: () => gx,
+       B: () => bx,
+       Bb: () => hE,
+       Bc: () => Ux,
+       C: () => zx,
+       Db: () => ZE,
+       E: () => QE,
+       Eb: () => TE,
+       Ec: () => Gx,
+       Fb: () => KE,
+ ... (3120 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L670-L672` → after: `L6091-L7308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R6091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L6091-L7308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L6091-L7308) · [Before (L670-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L670-L672)

```diff
- 
-     function Lr(rr) {
-       Ur = rr, Dr(), (0, dr.$)(Br.style, rr, ""), zr()
+     const nH = new Uint32Array(256);
+     for (let kH = 0; kH < 256; kH++) {
+       let xx = kH << 24;
+       for (let Ex = 0; Ex < 8; Ex++) xx = 2147483648 & xx ? xx << 1 ^ 79764919 : xx << 1;
+       nH[kH] = xx >>> 0 & 4294967295
+     }
+     new Uint8Array([9, 240]), new Uint8Array([70, 1]);
+     const wH = new Uint32Array(256);
+     for (let kH = 0; kH < 256; kH++) {
+       let xx = kH << 24;
+       for (let Ex = 0; Ex < 8; Ex++) xx = 2147483648 & xx ? xx << 1 ^ 79764919 : xx << 1;
+       wH[kH] = xx >>> 0 & 4294967295
+     }
+     const DH = xx => {
+         let Ex = 4294967295;
+         for (let Hx = 0; Hx < xx.length; Hx++) {
+ ... (1202 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L674-L676` → after: `L7310-L7362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R7310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L7310-L7362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L7310-L7362) · [Before (L674-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L674-L676)

```diff
- 
-     function lr(rr, Wr) {
-       rr.style.imageRendering = (0, Zr.F)(Wr.pixelated)
+     const Zx = [],
+       jx = [];
+     let Yx = 0;
+     const Sx = (xx, Ex) => {
+       for (const Kx of jx)
+         if (Kx.canvas.width === xx && Kx.canvas.height === Ex) return Kx.age = Yx++, {
+           canvas: Kx.canvas,
+           context: Kx.context,
+           isNew: !1
+         };
+       let Hx;
+       if ("undefined" !== typeof OffscreenCanvas) Hx = new OffscreenCanvas(xx, Ex);
+       else {
+         if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideo … [truncated]
+         Hx = document.createElement("canvas"), Hx.width = xx, Hx.height = Ex
+       }
+ ... (37 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L678-L686` → after: `L7364-L7579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R7364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L7364-L7579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L7364-L7579) · [Before (L678-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L678-L686)

```diff
- 
-     function Qr(rr, Wr) {
-       const or = (0, Vr.m)("appManagerUpdated|clientEscMenuOptions", (() => {
-           lr(rr, Sr()), Wr()
-         })),
-         mr = (0, Rr.C)(Wr),
-         xr = (0, gr.r)(Wr);
-       return Dr(), Nr.add(Wr), () => {
-         or(), mr(), xr(), Nr.delete(Wr)
+     const Gx = xx => "undefined" !== typeof VideoFrame && xx instanceof VideoFrame,
+       ux = (xx, Ex, Hx) => {
+         const rx = Math.min(xx.left, Ex),
+           vx = Math.min(xx.top, Hx),
+           Bx = Math.min(xx.width, Ex - rx),
+           ox = Math.min(xx.height, Hx - vx);
+         return (0, Kx.K)(Bx >= 0), (0, Kx.K)(ox >= 0), {
+           left: rx,
+           top: vx,
+           width: Bx,
+           height: ox
+         }
+       },
+       ax = (xx, Ex) => {
+         if (!xx || "object" !== typeof xx) throw new TypeError(Ex + "crop, when provided, must be an object.");
+         if (!Number.isInteger(xx.left) || xx.left < 0) throw new TypeError(Ex + "crop.left must be a non-negative integer.");
+ ... (200 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L689-L696` → after: `L7582-L7588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R7582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L7582-L7588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L7582-L7588) · [Before (L689-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L689-L696)

```diff
-   },
-   42198: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => Vr
-     });
-     var mr = or(42200),
-       xr = or(42189);
-     const Vr = new class {
+     class Xx {
+       get microsecondTimestamp() {
+         return Math.trunc(Kx.u * this.timestamp)
+       }
+       get microsecondDuration() {
+         return Math.trunc(Kx.u * this.duration)
+       }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L698-L700` → after: `L7590-L7791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R7590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L7590-L7791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L7590-L7791) · [Before (L698-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L698-L700)

```diff
-         this.pack = rr, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, rr.onWanted((() => {
-           this.release()
-         }))
+         if (this._closed = !1, lx(xx)) {
+           if (null === xx.format) throw new TypeError("AudioData with null format is not supported.");
+           this._data = xx, this.format = xx.format, this.sampleRate = xx.sampleRate, this.numberOfFrames = xx.numberOfFrames, this.numberOfChannels = xx.numberOfChannels, this.timestamp = xx.timestamp / 1e6, this.duration = xx.numberOfFrames / xx.sampleRate
+         } else if (xx instanceof Fx) {
+           if (this._data = xx, xx._referenceCount++, this.format = xx.getFormat(), !Dx.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
+           if (this.sampleRate = xx.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
+           if (this.numberOfFrames = xx.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
+           if (this.numberOfChannels = xx.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
+           if (this.timestamp = xx.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
+           this.duration = this.numberOfFrames / this.sampleRate
+         } else {
+           if (!xx || "object" !== typeof xx) throw new TypeError("Invalid AudioDataInit: must be an object.");
+           if (!Dx.has(xx.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
+           if (!Number.isFinite(xx.sampleRate) || xx.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
+           if (!Number.isInteger(xx.numberOfChannels) || 0 === xx.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
+           if (!Number.isFinite(xx?.timestamp)) throw new TypeError("init.timestamp must be a number.");
+ ... (186 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L702-L707` → after: `L7793-L7794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R7793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L7793-L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L7793-L7794) · [Before (L702-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L702-L707)

```diff
-       setGame(rr) {
-         if (void 0 === rr && null !== this.hold) return void(this.endedWhileHeld = !0);
-         this.hold = null, this.endedWhileHeld = !1;
-         const Wr = this.inGame();
-         if (this.game = rr, this.update(), this.inGame() !== Wr)
-           for (const or of this.gameListeners) or()
+       close() {
+         this._closed || (cx?.unregister(this), this._data instanceof Fx ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : lx(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L709-L710` → after: `L7796-L7805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R7796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L7796-L7805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L7796-L7805) · [Before (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L709-L710)

```diff
-       inGame() {
-         return void 0 !== this.game
+       toAudioData() {
+         if (this._closed) throw new Error("AudioSample is closed.");
+         return this._data instanceof Fx ? this._createAudioDataFromData() : lx(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
+           format: this.format,
+           sampleRate: this.sampleRate,
+           numberOfFrames: this.numberOfFrames,
+           numberOfChannels: this.numberOfChannels,
+           timestamp: this.microsecondTimestamp,
+           data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
+         })
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L712-L714` → after: `L7807-L7841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R7807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L7807-L7841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L7807-L7841) · [Before (L712-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L712-L714)

```diff
-       onGameChange(rr) {
-         return this.gameListeners.add(rr), () => {
-           this.gameListeners.delete(rr)
+       _createAudioDataFromData() {
+         if (gx(this.format)) {
+           const xx = this.allocationSize({
+               planeIndex: 0,
+               format: this.format
+             }),
+             Ex = new ArrayBuffer(xx * this.numberOfChannels);
+           for (let Hx = 0; Hx < this.numberOfChannels; Hx++) this.copyTo(new Uint8Array(Ex, Hx * xx, xx), {
+             planeIndex: Hx,
+             format: this.format
+           });
+           return new AudioData({
+             format: this.format,
+             sampleRate: this.sampleRate,
+             numberOfFrames: this.numberOfFrames,
+             numberOfChannels: this.numberOfChannels,
+ ... (19 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L717-L720` → after: `L7844-L7887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R7844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L7844-L7887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L7844-L7887) · [Before (L717-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L717-L720)

```diff
-       unwantedLeave(rr) {
-         rr && void 0 !== this.game ? this.hold = {
-           game: this.game
-         } : this.release()
+       toAudioBuffer() {
+         if (this._closed) throw new Error("AudioSample is closed.");
+         const xx = new AudioBuffer({
+             numberOfChannels: this.numberOfChannels,
+             length: this.numberOfFrames,
+             sampleRate: this.sampleRate
+           }),
+           Ex = new Float32Array(this.allocationSize({
+             planeIndex: 0,
+             format: "f32-planar"
+           }) / 4);
+         for (let Hx = 0; Hx < this.numberOfChannels; Hx++) this.copyTo(Ex, {
+           planeIndex: Hx,
+           format: "f32-planar"
+         }), xx.copyToChannel(Ex, Hx);
+         return xx
+ ... (28 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L722-L723` → after: `L7889-L7912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R7889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L7889-L7912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L7889-L7912) · [Before (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L722-L723)

```diff
-       rejoinHold() {
-         return this.hold
+       static fromAudioBuffer(xx, Ex) {
+         if (!(xx instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
+         const Hx = xx.numberOfChannels,
+           Kx = xx.sampleRate,
+           rx = xx.length,
+           vx = Math.floor(24e4 / Hx);
+         let Bx = 0,
+           ox = rx;
+         const fx = [];
+         for (; ox > 0;) {
+           const rx = Math.min(vx, ox),
+             cx = new Float32Array(Hx * rx);
+           for (let Ex = 0; Ex < Hx; Ex++) xx.copyFromChannel(cx.subarray(Ex * rx, (Ex + 1) * rx), Ex, Bx);
+           const Tx = new Xx({
+             format: "f32-planar",
+             sampleRate: Kx,
+ ... (8 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L725-L726` → after: `L7914-L8068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R7914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L7914-L8068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L7914-L8068) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L725-L726)

```diff
-       releaseHold(rr) {
-         null !== rr && rr === this.hold && this.release()
+     }
+     const qx = xx => {
+         switch (xx) {
+           case "u8":
+           case "u8-planar":
+             return 1;
+           case "s16":
+           case "s16-planar":
+             return 2;
+           case "s32":
+           case "s32-planar":
+           case "f32":
+           case "f32-planar":
+             return 4;
+           default:
+             throw new Error("Unknown AudioSampleFormat")
+ ... (139 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L728-L731` → after: `L8070-L8083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R8070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L8070-L8083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L8070-L8083) · [Before (L728-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L728-L731)

```diff
-       release() {
-         if (null === this.hold) return;
-         const rr = this.endedWhileHeld;
-         this.hold = null, this.endedWhileHeld = !1, rr && this.setGame(void 0)
+   },
+   41205: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => Bx,
+       g: () => cx,
+       i: () => vx,
+       j: () => fx
+     });
+     const Kx = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
+       rx = /^WEBVTT(.|\n)*?\n{2}/,
+       vx = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
+     class Bx {
+       constructor(xx) {
+         this.preambleText = null, this.preambleEmitted = !1, this.options = xx
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L733-L734` → after: `L8085-L8117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R8085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L8085-L8117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L8085-L8117) · [Before (L733-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L733-L734)

```diff
-       setSettled(rr) {
-         this.settle = rr, this.update()
+       parse(xx) {
+         let Ex;
+         if (xx = xx.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), Kx.lastIndex = 0, !this.preambleText) {
+           if (!rx.test(xx)) throw new Error("WebVTT preamble incorrect.");
+           Ex = Kx.exec(xx);
+           const Hx = xx.slice(0, Ex?.index ?? xx.length).trimEnd();
+           if (!Hx) throw new Error("No WebVTT preamble provided.");
+           this.preambleText = Hx, Ex && (xx = xx.slice(Ex.index), Kx.lastIndex = 0)
+         }
+         for (; Ex = Kx.exec(xx);) {
+           const Hx = xx.slice(0, Ex.index),
+             rx = Ex[1],
+             vx = Ex.index + Ex[0].length,
+             Bx = xx.indexOf("\n", vx) + 1,
+             ox = xx.slice(vx, Bx).trim();
+           let cx = xx.indexOf("\n\n", vx); - 1 === cx && (cx = xx.length);
+ ... (17 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L736-L737` → after: `L8119-L8131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R8119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L8119-L8131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L8119-L8131) · [Before (L736-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L736-L737)

```diff
-       update() {
-         void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, mr.b)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
+     }
+     const ox = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
+       fx = xx => {
+         const Ex = ox.exec(xx);
+         if (!Ex) throw new Error("Expected match.");
+         return 36e5 * Number(Ex[1] || "0") + 6e4 * Number(Ex[2]) + 1e3 * Number(Ex[3]) + Number(Ex[4])
+       },
+       cx = xx => {
+         const Ex = Math.floor(xx / 36e5),
+           Hx = Math.floor(xx % 36e5 / 6e4),
+           Kx = Math.floor(xx % 6e4 / 1e3),
+           rx = xx % 1e3;
+         return Ex.toString().padStart(2, "0") + ":" + Hx.toString().padStart(2, "0") + ":" + Kx.toString().padStart(2, "0") + "." + rx.toString().padStart(3, "0")
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L741` → after: `L8134-L8135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R8134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L8134-L8135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L8134-L8135) · [Before (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L741)

```diff
-   42157: (rr, Wr, or) => {
+   41213: (xx, Ex, Hx) => {
+     var Kx;
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L744-L750` → after: `L8138-L8140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R8138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L8138-L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L8138-L8140) · [Before (L744-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L744-L750)

```diff
-       d: () => Kr,
-       h: () => Rr,
-       k: () => ar,
-       n: () => nr,
-       p: () => Fr,
-       t: () => Ar,
-       w: () => fr
+       f: () => Tx,
+       g: () => hx,
+       j: () => Bx
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L752-L773` → after: `L8142-L8147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R8142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L8142-L8147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L8142-L8147) · [Before (L752-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L752-L773)

```diff
-     var mr = or(3050);
-     const xr = 8388608,
-       Vr = 1e3,
-       Zr = 3e4;
-     class dr extends Error {
-       constructor(rr, Wr, or) {
-         super(`${"fetch"===rr?"fetching":"decoding"} ${Wr} failed`, or), this.stage = rr, this.source = Wr, this.name = "ShellImageError"
-       }
-     }
-     async function Rr(rr) {
-       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mr.G,
-         or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
-       return Sr(await gr(rr, Wr), "string" === typeof rr ? rr : null, or)
-     }
-     async function gr(rr, Wr) {
-       if ("string" !== typeof rr) return rr;
- ... (6 more removed lines; see GitHub link above)
+     var rx = Hx(41222),
+       vx = Hx(41168);
+     "undefined" !== typeof(Kx || (Kx = Hx.t(rx, 2))) && (Kx || (Kx = Hx.t(rx, 2)));
+     class Bx extends vx.m {
+       constructor() {
+         super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L775-L798` → after: `L8149-L8150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R8149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L8149-L8150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L8149-L8150) · [Before (L775-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L775-L798)

```diff
-     }
-     let Xr = null;
- 
-     function nr(rr) {
-       Xr = rr
-     }
-     async function Sr(rr, Wr, or) {
-       const mr = Xr,
-         xr = null === mr ? 0 : performance.now();
-       let Vr, Zr = 0;
-       try {
-         const Wr = new Blob([rr.slice()], {
-             type: "image/png"
-           }),
-           xr = createImageBitmap(Wr, {
-             premultiplyAlpha: "none",
- ... (8 more removed lines; see GitHub link above)
+       _setMonotonicity(xx) {
+         !1 !== this._monotonicity && (this._monotonicity = xx)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L800-L808` → after: `L8152-L8155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R8152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L8152-L8155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L8152-L8155) · [Before (L800-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L800-L808)

```diff
-       if (null !== mr) try {
-         mr({
-           url: Wr,
-           bytes: rr.byteLength,
-           width: Vr.width,
-           height: Vr.height,
-           startMs: xr,
-           returnedMs: Zr,
-           resolvedMs: performance.now()
+       _dispatchWrite(xx, Ex) {
+         this.onwrite?.(xx, Ex), this._emit("write", {
+           start: xx,
+           end: Ex
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L813-L828` → after: `L8158-L8160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R8158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L8158-L8160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L8158-L8160) · [Before (L813-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L813-L828)

```diff
-       return Vr
-     }
-     let Er = null;
-     const Br = new Map;
-     let Nr = 1;
-     const Ur = new Map,
-       zr = new Map,
-       Dr = new Map;
-     let pr = null;
- 
-     function Kr(rr) {
-       var Wr;
-       if (Er = rr, null !== rr) {
-         null === (Wr = rr.e_) || void 0 === Wr || Wr.call(rr, Qr);
-         for (const [Wr, or] of Br) Lr(rr, Wr, or);
-         Br.clear()
+       slice(xx) {
+         if (!Number.isInteger(xx) || xx < 0) throw new TypeError("offset must be a non-negative integer.");
+         return new px(this, xx)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L831-L866` → after: `L8163-L8188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R8163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L8163-L8188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L8163-L8188) · [Before (L831-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L831-L866)

```diff
- 
-     function Lr(rr, Wr, or) {
-       Ur.has(Wr) && void 0 !== rr.J_ ? rr.J_(Wr, or) : rr.v_(Wr, or)
-     }
- 
-     function lr(rr, Wr) {
-       Er ? Lr(Er, rr, Wr) : Br.set(rr, Wr)
-     }
- 
-     function Qr(rr) {
-       const Wr = Ur.get(rr);
-       void 0 === Wr || Wr.decoding || (Wr.decoding = !0, Sr(Wr.bytes, Wr.url, Wr.orientation).then((or => {
-         Wr.decoding = !1, Ur.get(rr) === Wr ? (Wr.failures = 0, lr(rr, or)) : or.close()
-       }), (or => {
-         Wr.decoding = !1, Wr.failures++, 1 === Wr.failures && console.warn(`shellImages: decoding image ${rr} again failed; trying again until it decodes`, or), setTimeout((() => {
-           Qr(rr)
- ... (20 more removed lines; see GitHub link above)
+     const ox = 65536,
+       fx = 2 ** 32;
+     class cx extends Bx {
+       constructor() {
+         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         if (super(), this.buffer = null, this._maxPos = 0, !xx || "object" !== typeof xx) throw new TypeError("BufferTarget options, when provided, must be an object.");
+         if (void 0 !== xx.onFinalize && "function" !== typeof xx.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
+         if (this._options = xx, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
+           this._buffer = new ArrayBuffer(ox, {
+             maxByteLength: fx
+           })
+         } catch {
+           this._buffer = new ArrayBuffer(ox), this._supportsResize = !1
+         } else this._buffer = new ArrayBuffer(ox);
+         this._bytes = new Uint8Array(this._buffer)
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L868-L910` → after: `L8190-L8202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R8190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L8190-L8202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L8190-L8202) · [Before (L868-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L868-L910)

```diff
-           return pr
-         }()) {
-         const mr = function(rr, Wr, or, mr) {
-           const xr = `${or} ${rr}`,
-             Vr = zr.get(xr);
-           if (void 0 === Vr) {
-             const Vr = {
-               key: xr,
-               holders: new Set([mr]),
-               loaded: Cr(rr, Wr, or, !0)
-             };
-             return zr.set(xr, Vr), Vr.loaded.then((rr => {
-               Dr.set(rr.id, Vr)
-             }), (() => {
-               zr.get(xr) === Vr && zr.delete(xr)
-             })), Vr.loaded
- ... (27 more removed lines; see GitHub link above)
+         }
+       }
+       _start() {}
+       _write(xx, Ex) {
+         this._ensureSize(Ex + xx.byteLength), this._bytes.set(xx, Ex), this._maxPos = Math.max(this._maxPos, Ex + xx.byteLength), this._dispatchWrite(Ex, Ex + xx.byteLength)
+       }
+       async _flush() {}
+       async _finalize() {
+         this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
+       }
+       async _close() {}
+       _getSlice(xx, Ex) {
+         return this._bytes.slice(xx, Ex)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L913-L916` → after: `L8205-L8214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R8205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L8205-L8214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L8205-L8214) · [Before (L913-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L913-L916)

```diff
- 
-     function Ar(rr, Wr) {
-       const or = Dr.get(Wr);
-       void 0 !== or && (!or.holders.delete(rr) || or.holders.size > 0) || wr(Wr)
+     class Tx extends Bx {
+       _start() {}
+       _write(xx, Ex) {
+         this._dispatchWrite(Ex, Ex + xx.byteLength)
+       }
+       async _flush() {}
+       async _finalize() {
+         this._emit("finalized")
+       }
+       async _close() {}
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L918-L921` → after: `L8216-L8233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R8216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L8216-L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L8216-L8233) · [Before (L918-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L918-L921)

```diff
- 
-     function fr(rr) {
-       const Wr = Dr.get(rr);
-       void 0 !== Wr && Wr.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${rr} is shared: releaseHeldImage releases it once its last holder does`) : wr(rr)
+     class px extends Bx {
+       constructor(xx, Ex) {
+         super(), this._baseTarget = xx, this._offset = Ex
+       }
+       _start() {}
+       _write(xx, Ex) {
+         this._baseTarget._write(xx, this._offset + Ex), this._dispatchWrite(Ex, Ex + xx.byteLength)
+       }
+       _flush() {
+         return this._baseTarget._flush()
+       }
+       async _finalize() {
+         this._emit("finalized")
+       }
+       async _close() {}
+       _setMonotonicity(xx) {
+ ... (2 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L923-L930` → after: `L8235-L8303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R8235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L8235-L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/275.js#L8235-L8303) · [Before (L923-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/275.js#L923-L930)

```diff
- 
-     function wr(rr) {
-       var Wr;
-       const or = Dr.get(rr);
-       void 0 !== or && (Dr.delete(rr), zr.get(or.key) === or && zr.delete(or.key)), Ur.delete(rr);
-       const mr = Br.get(rr);
-       if (mr) return mr.close(), void Br.delete(rr);
-       null === (Wr = Er) || void 0 === Wr || Wr.q_(rr)
+     class hx {
+       constructor(xx, Ex) {
+         if (this.rootPath = xx, this.getTarget = Ex, "string" !== typeof xx) throw new TypeError("rootPath must be a string.");
+         if ("function" !== typeof Ex) throw new TypeError("getTarget must be a function.")
+       }
+     }
+   },
+   41203: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => Kx
+     });
+     const Kx = "Mediabunny v1.61.3"
+   },
+   41209: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => rx
+ ... (53 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/276.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/276.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651)

#### 1. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/276.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/276.js#L4)

```diff
-   39599: (rr, Wr, or) => {
+   43653: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/276.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/276.js#L6)

```diff
-       rasterNametag: () => Zr
+       default: () => vx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L8-L55` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/276.js#L8-L9) · [Before (L8-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/276.js#L8-L55)

```diff
-     var mr = or(39603),
-       xr = or(39607),
-       Vr = or(39682);
-     async function Zr(rr) {
-       var Wr;
-       await Vr.m.load();
-       const or = {
-           name: rr.name,
-           info: null,
-           colour: null !== (Wr = rr.nameColour) && void 0 !== Wr ? Wr : "default",
-           ranks: rr.ranks,
-           effects: [],
-           health: null,
-           Cg: null,
-           hideNameSeed: null,
-           player: !rr.isYou && void 0 === rr.relation
- ... (32 more removed lines; see GitHub link above)
+     var Kx = Hx(39733),
+       rx = Hx.n(Kx);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L58-L62` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/276.js#L12) · [Before (L58-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/276.js#L58-L62)

```diff
-       return or(39699)
-     }
- 
-     function Vr(rr) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(rr)
+       return rx()('/*! For license information please see replayMoments.worker.7b4f77c1.worker.js.LICENSE.txt */\n(()=>{var xx={11:(xx,Ex,Hx)=>{var Kx=Hx(16),rx=Hx(27);xx.exports={Protocol:Kx.Service,assemble:Kx.assembleProtocol},rx.copyOwnProperties(Kx,xx.exports)},16:(xx,Ex,Hx) … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L70-L74` → after: `L15-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L15-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/276.js#L15-L37) · [Before (L70-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/276.js#L70-L74)

```diff
-   39691: (rr, Wr, or) => {
-     rr.exports = or.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
-   },
-   39699: (rr, Wr, or) => {
-     rr.exports = or.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   39733: xx => {
+     xx.exports = function(xx, Ex, Hx, Kx) {
+       var rx = self || window;
+       try {
+         try {
+           var vx;
+           try {
+             vx = new rx.Blob([xx])
+           } catch (cx) {
+             (vx = new(rx.BlobBuilder || rx.WebKitBlobBuilder || rx.MozBlobBuilder || rx.MSBlobBuilder)).append(xx), vx = vx.getBlob()
+           }
+           var Bx = rx.URL || rx.webkitURL,
+             ox = Bx.createObjectURL(vx),
+             fx = new rx[Ex](ox, Hx);
+           return Bx.revokeObjectURL(ox), fx
+         } catch (cx) {
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/277.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/277.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592)

#### 1. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L4)

```diff
-   42472: (rr, Wr, or) => {
+   64029: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L6-L8` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L6-L7) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L6-L8)

```diff
-       openMobLineupPreview: () => Hr,
-       openMobPreview: () => qr,
-       openPetPreview: () => ur
+       loadGlbAsset: () => QE,
+       loadGlbTree: () => bE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L10-L29` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L9-L11) · [Before (L10-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L10-L29)

```diff
-     var mr = or(41195),
-       xr = or(41502),
-       Vr = or(42477),
-       Zr = or(41782),
-       dr = or(41790),
-       Rr = or(41660),
-       gr = or(42484),
-       Xr = or(43342),
-       nr = or(43349),
-       Sr = or(40212),
-       Er = or(42486),
-       Br = or(42500),
-       Nr = or(42508),
-       Ur = or(42513),
-       zr = or(42648),
-       Dr = or(42527),
- ... (4 more removed lines; see GitHub link above)
+     var Kx = Hx(41574),
+       rx = Hx(799),
+       vx = Hx(1407);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L31-L62` → after: `L13-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L13-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L13-L41) · [Before (L31-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L31-L62)

```diff
-     function Qr(rr, Wr) {
-       const or = function(rr) {
-         return rr.flatMap((rr => {
-           var Wr;
-           let [or, mr] = rr;
-           const xr = void 0 === mr || null === (Wr = (0, Lr.m)(or, mr)) || void 0 === Wr ? void 0 : Wr.attachments;
-           return null !== xr && void 0 !== xr ? xr : []
-         }))
-       }(Wr).map((Wr => function(rr, Wr) {
-         const {
-           modelGlb: or,
-           texture: mr
-         } = Wr, xr = (0, zr.h)(Wr), Vr = `${(0,Dr.f)(or,mr)}|${xr.keepTransforms}`;
-         let Zr = lr.get(Vr);
-         return Zr || (Zr = (0, Kr.g)(rr, or, mr, xr).then(Kr.h, (rr => {
-           throw lr.delete(Vr), rr
- ... (16 more removed lines; see GitHub link above)
+     function Bx(xx) {
+       return (0, rx.isThroughDiscordProxy)() ? `https://${vx.b.discordDomain}/${xx.href}` : xx.href
+     }
+     const ox = {
+       scriptUrl: Bx(new Hx.U(Hx(64033))),
+       wasmBinaryUrl: Bx(new Hx.U(Hx(64040)))
+     };
+     var fx = Hx(3148),
+       cx = Hx(39733),
+       Tx = Hx.n(cx);
+ 
+     function px() {
+       return Tx()('(()=>{class xx extends Error{}function Ex(Ex,Hx){const Kx=Ex._malloc(Hx);if(0===Kx)throw new xx(`Draco: the decoder\'s heap refused ${Hx} bytes`);return Kx}function Hx(Hx,Kx,rx,vx){let Bx=null,ox=null,fx=null;try{Bx=new Hx.Decoder,ox=new Hx.DecoderBuffer,ox.Ini … [truncated]
+     }
+     var hx = Hx(113),
+       Px = Hx(6315),
+ ... (13 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L68-L87` → after: `L45-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L45-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L45-L72) · [Before (L68-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L68-L87)

```diff
-       if (null !== hr) return hr;
-       const rr = document.createElement("canvas");
-       rr.classList.add("MobPreviewCanvas");
-       const Wr = new mr.e(rr, !0, {
-         preserveDrawingBuffer: !0
-       });
-       Wr.K4 = (0, pr.f)().Yn.engine.K4;
-       const or = new xr.e(Wr);
-       or.clearColor = new Zr.f(0, 0, 0, 0), or.ambientColor = new Zr.d(1, 1, 1);
-       const gr = new Vr.b("XE", Math.PI / 2, Math.PI / 2, 1, dr.l.Zero(), or),
-         Xr = new Rr.c("light", new dr.l(-.1, 1, -.3), or);
-       return Xr.diffuse = new Zr.d(1, 1, 1), Xr.specular = new Zr.d(1, 1, 1), Xr.groundColor = new Zr.d(.5, .5, .5), or.onBeforeCameraRenderObservable.add((() => {
-         const rr = (0, pr.f)();
-         rr.sn && rr.Yn.o4.flushWithoutCulling()
-       })), hr = {
-         engine: Wr,
- ... (4 more removed lines; see GitHub link above)
+       if (!Sx) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
+       const {
+         scriptUrl: xx,
+         wasmBinaryUrl: Ex
+       } = Sx;
+       return dx ??= (0, fx.F)(Ex), dx.catch((() => {
+         dx = null
+       })), Rx.workersStarted++, Promise.all([dx, (0, Zx.k)()]).then((Ex => {
+         let [Hx] = Ex;
+         return new Promise(((Ex, Kx) => {
+           const rx = new px;
+           rx.onerror = xx => {
+             rx.onmessage = null, rx.onerror = null, rx.terminate(), Kx(new Error("Draco: the decode worker failed to start" + (xx.message ? `: ${xx.message}` : " (its script did not load)")))
+           }, rx.onmessage = xx => {
+             let {
+               data: Hx
+ ... (12 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L91-L93` → after: `L76-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L76-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L76-L117) · [Before (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L91-L93)

```diff
-       return cr[rr] ??= (0, Ur.l)(rr, Gr().xx, !0).catch((Wr => {
-         throw delete cr[rr], Wr
-       })), cr[rr]
+       const Ex = Gx.indexOf(xx); - 1 !== Ex && Gx.splice(Ex, 1);
+       const Hx = ux.shift();
+       Hx && nx(Hx)
+     }
+ 
+     function Qx(xx, Ex) {
+       xx.busy = !0, xx.releaseTimer && (clearTimeout(xx.releaseTimer), xx.releaseTimer = null);
+       xx.worker.then((Hx => {
+         const Kx = ax++;
+         Hx.onmessage = rx => {
+           let {
+             data: vx
+           } = rx;
+           if (("decoded" === vx.id || "decodeError" === vx.id) && vx.seq === Kx) {
+             if (Hx.onmessage = null, Hx.onerror = null, "decoded" === vx.id) return Rx.decodes++, Ex.resolve({
+               indices: vx.indices,
+ ... (26 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L97-L100` → after: `L121-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L121-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L121-L148) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L97-L100)

```diff
-       let Wr = br.get(rr);
-       return Wr || (Wr = Ar.n[rr].loadModel(Gr().xx, !1).then((rr => (rr.YF(!1), rr)), (Wr => {
-         throw br.delete(rr), Wr
-       })), br.set(rr, Wr)), Wr
+       const Ex = Gx.find((xx => !xx.busy));
+       if (Ex) Qx(Ex, xx);
+       else {
+         if (tx ??= (0, Px.f)() ? 1 : function(xx, Ex) {
+             const Hx = xx ? Math.max(1, Math.min(Math.floor(.5 * xx), 4)) : 1;
+             return Ex ? Math.min(Hx, jx) : Hx
+           }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, hx.isMobile)()), Gx.length < tx) {
+           const Ex = {
+             worker: Ax(),
+             busy: !0,
+             releaseTimer: null
+           };
+           return Gx.push(Ex), Rx.mostWorkers = Math.max(Rx.mostWorkers, Gx.length), void Qx(Ex, xx)
+         }
+         ux.push(xx)
+       }
+ ... (12 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L104-L115` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L163-L164) · [Before (L104-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L104-L115)

```diff
-       var Wr, or, mr;
-       let {
-         mobType: xr,
-         variation: Vr,
-         animation: Zr
-       } = rr, Rr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, zr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Lr = arguments.length > 3 ? arguments[3] : void 0;
-       const lr = null !== (Wr = null === Rr || void 0 === Rr ? void 0 : Rr.size) && void 0 !== Wr ? Wr : 1,
-         Or = null !== (or = null === Rr || void 0 === Rr ? void 0 : Rr.cosmetics) && void 0 !== or ? or : [],
-         kr = null !== (mr = null === Rr || void 0 === Rr ? void 0 : Rr.eC) && void 0 !== mr ? mr : null;
-       let hr = !1,
-         cr = null,
-         br = null;
+       const Ex = (0, qx.h)(xx.byteLength);
+       if (Ex) throw new Xx.m(Ex);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L117-L141` → after: `L166-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L166-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L166-L175) · [Before (L117-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L117-L141)

```diff
-         engine: Ir,
-         xx: vr
-       } = Gr(), Mr = vr.onBeforeRenderObservable.add((() => {
-         var rr;
-         null === (rr = br) || void 0 === rr || rr.render(Ir.getDeltaTime())
-       })), Jr = null === kr ? null : er(kr).catch((rr => (console.error(`Mob preview: could not load ${kr}`, rr), null)));
-       return Promise.all([tr(xr), Jr, Qr(Gr().xx, Or)]).then((rr => {
-         var Wr, or, mr, Qr;
-         let [tr, er, Ir] = rr;
-         if (hr) return;
-         const vr = (0, pr.f)().Yn.o4,
-           {
-             hitBoxDimensions: Mr
-           } = (0, Xr.d)(xr),
-           Jr = Fr.b / Math.max(Mr.height, Mr.width);
-         if (cr = (0, Ur.e)(xr, Jr * lr, !0, !0), vr.setPosition(cr, zr, -Mr.height * Jr / 2 + (null !== (Wr = null === Rr || void 0 === Rr ? void 0 : Rr.lift) && void 0 !== Wr ? Wr : 0) * Fr.c, 0), vr.setRotationEulerY(cr, wr), tr.meshApi instanceof Cr.d && Or.length > 0) {
- ... (9 more removed lines; see GitHub link above)
+         json: Hx,
+         bin: Kx
+       } = (0, Xx.v)(xx), rx = (0, qx.g)(Hx, Kx);
+       if (rx) throw new Xx.m(rx);
+       try {
+         return function(xx, Ex) {
+           var Hx, Kx, rx, vx, Bx, ox, fx, cx, Tx, px, hx, Px, Zx, jx, Yx;
+           const Sx = new Map,
+             dx = Hx => {
+               let Kx = Sx.get(Hx);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L143-L144` → after: `L177-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L177-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L177-L184) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L143-L144)

```diff
-                 console.error(`Mob preview: attachment node ${Vr.modelNode} not found in ${Vr.modelGlb}`);
-                 continue
+                 var rx;
+                 const vx = xx.bufferViews[Hx],
+                   Bx = null !== (rx = vx.byteOffset) && void 0 !== rx ? rx : 0;
+                 Kx = {
+                   index: Hx,
+                   bytes: Ex.subarray(Bx, Bx + vx.byteLength),
+                   byteStride: vx.byteStride
+                 }, Sx.set(Hx, Kx)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L146-L149` → after: `L186-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L186-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L186-L191) · [Before (L146-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L146-L149)

```diff
-               let dr = null;
-               try {
-                 dr = (0, Dr.d)(rr, `${rr.name}Worn`), (0, Kr.l)(dr, Vr, or, Wr)
-               } catch (xr) {
+               return Kx
+             },
+             Gx = new Map,
+             ux = Ex => {
+               let Hx = Gx.get(Ex);
+               if (!Hx) {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L151` → after: `L193-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L193-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L193-L205) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L151)

```diff
-                 console.error(`Mob preview: could not wear ${Vr.modelNode} of ${Vr.modelGlb}`, xr), null === (mr = dr) || void 0 === mr || mr.dispose()
+                 const rx = xx.accessors[Ex];
+                 Hx = {
+                   index: Ex,
+                   count: rx.count,
+                   type: rx.type,
+                   numComponents: Xx.o[rx.type],
+                   componentType: rx.componentType,
+                   normalized: null !== (Kx = rx.normalized) && void 0 !== Kx && Kx,
+                   byteOffset: rx.byteOffset,
+                   bufferView: void 0 === rx.bufferView ? null : dx(rx.bufferView),
+                   min: rx.min,
+                   max: rx.max
+                 }, Gx.set(Ex, Hx)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L153-L173` → after: `L207-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L207-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L207-L359) · [Before (L153-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L153-L173)

```diff
-             }
-           }(Ir, cr)
-         } else tr.meshApi.updateVariation(cr, xr, null !== Vr && void 0 !== Vr ? Vr : "default");
-         null !== kr && null !== er && function(rr, Wr, or, mr) {
-           var xr;
-           const Vr = Ar.n[rr],
-             Zr = (0, Br.h)();
-           (0, Br.d)(Vr, null === (xr = (0, ar.c)(or).meshMetadata.heldItemPositionParams) || void 0 === xr ? void 0 : xr.itemOffset, Zr);
-           const Rr = fr.e * Zr.un.y,
-             Xr = Zr.usesQuaternion ? Zr.quaternion : dr.f.FromEulerVector(Zr.rotation),
-             nr = new gr.b(`${Wr.name}Hand`, Gr().xx);
-           nr.position.f4((0, Nr.d)(Zr.position, Xr, Rr, Vr.heldModelOffsetY())), nr.rotationQuaternion = Xr, nr.un.set(Zr.un.x, Rr, Zr.un.z), Wr.clone(`${Wr.name}Held`, nr).YF(!0);
-           const Sr = (0, pr.f)().Yn.o4;
-           Sr.attachTransformNode(nr, mr, Sr.getNamedNode(mr, "ArmRightMesh"))
-         }(kr, er, xr, cr), vr.set(cr, "aOpacity", 1);
-         const qr = null !== (or = (0, ar.c)(xr).meshMetadata.lifeformTypeForModelOverride) && void 0 !== or ? or : xr;
- ... (5 more removed lines; see GitHub link above)
+               return Hx
+             },
+             ax = null !== (Hx = null === (Kx = xx.extensionsUsed) || void 0 === Kx ? void 0 : Kx.includes("KHR_draco_mesh_compression")) && void 0 !== Hx && Hx,
+             Rx = (null !== (rx = xx.meshes) && void 0 !== rx ? rx : []).map(((Ex, Hx) => {
+               const Kx = Ex.primitives.map(((Ex, Hx) => {
+                 var Kx, rx, vx;
+                 const Bx = ax ? null === (Kx = Ex.extensions) || void 0 === Kx ? void 0 : Kx.KHR_draco_mesh_compression : void 0;
+                 let ox = null;
+                 const fx = [];
+                 if (Bx) {
+                   const Hx = {
+                     vertices: xx.accessors[Ex.attributes.POSITION].count,
+                     indices: void 0 === Ex.indices ? 0 : xx.accessors[Ex.indices].count,
+                     components: {}
+                   };
+                   ox = {
+ ... (137 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L178-L203` → after: `L372-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L372-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L372-L512) · [Before (L178-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L178-L203)

```diff
-       let {
-         mobType: Wr,
-         variation: or,
-         metaInfo: mr,
-         tamed: xr
-       } = rr, Vr = !1, Zr = null, dr = 0;
-       const Rr = (0, pr.f)(),
-         gr = Rr.Yn.o4,
-         Xr = rr => {
-           dr += kr * (rr / 1e3) % (2 * Math.PI), gr.setRotationEulerY(Zr, dr)
-         };
-       return tr(Wr).then((rr => {
-         if (Vr) return;
-         Zr = (0, Ur.e)(Wr, Or, !0, !0), gr.setPosition(Zr, 0, -Or, 0), rr.meshApi.updateVariation(Zr, Wr, or);
-         const dr = {
-           wool: "Sheared" !== mr,
- ... (10 more removed lines; see GitHub link above)
+       const Ex = xx.bufferView,
+         Hx = 5125 === xx.componentType ? Uint32Array : Uint16Array,
+         Kx = Ex.bytes.buffer,
+         rx = Ex.bytes.byteOffset + (xx.byteOffset || 0);
+       return rx % Hx.BYTES_PER_ELEMENT !== 0 ? new Hx(Kx.slice(rx, rx + xx.count * Hx.BYTES_PER_ELEMENT), 0) : new Hx(Kx, rx, xx.count)
+     }
+ 
+     function kx(xx, Ex) {
+       if (xx.min && xx.max) return [new Float64Array(xx.min), new Float64Array(xx.max)];
+       const Hx = Ex.find((xx => {
+           let {
+             kind: Ex
+           } = xx;
+           return "position" === Ex
+         })),
+         Kx = Hx ? (0, Fx.g)(Hx, xx.count) : new Float32Array(0);
+ ... (125 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L207-L217` → after: `L526-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L526-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L526-L552) · [Before (L207-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L207-L217)

```diff
-       constructor(rr, Wr) {
-         let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .8;
-         this.place = Wr, this.remove = null;
-         const {
-           engine: mr,
-           xx: xr,
-           canvas: Vr,
-           camera: Zr
-         } = Gr();
-         rr.appendChild(Vr), Zr.fov = or, Zr.radius = Fr.c / (2 * Math.tan(or / 2)), mr.resize(), mr.runRenderLoop((() => {
-           xr.render()
+       constructor(xx, Ex, Hx, Kx) {
+         this.model = xx, this.decode = Ex, this.fileInfo = Hx, this.uniqueRootUrl = Kx, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
+         const rx = new Set,
+           vx = (Ex, Hx) => {
+             const Kx = xx.nodes[Ex];
+             if (this.parents.has(Kx)) throw new Xx.j(`/nodes/${Ex}: Invalid recursive node hierarchy`);
+             this.parents.set(Kx, Hx);
+             const Bx = null === Kx.mesh ? [] : xx.meshes[Kx.mesh].primitives,
+               ox = Bx.map((xx => {
+                 const Ex = Bx.length > 1;
+                 return {
+                   name: Ex ? `${Ox(Kx)}_primitive${xx.index}` : Ox(Kx),
+                   node: Kx,
+                   primitive: xx,
+                   part: Ex,
+                   geometry: null
+ ... (11 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L220` → after: `L555-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L555-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L555-L565) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L220)

```diff
-       show(rr) {
+       decodeGeometries() {
+         const xx = new Map;
+         return Promise.all(this.primitives.map((async Ex => {
+           const {
+             primitive: Hx
+           } = Ex, Kx = Hx.draco;
+           let rx = Kx ? xx.get(Kx.bufferView.index) : Promise.resolve(Mx(Hx));
+           rx || (rx = Ix(Hx, this.decode).then((xx => ex(Hx, xx))), xx.set(Kx.bufferView.index, rx)), Ex.geometry = await rx
+         })))
+       }
+       parentOf(xx) {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L222` → after: `L567-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L567-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L567-L580) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L222)

```diff
-         null === (Wr = this.remove) || void 0 === Wr || Wr.call(this), this.remove = this.place(rr)
+         return null !== (Ex = this.parents.get(xx)) && void 0 !== Ex ? Ex : null
+       }
+       meshesUnder(xx) {
+         const Ex = this.model.nodes.filter((xx => this.uses.has(xx)));
+         for (const Kx of Ex) {
+           const Ex = this.uses.get(Kx),
+             Hx = Ex.find((Ex => Ex.name === xx));
+           if (Hx) return 1 === Ex.length ? this.subtree(Kx) : this.own.get(Kx).includes(Hx) ? [Hx] : []
+         }
+         const Hx = Ex.find((Ex => 1 !== this.uses.get(Ex).length && Ox(Ex) === xx));
+         return Hx ? this.subtree(Hx) : null
+       }
+       subtree(xx) {
+         return [...this.own.get(xx), ...xx.children.flatMap((xx => this.subtree(this.model.nodes[xx])))]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L224` → after: `L582-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L582-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L582-L590) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L224)

```diff
-       resize(rr, Wr) {
+       worldMatrix(xx, Ex, Hx) {
+         let Kx = HE(EE(Ex ? Wx : {}), null);
+         const rx = [];
+         for (let Bx = xx.part ? xx.node : this.parentOf(xx.node); Bx; Bx = this.parentOf(Bx)) rx.unshift(Bx);
+         for (const Bx of rx) Kx = HE(EE(Bx), Kx);
+         const vx = EE(xx.part ? {} : xx.node);
+         return void 0 !== Hx && vx.scale.fill(Hx), HE(vx, Kx)
+       }
+       floats(xx) {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L226-L229` → after: `L592-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L592-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L592-L603) · [Before (L226-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L226-L229)

```diff
-           engine: or,
-           canvas: mr
-         } = Gr();
-         mr.width = rr, mr.height = Wr, or.resize()
+           vertexAttributes: Ex,
+           vertexCount: Hx
+         } = xx.geometry;
+         return new Map(Ex.map((xx => [xx.kind, (0, Fx.g)(xx, Hx)])))
+       }
+       imageUrl(xx) {
+         return function(xx, Ex, Hx) {
+           let {
+             name: Kx
+           } = Ex;
+           return `data:${xx}${Kx}#image${Hx}`
+         }(this.uniqueRootUrl, this.fileInfo, xx)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L231` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L605) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L231)

```diff
-       close() {
+       textureDesc(xx, Ex) {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L233` → after: `L607-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L607-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L607-L651) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L233)

```diff
-         Gr().engine.stopRenderLoop(), null === (rr = this.remove) || void 0 === rr || rr.call(this), this.remove = null
+         let {
+           texture: Kx,
+           transform: rx
+         } = xx;
+         const {
+           sampler: vx,
+           image: Bx
+         } = this.model.textures[Kx], {
+           bufferView: ox,
+           mimeType: fx,
+           name: cx
+         } = this.model.images[Bx], Tx = rx && {
+           ...rx.offset ? {
+             uOffset: rx.offset[0],
+             vOffset: rx.offset[1]
+           } : {},
+ ... (29 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L236-L259` → after: `L654-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L654-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L654-L676) · [Before (L236-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L236-L259)

```diff
-     class Jr {
-       constructor(rr) {
-         this.preview = void 0, this.view = {
-           figures: [],
-           shown: []
-         }, this.aspect = 1, this.placed = [], this.drawnView = null, this.preview = new Mr(rr, (() => () => {}), .3)
-       }
-       show(rr) {
-         rr.figures !== this.view.figures && this.preload(rr.figures), this.view = rr, this.place()
-       }
-       resize(rr, Wr) {
-         this.preview.resize(rr, Wr), this.aspect = rr / Wr, this.place()
-       }
-       close() {
-         this.preview.close();
-         for (const rr of this.placed) null === rr || void 0 === rr || rr.remove();
- ... (8 more removed lines; see GitHub link above)
+     async function rE(xx, Ex, Hx, Kx, rx, vx) {
+       let Bx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
+       const ox = function(xx, Ex, Hx) {
+           return "string" !== typeof Ex ? {
+             url: "",
+             rootUrl: xx,
+             name: Hx()
+           } : Ex ? Ex.startsWith("data:") ? {
+             url: Ex,
+             rootUrl: xx,
+             name: ""
+           } : xx ? {
+             url: xx + Ex,
+             rootUrl: xx,
+             name: Ex
+           } : {
+ ... (7 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L261` → after: `L678-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L678-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L678-L694) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L261)

```diff
-           of rr) null !== or && er(or).catch(Wr), Qr(Gr().xx, mr).catch(Wr)
+         }(Hx, xx, rx),
+         fx = {};
+       Ex.addPendingData(fx);
+       try {
+         const Hx = Vx(await async function(xx, Ex) {
+             return "string" !== typeof Ex ? Ex : xx.url.startsWith("data:") ? (0, Xx.q)(xx.url) : await (0, Xx.s)(xx.url)
+           }(ox, xx)),
+           fx = new KE(Hx, Kx, ox, function(xx, Ex) {
+             let {
+               rootUrl: Hx,
+               name: Kx
+             } = xx;
+             return !Hx.startsWith("file:") && Kx ? Hx : `${Hx}${Ex()}/`
+           }(ox, rx));
+         return await vx(fx), Ex.importedMeshesFiles && (Ex.loadingPluginName = "pU", Bx && Ex.importedMeshesFiles.push(ox.url)), fx
+       } finally {
+ ... (1 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L263-L292` → after: `L696-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L696-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L696-L715) · [Before (L263-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L263-L292)

```diff
-       place() {
-         const {
-           figures: rr,
-           shown: Wr
-         } = this.view, or = rr.map(((or, mr) => {
-           var xr;
-           const Vr = null !== (xr = this.placed[mr]) && void 0 !== xr ? xr : null;
-           if (!Wr[mr]) return null === Vr || void 0 === Vr || Vr.remove(), null;
-           const Zr = (dr = (mr + .5) / rr.length, Rr = this.aspect, (.5 - dr) * Fr.c * Rr);
-           var dr, Rr;
-           if (null !== Vr && Vr.figure === or && Vr.x === Zr) return Vr;
-           null === Vr || void 0 === Vr || Vr.remove();
-           const gr = {
-             figure: or,
-             x: Zr,
-             placed: !1,
- ... (14 more removed lines; see GitHub link above)
+     }
+     var vE = Hx(42952),
+       BE = Hx(42866),
+       oE = Hx(43208);
+ 
+     function fE(xx) {
+       if (null === xx || void 0 === xx || !xx.min || !xx.max) return null;
+       const [Ex, Hx, Kx] = xx.min, [rx, vx, Bx] = xx.max, {
+         BoundingInfo: ox,
+         bD: fx
+       } = (0, vE.c)();
+       return new ox(new fx(Ex, Hx, Kx), new fx(rx, vx, Bx))
+     }
+ 
+     function cE(xx) {
+       (0, BE.e)(xx) || (xx.geometry && xx.geometry.useBoundingInfoFromGeometry ? xx._updateBoundingInfo() : xx.refreshBoundingInfo(!0, !0))
+ ... (4 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L294` → after: `L717-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L717-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L717-L725) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L294)

```diff
-       checkDrawn() {
+       viewBytes(xx) {
+         let Ex = this.viewData.get(xx.index);
+         return Ex || (Ex = this.bufferData.then((() => xx.bytes)), this.viewData.set(xx.index, Ex)), Ex
+       }
+       viewBuffer(xx) {
+         let Ex = this.viewBuffers.get(xx.index);
+         return Ex || (Ex = this.viewBytes(xx).then((xx => new((0, vE.c)().Rp)(this.xx.bS(), xx, !1))), this.viewBuffers.set(xx.index, Ex)), Ex
+       }
+       vertexBuffer(xx, Ex) {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L296-L301` → after: `L727-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L727-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L727-L794) · [Before (L296-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L296-L301)

```diff
-           view: rr
-         } = this;
-         this.placed.every(((Wr, or) => !rr.shown[or] || !0 === (null === Wr || void 0 === Wr ? void 0 : Wr.placed))) && this.drawnView !== rr && (this.drawnView = rr, Gr().xx.onAfterRenderObservable.addOnce((() => {
-           var Wr;
-           this.view === rr && this.drawnView === rr && (null === (Wr = rr.onDrawn) || void 0 === Wr || Wr.call(rr))
-         })))
+           kind: Hx,
+           data: Kx
+         } = Ex, rx = `${xx.index}:${Hx}`;
+         let vx = this.vertexBuffers.get(rx);
+         if (!vx) {
+           const Bx = xx.bufferView;
+           vx = Bx ? this.viewBuffer(Bx).then((xx => this.layoutVertexBuffer(xx, Ex))) : Promise.resolve(Kx).then((xx => new((0, vE.c)().VertexBuffer)(this.xx.bS(), xx, Hx, !1))), this.vertexBuffers.set(rx, vx)
+         }
+         return vx
+       }
+       layoutVertexBuffer(xx, Ex) {
+         let {
+           kind: Hx,
+           offset: Kx,
+           stride: rx,
+           components: vx,
+ ... (52 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L305-L306` → after: `L805-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L805-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L805-L809) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L305-L306)

```diff
-     function qr(rr) {
-       return new Mr(rr, Ir)
+     function GE(xx, Ex) {
+       xx.metadata = xx.metadata || {};
+       const Hx = xx._internalMetadata = xx._internalMetadata || {},
+         Kx = Hx.pU = Hx.pU || {};
+       (Kx.pointers = Kx.pointers || []).push(Ex)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L309-L310` → after: `L812-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L812-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L812-L816) · [Before (L309-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L309-L310)

```diff
-     function Hr(rr) {
-       return new Jr(rr)
+     function uE(xx, Ex) {
+       if (Ex && Object.keys(Ex).length > 0) {
+         const Hx = xx.metadata = xx.metadata || {};
+         (Hx.pU = Hx.pU || {}).extras = Ex
+       }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L313-L314` → after: `L819-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L819-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L819-L820) · [Before (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L313-L314)

```diff
-     function ur(rr) {
-       return new Mr(rr, vr)
+     function aE(xx, Ex) {
+       Ex.position = xx.translation ? PE.l.FromArray(xx.translation) : PE.l.Zero(), Ex.rotationQuaternion = xx.rotation ? PE.e.FromArray(xx.rotation) : PE.e.Identity(), Ex.mp = xx.scale ? PE.l.FromArray(xx.scale) : PE.l.One()
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L316-L324` → after: `L822-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L822-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L822-L856) · [Before (L316-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L316-L324)

```diff
-   },
-   39720: (rr, Wr, or) => {
-     function mr(rr) {
-       let Wr = Vr[rr];
-       const or = rr.split(" ");
-       if (or.splice(or.length - 2, 2), or.length > 0) {
-         const rr = or.join(" "),
-           mr = xr[rr];
-         mr && (Wr = mr)
+     class RE {
+       constructor(xx, Ex) {
+         if (this.xx = xx, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, Ex) {
+           const Ex = xx.bS(),
+             Hx = xx.h_.add((() => {
+               this.dispose()
+             })),
+             Kx = Ex.uHx.add((() => {
+               for (const xx of [...this.geometries, ...this.meshes, ...this.textures]) xx._rebuild()
+             }));
+           this.release = () => {
+             xx.h_.remove(Hx), Ex.uHx.remove(Kx)
+           }
+         }
+       }
+       getNodes() {
+ ... (19 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L328-L355` → after: `L859-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L859-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/277.js#L859-L947) · [Before (L328-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/277.js#L328-L355)

```diff
-     or.d(Wr, {
-       d: () => Vr,
-       f: () => mr
-     });
-     const xr = {
-         Black: [29, 29, 33],
-         Red: [176, 46, 38],
-         Green: [94, 124, 22],
-         Brown: [131, 84, 50],
-         Blue: [60, 68, 170],
-         Purple: [137, 50, 184],
-         Cyan: [22, 156, 156],
-         "Light Gray": [157, 157, 151],
-         Gray: [71, 79, 82],
-         Pink: [243, 139, 170],
-         Lime: [128, 199, 31],
- ... (12 more removed lines; see GitHub link above)
+     class tE {
+       constructor(xx, Ex, Hx, Kx, rx, vx, Bx) {
+         this.asset = xx, this.xx = Ex, this.tree = Hx, this.geometryData = rx, this.materials = vx, this.lite = Bx, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = Kx ? Hx : null
+       }
+       create(xx) {
+         if (this.lite) return xx();
+         const Ex = this.xx;
+         Ex._blockEntityCollection = !!this.container;
+         try {
+           const Ex = xx();
+           return this.container && (Ex._parentContainer = this.container), Ex
+         } finally {
+           Ex._blockEntityCollection = !1
+         }
+       }
+       node(xx, Ex) {
+ ... (73 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/278.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/278.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/278.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/278.js#L4-L7)

```diff
-   41982: (rr, Wr, or) => {
-     or.d(Wr, {
-       d: () => mr,
-       h: () => xr
+   64043: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       default: () => vx
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L9-L232` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/278.js#L8-L9) · [Before (L9-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/278.js#L9-L232)

```diff
-     const mr = "The world isn't loaded, so no blocks can be seen.",
-       xr = "The world isn't loaded, so nothing in it can be seen."
-   },
-   42003: (rr, Wr, or) => {
-     function mr(rr) {
-       return !(!rr.lobbyLeaderboardInfo && !rr.lobbyManage)
-     }
-     or.d(Wr, {
-       b: () => mr
-     })
-   },
-   41932: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => Nr,
-       g: () => pr,
-       i: () => Dr,
- ... (208 more removed lines; see GitHub link above)
+     var Kx = Hx(39733),
+       rx = Hx.n(Kx);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L235-L252` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/278.js#L12) · [Before (L235-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/278.js#L235-L252)

```diff
-       var rr, Wr;
-       return null !== (rr = null === (Wr = (0, mr.i)()) || void 0 === Wr ? void 0 : Wr.itemBridgeSources) && void 0 !== rr ? rr : Vr.e
-     }
- 
-     function dr(rr) {
-       return {
-         current: () => Zr().states[rr].current(),
-         watch: Wr => (0, xr.k)((or => {
-           const mr = or.itemBridgeSources.states[rr];
-           return Wr(mr.current()), mr.watch(Wr)
-         }))
-       }
-     }
- 
-     function Rr(rr) {
-       return {
- ... (2 more removed lines; see GitHub link above)
+       return rx()('/*! For license information please see bvbs3a.procGen.worker.f3ffd7d5.worker.js.LICENSE.txt */\n(()=>{var xx={60:xx=>{const Ex="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,Hx=()=>Ex.now(),Kx=xx=>xx===1/0||(xx= … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L536-L703` → after: `L15-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/278.js#L15-L19) · [Before (L536-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/278.js#L536-L703)

```diff
-   41918: (rr, Wr, or) => {
-     or.d(Wr, {
-       d: () => ar,
-       e: () => Fr,
-       g: () => Cr,
-       h: () => Qr,
-       k: () => Lr
-     });
-     var mr = or(41991),
-       xr = or(400),
-       Vr = or(2347),
-       Zr = or(2358),
-       dr = or(5636),
-       Rr = or(40608),
-       gr = or(1587),
-       Xr = or(39879),
- ... (152 more removed lines; see GitHub link above)
+   39733: xx => {
+     xx.exports = function(xx, Ex, Hx, Kx) {
+       var rx = self || window;
+       try {
+         try {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L705-L712` → after: `L21-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L21-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/278.js#L21-L31) · [Before (L705-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/278.js#L705-L712)

```diff
-           let {
-             pos: or,
-             tR: mr
-           } = rr;
-           null === (Wr = (0, Xr.i)()) || void 0 === Wr || Wr.send(Er.d.OpenIronChest, (0, Er.C)({
-             OW: or,
-             tR: mr
-           }))
+           try {
+             vx = new rx.Blob([xx])
+           } catch (cx) {
+             (vx = new(rx.BlobBuilder || rx.WebKitBlobBuilder || rx.MozBlobBuilder || rx.MSBlobBuilder)).append(xx), vx = vx.getBlob()
+           }
+           var Bx = rx.URL || rx.webkitURL,
+             ox = Bx.createObjectURL(vx),
+             fx = new rx[Ex](ox, Hx);
+           return Bx.revokeObjectURL(ox), fx
+         } catch (cx) {
+           return new rx[Ex]("data:application/javascript,".concat(encodeURIComponent(xx)), Hx)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L816-L823` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/278.js#L34-L35) · [Before (L816-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/278.js#L816-L823)

```diff
-         throw new mr(or)
-       }
-     }
- 
-     function Br(rr, Wr) {
-       Vr = {
-         running: rr,
-         shell: Wr
+         if (!Kx) throw Error("Inline worker is not supported");
+         return new rx[Ex](Kx, Hx)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/279.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/279.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L4-L6` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/279.js#L4-L21) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/279.js#L4-L6)

```diff
-   39988: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       default: () => Qr
+   39819: (xx, Ex, Hx) => {
+     function Kx(xx, Ex, Hx) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(xx, Ex).getContext("2d", Hx);
+       const Kx = document.createElement("canvas");
+       return Kx.width = xx, Kx.height = Ex, Kx.getContext("2d", Hx)
+     }
+ 
+     function rx(xx, Ex) {
+       return xx.getContext("2d", Ex)
+     }
+     Hx.d(Ex, {
+       d: () => rx,
+       h: () => Kx
+     })
+   },
+   40062: (xx, Ex, Hx) => {
+ ... (2 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L8-L20` → after: `L23-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L23-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/279.js#L23-L183) · [Before (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/279.js#L8-L20)

```diff
-     var mr = or(1247),
-       xr = or.n(mr),
-       Vr = or(1820),
-       Zr = or(1240),
-       dr = or(125),
-       Rr = or(1329),
-       gr = or(1733),
-       Xr = or(1806),
-       nr = or(5892),
-       Sr = or(1644),
-       Er = or(5832),
-       Br = or(1425);
-     const Nr = 2;
+     const Kx = 1 << 20,
+       rx = 1 << 21,
+       vx = 1024,
+       Bx = 2048;
+ 
+     function ox(xx, Ex, Hx) {
+       const ox = xx + Kx,
+         fx = Ex + vx,
+         cx = Hx + Kx;
+       return ox < 0 || ox >= rx || cx < 0 || cx >= rx || fx < 0 || fx >= Bx ? -1 : (ox * rx + cx) * Bx + fx
+     }
+   },
+   40059: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Kx,
+       f: () => Bx,
+ ... (145 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L23-L30` → after: `L186-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L186-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/279.js#L186-L266) · [Before (L23-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/279.js#L23-L30)

```diff
-       return "firstPartyGame" === rr.type ? {
-         type: "game",
-         gameNameWithVariation: rr.gameNameWithVariation
-       } : {
-         type: "preview",
-         preview: rr.preview
-       }
-     }
+       if (0 === xx) return ox;
+       const Ex = new vx.c(Kx.cc);
+       for (let Hx = 0; Hx < Kx.cc; Hx++) Ex[Hx] = xx >>> 8 * Hx & 255;
+       return Ex
+     }
+     class cx {
+       constructor(xx, Ex) {
+         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Bx(Ex, {
+           ptr: () => xx.Jh(),
+           capacity: () => xx.rxx(),
+           reserve: Ex => xx.nxx(Ex)
+         }), this.net = new Bx(Ex, {
+           ptr: () => xx.Zxx(),
+           capacity: () => xx.Pxx(),
+           reserve: Ex => xx.wxx(Ex)
+         }), this.worker = new Bx(Ex, {
+ ... (65 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L33-L46` → after: `L269-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L269-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/279.js#L269-L917) · [Before (L33-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/279.js#L33-L46)

```diff
-       let {
-         game: Wr,
-         showPlaceholder: or
-       } = rr;
-       return null !== Wr ? (0, Br.jsx)(Er.e, {
-         source: Ur(Wr),
-         gameWidth: "100%",
-         useLongRatio: !0,
-         entrySource: "customGamePlace"
-       }) : or ? (0, Br.jsx)(Er.c, {
-         gameWidth: "100%",
-         useLongRatio: !0
-       }) : null
-     }
+       return Xx.has(xx.site) ? xx.error instanceof WebAssembly.RuntimeError || (0, rx.j)(xx.error) : !yx.has(xx.site) && xx.error instanceof Error
+     }
+     const kx = "events",
+       Mx = [],
+       Jx = "debugLog",
+       ex = "terrainTextures",
+       mx = "setShaderPack",
+       Lx = "sunShadowTextures",
+       Ox = "joinWarm",
+       Wx = {
+         Home: 0,
+         Play: 1,
+         Joined: 2
+       },
+       ix = new TextDecoder;
+ 
+ ... (633 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L50-L121` → after: `L921-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L921-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/279.js#L921-L930) · [Before (L50-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/279.js#L50-L121)

```diff
-       let {
-         category: or,
-         title: mr,
-         tintColour: xr,
-         layout: Vr,
-         gameCount: Zr,
-         games: dr,
-         landscape: Rr = !1
-       } = rr;
-       const gr = null !== (Wr = null === dr || void 0 === dr ? void 0 : dr.slice(0, Zr)) && void 0 !== Wr ? Wr : [],
-         nr = {
-           "--custom-game-place-tint": xr
-         },
-         Er = Vr.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
-         Ur = Vr.bigTiles ? 1 : Nr;
-       return (0, Br.jsxs)("div", {
- ... (56 more removed lines; see GitHub link above)
+       let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(xx instanceof Error) || !Bx.test(xx.message)) return {};
+       if (!("detached" in Hx)) return {
+         arrayBufferDetached: "absent"
+       };
+       return {
+         arrayBufferDetached: (0, Kx.Y)(null === (Ex = (0, Kx.Q)(Hx, "detached")) || void 0 === Ex ? void 0 : Ex.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       }
+     }
+     const fx = 500;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L124-L213` → after: `L933-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L933-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/279.js#L933-L950) · [Before (L124-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/279.js#L124-L213)

```diff
-       let {
-         place: Wr,
-         categories: or
-       } = rr;
-       return pr[Wr]((rr => {
-         const Wr = or[rr];
-         return (0, Br.jsx)(Dr, {
-           ...Wr,
-           landscape: !0
-         }, Wr.id)
-       }))
-     }
-     const Lr = {
-       parkourPlace: [{
-         columnCount: 2
-       }, {
- ... (74 more removed lines; see GitHub link above)
+       let Ex = "[object Object]";
+       try {
+         Ex = String(xx)
+       } catch {}
+       if ("[object Object]" !== Ex) return Ex;
+       try {
+         var Hx, Kx;
+         return null !== (Hx = null === (Kx = JSON.stringify(xx)) || void 0 === Kx ? void 0 : Kx.slice(0, fx)) && void 0 !== Hx ? Hx : Ex
+       } catch {
+         return Ex
+       }
+     }
+   },
+   39909: (xx, Ex, Hx) => {
+     xx.exports = Hx.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   },
+ ... (2 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/280.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/280.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L4-L6` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/280.js#L4-L10) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/280.js#L4-L6)

```diff
-   40013: (rr, Wr, or) => {
-     or.d(Wr, {
-       c: () => zr
+   39761: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       ITEM_FILES_WITHOUT_SPRITE: () => ox,
+       ITEM_SPRITES: () => vx,
+       ITEM_SPRITES_WITHOUT_FILE: () => Bx,
+       ITEM_SPRITE_RUNS: () => rx,
+       MAX_SPRITE_ITEM_ID: () => Kx
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L8-L454` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/280.js#L12-L16) · [Before (L8-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/280.js#L8-L454)

```diff
-     var mr = or(68),
-       xr = or(1247),
-       Vr = or.n(xr),
-       Zr = or(40019),
-       dr = or(4122),
-       Rr = or(4129);
-     const gr = new Map([
-       [Rr.lb, () => or.e(320).then((() => or(52857))).then((rr => rr.default))]
-     ]);
-     var Xr = or(1644),
-       nr = or(1425);
-     const Sr = new Map;
- 
-     function Er(rr) {
-       var Wr;
-       const [or, xr] = (0, mr.useState)(null);
- ... (431 more removed lines; see GitHub link above)
+     const Kx = 10217,
+       rx = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       vx = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       Bx = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       ox = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/281.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/281.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L4` → after: `L4-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L4-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/281.js#L4-L207) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/281.js#L4)

```diff
-   40021: (rr, Wr, or) => {
+   39798: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       rasterNametag: () => Bx
+     });
+     var Kx = Hx(39806),
+       rx = Hx(39810),
+       vx = Hx(39893);
+     async function Bx(xx) {
+       var Ex;
+       await vx.j.load();
+       const Hx = {
+           name: xx.name,
+           info: null,
+           colour: null !== (Ex = xx.nameColour) && void 0 !== Ex ? Ex : "default",
+           ranks: xx.ranks,
+           effects: [],
+ ... (188 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L10-L880` → after: `L212-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L212-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/281.js#L212-L219) · [Before (L10-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/281.js#L10-L880)

```diff
-     var mr = or(4129);
- 
-     function xr(rr) {
-       return Number.isInteger(rr) && rr > 0 && rr <= mr.p
-     }
- 
-     function Vr(rr, Wr, or, Vr) {
-       const Rr = (0, mr.wb)(Wr);
-       return void 0 === Wr.reward || Vr && xr(Wr.reward) || Rr.push(`reward must be an integer 1-${mr.p}, in a set with a reward`), (0, mr.rb)(rr) || Rr.push(`id must match ${mr.f} and not be a prototype key`), Wr.progress && (Object.hasOwn(or, Wr.progress.counter) || Rr.push(`pr … [truncated]
-     }
-     const Zr = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
- 
-     function dr(rr) {
-       return void 0 === rr || /(Z|[+-]\d\d:\d\d)$/.test(rr) && !Number.isNaN(Date.parse(rr))
-     }
- 
- ... (855 more removed lines; see GitHub link above)
+     const Kx = 4e5,
+       rx = 2;
+ 
+     function vx(xx, Ex, Hx) {
+       let [vx, Bx] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [xx, Ex], ox = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Kx, fx = Math.min(Number.isFinite(Hx) && Hx > 0 ? Hx : 1, rx);
+       const cx = Math.max(0, vx, xx) * Math.max(0, Bx, Ex) * fx * fx;
+       return cx > ox && (fx *= Math.sqrt(ox / cx)), [Math.max(1, Math.floor(Math.max(0, xx) * fx)), Math.max(1, Math.floor(Math.max(0, Ex) * fx))]
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/282.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/282.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L4)

```diff
-   40066: (rr, Wr, or) => {
+   42365: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L6-L10` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L6-L7) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L6-L10)

```diff
-       b: () => Xr,
-       f: () => dr,
-       i: () => gr,
-       j: () => Rr,
-       n: () => pr
+       c: () => Bx,
+       d: () => vx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L12-L33` → after: `L9-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L9-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L9-L80) · [Before (L12-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L12-L33)

```diff
-     var mr = or(705),
-       xr = or(2106),
-       Vr = or(7003);
-     class Zr {
-       constructor(rr, Wr) {
-         this.width = rr, this.capacity = Wr, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(rr * Wr)
-       }
-       push(rr) {
-         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const or = this.data,
-           mr = this.next * this.width;
-         for (let xr = 0; xr < this.width; xr++) or[mr + xr] = rr[Wr + xr];
-         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
-       }
-       rows() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
- ... (6 more removed lines; see GitHub link above)
+     var Kx = Hx(2801),
+       rx = Hx(742);
+ 
+     function vx(xx, Ex) {
+       return null !== xx.gameSource && (0, Kx.i)(Ex, xx.gameSource)
+     }
+ 
+     function Bx(xx, Ex) {
+       if (null === xx.gameSource || "" === xx.gameSource || null === Ex) return !0;
+       const Hx = (0, rx.l)(Ex) ? (0, rx.p)(Ex) : null;
+       return null !== Hx && vx(xx, Hx)
+     }
+   },
+   42315: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => ox
+ ... (56 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L37-L38` → after: `L83-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L83-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L83-L91) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L37-L38)

```diff
-       lines() {
-         return this.rows().map((rr => rr.join(",")))
+       part(xx) {
+         const Ex = this.decoded.get(xx);
+         if (void 0 !== Ex) return Ex;
+         const Hx = this.decode(xx).catch((Ex => {
+           throw this.decoded.delete(xx), Ex instanceof rx.b ? Ex : new rx.b("decode", `grayscale armour ${Kx.b[xx]}`, {
+             cause: Ex
+           })
+         }));
+         return this.decoded.set(xx, Hx), Hx
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L41-L48` → after: `L94-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L94-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L94-L110) · [Before (L41-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L41-L48)

```diff
-     const dr = 16,
-       Rr = {
-         idle: 0,
-         pn: 1,
-         ror: 2,
-         Wor: 3,
-         LE: 4
-       },
+   },
+   42306: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => ox,
+       f: () => Sx,
+       g: () => px,
+       j: () => hx,
+       n: () => Yx
+     });
+     var Kx = Hx(40137),
+       rx = Hx(40131),
+       vx = Hx(42315),
+       Bx = Hx(42323);
+     const ox = 396,
+       fx = 1,
+       cx = 2,
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L50-L53` → after: `L112-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L112-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L112-L120) · [Before (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L50-L53)

```diff
-         none: 0,
-         skipped: 1,
-         paced: 2,
-         drawn: 3
+         Glb: 1,
+         LifeformAtlas: 2,
+         ArmourAtlas: 3,
+         Cape: 4,
+         GroupAtlas: 5,
+         Particle: 6,
+         AttachmentImage: 7,
+         BlockImage: 8,
+         GreyscaleArmour: 9
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L56-L67` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L123-L124) · [Before (L56-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L56-L67)

```diff
-         lockGained: 1,
-         lockLost: 2,
-         lockError: 3,
-         visible: 4,
-         hidden: 5,
-         focus: 6,
-         blur: 7,
-         jsClient: 8,
-         wasmClient: 9,
-         droppedCopies: 10,
-         stepsLost: 11,
-         cameraSetsLost: 12
+         File: 0,
+         Item: 1
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L69-L74` → after: `L126-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L126-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L126-L128) · [Before (L69-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L69-L74)

```diff
-       nr = 12e3,
-       Sr = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
-       Er = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
-       Br = ["nowMs", "dtMs", "heading", "pitch", "kind"],
-       Nr = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
-       Ur = ["nowMs", "change", "count"];
+       Px = 0,
+       Zx = 1,
+       jx = 2;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L77` → after: `L131-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L131-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L131-L146) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L77)

```diff
-       return "js" === rr ? Xr.jsClient : Xr.wasmClient
+       const Ex = (0, Kx.m)();
+       Ex.catch((() => {}));
+       let rx = null;
+       return {
+         glbUrl: xx,
+         lifeformAtlasUrl: async xx => (await Ex).lifeformAtlasUrl(xx),
+         armourAtlasUrl: async () => (await Hx.e(10).then((() => Hx(37714)))).armourAtlasUrl,
+         capeUrl: async xx => (await Ex).capeUrl(xx),
+         attachmentImageUrl: async xx => (await Ex).attachmentImageUrl(xx),
+         blockImageUrl: async xx => (await Ex).blockImageUrl(xx),
+         groupAtlasUrl: async xx => (await Ex).groupAtlasUrl(xx),
+         particleTextureUrl: async xx => (await Ex).particleTextureUrl(xx),
+         particleItemUrl: async xx => (rx ??= Hx.e(50).then((() => Hx(54482))).catch((xx => {
+           throw rx = null, xx
+         })), (await rx).particleItemUrl(xx))
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L80-L81` → after: `L149-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L149-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L149-L304) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L80-L81)

```diff
-       constructor() {
-         this.steps = new Zr(dr, nr), this.events = new Zr(Er.length, nr), this.frames = new Zr(Br.length, nr), this.cameraSets = new Zr(Vr.e, 256), this.changes = new Zr(Ur.length, 256)
+       constructor(xx, Ex) {
+         var Hx, ox, fx, cx, Tx;
+         let px = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.sources = xx, this.onFailure = Ex, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
+         const hx = null !== (Hx = px.pace) && void 0 !== Hx ? Hx : rx.e,
+           Px = null !== (ox = px.load) && void 0 !== ox ? ox : (xx, Ex, Hx) => (0, Bx.k)(this, xx, px.fetchImage, Ex, Hx);
+         this.load = (xx, Ex, Hx) => hx((() => Px(xx, Ex, Hx))), this.release = null !== (fx = px.release) && void 0 !== fx ? fx : xx => {
+           (0, Bx.r)(this, xx)
+         }, this.fetchFile = null !== (cx = px.fetchFile) && void 0 !== cx ? cx : xx => (0, Kx.k)(xx), this.greyscaleArmour = null !== (Tx = px.greyscaleArmour) && void 0 !== Tx ? Tx : vx.d
+       }
+       get waiting() {
+         return this.ready.length
+       }
+       get inFlight() {
+         return this.loading.size
+       }
+ ... (140 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L86` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L369) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L86)

```diff
-         this.rings = null, this.sample = new Float64Array(Er.length), this.startedClient = null, this.startedAtMs = 0
+         this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L88-L89` → after: `L371-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L371-L372) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L88-L89)

```diff
-       get client() {
-         return this.startedClient
+       get current() {
+         return void 0 === this.session ? this.page : this.session
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L91-L92` → after: `L374-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L374-L377) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L91-L92)

```diff
-       start(rr, Wr) {
-         this.startedClient = rr, this.startedAtMs = performance.now(), null !== this.rings ? this.change(zr(rr)) : Wr && this.allocate()
+       setPageFiles(xx) {
+         this.change((() => {
+           this.page = xx
+         }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L94-L95` → after: `L379-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L379-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L379-L384) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L94-L95)

```diff
-       lockGained() {
-         this.allocate(), this.change(Xr.lockGained)
+       setSessionFiles(xx) {
+         const Ex = void 0 !== this.session && void 0 === xx;
+         if (this.change((() => {
+             this.session = xx
+           })), Ex)
+           for (const Hx of [...this.pageListeners]) Hx()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L97-L98` → after: `L386-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L386-L387) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L97-L98)

```diff
-       allocate() {
-         null === this.rings && (this.rings = new Dr, null !== this.startedClient && this.changeAt(this.startedAtMs, zr(this.startedClient), 1))
+       showsPage() {
+         return void 0 === this.session
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L100-L102` → after: `L389-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L389-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L389-L392) · [Before (L100-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L100-L102)

```diff
-       step(rr, Wr) {
-         var or;
-         rr[Wr + 6] !== Rr.LE && (null === (or = this.rings) || void 0 === or || or.steps.push(rr, Wr))
+       onPageShown(xx) {
+         return this.pageListeners.add(xx), () => {
+           this.pageListeners.delete(xx)
+         }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L104-L106` → after: `L394-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L394-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L394-L395) · [Before (L104-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L104-L106)

```diff
-       cameraSet(rr, Wr) {
-         var or;
-         null === (or = this.rings) || void 0 === or || or.cameraSets.push(rr, Wr)
+       setFollower(xx) {
+         this.follower = xx, this.startFollower()
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L108-L112` → after: `L397-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L397-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L397-L400) · [Before (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L108-L112)

```diff
-       mouseMove(rr, Wr) {
-         const or = this.rings;
-         if (null === or) return;
-         const mr = this.sample;
-         mr[0] = rr.timeStamp, mr[1] = performance.now(), mr[2] = rr.movementX, mr[3] = rr.movementY, mr[4] = Wr ? 1 : 0, or.events.push(mr)
+       wanted() {
+         this.isWanted = !0;
+         for (const xx of [...this.wantedListeners]) xx();
+         this.startFollower()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L114-L118` → after: `L402-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L402-L405) · [Before (L114-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L114-L118)

```diff
-       frame(rr, Wr, or, mr) {
-         const xr = this.rings;
-         if (null === xr || mr === gr.none) return;
-         const Vr = this.sample;
-         Vr[0] = performance.now(), Vr[1] = rr, Vr[2] = Wr, Vr[3] = or, Vr[4] = mr, xr.frames.push(Vr)
+       onWanted(xx) {
+         return this.wantedListeners.add(xx), () => {
+           this.wantedListeners.delete(xx)
+         }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L120-L122` → after: `L407-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L407-L410) · [Before (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L120-L122)

```diff
-       change(rr) {
-         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         this.changeAt(performance.now(), rr, Wr)
+       onChange(xx) {
+         return this.listeners.add(xx), () => {
+           this.listeners.delete(xx)
+         }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L124-L128` → after: `L412-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L412-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L412-L416) · [Before (L124-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L124-L128)

```diff
-       changeAt(rr, Wr, or) {
-         const mr = this.rings;
-         if (null === mr) return;
-         const xr = this.sample;
-         xr[0] = rr, xr[1] = Wr, xr[2] = or, mr.changes.push(xr)
+       startFollower() {
+         const xx = this.follower;
+         this.isWanted && null !== xx && (this.follower = null, xx((() => {
+           this.follower = xx
+         })))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L130-L133` → after: `L418-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L418-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L418-L421) · [Before (L130-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L130-L133)

```diff
-       dumpText() {
-         var rr, Wr;
-         const or = this.rings;
-         return [`look records (${this.startedClient}): ${Sr.join(",")}`, ...null !== (rr = null === or || void 0 === or ? void 0 : or.steps.lines()) && void 0 !== rr ? rr : [], `mousemove events: ${Er.join(",")}`, ...null !== (Wr = null === or || void 0 === or ? void 0 : or.event … [truncated]
+       change(xx) {
+         const Ex = this.current;
+         if (xx(), this.current !== Ex)
+           for (const Hx of this.listeners) Hx()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L135-L173` → after: `L423-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L423-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L423-L441) · [Before (L135-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L135-L173)

```diff
-       toJson(rr, Wr) {
-         var or;
-         const xr = rr - 6e4,
-           Vr = this.rings,
-           Zr = function(rr, Wr) {
-             var or;
-             let mr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const Vr = null !== (or = null === rr || void 0 === rr ? void 0 : rr.rows(mr, xr)) && void 0 !== or ? or : [];
-             return {
-               columns: Wr,
-               fromMs: 0 === Vr.length ? null : Vr[0][mr],
-               rows: Vr
-             }
-           };
-         return {
-           version: mr.b,
- ... (23 more removed lines; see GitHub link above)
+     };
+ 
+     function Bx(xx, Ex) {
+       return {
+         ...xx,
+         armourAtlasUrl: () => {
+           var Hx, Kx;
+           return null !== (Hx = null === (Kx = Ex()) || void 0 === Kx ? void 0 : Kx.armourAtlasUrl()) && void 0 !== Hx ? Hx : xx.armourAtlasUrl()
+         },
+         lifeformAtlasUrl: Hx => fx(Ex(), (xx => xx.LIFEFORM_ATLAS_PATHS[Hx]), (() => xx.lifeformAtlasUrl(Hx))),
+         groupAtlasUrl: Hx => fx(Ex(), (xx => xx.GROUP_ATLAS_PATHS[Hx]), (() => xx.groupAtlasUrl(Hx))),
+         particleItemUrl: Kx => cx(Ex(), (async () => {
+           const xx = await Hx.e(50).then((() => Hx(54482))).catch((() => null));
+           return (null === xx || void 0 === xx ? void 0 : xx.particleItemSprite(Kx)) || null
+         }), (() => xx.particleItemUrl(Kx))),
+         blockImageUrl: Hx => cx(Ex(), (async () => {
+ ... (3 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L175-L179` → after: `L443-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L443-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L443-L462) · [Before (L175-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L175-L179)

```diff
-       save(rr) {
-         const Wr = JSON.stringify(this.toJson(performance.now(), rr));
-         (0, xr.d)(new Blob([Wr], {
-           type: "application/json"
-         }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
+     }
+ 
+     function ox() {
+       return (0, rx.m)().catch((() => null))
+     }
+ 
+     function fx(xx, Ex, Hx) {
+       return cx(xx, (async () => {
+         var xx;
+         const Hx = await ox(),
+           Kx = null === Hx ? null : Ex(Hx),
+           rx = null !== (xx = null === Kx || void 0 === Kx ? void 0 : Kx.slice(Kx.lastIndexOf("/") + 1)) && void 0 !== xx ? xx : null;
+         return "Player_Atlas" === rx ? null : rx
+       }), Hx)
+     }
+     async function cx(xx, Ex, Hx) {
+ ... (4 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L183-L189` → after: `L482-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L482-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L482-L487) · [Before (L183-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L183-L189)

```diff
-   40064: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       LOOK_DEBUG_HEADER: () => Xr,
-       endLookDebugTake: () => zr,
-       noteLookDroppedCopy: () => Dr,
-       saveLookCapture: () => pr,
-       startLookDebug: () => Ur
+   42240: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Kx,
+       h: () => ox,
+       k: () => rx,
+       o: () => vx
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L191-L197` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L489) · [Before (L191-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L191-L197)

```diff
-     var mr = or(7003),
-       xr = or(2763),
-       Vr = or(2280);
-     const Zr = new Map(Object.entries(mr.i).map((rr => {
-       let [Wr, or] = rr;
-       return [or, Wr]
-     })));
+     const Kx = 1e3;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L199-L200` → after: `L491-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L491-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L491-L494) · [Before (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L199-L200)

```diff
-     function dr(rr) {
-       return (0, Vr.z)(rr).toFixed(1)
+     function rx() {
+       fx((() => {
+         window.location.reload()
+       }))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L203-L204` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L497-L498) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L203-L204)

```diff
-     function Rr(rr, Wr) {
-       return `camera set by ${Zr.get(rr[Wr+1])}: heading ${`${dr(rr[Wr+2])} -> ${dr(rr[Wr+4])}`} deg, pitch ${`${dr(rr[Wr+3])} -> ${dr(rr[Wr+5])}`} deg, at ${rr[Wr].toFixed(1)} ms`
+     function vx() {
+       return new Promise((() => {}))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L210` → after: `L502-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L502-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L502-L504) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L210)

```diff
-       return Number.isFinite(rr) ? String(Math.round(10 * rr) / 10) : String(rr)
+       fx((() => {
+         window.location.replace(xx(window.location.href))
+       }))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L214` → after: `L508-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L508-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L508-L515) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L214)

```diff
-       return Number.isFinite(rr) ? rr.toFixed(1) : String(rr)
+       Promise.resolve().then((() => Hx(127))).then((Ex => {
+         let {
+           currentUrl: Hx
+         } = Ex;
+         Bx((() => Hx.mergeSearchParamsInto(xx)))
+       }), (() => {
+         Bx((() => xx))
+       }))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L216-L221` → after: `L517-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L517-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L517-L560) · [Before (L216-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L216-L221)

```diff
-     class Er {
-       constructor() {
-         this.frames = 0, this.looked = 0, this.idle = 0, this.ror = 0, this.pastLimit = 0, this.lockSkips = 0, this.LE = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned … [truncated]
-       }
-       moved() {
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.ror > 0 || this.dropped > 0 || this.cameraSets > 0
+ 
+     function fx(xx) {
+       null !== window.onbeforeunload ? Promise.resolve().then((() => Hx(2185))).then((Ex => {
+         let {
+           prepareForUnloadWithoutConfirmation: Hx
+         } = Ex;
+         try {
+           Hx()
+         } catch (Kx) {
+           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", Kx), window.onbeforeunload = null
+         }
+         xx()
+       }), (() => {
+         window.onbeforeunload = null, xx()
+       })) : xx()
+     }
+ ... (28 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L223-L224` → after: `L562-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L562-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L562-L572) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L223-L224)

```diff
-       unlooked() {
-         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
+     }
+ 
+     function Px() {
+       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rx;
+       Bx + ox.length === 0 && (fx = !1);
+       const Ex = {
+         fps: xx
+       };
+       return ox.push(Ex), () => {
+         const xx = ox.indexOf(Ex);
+         xx >= 0 && ox.splice(xx, 1)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L226-L227` → after: `L574-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L574-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L574-L598) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L226-L227)

```diff
-       inputWorthLogging() {
-         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
+     }
+ 
+     function Zx(xx) {
+       xx && (cx = !0)
+     }
+ 
+     function jx() {
+       return cx
+     }
+ 
+     function Yx(xx) {
+       fx = xx
+     }
+ 
+     function Sx() {
+       return Bx > 0
+ ... (9 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L229-L230` → after: `L600-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L600-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L600-L609) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L229-L230)

```diff
-       hasEvent() {
-         return this.ror > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
+     }
+ 
+     function ux() {
+       if (0 === px.length) return;
+       const xx = px;
+       px = [];
+       for (const Hx of xx) try {
+         Hx()
+       } catch (Ex) {
+         console.warn("[bloxd-previews] an after-draw callback threw", Ex)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L233-L294` → after: `L612-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L612-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L612-L639) · [Before (L233-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L233-L294)

```diff
-     class Br {
-       constructor() {
-         var rr = this;
-         this.topicOn = (0, xr.q)("look"), this.remote = (0, xr.s)(), this.tally = new Er, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(Wr) {
-           let or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-           if (gr.n.step(Wr, or), !rr.topicOn) return;
-           const mr = Wr[or],
-             xr = Wr[or + 1],
-             Vr = Wr[or + 2],
-             Zr = Wr[or + 3],
-             dr = Wr[or + 4],
-             Rr = Wr[or + 5],
-             Xr = Wr[or + 6],
-             Er = Wr[or + 7],
-             Br = Wr[or + 8],
-             Nr = Wr[or + 9],
- ... (46 more removed lines; see GitHub link above)
+   },
+   42252: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => Rx,
+       d: () => hx,
+       f: () => Gx,
+       h: () => ax,
+       l: () => ux,
+       n: () => tx
+     });
+     var Kx = Hx(852),
+       rx = Hx(25),
+       vx = Hx(30),
+       Bx = Hx(5400),
+       ox = Hx(1520),
+       fx = Hx(37380),
+ ... (12 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L296-L301` → after: `L641-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L641-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L641-L656) · [Before (L296-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L296-L301)

```diff
-           const Wr = rr.looked > 0 ? rr.dtSum / rr.looked : NaN,
-             or = [`${rr.frames} frames (${rr.looked} looked, ${rr.idle} idle${"wasm"===gr.n.client?`, ${rr.LE} carried`:""})`, `dt avg ${Sr(Wr)} min ${Sr(rr.dtMin)} max ${Sr(rr.dtMax)}, ${rr.longFrames} long`, `${rr.events} mousemoves (max ${nr(rr.eventMax)} px, ${rr.bigEvents} b … [truncated]
-           rr.dropped > 0 && or.push(`${rr.dropped} doubled spike copies dropped`), rr.cameraSets > 0 && or.push(`${rr.cameraSets} camera sets`), rr.cameraSetsLost > 0 && or.push(`${rr.cameraSetsLost} camera set records lost`), rr.lost > 0 && or.push(`${rr.lost} records lost`), rr … [truncated]
-           const mr = [];
-           rr.events > 0 && mr.push(`moves by pointer: ${Array.from(rr.pointers,(rr=>{let[Wr,or]=rr;return`${Wr} ${or}`})).join(", ")}`), "wasm" === gr.n.client && mr.push(`menu ${rr.menuFrames}, frozen ${rr.frozenFrames}, lockless ${rr.locklessFrames} frames`, `moves dropped: unp … [truncated]
-         }
+         }(rx.d.get("clientEscMenuOptions"), Ex);
+       return Hx.sampleCount > 1 && (0, fx.c)() && (Hx.sampleCount = 1), Hx.n = null !== (xx = (0, fx.n)()) && void 0 !== xx ? xx : Hx.n, Kx.g.includes((0, Tx.getSoftwareRenderer)()) && (Hx.sampleCount = 1, Hx.n = Math.max(Hx.n, (0, Bx.s)(px.v.pixelScale, Ex))), Hx
+     }
+     let Px = null,
+       Zx = null;
+     const jx = new Set;
+     let Yx = null;
+ 
+     function Sx() {
+       for (const xx of jx) xx()
+     }
+ 
+     function dx() {
+       if (null === Px) {
+         const xx = document.createElement("div");
+         xx.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", xx.setAttribute("aria-hidden", "true"), document.body.append(xx), Zx = xx, Px = new Bx.d(xx, Sx)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L303-L319` → after: `L658-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L658-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L658-L719) · [Before (L303-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L303-L319)

```diff
-       start(rr, Wr) {
-         if (gr.n.start(rr, null !== document.pointerLockElement), this.takes = Wr, this.topicOn) {
-           const {
-             screen: Wr
-           } = window;
-           (0, xr.k)("look", `start: ${rr} client, dpr ${window.devicePixelRatio}, screen ${Wr.width}x${Wr.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
-         }
-         if (!this.started) {
-           if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
-               capture: !0,
-               passive: !0
-             }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilityc … [truncated]
-             for (const rr of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(rr, this.onPointer, {
-               capture: !0,
-               passive: !0
-             });
- ... (1 more removed lines; see GitHub link above)
+       return Px
+     }
+ 
+     function Gx(xx) {
+       const Ex = (0, Bx.l)(),
+         [Hx, Kx] = dx().size(Ex);
+       return (0, Bx.h)(Hx, Kx, Ex, xx.n)
+     }
+ 
+     function ux(xx) {
+       var Ex, Hx, Kx, rx;
+       const vx = (0, Bx.l)(),
+         [fx, cx] = dx().size(vx);
+       if (fx <= 0 || cx <= 0) return null;
+       const Tx = (0, Bx.h)(fx, cx, vx, hx().n);
+       return (0, Bx.f)(xx, Tx), xx.style.left = `${null!==(Ex=null===(Hx=Yx)||void 0===Hx?void 0:Hx.rect.left)&&void 0!==Ex?Ex:0}px`, xx.style.top = `${null!==(Kx=null===(rx=Yx)||void 0===rx?void 0:rx.rect.top)&&void 0!==Kx?Kx:0}px`, (0, ox.fb)(xx.style, Yx), Tx
+ ... (46 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L322-L324` → after: `L722-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L722-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L722-L725) · [Before (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L322-L324)

```diff
-       outlier(rr) {
-         const Wr = this.tally;
-         Wr.outliers >= 20 ? Wr.suppressed++ : (Wr.outliers++, (0, xr.k)("look", rr))
+       unwantedLeave(xx) {
+         xx && void 0 !== this.game ? this.hold = {
+           game: this.game
+         } : this.release()
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L326-L328` → after: `L727-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L727-L728) · [Before (L326-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L326-L328)

```diff
-       eventOutlier(rr) {
-         const Wr = this.tally;
-         Wr.eventLines >= 10 ? Wr.suppressed++ : (Wr.eventLines++, (0, xr.k)("look", rr))
+       rejoinHold() {
+         return this.hold
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L330-L341` → after: `L730-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L730-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L730-L739) · [Before (L330-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L330-L341)

```diff
-       takeRecords() {
-         if (null === this.takes) return;
-         const rr = this.takes.look();
-         if (rr.length >= Xr) {
-           this.counted(gr.b.stepsLost, rr[0]), this.counted(gr.b.droppedCopies, rr[1]);
-           for (let Wr = Xr; Wr + gr.f <= rr.length; Wr += gr.f) this.record(rr, Wr)
-         }
-         const Wr = this.takes.cameraSets();
-         if (Wr.length >= mr.b) {
-           this.counted(gr.b.cameraSetsLost, Wr[0]);
-           for (let rr = mr.b; rr + mr.e <= Wr.length; rr += mr.e) gr.n.cameraSet(Wr, rr), this.topicOn && (this.tally.cameraSets++, this.outlier(Rr(Wr, rr)))
-         }
+       releaseHold(xx) {
+         null !== xx && xx === this.hold && this.release()
+       }
+       release() {
+         if (null === this.hold) return;
+         const xx = this.endedWhileHeld;
+         this.hold = null, this.endedWhileHeld = !1, xx && this.setGame(void 0)
+       }
+       setSettled(xx) {
+         this.settle = xx, this.update()
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L343-L344` → after: `L741-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L741-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L741-L742) · [Before (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L343-L344)

```diff
-       droppedCopy() {
-         this.counted(gr.b.droppedCopies, 1)
+       update() {
+         void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, Kx.c)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L346-L350` → after: `L744-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L744-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L744-L765) · [Before (L346-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L346-L350)

```diff
-       counted(rr, Wr) {
-         if (0 === Wr) return;
-         if (gr.n.change(rr, Wr), !this.topicOn) return;
-         const or = this.tally;
-         rr === gr.b.droppedCopies ? or.dropped += Wr : rr === gr.b.stepsLost ? or.lost += Wr : or.cameraSetsLost += Wr
+     }(rx.g)
+   },
+   42323: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => cx,
+       f: () => Rx,
+       i: () => Tx,
+       k: () => nx,
+       l: () => Px,
+       p: () => Qx,
+       r: () => Dx,
+       v: () => Fx
+     });
+     var Kx = Hx(3148),
+       rx = Hx(5356);
+     const vx = 8388608,
+ ... (6 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L352-L353` → after: `L767-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L767-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L767-L780) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L352-L353)

```diff
-       endTake() {
-         this.takeRecords(), this.takes = null
+     }
+     async function Tx(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kx.F,
+         Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
+       return Zx(await px(xx, Ex), "string" === typeof xx ? xx : null, Hx)
+     }
+     async function px(xx, Ex) {
+       if ("string" !== typeof xx) return xx;
+       try {
+         return await Ex(xx)
+       } catch (Hx) {
+         throw new cx("fetch", xx, {
+           cause: Hx
+         })
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L359-L360` → after: `L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L786) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L359-L360)

```diff
-       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       return Nr ??= new Br, Nr.start(rr, Wr), Nr.record
+       hx = xx
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L363` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L830) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L363)

```diff
-     function zr() {
+     function Rx(xx) {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L365` → after: `L832-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L832-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L832-L836) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L365)

```diff
-       null === (rr = Nr) || void 0 === rr || rr.endTake()
+       if (jx = xx, null !== xx) {
+         null === (Ex = xx.Y_) || void 0 === Ex || Ex.call(xx, bx);
+         for (const [Ex, Hx] of Yx) tx(xx, Ex, Hx);
+         Yx.clear()
+       }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L368-L370` → after: `L839-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L839-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L839-L840) · [Before (L368-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L368-L370)

```diff
-     function Dr() {
-       var rr;
-       null === (rr = Nr) || void 0 === rr || rr.droppedCopy()
+     function tx(xx, Ex, Hx) {
+       dx.has(Ex) && void 0 !== xx.A_ ? xx.A_(Ex, Hx) : xx.S_(Ex, Hx)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L372` → after: `L842-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L842-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L842-L931) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L372)

```diff
-     async function pr(rr) {
+ 
+     function Ax(xx, Ex) {
+       jx ? tx(jx, xx, Ex) : Yx.set(xx, Ex)
+     }
+ 
+     function bx(xx) {
+       const Ex = dx.get(xx);
+       void 0 === Ex || Ex.decoding || (Ex.decoding = !0, Zx(Ex.bytes, Ex.url, Ex.orientation).then((Hx => {
+         Ex.decoding = !1, dx.get(xx) === Ex ? (Ex.failures = 0, Ax(xx, Hx)) : Hx.close()
+       }), (Hx => {
+         Ex.decoding = !1, Ex.failures++, 1 === Ex.failures && console.warn(`shellImages: decoding image ${xx} again failed; trying again until it decodes`, Hx), setTimeout((() => {
+           bx(xx)
+         }), Math.min(ox * 2 ** (Ex.failures - 1), fx))
+       })))
+     }
+ 
+ ... (74 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L374-L382` → after: `L933-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L933-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/282.js#L933-L937) · [Before (L374-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/282.js#L374-L382)

```diff
-       null === (Wr = Nr) || void 0 === Wr || Wr.takeRecords();
-       const {
-         clientHintsRead: mr,
-         debugDeviceLines: xr
-       } = await or.e(39).then((() => or(37090)));
-       await mr, gr.n.save({
-         ...rr,
-         device: xr()
-       })
+       const Hx = ux.get(xx);
+       void 0 !== Hx && (ux.delete(xx), Gx.get(Hx.key) === Hx && Gx.delete(Hx.key)), dx.delete(xx);
+       const Kx = Yx.get(xx);
+       if (Kx) return Kx.close(), void Yx.delete(xx);
+       null === (Ex = jx) || void 0 === Ex || Ex.b_(xx)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/283.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/283.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L4` → after: `L4-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L4-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/283.js#L4-L46) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/283.js#L4)

```diff
-   40071: (rr, Wr, or) => {
+   39798: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       rasterNametag: () => Bx
+     });
+     var Kx = Hx(39806),
+       rx = Hx(39810),
+       vx = Hx(39893);
+     async function Bx(xx) {
+       var Ex;
+       await vx.j.load();
+       const Hx = {
+           name: xx.name,
+           info: null,
+           colour: null !== (Ex = xx.nameColour) && void 0 !== Ex ? Ex : "default",
+           ranks: xx.ranks,
+           effects: [],
+ ... (27 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L6-L13` → after: `L48-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L48-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/283.js#L48-L55) · [Before (L6-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/283.js#L6-L13)

```diff
-       showInterestPopup: () => Rr
-     });
-     or(6369);
-     var mr = or(68),
-       xr = or(1604),
-       Vr = or(6371),
-       Zr = or(6048),
-       dr = or(1425);
+       d: () => rx,
+       h: () => Kx
+     })
+   },
+   39904: (xx, Ex, Hx) => {
+     function Kx() {
+       return Hx(39909)
+     }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L16-L32` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/283.js#L58) · [Before (L16-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/283.js#L16-L32)

```diff
-       const rr = {
-         saved: !1
-       };
-       return xr.NotificationProvider.showCustomPopup({
-         body: Wr => (0, dr.jsx)(gr, {
-           onSave: or => {
-             rr.saved = !0, (0, Zr.p)(or), Wr()
-           },
-           onSkip: Wr
-         }),
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           rr.saved || (0, Zr.r)("popup")
-         }
- ... (1 more removed lines; see GitHub link above)
+       return Hx(39915)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L36-L46` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/283.js#L62) · [Before (L36-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/283.js#L36-L46)

```diff
-       let {
-         onSave: Wr,
-         onSkip: or
-       } = rr;
-       return (0, mr.useEffect)((() => {
-         (0, Zr.m)()
-       }), []), (0, dr.jsx)(Vr.d, {
-         onSave: Wr,
-         onSkip: or,
-         padDefaultFocus: !0
-       })
+       return ["pl", "ru", "tr", "uk", "vi"].includes(xx)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/284.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/284.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4-L14` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/284.js#L4-L8) · [Before (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/284.js#L4-L14)

```diff
-   40094: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => gW,
-       f: () => KW,
-       h: () => BW,
-       l: () => nW,
-       n: () => NW,
-       q: () => EW,
-       t: () => LW,
-       u: () => SW,
-       v: () => zW
+   42630: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       openMobLineupPreview: () => mx,
+       openMobPreview: () => ex,
+       openPetPreview: () => Lx
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L16-L147` → after: `L10-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/284.js#L10-L29) · [Before (L16-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/284.js#L16-L147)

```diff
-     const mr = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
-       xr = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
-       Vr = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
-       Zr = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
-       dr = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
-       Rr = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
-       gr = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
-       Xr = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
-       nr = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
-       Sr = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
-       Er = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
-       Br = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
-       Nr = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
-       Ur = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
-       zr = JSON.parse('{"sounds":{"lavaEnter":{"src":["/sounds/generatedSounds/liquid/lavaEnter.4c0623ee7e.ogg","/sounds/generatedSounds/liquid/lavaEnter.0890be4f63.m4a"],"ms":1200},"lavaExit":{"src":["/sounds/generatedSounds/liquid/lavaExit.51ddfe025d.ogg","/sounds/generatedSoun … [truncated]
-       Dr = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
- ... (116 more removed lines; see GitHub link above)
+     var Kx = Hx(41346),
+       rx = Hx(41626),
+       vx = Hx(42637),
+       Bx = Hx(41937),
+       ox = Hx(41945),
+       fx = Hx(41821),
+       cx = Hx(42647),
+       Tx = Hx(43533),
+       px = Hx(43541),
+       hx = Hx(40411),
+       Px = Hx(42656),
+       Zx = Hx(42670),
+       jx = Hx(42688),
+       Yx = Hx(42694),
+       Sx = Hx(42829),
+       dx = Hx(42711),
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L149-L152` → after: `L31-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L31-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/284.js#L31-L52) · [Before (L149-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/284.js#L149-L152)

```diff
-     function XW(rr) {
-       const Wr = RW.get(rr);
-       if (void 0 === Wr) throw new Error(`Invalid sound name ${rr} (not in any sound group)`);
-       return Wr
+     function tx(xx, Ex) {
+       const Hx = function(xx) {
+         return xx.flatMap((xx => {
+           var Ex;
+           let [Hx, Kx] = xx;
+           const rx = void 0 === Kx || null === (Ex = (0, ax.m)(Hx, Kx)) || void 0 === Ex ? void 0 : Ex.attachments;
+           return null !== rx && void 0 !== rx ? rx : []
+         }))
+       }(Ex).map((Ex => function(xx, Ex) {
+         const {
+           modelGlb: Hx,
+           texture: Kx
+         } = Ex, rx = (0, Sx.d)(Ex), vx = `${(0,dx.i)(Hx,Kx)}|${rx.keepTransforms}`;
+         let Bx = Rx.get(vx);
+         return Bx || (Bx = (0, ux.g)(xx, Hx, Kx, rx).then(ux.k, (xx => {
+           throw Rx.delete(vx), xx
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L155-L156` → after: `L67-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L67-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/284.js#L67-L87) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/284.js#L155-L156)

```diff
-     function nW(rr) {
-       return XW(rr).group
+     function Ix() {
+       if (null !== qx) return qx;
+       const xx = document.createElement("canvas");
+       xx.classList.add("MobPreviewCanvas");
+       const Ex = new Kx.d(xx, !0, {
+         preserveDrawingBuffer: !0
+       });
+       Ex.uC = (0, Gx.e)().Op.engine.uC;
+       const Hx = new rx.c(Ex);
+       Hx.clearColor = new Bx.h(0, 0, 0, 0), Hx.ambientColor = new Bx.e(1, 1, 1);
+       const cx = new vx.e("sh", Math.PI / 2, Math.PI / 2, 1, ox.l.Zero(), Hx),
+         Tx = new fx.b("light", new ox.l(-.1, 1, -.3), Hx);
+       return Tx.diffuse = new Bx.e(1, 1, 1), Tx.specular = new Bx.e(1, 1, 1), Tx.groundColor = new Bx.e(.5, .5, .5), Hx.onBeforeCameraRenderObservable.add((() => {
+         const xx = (0, Gx.e)();
+         xx.Wp && xx.Op.YC.flushWithoutCulling()
+       })), qx = {
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L160` → after: `L91-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/284.js#L91-L93) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/284.js#L160)

```diff
-       return XW(rr).file
+       return gx[xx] ??= (0, Yx.l)(xx, Ix().xx, !0).catch((Ex => {
+         throw delete gx[xx], Ex
+       })), gx[xx]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L164` → after: `L97-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/284.js#L97-L100) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/284.js#L164)

```diff
-       return RW.has(rr)
+       let Ex = Vx.get(xx);
+       return Ex || (Ex = nx.v[xx].loadModel(Ix().xx, !1).then((xx => (xx.JQ(!1), xx)), (Ex => {
+         throw Vx.delete(xx), Ex
+       })), Vx.set(xx, Ex)), Ex
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L167-L168` → after: `L103-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L103-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/284.js#L103-L174) · [Before (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/284.js#L167-L168)

```diff
-     function BW(rr, Wr) {
-       return NW(rr).includes(Wr)
+     function Ux(xx) {
+       var Ex, Hx, Kx;
+       let {
+         mobType: rx,
+         variation: vx,
+         animation: Bx
+       } = xx, fx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, Sx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, ax = arguments.length > 3 ? arguments[3] : void 0;
+       const Rx = null !== (Ex = null === fx || void 0 === fx ? void 0 : fx.size) && void 0 !== Ex ? Ex : 1,
+         Fx = null !== (Hx = null === fx || void 0 === fx ? void 0 : fx.cosmetics) && void 0 !== Hx ? Hx : [],
+         Xx = null !== (Kx = null === fx || void 0 === fx ? void 0 : fx.dD) && void 0 !== Kx ? Kx : null;
+       let qx = !1,
+         gx = null,
+         Vx = null;
+       const {
+         engine: Ux,
+         xx: kx
+ ... (56 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L172-L173` → after: `L178-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L178-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/284.js#L178-L302) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/284.js#L172-L173)

```diff
-       if (!(rr in dW)) throw new Error(`Invalid sound group ${rr}`);
-       return Object.keys(dW[rr].sounds)
+       let {
+         mobType: Ex,
+         variation: Hx,
+         metaInfo: Kx,
+         tamed: rx
+       } = xx, vx = !1, Bx = null, ox = 0;
+       const fx = (0, Gx.e)(),
+         cx = fx.Op.YC,
+         Tx = xx => {
+           ox += Xx * (xx / 1e3) % (2 * Math.PI), cx.setRotationEulerY(Bx, ox)
+         };
+       return lx(Ex).then((xx => {
+         if (vx) return;
+         Bx = (0, Yx.f)(Ex, Fx, !0, !0), cx.setPosition(Bx, 0, -Fx, 0), xx.meshApi.updateVariation(Bx, Ex, Hx);
+         const ox = {
+           wool: "Sheared" !== Kx,
+ ... (109 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L178-L179` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/284.js#L306) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/284.js#L178-L179)

```diff
-       let Wr = UW.get(rr);
-       return void 0 === Wr && (Wr = [...RW.keys()].filter((Wr => Wr.startsWith(rr))), UW.set(rr, Wr)), Wr
+       return new Mx(xx, Ux)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L185-L195` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/284.js#L310) · [Before (L185-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/284.js#L185-L195)

```diff
-       const Wr = zW(rr),
-         or = Wr[Math.floor(Math.random() * Wr.length)];
-       if (Wr.length > 1) {
-         const Wr = function(rr, Wr) {
-           const or = `${Wr}\n${rr}`;
-           let mr = pW.get(or);
-           return void 0 === mr && (mr = zW(rr).filter((rr => RW.get(rr).group === Wr)), pW.set(or, mr)), mr
-         }(rr, RW.get(or).group);
-         Wr.length > 1 ? DW.set(or, Wr) : DW.delete(or)
-       }
-       return or
+       return new Jx(xx)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L199` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/284.js#L314) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/284.js#L199)

```diff
-       return DW.get(rr)
+       return new Mx(xx, kx)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L202` → after: `L317-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L317-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/284.js#L317-L327) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/284.js#L202)

```diff
-   40100: (rr, Wr, or) => {
+   39928: (xx, Ex, Hx) => {
+     function Kx(xx) {
+       let Ex = vx[xx];
+       const Hx = xx.split(" ");
+       if (Hx.splice(Hx.length - 2, 2), Hx.length > 0) {
+         const xx = Hx.join(" "),
+           Kx = rx[xx];
+         Kx && (Ex = Kx)
+       }
+       return Ex
+     }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L204-L205` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/284.js#L329-L330) · [Before (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/284.js#L204-L205)

```diff
-       e: () => mr,
-       g: () => Vr
+       c: () => vx,
+       e: () => Kx
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L207-L221` → after: `L332-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L332-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/284.js#L332-L356) · [Before (L207-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/284.js#L207-L221)

```diff
-     const mr = "__default",
-       xr = ["end", "stop", "playerror"];
- 
-     function Vr(rr, Wr) {
-       const or = () => {
-         if (function(rr) {
-             return "loaded" === rr.state() && !rr.playing() && !rr._playLock
-           }(rr)) {
-           for (const Wr of xr) rr.off(Wr, or);
-           rr.unload(), null === Wr || void 0 === Wr || Wr()
-         }
-       };
-       for (const mr of xr) rr.on(mr, or);
-       or()
-     }
+     const rx = {
+         Black: [29, 29, 33],
+         Red: [176, 46, 38],
+         Green: [94, 124, 22],
+         Brown: [131, 84, 50],
+         Blue: [60, 68, 170],
+         Purple: [137, 50, 184],
+         Cyan: [22, 156, 156],
+         "Light Gray": [157, 157, 151],
+         Gray: [71, 79, 82],
+         Pink: [243, 139, 170],
+         Lime: [128, 199, 31],
+         Yellow: [254, 216, 61],
+         "Light Blue": [58, 179, 218],
+         Magenta: [199, 78, 189],
+         Orange: [249, 128, 29],
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/285.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/285.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/285.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/285.js#L4-L6)

```diff
-   40181: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       PartyStripFigures: () => Nr
+   42139: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Kx,
+       f: () => rx
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L8-L100` → after: `L9-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L9-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/285.js#L9-L615) · [Before (L8-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/285.js#L8-L100)

```diff
-     var mr = or(68),
-       xr = or(6422),
-       Vr = or(37476),
-       Zr = or(40189),
-       dr = or(40216),
-       Rr = or(6405),
-       gr = or(39570),
-       Xr = or(39577),
-       nr = or(6413);
- 
-     function Sr(rr) {
-       return (0, gr.b)(rr)
-     }
-     class Er {
-       constructor(rr, Wr, or) {
-         this.container = rr, this.onDone = or, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.yn = () => {
- ... (77 more removed lines; see GitHub link above)
+     const Kx = "The world isn't loaded, so no blocks can be seen.",
+       rx = "The world isn't loaded, so nothing in it can be seen."
+   },
+   42146: (xx, Ex, Hx) => {
+     function Kx(xx) {
+       return !(!xx.lobbyLeaderboardInfo && !xx.lobbyManage)
+     }
+     Hx.d(Ex, {
+       e: () => Kx
+     })
+   },
+   42086: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => jx,
+       f: () => Gx,
+       g: () => dx,
+ ... (591 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L102-L107` → after: `L617-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L617-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/285.js#L617-L620) · [Before (L102-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/285.js#L102-L107)

```diff
-             figures: rr,
-             shown: rr.map((() => !0)),
-             onDrawn: () => {
-               var rr, Wr;
-               Sr.current = !0, null === (rr = Nr.current) || void 0 === rr || rr.drawn(), null === (Wr = nr.current) || void 0 === Wr || Wr.call(nr, !0)
-             }
+             current: () => Hx(xx.current()),
+             watch: Ex => xx.watch((xx => {
+               Ex(Hx(xx))
+             }))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L109-L119` → after: `L622-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L622-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/285.js#L622-L712) · [Before (L109-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/285.js#L109-L119)

```diff
-         }), [zr]);
-       (0, dr.d)(Xr, Vr.f, Dr), (0, mr.useEffect)((() => {
-         var rr;
-         Sr.current = !1, null === (rr = nr.current) || void 0 === rr || rr.call(nr, !1)
-       }), [Dr]);
-       const pr = void 0 !== gr;
-       return (0, mr.useEffect)((() => {
-         if (!pr) return;
-         const rr = new Er(Xr.current, Wr, gr);
-         return Sr.current && rr.drawn(), Nr.current = rr, () => {
-           rr.stop(), Nr.current = null
+         }(),
+         crafting: jx.c.states.crafting,
+         stationItems: {
+           current() {
+             var xx;
+             return (null === (xx = Rx) || void 0 === xx ? void 0 : xx.namesVersion) !== (0, ox.g)() && (Rx = {
+               namesVersion: (0, ox.g)(),
+               items: {
+                 enchantable: Sx((xx => {
+                   const Ex = (0, ox.b)(xx);
+                   return void 0 !== Ex && null !== Yx && Yx.enchantmentPerksOf(Ex).length > 0 || void 0
+                 })),
+                 salvageable: Sx((xx => !(!dx(xx) || null === (0, fx.e)(xx)) || void 0))
+               }
+             }), Rx.items
+           },
+ ... (75 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L121-L125` → after: `L714-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L714-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/285.js#L714-L717) · [Before (L121-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/285.js#L121-L125)

```diff
-       }), [pr, zr]), (0, Br.jsx)("div", {
-         className: "PartyStripFigures",
-         ref: Xr
-       })
-     }))
+       },
+       Qx = {
+         enchantingOffer: jx.c.queries.enchantingOffer
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L127` → after: `L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/285.js#L719) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/285.js#L127)

```diff
-   40216: (rr, Wr, or) => {
+   40052: (xx, Ex, Hx) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L129` → after: `L721-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L721-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/285.js#L721-L726) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/285.js#L129)

```diff
-       d: () => Vr
+       c: () => Kx,
+       g: () => Tx,
+       i: () => Bx,
+       j: () => rx,
+       k: () => ox,
+       o: () => cx
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L131-L149` → after: `L728-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L728-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/285.js#L728-L758) · [Before (L131-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/285.js#L131-L149)

```diff
-     var mr = or(68),
-       xr = or(5164);
- 
-     function Vr(rr, Wr, or) {
-       const Vr = (0, mr.useRef)(null),
-         {
-           width: Zr,
-           height: dr
-         } = (0, xr.d)(rr);
-       (0, mr.useEffect)((() => {
-         const or = Wr(rr.current);
-         return Vr.current = or, () => {
-           or.close(), Vr.current = null
-         }
-       }), [rr, Wr]), (0, mr.useEffect)((() => {
-         Zr <= 0 || dr <= 0 || Vr.current.resize(Zr, dr)
- ... (3 more removed lines; see GitHub link above)
+     class Kx extends Error {
+       constructor() {
+         super(...arguments), this.name = "CoreCorruption"
+       }
+     }
+ 
+     function rx(xx) {
+       return xx instanceof RangeError && /call stack/i.test(xx.message) || xx instanceof Error && "InternalError" === xx.name && /recursion/i.test(xx.message)
+     }
+     const vx = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
+ 
+     function Bx(xx) {
+       var Ex;
+       return xx instanceof WebAssembly.RuntimeError || xx instanceof Kx || rx(xx) && vx.test(null !== (Ex = xx.stack) && void 0 !== Ex ? Ex : "")
+     }
+ 
+ ... (15 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L152` → after: `L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/285.js#L761) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/285.js#L152)

```diff
-   40189: (rr, Wr, or) => {
+   40091: (xx, Ex, Hx) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L156` → after: `L765-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L765-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/285.js#L765-L771) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/285.js#L156)

```diff
-       h: () => Rr
+       i: () => jx,
+       j: () => Yx,
+       l: () => hx,
+       m: () => Px,
+       p: () => Tx,
+       r: () => px,
+       v: () => Zx
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L158-L159` → after: `L773-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L773-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/285.js#L773-L784) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/285.js#L158-L159)

```diff
-     var mr = or(40200),
-       xr = or(40192);
+     class Kx extends Error {
+       constructor(xx) {
+         super(`the join's code did not load: ${xx instanceof Error?xx.message:String(xx)}`, {
+           cause: xx
+         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === xx || void 0 === xx ? void 0 : xx.request
+       }
+     }
+     let rx = null,
+       vx = null,
+       Bx = null;
+     const ox = [];
+     let fx = null;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L162-L216` → after: `L787-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L787-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/285.js#L787-L818) · [Before (L162-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/285.js#L162-L216)

```diff
-       let [or, mr, xr] = rr;
-       return [0, .5, 1].map((rr => ({
-         timeFraction: rr,
-         rotation: {
-           EZ: "catmull-rom-spline",
-           point: [or, mr, xr + (.5 === rr ? Wr : 0)]
-         }
-       })))
-     }
- 
-     function Zr(rr, Wr, or) {
-       return {
-         RZ: 3200,
-         loop: !0,
-         XZ: {
-           Root: {
- ... (39 more removed lines; see GitHub link above)
+       try {
+         xx(Ex)
+       } catch (Hx) {
+         console.error("[bloxd-wasm-client] the game chunk's listener failed", Hx)
+       }
+     }
+ 
+     function Tx() {
+       return fx
+     }
+ 
+     function px(xx) {
+       null === fx ? ox.push(xx) : cx(xx, fx)
+     }
+ 
+     function hx(xx) {
+ ... (16 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L219-L224` → after: `L821-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L821-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/285.js#L821-L843) · [Before (L219-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/285.js#L219-L224)

```diff
-       return mr.set(rr, Wr), rr
-     }
- 
-     function Vr(rr) {
-       var Wr;
-       return null !== (Wr = mr.get(rr)) && void 0 !== Wr ? Wr : null
+       vx = {
+         running: xx,
+         shell: Ex
+       }
+     }
+ 
+     function jx() {
+       return Bx
+     }
+     async function Yx(xx) {
+       const Ex = vx;
+       if ((null === Ex || void 0 === Ex ? void 0 : Ex.running) !== xx) throw new Error("the core's session has ended");
+       const Hx = await hx(Ex.shell.audio).catch((xx => {
+         throw new Kx(xx)
+       }));
+       if (null !== Bx) return Bx;
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/286.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/286.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/286.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/286.js#L4)

```diff
-   53216: (rr, Wr, or) => {
+   40192: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/286.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/286.js#L6)

```diff
-       PostMatchWinners: () => Er
+       default: () => nx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L8-L9` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/286.js#L8) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/286.js#L8-L9)

```diff
-     var mr = or(68),
-       xr = or(1247),
+     var Kx = Hx(1311),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L11-L19` → after: `L10-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L10-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/286.js#L10-L34) · [Before (L11-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/286.js#L11-L19)

```diff
-       Zr = or(37476),
-       dr = or(40189),
-       Rr = or(40216),
-       gr = or(2376),
-       Xr = or(40499),
-       nr = or(40505),
-       Sr = or(1425);
-     const Er = (0, mr.memo)((function(rr) {
-       var Wr, or;
+       vx = Hx(76),
+       Bx = Hx(1857),
+       ox = Hx(1293),
+       fx = Hx(139),
+       cx = Hx(1391),
+       Tx = Hx(2457),
+       px = Hx(1772),
+       hx = Hx(1845),
+       Px = Hx(6036),
+       Zx = Hx(1700),
+       jx = Hx(5980),
+       Yx = Hx(1482);
+     const Sx = 2;
+ 
+     function dx(xx) {
+       return "firstPartyGame" === xx.type ? {
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L21` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/286.js#L36-L37) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/286.js#L21)

```diff
-         view: xr
+         game: Ex,
+         showPlaceholder: Hx
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L23-L41` → after: `L39-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L39-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/286.js#L39-L63) · [Before (L23-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/286.js#L23-L41)

```diff
-       const Er = (0, gr.j)("players"),
-         Br = (0, mr.useRef)(null),
-         Nr = xr.winners.slice(0, (0, Xr.p)(xr)),
-         Ur = xr.winners.length - Nr.length,
-         zr = (0, mr.useMemo)((() => Nr.map((rr => ({
-           cosmetics: (0, Xr.c)(rr, Er.byId),
-           size: 1.15,
-           eC: null,
-           animation: dr.h
-         })))), [xr.Cn]),
-         Dr = (0, mr.useMemo)((() => ({
-           figures: zr,
-           shown: zr.map((() => !0))
-         })), [zr]);
-       return (0, Rr.d)(Br, Zr.f, Dr), (0, Sr.jsxs)("div", {
-         className: "PostMatchWinners",
- ... (3 more removed lines; see GitHub link above)
+       return null !== Ex ? (0, Yx.jsx)(jx.d, {
+         source: dx(Ex),
+         gameWidth: "100%",
+         useLongRatio: !0,
+         entrySource: "customGamePlace"
+       }) : Hx ? (0, Yx.jsx)(jx.c, {
+         gameWidth: "100%",
+         useLongRatio: !0
+       }) : null
+     }
+ 
+     function ux(xx) {
+       var Ex;
+       let {
+         category: Hx,
+         title: Kx,
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L43-L47` → after: `L65-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L65-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/286.js#L65-L79) · [Before (L43-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/286.js#L43-L47)

```diff
-         children: [(0, Sr.jsx)("div", {
-           className: "PostMatchWinnersStage",
-           children: (0, Sr.jsx)("div", {
-             className: "PostMatchWinnersFigures MobPreview",
-             ref: Br
+         px = vx.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
+         Px = vx.bigTiles ? 1 : Sx;
+       return (0, Yx.jsxs)("div", {
+         className: "CustomGamePlacePanel AnimFadeIn",
+         style: Tx,
+         children: [(0, Yx.jsx)("h2", {
+           className: "CustomGamePlacePanelHeading",
+           children: (0, Yx.jsxs)(hx.LinkPreserveSearch, {
+             to: `/custom-games/${encodeURIComponent(Hx)}`,
+             className: "CustomGamePlacePanelTitle SmallTextBold",
+             children: [(0, Yx.jsx)("span", {
+               children: Kx
+             }), (0, Yx.jsx)(Zx.c, {
+               name: "arrow-up"
+             })]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L50-L64` → after: `L82-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L82-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/286.js#L82-L95) · [Before (L50-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/286.js#L50-L64)

```diff
-           className: "PostMatchWinnersNames",
-           children: Nr.map((rr => (0, Sr.jsxs)("div", {
-             className: Vr()("PostMatchWinnersName", {
-               IsLocal: rr.isLocal
-             }),
-             children: [(0, Sr.jsx)("span", {
-               className: "PostMatchWinnersNameText SmallTextBold",
-               children: rr.name
-             }), (0, Sr.jsx)(nr.e, {
-               row: rr
-             })]
-           }, rr.index)))
-         }), Ur > 0 && (0, Sr.jsxs)("div", {
-           className: "PostMatchWinnersMore SmallTextBold",
-           children: ["+", Ur]
+           className: "CustomGamePlacePanelGames",
+           style: {
+             gridTemplateColumns: `repeat(${fx?vx.columnCount:Px}, ${fx?px:"minmax(0, 1fr)"})`,
+             rowGap: fx && vx.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
+           },
+           children: Array.from({
+             length: Bx
+           }, ((xx, Ex) => {
+             var Hx;
+             return (0, Yx.jsx)(Gx, {
+               game: null !== (Hx = cx[Ex]) && void 0 !== Hx ? Hx : null,
+               showPlaceholder: !ox
+             }, Ex)
+           }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L67` → after: `L98-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L98-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/286.js#L98-L231) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/286.js#L67)

```diff
-     }))
+     }
+     const ax = {
+       parkourPlace: xx => (0, Yx.jsxs)("div", {
+         className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
+         children: [(0, Yx.jsxs)("div", {
+           className: "CustomGamePlaceUpper",
+           children: [(0, Yx.jsxs)("div", {
+             className: "CustomGamePlaceMain",
+             children: [(0, Yx.jsxs)("div", {
+               className: "CustomGamePlaceRow",
+               children: [xx(0), xx(2)]
+             }), xx(1)]
+           }), xx(4)]
+         }), (0, Yx.jsxs)("div", {
+           className: "CustomGamePlaceRow",
+           children: [xx(3), xx(5)]
+ ... (118 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L69` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/286.js#L233) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/286.js#L69)

```diff
-   40216: (rr, Wr, or) => {
+   40180: (xx, Ex, Hx) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L71` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/286.js#L235) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/286.js#L71)

```diff
-       d: () => Vr
+       c: () => ux
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L73-L162` → after: `L237-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L237-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/286.js#L237-L253) · [Before (L73-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/286.js#L73-L162)

```diff
-     var mr = or(68),
-       xr = or(5164);
- 
-     function Vr(rr, Wr, or) {
-       const Vr = (0, mr.useRef)(null),
-         {
-           width: Zr,
-           height: dr
-         } = (0, xr.d)(rr);
-       (0, mr.useEffect)((() => {
-         const or = Wr(rr.current);
-         return Vr.current = or, () => {
-           or.close(), Vr.current = null
-         }
-       }), [rr, Wr]), (0, mr.useEffect)((() => {
-         Zr <= 0 || dr <= 0 || Vr.current.resize(Zr, dr)
- ... (74 more removed lines; see GitHub link above)
+     var Kx = Hx(1475),
+       rx = Hx(1299),
+       vx = Hx(1311),
+       Bx = Hx.n(vx),
+       ox = Hx(76),
+       fx = Hx(1834),
+       cx = Hx(4617),
+       Tx = Hx(1391),
+       px = Hx(3806),
+       hx = Hx(1781),
+       Px = Hx(4559),
+       Zx = Hx(4338),
+       jx = Hx(4667),
+       Yx = Hx(1326),
+       Sx = Hx(1482);
+     const dx = 15e3,
+ ... (1 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L166` → after: `L257-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L257-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/286.js#L257-L519) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/286.js#L166)

```diff
-       return null !== (Wr = mr.get(rr)) && void 0 !== Wr ? Wr : null
+       let {
+         eventName: Hx,
+         inPlace: vx = !1,
+         children: ux
+       } = xx;
+       const {
+         t: Rx
+       } = (0, Tx.J)(), tx = rx.i[Hx], [Ax, bx] = (0, ox.useState)((() => Date.now() >= tx.endsAt.getTime())), [Qx, nx] = (0, ox.useState)("overall"), wx = function(xx, Ex) {
+         const {
+           userContext: Hx,
+           isUserContextUpdating: Kx
+         } = (0, Yx.c)(), rx = `${xx}:${Ex}`, [vx, Bx] = (0, ox.useState)({
+           requestKey: rx,
+           leaderboard: {
+             status: "loading"
+           }
+ ... (247 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/287.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/287.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/287.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/287.js#L4)

```diff
-   40203: (rr, Wr, or) => {
+   40215: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L8` → after: `L154-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L154-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/287.js#L154-L159) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/287.js#L8)

```diff
-       m: () => xr
+       m: () => tx,
+       o: () => dx,
+       p: () => Gx,
+       t: () => Bx,
+       v: () => Yx,
+       z: () => Rx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L10-L69` → after: `L161-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L161-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/287.js#L161-L314) · [Before (L10-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/287.js#L10-L69)

```diff
-     const mr = 1024,
-       xr = 16,
-       Vr = 36e4;
-     class Zr {
-       constructor(rr) {
-         this.boneCount = rr, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * rr), this.position = new Float64Array(3 * rr), this.scale = new Float64Array(3 * rr).fill(1), this.touched = new Uint8Arra … [truncated]
-       }
-       clampToLimits() {
-         for (let rr = 0; rr < this.boneCount; rr++)
-           if (0 !== this.touched[rr])
-             for (let Wr = 3 * rr; Wr < 3 * rr + 3; Wr++) {
-               const rr = this.rotation[Wr],
-                 or = this.position[Wr],
-                 Zr = this.scale[Wr];
-               rr >= -36e4 && rr <= Vr || (this.rotation[Wr] = Rr(rr, Vr)), or >= -1024 && or <= mr || (this.position[Wr] = Rr(or, mr)), Zr >= -xr && Zr <= xr || (this.scale[Wr] = Rr(Zr, xr, 1))
-             }
- ... (44 more removed lines; see GitHub link above)
+     var Kx = Hx(4202),
+       rx = Hx(4199),
+       vx = Hx(4727);
+ 
+     function Bx(xx, Ex) {
+       return xx(`achievements:set_${Ex}`)
+     }
+     const ox = {
+       anyLobby: "achievements:countsInAnyLobby",
+       publicLobbies: "achievements:countsInPublicLobbies",
+       publicGames: "achievements:countsInPublicGames",
+       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
+       publicGameVisits: "achievements:countsInPublicGameVisits",
+       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
+       everywhere: "achievements:countsEverywhere"
+     };
+ ... (138 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L72` → after: `L317-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L317-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/287.js#L317-L321) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/287.js#L72)

```diff
-   40200: (rr, Wr, or) => {
+   40204: (xx, Ex, Hx) => {
+     const Kx = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_ … [truncated]
+     (0, Hx(1391).d)(Kx)
+   },
+   40234: (xx, Ex, Hx) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L75` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/287.js#L324-L325) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/287.js#L75)

```diff
-       e: () => dr
+       f: () => jx,
+       h: () => Rx
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L77-L80` → after: `L327-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L327-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/287.js#L327-L346) · [Before (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/287.js#L77-L80)

```diff
-     var mr = or(40212),
-       xr = or(423),
-       Vr = or(2280),
-       Zr = or(40203);
+     var Kx = Hx(76),
+       rx = Hx(2037),
+       vx = Hx.n(rx),
+       Bx = Hx(727),
+       ox = Hx(735),
+       fx = Hx(2225),
+       cx = Hx(1834),
+       Tx = Hx(2056),
+       px = Hx(2047),
+       hx = Hx(1326);
+     const Px = new(vx())({
+         ttl: 6e4,
+         max: 100
+       }),
+       Zx = new Set;
+ 
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L83-L102` → after: `L349-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L349-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/287.js#L349-L395) · [Before (L83-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/287.js#L83-L102)

```diff
-       if ("RZ" in rr) return ar.createAnimationScript(rr);
-       return new Xr(rr).createAnimationScript()
-     }
- 
-     function Rr(rr, Wr, or, xr) {
-       const Vr = rr.RZ <= 0 ? 1 : Wr + or * Math.max(0, xr) / rr.RZ;
-       return rr.gZ === mr.l.LoopOnLastFrame ? Vr % 1 : rr.gZ === mr.l.NoLoop && Vr >= 1 ? null : Math.min(1, Vr)
-     }
-     class gr {
-       createAnimationScript(rr) {
-         const {
-           RZ: Wr,
-           loop: or,
-           XZ: mr
-         } = rr;
-         return {
- ... (4 more removed lines; see GitHub link above)
+       var Ex, Hx, Kx;
+       return `${null!==(Ex=xx.playerUrlId)&&void 0!==Ex?Ex:""}|${null!==(Hx=xx.playerLowerCaseName)&&void 0!==Hx?Hx:""}|${null!==(Kx=xx.achScope)&&void 0!==Kx?Kx:""}|${!0===xx.achAll}`
+     }
+     const Sx = new Set([420, 435]),
+       dx = new WeakSet;
+     const Gx = 1500;
+ 
+     function ux(xx, Ex) {
+       const Hx = Yx(Ex),
+         Kx = Px.get(Hx);
+       if ((null === Kx || void 0 === Kx ? void 0 : Kx.userContext) === xx) return Kx.response;
+       const rx = async function(xx, Ex) {
+         try {
+           return await xx()
+         } catch (Kx) {
+           var Hx;
+ ... (31 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L104-L113` → after: `L397-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L397-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/287.js#L397-L452) · [Before (L104-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/287.js#L104-L113)

```diff
-       createLoopMode(rr) {
-         switch (rr) {
-           case !1:
-             return mr.l.NoLoop;
-           case !0:
-             return mr.l.LoopOnLastFrame;
-           case "hold-on-last-frame":
-             return mr.l.HoldOnLastFrame
-         }
-         throw new Error(`Invalid loop mode schema: ${rr}`)
+     }
+ 
+     function Rx(xx) {
+       const {
+         userContext: Ex,
+         isUserContextUpdating: Hx
+       } = (0, hx.c)(), rx = null === xx || void 0 === xx ? void 0 : xx.playerUrlId, vx = null === xx || void 0 === xx ? void 0 : xx.playerLowerCaseName, Bx = null === xx || void 0 === xx ? void 0 : xx.achScope, ox = null === xx || void 0 === xx ? void 0 : xx.achAll, fx = xx && Yx … [truncated]
+         key: null,
+         userContext: null,
+         state: {
+           status: "loading"
+         }
+       }), [px, Px] = (0, Kx.useState)(0);
+       return (0, Kx.useEffect)((() => {
+         const xx = () => {
+           Px((xx => xx + 1))
+ ... (40 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L115-L390` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/287.js#L454) · [Before (L115-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/287.js#L115-L390)

```diff
-       createNodeSkeletonAnimationScript(rr) {
-         if (null === rr) return null;
-         const Wr = {};
-         for (const or in rr) {
-           const mr = rr[or];
-           Wr[or] = this.createNodeAnimationScript(mr)
-         }
-         return Wr
-       }
-       createNodeAnimationScript(rr) {
-         const {
-           timeline: Wr
-         } = rr, or = Wr.filter((rr => Number.isFinite(rr.timeFraction)));
-         return or.sort(((rr, Wr) => rr.timeFraction - Wr.timeFraction)), {
-           rotation: this.createTimelineFromKeyframes(or, "rotation", Er),
-           position: this.createTimelineFromKeyframes(or, "position", Nr),
- ... (260 more removed lines; see GitHub link above)
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/288.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/288.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468)

#### 1. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6` → after: `L774-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L774-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/288.js#L774-L778) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/288.js#L6)

```diff
-       settleGuestBackupConflict: () => Er
+       e: () => fx,
+       f: () => ox,
+       h: () => hx,
+       l: () => cx,
+       p: () => Px
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L8-L37` → after: `L780-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L780-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/288.js#L780-L837) · [Before (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/288.js#L8-L37)

```diff
-     var mr = or(1323),
-       xr = or(2245),
-       Vr = or(1452),
-       Zr = or(2206),
-       dr = or(20),
-       Rr = or(2599),
-       gr = or(1343),
-       Xr = or(1070),
-       nr = or(1270),
-       Sr = or(2621);
-     async function Er() {
-       try {
-         await Zr.c;
-         const Wr = await nr.userContextManager.getCurrentUserContext(),
-           or = Xr.e.heldConflict();
-         if (null === or) return;
- ... (14 more removed lines; see GitHub link above)
+     var Kx = Hx(142),
+       rx = Hx(4199),
+       vx = Hx(4202),
+       Bx = Hx(4196);
+     const ox = 3,
+       fx = 64,
+       cx = 20,
+       Tx = 64,
+       px = 1;
+     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
+ 
+     function hx() {
+       return {
+         unlocks: (0, Kx.f)(),
+         claims: (0, Kx.f)(),
+         counters: (0, Kx.f)(),
+ ... (42 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L39` → after: `L839-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L839-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/288.js#L839-L840) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/288.js#L39)

```diff
-             return "hasProgress" === Wr.reason && (null === (or = Xr.e.heldConflict()) || void 0 === or ? void 0 : or.pageAccountId) !== rr.pageAccountId ? void Nr("held", rr) : (await Xr.e.settle(), void Nr("hasProgress" === Wr.reason ? "pn" : Wr.reason, rr))
+             const Kx = null !== (Ex = this.setsByGame.get(Hx)) && void 0 !== Ex ? Ex : [];
+             Kx.push(xx), this.setsByGame.set(Hx, Kx)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L41-L60` → after: `L842-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L842-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/288.js#L842-L875) · [Before (L41-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/288.js#L41-L60)

```diff
-           if (!Br(await nr.userContextManager.getCurrentUserContext(), rr)) return void Nr("held", rr);
-           const {
-             backup: mr
-           } = rr;
-           Nr("yielded", rr);
-           const {
-             gameAccountReleased: xr
-           } = Wr, Vr = await (0, Sr.g)(mr, {
-             leftKeepsGameAccount: !xr,
-             gameAccountReleased: xr
-           });
-           if (Vr !== mr.accountId) return void console.error(`The app's guest backup gave the device ${mr.accountId}, but it signed in as ${Vr}`);
-           (0, Rr.f)(await nr.userContextManager.getCurrentUserContext(), "welcomeBack")
-         }(or, mr)
-       } catch (rr) {
-         console.error("Failed to settle the app's guest backup's conflict:", rr)
- ... (4 more removed lines; see GitHub link above)
+       }
+       getAchievementSet(xx) {
+         var Ex;
+         return null !== (Ex = this.setByScope.get(xx)) && void 0 !== Ex ? Ex : null
+       }
+       getAchievementSetsForGame(xx) {
+         var Ex;
+         return null !== (Ex = this.setsByGame.get(xx)) && void 0 !== Ex ? Ex : []
+       }
+       getModeKey(xx) {
+         var Ex, Hx;
+         return null !== (Ex = null === (Hx = this.getAchievementSetsForGame(xx)[0]) || void 0 === Hx ? void 0 : Hx.scope) && void 0 !== Ex ? Ex : xx
+       }
+       getDefinition(xx) {
+         const Ex = (0, Kx.i)(xx),
+           Hx = Ex && this.getAchievementSet(Ex.scope);
+ ... (18 more added lines; see GitHub link above)
```
