# Changed — Bundle Modifications Report (Part 004 / 080)

- **Updated at**: `2026-12-16T01:15 JST`
- **Part**: `4 / 80` (**315** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 003](part-003.md) · [Part 005 →](part-005.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/136.js` (wzxp2c.0107583b → f5x29.8b65fa83 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/136.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00)

#### 17. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L668-L683` → after: `L122-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L122-L123) · [Before (L668-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L668-L683)

```diff
-     function qp(pp) {
-       let {
-         ownedSchematics: op,
-         currentWorldSchematicId: gp,
-         onClose: Zp
-       } = pp;
-       Tp.NotificationProvider.showCustomPopup({
-         body: pp => (0, lp.jsx)(jp, {
-           ownedSchematics: op,
-           currentWorldSchematicId: gp,
-           onClose: pp
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: Zp,
-         unlockPointerKey: "schematicListPopup"
-       })
+     function eD() {
+       zD = null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L701-L726` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L127) · [Before (L701-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L701-L726)

```diff
-       let {
-         game: op
-       } = pp;
-       const gp = (0, ap.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         Zp = (0, Bp.f)(op, gp),
-         bp = (0, Dp.c)(Zp),
-         jp = void 0 !== bp.blurhash;
-       return (0, lp.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [bp.isLoading && !jp && (0, lp.jsx)(Op.d, {
-           loaderType: "Secondary"
-         }), !bp.failed && (null !== bp.src || jp) && (0, lp.jsx)("div", {
-           className: Tp()("SchematicImage", Ip.j, {
-             SchematicImageFadeIn: bp.fadeIn && !jp
-           }),
-           style: (0, Ip.f)(bp),
- ... (10 more removed lines; see GitHub link above)
+       return DD.playerHasRank("developer") || DD.playerHasRank("admin")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L728-L745` → after: `L129-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L129-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L129-L137) · [Before (L728-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L728-L745)

```diff
-   },
-   7631: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => ip
-     });
-     var Zp = gp(64),
-       Tp = gp(1396),
-       zp = gp.n(Tp),
-       Op = gp(7593),
-       Dp = gp(1962),
-       ap = gp(1521),
-       Bp = gp(5936),
-       Ip = gp(6059),
-       lp = gp(1875),
-       bp = gp(5942),
-       jp = gp(7634),
- ... (2 more removed lines; see GitHub link above)
+     const hD = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
+       rD = {
+         terrain: "shaderPackListing:filterTerrain",
+         water: "shaderPackListing:filterWater",
+         models: "shaderPackListing:filterModels",
+         sky: "shaderPackListing:filterSky",
+         sunShadows: "shaderPackListing:filterShadows",
+         strict: "shaderPackListing:filterAllGames"
+       };
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L747-L866` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L139-L140) · [Before (L747-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L747-L866)

```diff
-     function ip(pp) {
-       let {
-         folderName: op,
-         onTexturePackUpdated: Tp,
-         disabled: ip = !1,
-         maxFileSizeMb: Up,
-         packOwner: rp
-       } = pp;
-       const {
-         t: dp
-       } = (0, ap.D)(), [Vp, vp] = (0, Zp.useState)(!1), [Sp, Rp] = (0, Zp.useState)(null), [Fp, Ap] = (0, Zp.useState)(null), yp = (0, Zp.useRef)(null);
-       async function sp(pp) {
-         vp(!0);
-         try {
-           const op = await (0, Bp.o)(pp);
-           if ("customGame" === rp && (0, Ip.h)(op)) return void Rp(dp(Ip.c));
- ... (104 more removed lines; see GitHub link above)
+     function GD(DD, JD) {
+       return DD.withFeatures.includes(JD) ? "with" : DD.withoutFeatures.includes(JD) ? "without" : null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L881-L882` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L143-L144) · [Before (L881-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L881-L882)

```diff
-     function Bp() {
-       return !(0, Op.isMobile)()
+     function BD(DD) {
+       return null === DD ? "with" : "with" === DD ? "without" : null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L886-L917` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L148) · [Before (L886-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L886-L917)

```diff
-       let {
-         disabled: op,
-         openFolderPicker: gp,
-         onFiles: Op
-       } = pp;
-       const {
-         t: Ip
-       } = (0, zp.D)(), lp = (0, Zp.useRef)(null);
-       return (0, ap.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, ap.jsx)("input", {
-           ref: lp,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
- ... (16 more removed lines; see GitHub link above)
+       return "with" === DD ? "only" : null === DD ? "include" : void 0
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L938-L965` → after: `L151-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L151-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L151-L156) · [Before (L938-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L938-L965)

```diff
-     function Cp() {
-       var pp;
-       const [, op] = (0, zp.useReducer)((pp => pp + 1), 0);
- 
-       function gp(pp) {
-         Ip.c.setFromJson(pp, "player");
-         const gp = Ip.c.saveTexturePack(),
-           Zp = Ip.c.toJson();
-         gp.then((pp => {
-           pp && (0, jp.b)(Zp)
-         })), op()
-       }
-       async function Op(pp) {
-         if (Ip.c.getId() !== pp.metaData.id) {
-           if (Ip.c.getId() === Tp.o.CUSTOM && Ip.c.getFromFolderName()) {
-             const pp = lp.NotificationProvider.showPromptPopup({
- ... (12 more removed lines; see GitHub link above)
+     function SD(DD, JD) {
+       const FD = GD(DD, JD),
+         kD = DD => DD.filter((DD => DD !== JD));
+       return {
+         withFeatures: null === FD ? [...DD.withFeatures, JD] : kD(DD.withFeatures),
+         withoutFeatures: "with" === FD ? [...DD.withoutFeatures, JD] : kD(DD.withoutFeatures)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L991-L1032` → after: `L168-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L168-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L168-L180) · [Before (L991-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L991-L1032)

```diff
-       let {
-         id: op,
-         isSelected: gp,
-         setSelected: Op,
-         disabled: Ip = !1
-       } = pp;
-       const [lp, bp] = (0, zp.useState)(!0), [jp, Cp] = (0, zp.useState)(""), [ip, Up] = (0, zp.useState)(""), [rp, dp] = (0, zp.useState)(""), Vp = (0, zp.useRef)({});
-       return (0, zp.useEffect)((() => {
-         (0, Zp.l)(op).then((pp => {
-           var op;
-           pp && (Vp.current = pp, bp(!1), Cp(Vp.current.metaData.name), Up(Vp.current.metaData.author), dp(null !== (op = Vp.current.metaData.previewImage) && void 0 !== op ? op : ""))
-         })).catch((pp => {
-           console.warn(`Failed to fetch texture pack ${op}`, pp)
-         }))
-       }), [op]), (0, qp.jsxs)(ap.b, {
-         level: 3,
- ... (26 more removed lines; see GitHub link above)
+       var JD, FD, sD;
+       const xD = DD.get(fD),
+         dD = (null !== (JD = DD.get(qD)) && void 0 !== JD ? JD : ZD).split(","),
+         uD = DD.get(cD);
+       return {
+         section: "favourites" === xD || "mine" === xD ? xD : "explore",
+         sort: null !== (FD = kD.C.find((JD => JD === DD.get(nD)))) && void 0 !== FD ? FD : CD,
+         withFeatures: hD.filter((DD => dD.includes(DD) && !dD.includes(`-${DD}`))),
+         withoutFeatures: hD.filter((DD => dD.includes(`-${DD}`))),
+         searchQuery: (null === (sD = DD.get(ID)) || void 0 === sD ? void 0 : sD.slice(0, kD.Q)) || null,
+         pageNumber: (0, UD.g)(DD.get(UD.c)),
+         banned: "only" === uD ? "with" : "include" === uD ? null : "without"
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1045-L1048` → after: `L184-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L184-L186) · [Before (L1045-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L1045-L1048)

```diff
-       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const Zp = {};
-       for (const Tp in gp) Zp[Tp] = `\0${Tp}\0`;
-       return pp(op, Zp).replace(/\0(\w+)\0/g, ((pp, op) => gp[op]))
+       var FD;
+       const kD = KD(JD);
+       (0, UD.j)(DD, fD, "explore" === JD.section ? null : JD.section), (0, UD.j)(DD, nD, JD.sort === CD ? null : JD.sort), (0, UD.j)(DD, qD, kD === ZD ? null : kD), (0, UD.j)(DD, ID, JD.searchQuery), (0, UD.j)(DD, cD, null !== (FD = LD(JD.banned)) && void 0 !== FD ? FD : null), ( … [truncated]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1052` → after: `L190-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L190-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L190-L199) · [Before (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L1052)

```diff
-       return null === pp.file ? null : pp.line > 0 ? `${pp.file}:${pp.line}` : pp.file
+       const JD = new URLSearchParams;
+       return bD(JD, {
+         section: "explore",
+         sort: CD,
+         withFeatures: "strict" === DD ? [DD] : [DD, "strict"],
+         withoutFeatures: [],
+         searchQuery: null,
+         pageNumber: 1,
+         banned: "without"
+       }), `${xD}?${JD.toString()}`
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1056-L1059` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L203) · [Before (L1056-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L1056-L1059)

```diff
-       const op = new Map(pp.map((pp => [ap(pp).join("."), pp])));
-       if (0 === op.size) return [];
-       const gp = Ip([...op.values()]);
-       return 0 === gp[0].length ? [] : gp
+       return KD(DD) === ZD
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1063` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L207) · [Before (L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L1063)

```diff
-       return Tp.map((op => op(pp)))
+       return null !== DD.searchQuery || "with" === DD.banned || KD(DD) !== ZD
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1068-L1078` → after: `L211-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L211-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L211-L214) · [Before (L1068-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L1068-L1078)

```diff
-       const op = Tp.map((op => new Set(pp.map(op)))),
-         gp = op.reduce(((pp, op) => pp * op.size), 1),
-         Zp = op.every(((pp, op) => 1 === pp.size || pp.size === Bp[op]));
-       if (gp === pp.length && Zp) return [Tp.filter(((pp, gp) => 1 === op[gp].size)).map((op => op(pp[0])))];
-       let zp = null;
-       for (let Op = 0; Op < Tp.length; Op++) {
-         if (1 === op[Op].size) continue;
-         const gp = lp(pp, Tp[Op]).flatMap(Ip);
-         (null === zp || gp.length < zp.length) && (zp = gp)
-       }
-       return zp
+       return hD.flatMap((JD => {
+         const FD = GD(DD, JD);
+         return "with" === FD ? [JD] : "without" === FD ? [`-${JD}`] : []
+       })).join(",")
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1081-L1088` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L229-L230) · [Before (L1081-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L1081-L1088)

```diff
-     function lp(pp, op) {
-       const gp = new Map;
-       for (const Tp of pp) {
-         var Zp;
-         const pp = op(Tp);
-         gp.set(pp, [...null !== (Zp = gp.get(pp)) && void 0 !== Zp ? Zp : [], Tp])
-       }
-       return [...gp.values()]
+     function MD(DD) {
+       return Math.round(100 * Math.max(0, 1 - 1 / DD))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1104-L1110` → after: `L233-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L233-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L233-L239) · [Before (L1104-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L1104-L1110)

```diff
-     function Ip(pp) {
-       let {
-         value: op,
-         onChange: gp,
-         showAll: Tp,
-         disabled: Ip = !1
-       } = pp;
+     function ND(DD, JD, FD, sD) {
+       const UD = [];
+       DD.isBanned && UD.push({
+         tone: "warning",
+         text: sD("shaderPackListing:ownerBanned"),
+         detail: null
+       });
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1112-L1139` → after: `L241-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L241-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L241-L268) · [Before (L1112-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L1112-L1139)

```diff
-         t: lp
-       } = (0, ap.D)();
-       return (0, Bp.jsxs)("div", {
-         className: zp()("BloxdForm GamemodeForm", {
-           BasicOptions: !Tp
-         }),
-         children: [(0, Bp.jsx)("div", {
-           className: "SectionTitle",
-           children: lp("classic:defaultGamemode")
-         }), (0, Bp.jsx)(Zp.b, {
-           level: 2,
-           className: "SectionBody",
-           children: Op.C.map((pp => Tp || (0, Op.y)(pp) ? (0, Bp.jsx)("button", {
-             type: "button",
-             className: zp()("WorldGamemode", {
-               Selected: op === pp
- ... (12 more removed lines; see GitHub link above)
+         pending: xD
+       } = DD;
+       if (null === DD.brokenError || xD && !xD.error || UD.push({
+           tone: "warning",
+           text: sD("shaderPackListing:ownerBroken"),
+           detail: DD.brokenError
+         }), null !== xD && void 0 !== xD && xD.error) UD.push({
+         tone: "warning",
+         text: sD(JD ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
+         detail: (0, kD.m)(xD.error) ? null : xD.error
+       });
+       else if (xD) {
+         const DD = null === xD.renderNotBefore ? 0 : xD.renderNotBefore - FD,
+           kD = String(Math.ceil(DD / 6e4)),
+           dD = sD(JD ? DD > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : DD > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
+             minutes: kD
+ ... (12 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1143-L1179` → after: `L272-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L272-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L272-L276) · [Before (L1143-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L1143-L1179)

```diff
-       let {
-         mapTypes: op,
-         value: gp,
-         onChange: Tp,
-         showAll: Ip,
-         disabled: lp = !1,
-         children: bp
-       } = pp;
-       const {
-         t: jp
-       } = (0, ap.D)();
-       return (0, Bp.jsxs)("div", {
-         className: zp()("BloxdForm MapTypeForm", {
-           BasicOptions: !Ip
-         }),
-         children: [(0, Bp.jsx)("div", {
- ... (21 more removed lines; see GitHub link above)
+       return Math.max(1, Math.round(DD / 1024))
+     }
+ 
+     function RD(DD, JD, FD) {
+       return DD instanceof sD.c && DD.errorMessageForUser ? DD.errorMessageForUser : JD(FD)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1182` → after: `L279-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L279-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L279-L285) · [Before (L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L1182)

```diff
-   7649: (pp, op, gp) => {
+   9440: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => UD
+     });
+     var kD = FD(66),
+       sD = FD(27);
+ 
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1184` → after: `L287-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L287-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L287-L291) · [Before (L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L1184)

```diff
-       return Op(pp, op)
+       var FD;
+       const [UD, xD] = (0, kD.useState)(null !== (FD = sD.h.getItem(DD)) && void 0 !== FD ? FD : JD);
+       return [UD, JD => {
+         sD.h.setItem(DD, JD), xD(JD)
+       }]
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1188` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L337) · [Before (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L1188)

```diff
-       return Op(zp(pp), zp(op))
+       return DD.slice(0, JD).replace(/[\uD800-\uDBFF]$/, "")
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1192-L1202` → after: `L344-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L344-L346) · [Before (L1192-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L1192-L1202)

```diff
-       var op, gp, Zp, Tp, zp;
-       return {
-         textureOverrides: null !== (op = pp.textureOverrides) && void 0 !== op ? op : {},
-         modelOverrides: null !== (gp = pp.modelOverrides) && void 0 !== gp ? gp : {},
-         skyBoxes: null !== (Zp = pp.skyBoxes) && void 0 !== Zp ? Zp : {},
-         customCss: null !== (Tp = pp.customCss) && void 0 !== Tp ? Tp : {
-           fontFaces: [],
-           classStyles: {}
-         },
-         animations: null !== (zp = pp.animations) && void 0 !== zp ? zp : {}
-       }
+       const JD = DD,
+         FD = null === JD || void 0 === JD ? void 0 : JD.files;
+       return "number" === typeof(null === JD || void 0 === JD ? void 0 : JD.apiVersion) && "string" === typeof JD.name && (null === JD.author || "string" === typeof JD.author) && (void 0 === JD.keepCircleShadows || "boolean" === typeof JD.keepCircleShadows) && "object" === typeof … [truncated]
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1206-L1211` → after: `L350-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L350-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L350-L356) · [Before (L1206-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L1206-L1211)

```diff
-       if (pp === op) return !0;
-       if ("object" !== typeof pp || "object" !== typeof op || null === pp || null === op || Array.isArray(pp) !== Array.isArray(op)) return !1;
-       const gp = pp,
-         Zp = op,
-         Tp = Object.keys(gp);
-       return Tp.length === Object.keys(Zp).length && Tp.every((pp => Object.prototype.hasOwnProperty.call(Zp, pp) && Op(gp[pp], Zp[pp])))
+       return {
+         apiVersion: JD.apiVersion,
+         name: DD.name,
+         author: DD.ownerName,
+         description: DD.description || null,
+         keepCircleShadows: !0 === JD.keepCircleShadows
+       }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1213-L1225` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L358-L359) · [Before (L1213-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L1213-L1225)

```diff
-     gp.d(op, {
-       b: () => Tp,
-       c: () => Zp
-     })
-   },
-   7646: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Op,
-       e: () => Dp
-     });
-     var Zp = gp(2994),
-       Tp = gp(7649);
-     let zp = null;
+     const hD = "Bloxdhub",
+       rD = "https://bloxdhub.com/shaders";
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1228-L1230` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L362) · [Before (L1228-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L1228-L1230)

```diff
-       zp = {
-         pack: pp.metaData.id === Zp.e ? null : pp
-       }
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(DD)}`
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1234` → after: `L368-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L368-L369) · [Before (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L1234)

```diff
-       return !(null === zp || !(0, Tp.c)(zp.pack, pp)) && (zp = null, !0)
+       var JD;
+       return DD === BD || null !== (JD = null === DD || void 0 === DD ? void 0 : DD.startsWith(LD)) && void 0 !== JD && JD
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L1236-L1237` → after: `L371-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L371-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L371-L383) · [Before (L1236-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L1236-L1237)

```diff
-   },
-   37600: () => {}
+ 
+     function fD(DD, JD) {
+       return `shaderPacks/${DD}/${JD}.json`
+     }
+ 
+     function nD(DD, JD, FD, kD) {
+       return null === JD.renderId ? qD(DD, JD.baselineVersion, FD, kD) : `${DD}/${function(DD,JD,FD,kD){return`shaderPacks/${DD}/${JD}/${FD}-${kD}.webp`}(JD.packId,JD.renderId,FD,kD)}`
+     }
+ 
+     function qD(DD, JD, FD, kD) {
+       return `${DD}/${function(DD,JD,FD){return`shaderPacks/baseline/${DD}/${JD}-${FD}.webp`}(JD,FD,kD)}`
+     }
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/137.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/137.js` (63 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L4-L54` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L4) · [Before (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L4-L54)

```diff
-   7603: (pp, op, gp) => {
-     var Zp = gp(7610);
- 
-     function Tp() {}
- 
-     function zp() {}
-     zp.resetWarningCache = Tp, pp.exports = function() {
-       function pp(pp, op, gp, Tp, zp, Op) {
-         if (Op !== Zp) {
-           var Dp = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw Dp.name = "Invariant Violation", Dp
-         }
-       }
- 
-       function op() {
-         return pp
- ... (35 more removed lines; see GitHub link above)
+   44740: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L56-L57` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L6) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L56-L57)

```diff
-       b: () => bp,
-       d: () => qp
+       e: () => pD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L59-L67` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L8-L34) · [Before (L59-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L59-L67)

```diff
-     var Zp = gp(64),
-       Tp = gp(1840),
-       zp = gp(1521),
-       Op = gp(1962),
-       Dp = gp(6261),
-       ap = gp(7556),
-       Bp = gp(1607),
-       Ip = gp(1655),
-       lp = gp(1620);
+     var kD = FD(9509),
+       sD = FD(4850),
+       UD = FD(7772),
+       xD = FD(44746),
+       dD = FD(1349);
+     const uD = {
+       none: {
+         title: "shaderPack:choiceNone",
+         subtitle: "shaderPack:noneSubtitle"
+       },
+       low: {
+         title: "shaderPack:choiceLow",
+         subtitle: "shaderPack:lowSubtitle"
+       },
+       high: {
+         title: "shaderPack:choiceHigh",
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L71-L77` → after: `L38-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L38-L43) · [Before (L71-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L71-L77)

```diff
-         loading: op,
-         schematics: gp,
-         onSchematicPicked: Zp,
-         selectedSchematicIdList: Tp = [],
-         disableAutoExport: ap
-       } = pp;
-       const {
+         value: JD,
+         onChange: FD,
+         busy: pD,
+         presetsDisabled: zD,
+         onlyNone: jD,
+         ownPackName: tD,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L79-L102` → after: `L45-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L45-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L45-L69) · [Before (L79-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L79-L102)

```diff
-       } = (0, zp.D)();
-       return (0, lp.jsxs)("div", {
-         className: "SchematicList",
-         children: [op && (0, lp.jsx)(Op.d, {}), !op && 0 === gp.length && (0, lp.jsx)("div", {
-           className: "NoSchematicsText",
-           children: Bp("worldBuilder:noSavedSchematic")
-         }), !op && gp.map((pp => (0, lp.jsx)(Dp.e, {
-           source: {
-             type: "schematic",
-             schematic: pp
-           },
-           gameWidth: "25%",
-           useLongRatio: !0,
-           onClick: () => {
-             Zp(pp)
-           },
- ... (8 more removed lines; see GitHub link above)
+       } = DD;
+       const yD = xD.c.map((DD => {
+         const JD = uD[DD];
+         return {
+           value: DD,
+           label: (0, dD.jsxs)(dD.Fragment, {
+             children: [(0, dD.jsx)("span", {
+               className: "ShaderPackChoiceTitle",
+               children: eD(JD.title)
+             }), (0, dD.jsx)("span", {
+               className: "ShaderPackChoiceSubtitle",
+               children: "custom" === DD && null !== tD ? (0, UD.f)(eD, "shaderPack:customSubtitlePack", {
+                 name: tD
+               }) : eD(JD.subtitle)
+             })]
+           }),
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L108-L112` → after: `L92-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L92-L93) · [Before (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L108-L112)

```diff
-         ownedSchematics: op,
-         currentWorldSchematicId: gp,
-         onClose: Tp
-       } = pp;
-       const {
+         diagnostics: JD,
+         more: FD = 0,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L114-L136` → after: `L95-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L95-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L95-L112) · [Before (L114-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L114-L136)

```diff
-       } = (0, zp.D)(), [Dp, jp] = (0, Zp.useState)(null);
-       return (0, lp.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === Dp && (0, lp.jsxs)(lp.Fragment, {
-           children: [(0, lp.jsx)(Ip.b, {
-             role: "heading",
-             "aria-level": 1,
-             children: Op("worldBuilder:schematicList")
-           }), (0, lp.jsxs)("div", {
-             className: "SchematicPopupBody",
-             children: [(0, lp.jsx)("h2", {
-               className: "SchematicPopupSubtitle",
-               children: Op("worldBuilder:clickSchematicForOptions")
-             }), (0, lp.jsx)(Bp.b, {
-               level: 2,
-               className: "SchematicPopupSchematicListContainer",
- ... (7 more removed lines; see GitHub link above)
+       } = DD;
+       return (0, UD.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [JD.map(((DD, JD) => {
+           const FD = (0, sD.d)(DD),
+             dD = function(DD, JD) {
+               const FD = (0, sD.c)(null !== DD && void 0 !== DD ? DD : []);
+               if (0 === FD.length) return null;
+               return FD.map((DD => DD.map((DD => JD(xD[DD]))).join(", "))).join("; ")
+             }(DD.variants, kD);
+           return (0, UD.jsxs)("li", {
+             children: [FD && (0, UD.jsx)("span", {
+               className: "ShaderPackDiagnosticLocation",
+               children: FD
+             }), DD.message, dD && (0, UD.jsx)("span", {
+               className: "ShaderPackDiagnosticVariants",
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L139-L148` → after: `L115-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L115-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L115-L119) · [Before (L139-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L139-L148)

```diff
-           })]
-         }), null !== Dp && (0, lp.jsx)(ap.l, {
-           schematic: Dp,
-           inSourceWorld: Dp.schematicId === gp,
-           onSchematicUpdate: pp => {
-             jp(pp)
-           },
-           onClose: () => {
-             jp(null), Tp()
-           }
+           }, JD)
+         })), FD > 0 && (0, UD.jsx)("li", {
+           children: kD("shaderPack:moreErrors", {
+             count: String(FD)
+           })
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L155-L187` → after: `L126-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L126-L129) · [Before (L155-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L155-L187)

```diff
-         ownedSchematics: op,
-         currentWorldSchematicId: gp,
-         onClose: Zp
-       } = pp;
-       Tp.NotificationProvider.showCustomPopup({
-         body: pp => (0, lp.jsx)(jp, {
-           ownedSchematics: op,
-           currentWorldSchematicId: gp,
-           onClose: pp
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: Zp,
-         unlockPointerKey: "schematicListPopup"
-       })
-     }
-   },
- ... (17 more removed lines; see GitHub link above)
+         className: JD,
+         label: FD,
+         diagnostics: sD,
+         t: xD
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L189-L209` → after: `L131-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L131-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L131-L139) · [Before (L189-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L189-L209)

```diff
-       const gp = (0, ap.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         Zp = (0, Bp.f)(op, gp),
-         bp = (0, Dp.c)(Zp),
-         jp = void 0 !== bp.blurhash;
-       return (0, lp.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [bp.isLoading && !jp && (0, lp.jsx)(Op.d, {
-           loaderType: "Secondary"
-         }), !bp.failed && (null !== bp.src || jp) && (0, lp.jsx)("div", {
-           className: Tp()("SchematicImage", Ip.j, {
-             SchematicImageFadeIn: bp.fadeIn && !jp
-           }),
-           style: (0, Ip.f)(bp),
-           children: (0, lp.jsx)(Ip.c, {
-             image: bp
-           })
- ... (5 more removed lines; see GitHub link above)
+       return 0 === sD.length ? null : (0, UD.jsxs)(UD.Fragment, {
+         children: [(0, UD.jsxs)("div", {
+           className: JD,
+           children: [(0, UD.jsx)(kD.e, {
+             name: "triangle-exclamation"
+           }), " ", xD(FD)]
+         }), (0, UD.jsx)(dD, {
+           diagnostics: sD,
+           t: xD
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L214` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L144) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L214)

```diff
-   7631: (pp, op, gp) => {
+   9471: (DD, JD, FD) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L216` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L146-L147) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L216)

```diff
-       d: () => ip
+       c: () => hD,
+       e: () => rD
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L218-L219` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L149-L150) · [Before (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L218-L219)

```diff
-     var Zp = gp(64),
-       Tp = gp(1396),
+     var kD = FD(66),
+       sD = FD(1319),
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L221-L225` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L152) · [Before (L221-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L221-L225)

```diff
-       Op = gp(7593),
-       Dp = gp(1962),
-       ap = gp(1521),
-       Bp = gp(5936),
-       Ip = gp(6059),
+       xD = FD(7723),
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L227-L230` → after: `L154-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L154-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L154-L160) · [Before (L227-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L227-L230)

```diff
-       bp = gp(5942),
-       jp = gp(7634),
-       qp = gp(7642),
-       Cp = gp(1620);
+       uD = FD(1788),
+       pD = FD(1447),
+       zD = FD(9476),
+       jD = FD(5924),
+       tD = FD(7772),
+       eD = FD(7781),
+       yD = FD(1349);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L234-L238` → after: `L164-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L164-L167) · [Before (L234-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L234-L238)

```diff
-         folderName: op,
-         onTexturePackUpdated: Tp,
-         disabled: ip = !1,
-         maxFileSizeMb: Up,
-         packOwner: rp
+         busy: JD,
+         disabled: FD,
+         onFiles: kD,
+         footer: sD
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L242-L281` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L171) · [Before (L242-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L242-L281)

```diff
-       } = (0, ap.D)(), [Vp, vp] = (0, Zp.useState)(!1), [Sp, Rp] = (0, Zp.useState)(null), [Fp, Ap] = (0, Zp.useState)(null), yp = (0, Zp.useRef)(null);
-       async function sp(pp) {
-         vp(!0);
-         try {
-           const op = await (0, Bp.o)(pp);
-           if ("customGame" === rp && (0, Ip.h)(op)) return void Rp(dp(Ip.c));
-           if (void 0 !== Up) {
-             const pp = JSON.stringify(op).length / 1048576;
-             if (pp > Up) return void Rp(dp("customTexturePack:packTooBig", {
-               size: pp.toFixed(1),
-               max: Up
-             }))
-           }
-           Rp(null), Ap(null), Tp(op), yp.current = op,
-             function(pp, op) {
-               const Zp = pp.modelOverrides;
- ... (24 more removed lines; see GitHub link above)
+       } = (0, pD.I)(), {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L294-L309` → after: `L184-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L184-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L184-L190) · [Before (L294-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L294-L309)

```diff
-         className: "CustomTexturePackContainer",
-         children: [(0, Cp.jsxs)("div", {
-           className: "CustomTextureWarning",
-           children: [dp("settingsMenu:customTextureWarning"), ".", (0, Cp.jsx)("br", {}), dp("settingsMenu:viewDocumentation"), ":", " ", (0, Cp.jsx)("a", {
-             href: "https://github.com/Bloxdy/texturePacks",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "github.com/Bloxdy/texturePacks"
-           })]
-         }), Sp && (0, Cp.jsxs)("div", {
-           className: "CustomTextureError",
-           children: [dp("general:error"), ": ", Sp]
-         }), Fp && (0, Cp.jsx)("div", {
-           className: "CustomTextureError",
-           children: Fp
-         }), (0, Cp.jsxs)("div", {
+         ...jD({
+           className: UD()("ShaderPackDropZone", {
+             ActiveDrag: hD,
+             Disabled: FD
+           })
+         }),
+         children: [(0, yD.jsx)("input", {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L311-L333` → after: `L192-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L192-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L192-L196) · [Before (L311-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L311-L333)

```diff
-             className: zp()("CustomTextureFolderUpload", {
-               ActiveDrag: kp,
-               Disabled: ip
-             })
-           }),
-           children: [(0, Cp.jsx)("input", {
-             ...Lp({
-               webkitdirectory: "true"
-             })
-           }), Vp && (0, Cp.jsx)("div", {
-             className: "CustomTextureFolderUploadLoading",
-             children: (0, Cp.jsx)(Dp.d, {})
-           }), !Vp && !kp && op && (0, Cp.jsxs)(Cp.Fragment, {
-             children: [(0, Cp.jsx)("div", {
-               className: "CustomTextureFolderUploadIcon Active",
-               children: (0, Cp.jsx)(lp.e, {
- ... (7 more removed lines; see GitHub link above)
+             webkitdirectory: "true"
+           })
+         }), (0, yD.jsxs)("div", {
+           className: "ShaderPackDropZoneBody",
+           children: [JD && (0, yD.jsx)(dD.c, {}), !JD && (0, yD.jsxs)(yD.Fragment, {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L335` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L198) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L335)

```diff
-               className: "CustomTextureFolderUploadIcon",
+               className: "ShaderPackDropZoneIcon",
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L340-L341` → after: `L203-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L203-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L203-L208) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L340-L341)

```diff
-               className: "CustomTextureFolderUploadInstructions",
-               children: dp((0, qp.d)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
+               className: "ShaderPackDropZoneInstructions",
+               children: zD((0, eD.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
+             }), (0, yD.jsx)(eD.e, {
+               disabled: FD,
+               openFolderPicker: rD,
+               onFiles: kD
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L354` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L244) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L354)

```diff
-   7642: (pp, op, gp) => {
+   44748: (DD, JD, FD) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L356-L357` → after: `L246-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L246-L247) · [Before (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L356-L357)

```diff
-       b: () => Ip,
-       d: () => Bp
+       c: () => GD,
+       e: () => BD
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L359-L364` → after: `L249-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L249-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L249-L266) · [Before (L359-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L359-L364)

```diff
-     var Zp = gp(64),
-       Tp = gp(1954),
-       zp = gp(1521),
-       Op = gp(106),
-       Dp = gp(5889),
-       ap = gp(1620);
+     var kD = FD(66),
+       sD = FD(1952),
+       UD = FD(1942),
+       xD = FD(18),
+       dD = FD(2711),
+       uD = FD(2088),
+       pD = FD(121),
+       zD = FD(105),
+       jD = FD(39045),
+       tD = FD(7630),
+       eD = FD(1349);
+ 
+     function yD() {
+       const {
+         gameState: DD
+       } = (0, xD.p)(["gameState"]);
+ ... (2 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L367` → after: `L269-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L269-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L269-L293) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L367)

```diff
-       return !(0, Op.isMobile)()
+       const {
+         pathname: DD,
+         search: JD
+       } = (0, sD.p)();
+       return function() {
+         let FD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${DD}${JD}`;
+         (0, tD.J)(FD), (0, uD.i)()
+       }
+     }
+ 
+     function rD(DD) {
+       const JD = hD(),
+         FD = (0, UD.useNavigatePreserveSearch)(),
+         sD = (0, kD.useRef)(!1);
+       return kD => {
+         if ("newTab" !== DD) return "inPlace" === DD ? (JD(), void FD(kD)) : void(sD.current || (sD.current = !0, async function() {
+ ... (9 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L372-L374` → after: `L298-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L298-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L298-L353) · [Before (L372-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L372-L374)

```diff
-         disabled: op,
-         openFolderPicker: gp,
-         onFiles: Op
+         to: JD,
+         className: FD,
+         children: kD
+       } = DD;
+       const sD = yD(),
+         xD = hD(),
+         dD = rD(sD);
+       return "leaveGame" === sD ? (0, eD.jsx)("a", {
+         className: FD,
+         role: "link",
+         tabIndex: 0,
+         "data-pad-focusable": !0,
+         onClick: () => {
+           dD(JD)
+         },
+         onKeyDown: DD => {
+ ... (40 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L377-L378` → after: `L356-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L356-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L356-L359) · [Before (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L377-L378)

```diff
-         t: Ip
-       } = (0, zp.D)(), lp = (0, Zp.useRef)(null);
+         name: hD,
+         author: rD,
+         description: GD
+       } = JD.manifest;
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L380-L400` → after: `L361-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L361-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L361-L394) · [Before (L380-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L380-L400)

```diff
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, ap.jsx)("input", {
-           ref: lp,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(pp) {
-             const op = Array.from(pp.target.files);
-             pp.target.value = "", Op(op)
-           }
-         }), Bp() && (0, ap.jsx)(Tp.d, {
-           disabled: op,
-           onClick: gp,
-           children: Ip("general:chooseFolder")
-         }), (0, ap.jsx)(Tp.d, {
- ... (5 more removed lines; see GitHub link above)
+         className: sD()("SettingBox ShaderPackSummary", {
+           KeptAside: FD
+         }),
+         children: [(0, zD.jsxs)("div", {
+           className: "ShaderPackSummaryHeader",
+           children: [(0, zD.jsxs)("div", {
+             children: [(0, zD.jsx)("div", {
+               className: "ShaderPackName",
+               children: hD
+             }), rD && (0, zD.jsx)("div", {
+               className: "ShaderPackAuthor",
+               children: (0, dD.f)(eD, "shaderPack:byAuthor", {
+                 author: rD
+               })
+             }), GD && (0, zD.jsx)("div", {
+               className: "ShaderPackDescription",
+ ... (18 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L405` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L399) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L405)

```diff
-   7625: (pp, op, gp) => {
+   44750: (DD, JD, FD) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L407-L408` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L401) · [Before (L407-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L407-L408)

```diff
-       c: () => Cp,
-       f: () => ip
+       c: () => hD
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L410-L413` → after: `L403-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L403-L404) · [Before (L410-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L410-L413)

```diff
-     var Zp = gp(5936),
-       Tp = gp(2994),
-       zp = gp(64),
-       Op = gp(1396),
+     FD(66);
+     var kD = FD(1319),
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L415-L425` → after: `L406-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L406-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L406-L430) · [Before (L415-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L415-L425)

```diff
-       ap = gp(1607),
-       Bp = gp(1962),
-       Ip = gp(5932),
-       lp = gp(1840),
-       bp = gp(7631),
-       jp = gp(7646),
-       qp = gp(1620);
- 
-     function Cp() {
-       var pp;
-       const [, op] = (0, zp.useReducer)((pp => pp + 1), 0);
+       UD = FD(5579),
+       xD = FD(1788),
+       dD = FD(5555),
+       uD = FD(9502),
+       pD = FD(9466),
+       zD = FD(44746),
+       jD = FD(1349);
+     const tD = {
+         ready: "shaderPack:statusReady",
+         readyAfterReload: "shaderPack:statusReadyAfterReload",
+         noWebGpu: "shaderPack:statusNoWebGpu",
+         offNoWebGpu: "shaderPack:statusOffNoWebGpu",
+         failed: "shaderPack:statusFailed",
+         failedRecheck: "shaderPack:statusFailedRecheck",
+         wrongApiVersion: "shaderPack:statusWrongApiVersion",
+         checking: "shaderPack:statusChecking",
+ ... (9 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L427-L472` → after: `L432-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L432-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L432-L434) · [Before (L427-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L427-L472)

```diff
-       function gp(pp) {
-         Ip.c.setFromJson(pp, "player");
-         const gp = Ip.c.saveTexturePack(),
-           Zp = Ip.c.toJson();
-         gp.then((pp => {
-           pp && (0, jp.b)(Zp)
-         })), op()
-       }
-       async function Op(pp) {
-         if (Ip.c.getId() !== pp.metaData.id) {
-           if (Ip.c.getId() === Tp.o.CUSTOM && Ip.c.getFromFolderName()) {
-             const pp = lp.NotificationProvider.showPromptPopup({
-               title: "settingsMenu:loseChangesTitle",
-               subtitle: "settingsMenu:loseChangesSubtitle",
-               confirmText: "general:continue",
-               destructive: !0,
- ... (30 more removed lines; see GitHub link above)
+     function yD(DD, JD, FD) {
+       const kD = void 0 !== JD.preset ? eD[DD] : void 0;
+       return void 0 !== kD ? kD : "failed" === DD && FD ? "shaderPack:notThisBrowser" : "failedRecheck" === DD && JD.listing ? "shaderPack:statusFailedRecheckListed" : tD[DD]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L477-L480` → after: `L440-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L440-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L440-L445) · [Before (L477-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L477-L480)

```diff
-         id: op,
-         isSelected: gp,
-         setSelected: Op,
-         disabled: Ip = !1
+         stored: kD,
+         checking: tD,
+         webGpuUsable: eD,
+         changePending: hD,
+         compiler: rD,
+         t: GD
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L482-L515` → after: `L447-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L447-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L447-L481) · [Before (L482-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L482-L515)

```diff
-       const [lp, bp] = (0, zp.useState)(!0), [jp, Cp] = (0, zp.useState)(""), [ip, Up] = (0, zp.useState)(""), [rp, dp] = (0, zp.useState)(""), Vp = (0, zp.useRef)({});
-       return (0, zp.useEffect)((() => {
-         (0, Zp.l)(op).then((pp => {
-           var op;
-           pp && (Vp.current = pp, bp(!1), Cp(Vp.current.metaData.name), Up(Vp.current.metaData.author), dp(null !== (op = Vp.current.metaData.previewImage) && void 0 !== op ? op : ""))
-         })).catch((pp => {
-           console.warn(`Failed to fetch texture pack ${op}`, pp)
-         }))
-       }), [op]), (0, qp.jsxs)(ap.b, {
-         level: 3,
-         "data-pad-focusable": !0,
-         "aria-disabled": Ip || void 0,
-         className: Dp()("TexturePack", {
-           Selected: gp,
-           Custom: op === Tp.o.CUSTOM,
-           Disabled: Ip
- ... (18 more removed lines; see GitHub link above)
+       const BD = (0, zD.h)(kD, tD, eD, hD, rD),
+         LD = "failed" === BD || "failedRecheck" === BD,
+         SD = LD || "wrongApiVersion" === BD || "noCompiler" === BD,
+         fD = "ready" === BD || "readyAfterReload" === BD,
+         nD = fD ? kD.validation.offInStrict : [],
+         qD = LD ? (0, uD.d)(kD.validation) : null,
+         ID = null !== (JD = null === qD || void 0 === qD ? void 0 : qD.warnings) && void 0 !== JD ? JD : fD && null !== (FD = kD.validation.warnings) && void 0 !== FD ? FD : [];
+       return (0, jD.jsxs)(jD.Fragment, {
+         children: [(0, jD.jsxs)("div", {
+           className: sD()("ShaderPackStatus", {
+             Ready: "ready" === BD,
+             Failed: SD
+           }),
+           children: ["ready" === BD && (0, jD.jsx)(xD.e, {
+             name: "circle-check"
+           }), SD && (0, jD.jsx)(xD.e, {
+ ... (19 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L520` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L486) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L520)

```diff
-   7634: (pp, op, gp) => {
+   44746: (DD, JD, FD) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L523-L524` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L490-L491) · [Before (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L523-L524)

```diff
-       i: () => Op,
-       m: () => zp
+       g: () => dD,
+       h: () => uD
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L526-L527` → after: `L493-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L493-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L493-L505) · [Before (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L526-L527)

```diff
-     var Zp = gp(5607);
-     const Tp = [pp => pp.strict ? "strict" : "nonStrict", pp => pp.program];
+     var kD = FD(5555),
+       sD = FD(9509),
+       UD = FD(9517);
+     const xD = ["none", ...sD.SHADER_PACK_PRESETS, "custom"];
+ 
+     function dD(DD) {
+       return null === DD ? "none" : (0, sD.isShaderPackPreset)(DD.preset) ? DD.preset : "custom"
+     }
+ 
+     function uD(DD, JD, FD, sD, xD) {
+       const dD = (0, UD.storedPackOutcome)(DD, xD);
+       return "none" === dD.kind ? "noCompiler" === dD.reason ? JD ? "checking" : "noCompiler" : "presetOff" === dD.reason ? (0, UD.shaderPackNeedsCheck)(DD, xD) ? pD(JD, FD) : "failedRecheck" : "otherApiVersion" === dD.reason ? "wrongApiVersion" : "failed" : (0, kD.j)() ? "harnes … [truncated]
+     }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L530-L533` → after: `L508-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L508-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L508-L557) · [Before (L530-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L530-L533)

```diff
-       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const Zp = {};
-       for (const Tp in gp) Zp[Tp] = `\0${Tp}\0`;
-       return pp(op, Zp).replace(/\0(\w+)\0/g, ((pp, op) => gp[op]))
+       return DD ? "checking" : !1 === JD ? "noWebGpu" : "unchecked"
+     }
+ 
+     function zD(DD, JD, FD, kD) {
+       return FD || jD(DD, kD) || jD(JD, kD)
+     }
+ 
+     function jD(DD, JD) {
+       const FD = (0, UD.storedPackOutcome)(DD, JD);
+       return "none" !== FD.kind || "noCompiler" === FD.reason || "presetOff" === FD.reason && null !== DD && null !== JD && (0, UD.shaderPackNeedsCheck)(DD, JD)
+     }
+   },
+   7630: (DD, JD, FD) => {
+     FD.d(JD, {
+       $: () => xD,
+       C: () => RD,
+ ... (34 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L537` → after: `L562-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L562-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L562-L570) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L537)

```diff
-       return null === pp.file ? null : pp.line > 0 ? `${pp.file}:${pp.line}` : pp.file
+       zD = DD
+     }
+ 
+     function tD() {
+       return zD
+     }
+ 
+     function eD() {
+       zD = null
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L541-L544` → after: `L574-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L574-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L574-L587) · [Before (L541-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L541-L544)

```diff
-       const op = new Map(pp.map((pp => [ap(pp).join("."), pp])));
-       if (0 === op.size) return [];
-       const gp = Ip([...op.values()]);
-       return 0 === gp[0].length ? [] : gp
+       return DD.playerHasRank("developer") || DD.playerHasRank("admin")
+     }
+     const hD = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
+       rD = {
+         terrain: "shaderPackListing:filterTerrain",
+         water: "shaderPackListing:filterWater",
+         models: "shaderPackListing:filterModels",
+         sky: "shaderPackListing:filterSky",
+         sunShadows: "shaderPackListing:filterShadows",
+         strict: "shaderPackListing:filterAllGames"
+       };
+ 
+     function GD(DD, JD) {
+       return DD.withFeatures.includes(JD) ? "with" : DD.withoutFeatures.includes(JD) ? "without" : null
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L548` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L591) · [Before (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L548)

```diff
-       return Tp.map((op => op(pp)))
+       return null === DD ? "with" : "with" === DD ? "without" : null
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L553-L563` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L595) · [Before (L553-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L553-L563)

```diff
-       const op = Tp.map((op => new Set(pp.map(op)))),
-         gp = op.reduce(((pp, op) => pp * op.size), 1),
-         Zp = op.every(((pp, op) => 1 === pp.size || pp.size === Bp[op]));
-       if (gp === pp.length && Zp) return [Tp.filter(((pp, gp) => 1 === op[gp].size)).map((op => op(pp[0])))];
-       let zp = null;
-       for (let Op = 0; Op < Tp.length; Op++) {
-         if (1 === op[Op].size) continue;
-         const gp = lp(pp, Tp[Op]).flatMap(Ip);
-         (null === zp || gp.length < zp.length) && (zp = gp)
-       }
-       return zp
+       return "with" === DD ? "only" : null === DD ? "include" : void 0
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L567-L571` → after: `L599-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L599-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L599-L603) · [Before (L567-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L567-L571)

```diff
-       const gp = new Map;
-       for (const Tp of pp) {
-         var Zp;
-         const pp = op(Tp);
-         gp.set(pp, [...null !== (Zp = gp.get(pp)) && void 0 !== Zp ? Zp : [], Tp])
+       const FD = GD(DD, JD),
+         kD = DD => DD.filter((DD => DD !== JD));
+       return {
+         withFeatures: null === FD ? [...DD.withFeatures, JD] : kD(DD.withFeatures),
+         withoutFeatures: "with" === FD ? [...DD.withoutFeatures, JD] : kD(DD.withoutFeatures)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L575-L596` → after: `L606-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L606-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L606-L612) · [Before (L575-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L575-L596)

```diff
-   },
-   54967: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       runClientGameMessage: () => wp
-     });
-     var Zp = gp(3384),
-       Tp = gp(792),
-       zp = gp(3415),
-       Op = gp(1817),
-       Dp = gp(37602),
-       ap = gp(7593),
-       Bp = gp(1396),
-       Ip = gp.n(Bp),
-       lp = gp(64),
-       bp = gp(1840),
-       jp = gp(1954),
- ... (6 more removed lines; see GitHub link above)
+     const fD = "section",
+       nD = "sort",
+       qD = "filters",
+       ID = "q",
+       cD = "banned",
+       CD = "popular",
+       ZD = "strict";
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L599-L659` → after: `L615-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L615-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L615-L633) · [Before (L599-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L599-L659)

```diff
-       let {
-         onFilePicked: op
-       } = pp;
-       const {
-         t: gp
-       } = (0, Cp.D)(), [Zp, Tp] = (0, lp.useState)(null), {
-         getRootProps: zp,
-         getInputProps: Op,
-         isDragActive: Dp
-       } = (0, ap.d)({
-         onDrop: pp => {
-           pp.length > 0 && Tp(pp[0])
-         },
-         useFsAccessApi: !1
-       }), Bp = Zp && Zp.size > 1024 * qp.Xc;
-       return (0, dp.jsxs)("div", {
- ... (45 more removed lines; see GitHub link above)
+       var JD, FD, sD;
+       const xD = DD.get(fD),
+         dD = (null !== (JD = DD.get(qD)) && void 0 !== JD ? JD : ZD).split(","),
+         uD = DD.get(cD);
+       return {
+         section: "favourites" === xD || "mine" === xD ? xD : "explore",
+         sort: null !== (FD = kD.C.find((JD => JD === DD.get(nD)))) && void 0 !== FD ? FD : CD,
+         withFeatures: hD.filter((DD => dD.includes(DD) && !dD.includes(`-${DD}`))),
+         withoutFeatures: hD.filter((DD => dD.includes(`-${DD}`))),
+         searchQuery: (null === (sD = DD.get(ID)) || void 0 === sD ? void 0 : sD.slice(0, kD.Q)) || null,
+         pageNumber: (0, UD.g)(DD.get(UD.c)),
+         banned: "only" === uD ? "with" : "include" === uD ? null : "without"
+       }
+     }
+ 
+     function bD(DD, JD) {
+ ... (3 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L663-L708` → after: `L637-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L637-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L637-L646) · [Before (L663-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L663-L708)

```diff
-       let {
-         ownedSchematics: op,
-         onClose: gp,
-         onChosenPreset: Zp,
-         onChosenFile: Tp
-       } = pp;
-       const {
-         t: zp
-       } = (0, Cp.D)();
-       return (0, dp.jsxs)(dp.Fragment, {
-         children: [(0, dp.jsx)(rp.b, {
-           role: "heading",
-           "aria-level": 1,
-           children: zp("worldBuilder:loadSchematic")
-         }), (0, dp.jsxs)("div", {
-           className: "SchematicPopupBody",
- ... (30 more removed lines; see GitHub link above)
+       const JD = new URLSearchParams;
+       return bD(JD, {
+         section: "explore",
+         sort: CD,
+         withFeatures: "strict" === DD ? [DD] : [DD, "strict"],
+         withoutFeatures: [],
+         searchQuery: null,
+         pageNumber: 1,
+         banned: "without"
+       }), `${xD}?${JD.toString()}`
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L716-L780` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L650) · [Before (L716-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L716-L780)

```diff
-       var op;
-       let {
-         ownedSchematics: gp,
-         onClose: Zp,
-         onChosenEdit: Tp,
-         onChosenNew: zp,
-         onChosenDownload: Op
-       } = pp;
-       const {
-         t: ap
-       } = (0, Cp.D)(), [Bp, Ip] = (0, lp.useState)("choose"), [bp, qp] = (0, lp.useState)(null), [ip, Vp] = (0, lp.useState)(null);
-       return (0, dp.jsxs)(dp.Fragment, {
-         children: [(0, dp.jsx)(rp.b, {
-           role: "heading",
-           "aria-level": 1,
-           children: ap("worldBuilder:saveSchematic")
- ... (49 more removed lines; see GitHub link above)
+       return KD(DD) === ZD
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L784-L797` → after: `L654-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L654-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L654-L673) · [Before (L784-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L784-L797)

```diff
-       let {
-         type: op,
-         prepopName: gp,
-         ownedSchematics: Zp,
-         onSubmit: Tp,
-         onBack: zp
-       } = pp;
-       const {
-         t: Op
-       } = (0, Cp.D)(), [Dp, ap] = (0, lp.useState)(""), [Bp, bp] = (0, lp.useState)(""), [qp, ip] = (0, lp.useState)(null), [Up, rp] = (0, lp.useState)(!0), Vp = pp => {
-         var Tp;
-         pp = null !== (Tp = pp) && void 0 !== Tp ? Tp : Dp;
-         const zp = (0, Ap.jb)(pp, "new" === op || "existing" === op && pp !== gp);
-         return zp ? (ip(Op(zp.translationKey, zp.params)), !1) : "new" === op && Zp.find((op => op.name === pp)) ? (ip(Op("worldBuilder:schematicAlreadyExists")), !1) : (ip(null), !0)
+       return null !== DD.searchQuery || "with" === DD.banned || KD(DD) !== ZD
+     }
+ 
+     function KD(DD) {
+       return hD.flatMap((JD => {
+         const FD = GD(DD, JD);
+         return "with" === FD ? [JD] : "without" === FD ? [`-${JD}`] : []
+       })).join(",")
+     }
+     const ED = {
+         popular: "shaderPackListing:sortPopular",
+         updated: "shaderPackListing:sortUpdated",
+         newest: "shaderPackListing:sortNewest"
+       },
+       YD = {
+         forest: "shaderPackListing:viewForest",
+ ... (4 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L799-L864` → after: `L675-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L675-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L675-L677) · [Before (L799-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L799-L864)

```diff
-       return (0, dp.jsxs)("div", {
-         className: "SaveSchematicWindow",
-         children: [(0, dp.jsx)("h2", {
-           className: "SchematicPopupSubtitle",
-           children: Op("general:name")
-         }), (0, dp.jsx)(Rp.b, {
-           className: Ip()("SaveSchematicName", {
-             Error: qp
-           }),
-           forcedText: gp,
-           onValueChange: pp => {
-             ap(pp), Vp(pp)
-           },
-           placeholderText: Op("worldBuilder:schematicNamePlaceholder"),
-           maxLength: Ap.cb
-         }), (0, dp.jsx)("h2", {
- ... (50 more removed lines; see GitHub link above)
+ 
+     function MD(DD) {
+       return Math.round(100 * Math.max(0, 1 - 1 / DD))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L866-L875` → after: `L679-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L679-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L679-L708) · [Before (L866-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L866-L875)

```diff
-     var Jp = gp(2011),
-       Lp = gp(1574),
-       kp = gp(1446);
-     async function Mp(pp) {
-       var op;
-       let gp;
-       try {
-         const op = await kp.userContextManager.getCurrentUserContext();
-         gp = await Jp.d.makeSocialApiRequest("/social/get-custom-game-live-counts", op, {
-           schematicId: pp
+ 
+     function ND(DD, JD, FD, sD) {
+       const UD = [];
+       DD.isBanned && UD.push({
+         tone: "warning",
+         text: sD("shaderPackListing:ownerBanned"),
+         detail: null
+       });
+       const {
+         pending: xD
+       } = DD;
+       if (null === DD.brokenError || xD && !xD.error || UD.push({
+           tone: "warning",
+           text: sD("shaderPackListing:ownerBroken"),
+           detail: DD.brokenError
+         }), null !== xD && void 0 !== xD && xD.error) UD.push({
+ ... (14 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L880-L903` → after: `L711-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L711-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L711-L715) · [Before (L880-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L880-L903)

```diff
-       if (!((null === (op = gp) || void 0 === op ? void 0 : op.players) >= 1)) return !0;
-       const Zp = function(pp) {
-           let {
-             lobbies: op,
-             players: gp
-           } = pp;
-           return op > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : gp > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
-         }(gp),
-         Tp = (0, Cp.o)(Lp.f.get().getCurrentLanguageCode(), Zp);
-       return !0 === await bp.NotificationProvider.showPromptPopup({
-         icon: "rocket-launch",
-         title: Zp,
-         textOpts: {
-           title: {
-             lobbies: gp.lobbies.toLocaleString(Tp),
-             players: gp.players.toLocaleString(Tp)
- ... (8 more removed lines; see GitHub link above)
+       return DD.listed || UD.push({
+         tone: "info",
+         text: sD("shaderPackListing:ownerUnlisted"),
+         detail: null
+       }), UD
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L912-L915` → after: `L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L719) · [Before (L912-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L912-L915)

```diff
-       np.gameBridge.send("sendChatMessage", {
-         dD: `//export ${pp}`,
-         channelName: null
-       })
+       return Math.max(1, Math.round(DD / 1024))
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L918-L1018` → after: `L722-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L722-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L722-L783) · [Before (L918-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L918-L1018)

```diff
-     function wp(pp, op) {
-       if ("devDownloadJson" !== pp) ! function(pp, op) {
-         const gp = Xp.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, Op.b)().websocketUrl);
-         let ap = !1;
-         const Bp = async (pp, op) => {
-           if (ap) return;
-           ap = !0;
-           const {
-             gameNameWithVariation: Zp,
-             lobbyName: Tp
-           } = (0, Op.b)(), Dp = {
-             gameNameWithVariation: Zp,
-             lobbyName: Tp
-           };
-           return await (0, kp.postJsonWithMetricsCookiesAndJsonResponse)(`${gp}/schematic/${pp}`, zp.l[pp].toBuffer({
-             ...Dp,
- ... (85 more removed lines; see GitHub link above)
+     function RD(DD, JD, FD) {
+       return DD instanceof sD.c && DD.errorMessageForUser ? DD.errorMessageForUser : JD(FD)
+     }
+   },
+   9502: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => zD,
+       h: () => eD,
+       l: () => jD
+     });
+     var kD = FD(5564),
+       sD = FD(9509),
+       UD = FD(9517),
+       xD = FD(5606),
+       dD = FD(773);
+     const uD = 100,
+ ... (46 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1020-L1053` → after: `L785-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L785-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L785-L817) · [Before (L1020-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L1020-L1053)

```diff
-             middleScreenPopupClassName: "SchematicPopup",
-             onClose: Tp,
-             unlockPointerKey: "schematicLoaderPopup"
-           })
-         }({
-           ownedSchematics: op,
-           onChosenFile: async pp => {
-             const op = Zp.Tl.from(await pp.arrayBuffer()),
-               {
-                 gameNameWithVariation: Tp,
-                 lobbyName: Dp
-               } = (0, Op.b)();
-             await (0, kp.postBinaryWithMetricsCookiesAndCustomResponse)(`${gp}/schematic/upload-schematic`, zp.l["upload-schematic"].toBuffer({
-               gameNameWithVariation: Tp,
-               lobbyName: Dp,
-               schematic: op
- ... (18 more removed lines; see GitHub link above)
+             sD = JD.popErrorScope(),
+             {
+               messages: UD
+             } = await kD.getCompilationInfo(),
+             xD = UD.filter((DD => "error" === DD.type)).map((JD => DD.mapValidationMessage(FD, JD))),
+             dD = await sD;
+           dD && 0 === xD.length && xD.push({
+             file: null,
+             line: 0,
+             message: dD.message,
+             variants: [FD.key]
+           });
+           return xD
+         }(DD, xD, JD))));
+         return uD ? null : yD(DD, DD.fY(FD.flat()), JD)
+       } catch (pD) {
+ ... (17 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1055-L1085` → after: `L819-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L819-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L819-L830) · [Before (L1055-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L1055-L1085)

```diff
-         });
-         else if ("Plugin|WorldBuilder|ExportWorld" === pp) {
-           var Ip;
-           const pp = null !== (Ip = op.schematic) && void 0 !== Ip ? Ip : op;
-           (0, Sp.n)({
-             schematic: pp,
-             inSourceWorld: pp.schematicId === op.currentWorldSchematicId,
-             presetGameCategory: (0, Wp.m)(),
-             onClose: () => {
-               Bp("cancel", {})
-             }
-           })
-         } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === pp) {
-           var lp;
-           if (!Array.isArray(op) || "string" !== typeof op[0] || "string" !== typeof op[1]) return;
-           const [pp, gp] = op;
- ... (15 more removed lines; see GitHub link above)
+         };
+       return await (0, UD.replaceShaderPack)(DD, jD, JD) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), jD
+     }
+ 
+     function yD(DD, JD, FD) {
+       return {
+         headerVersion: (0, UD.pageShaderPackValidationVersion)(DD),
+         ok: 0 === JD.length,
+         errors: JD.slice(0, uD),
+         moreErrors: Math.max(0, JD.length - uD),
+         offInStrict: FD.offInStrict,
+         warnings: FD.warnings
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1089-L1092` → after: `L834-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L834-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L834-L874) · [Before (L1089-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L1089-L1092)

```diff
-   7649: (pp, op, gp) => {
-     function Zp(pp, op) {
-       return Op(pp, op)
-     }
+   7637: (DD, JD, FD) => {
+     FD.d(JD, {
+       C: () => UD,
+       G: () => dD,
+       I: () => xD,
+       M: () => kD,
+       O: () => tD,
+       Q: () => zD,
+       S: () => fD,
+       W: () => jD,
+       X: () => pD,
+       c: () => hD,
+       f: () => GD,
+       j: () => rD,
+       k: () => eD,
+       m: () => SD,
+ ... (25 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1095` → after: `L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L877) · [Before (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L1095)

```diff
-       return Op(zp(pp), zp(op))
+       return DD.slice(0, JD).replace(/[\uD800-\uDBFF]$/, "")
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1099-L1109` → after: `L884-L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L884-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L884-L886) · [Before (L1099-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L1099-L1109)

```diff
-       var op, gp, Zp, Tp, zp;
-       return {
-         textureOverrides: null !== (op = pp.textureOverrides) && void 0 !== op ? op : {},
-         modelOverrides: null !== (gp = pp.modelOverrides) && void 0 !== gp ? gp : {},
-         skyBoxes: null !== (Zp = pp.skyBoxes) && void 0 !== Zp ? Zp : {},
-         customCss: null !== (Tp = pp.customCss) && void 0 !== Tp ? Tp : {
-           fontFaces: [],
-           classStyles: {}
-         },
-         animations: null !== (zp = pp.animations) && void 0 !== zp ? zp : {}
-       }
+       const JD = DD,
+         FD = null === JD || void 0 === JD ? void 0 : JD.files;
+       return "number" === typeof(null === JD || void 0 === JD ? void 0 : JD.apiVersion) && "string" === typeof JD.name && (null === JD.author || "string" === typeof JD.author) && (void 0 === JD.keepCircleShadows || "boolean" === typeof JD.keepCircleShadows) && "object" === typeof … [truncated]
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1113-L1118` → after: `L890-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L890-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L890-L896) · [Before (L1113-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L1113-L1118)

```diff
-       if (pp === op) return !0;
-       if ("object" !== typeof pp || "object" !== typeof op || null === pp || null === op || Array.isArray(pp) !== Array.isArray(op)) return !1;
-       const gp = pp,
-         Zp = op,
-         Tp = Object.keys(gp);
-       return Tp.length === Object.keys(Zp).length && Tp.every((pp => Object.prototype.hasOwnProperty.call(Zp, pp) && Op(gp[pp], Zp[pp])))
+       return {
+         apiVersion: JD.apiVersion,
+         name: DD.name,
+         author: DD.ownerName,
+         description: DD.description || null,
+         keepCircleShadows: !0 === JD.keepCircleShadows
+       }
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1120-L1132` → after: `L898-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L898-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L898-L899) · [Before (L1120-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L1120-L1132)

```diff
-     gp.d(op, {
-       b: () => Tp,
-       c: () => Zp
-     })
-   },
-   7646: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Op,
-       e: () => Dp
-     });
-     var Zp = gp(2994),
-       Tp = gp(7649);
-     let zp = null;
+     const hD = "Bloxdhub",
+       rD = "https://bloxdhub.com/shaders";
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1135-L1137` → after: `L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L902) · [Before (L1135-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L1135-L1137)

```diff
-       zp = {
-         pack: pp.metaData.id === Zp.e ? null : pp
-       }
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(DD)}`
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L1141` → after: `L908-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L908-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/137.js#L908-L921) · [Before (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/137.js#L1141)

```diff
-       return !(null === zp || !(0, Tp.c)(zp.pack, pp)) && (zp = null, !0)
+       var JD;
+       return DD === BD || null !== (JD = null === DD || void 0 === DD ? void 0 : DD.startsWith(LD)) && void 0 !== JD && JD
+     }
+ 
+     function fD(DD, JD) {
+       return `shaderPacks/${DD}/${JD}.json`
+     }
+ 
+     function nD(DD, JD, FD, kD) {
+       return null === JD.renderId ? qD(DD, JD.baselineVersion, FD, kD) : `${DD}/${function(DD,JD,FD,kD){return`shaderPacks/${DD}/${JD}/${FD}-${kD}.webp`}(JD.packId,JD.renderId,FD,kD)}`
+     }
+ 
+     function qD(DD, JD, FD, kD) {
+       return `${DD}/${function(DD,JD,FD){return`shaderPacks/baseline/${DD}/${JD}-${FD}.webp`}(JD,FD,kD)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/138.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/138.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/138.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/138.js#L4)

```diff
-   38531: (pp, op, gp) => {
+   38137: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6-L8` → after: `L6-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/138.js#L6-L93) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/138.js#L6-L8)

```diff
-       e: () => Wp,
-       g: () => cp,
-       j: () => wp,
+       startHarnessShaderPack: () => jD
+     });
+     var kD = FD(7637),
+       sD = FD(5586),
+       UD = FD(5573),
+       xD = FD(9478),
+       dD = FD(5579),
+       uD = FD(5551),
+       pD = FD(5606),
+       zD = FD(9502);
+     async function jD(DD, JD) {
+       const {
+         stored: FD,
+         info: jD
+       } = await async function(DD, JD) {
+         const FD = await async function(DD) {
+ ... (72 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L11-L156` → after: `L96-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L96-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/138.js#L96-L181) · [Before (L11-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/138.js#L11-L156)

```diff
-     var Zp = gp(64),
-       Tp = gp(432),
-       zp = gp(4239),
-       Op = gp(1607),
-       Dp = gp(1954),
-       ap = gp(1875),
-       Bp = gp(1521),
-       Ip = gp(18),
-       lp = gp(1415),
-       bp = gp(38536),
-       jp = gp(38543),
-       qp = gp(38577);
-     const Cp = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
- 
-     function ip(pp, op) {
-       const gp = 0 === pp.kills ? null : op(1 === pp.kills && pp.finalKill ? "postMatch:potgFinalKill" : Cp[Math.min(pp.kills, Cp.length - 1)]);
- ... (130 more removed lines; see GitHub link above)
+     var kD = FD(5564),
+       sD = FD(9509),
+       UD = FD(9517),
+       xD = FD(5606),
+       dD = FD(773);
+     const uD = 100,
+       pD = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+     function zD(DD) {
+       var JD;
+       const FD = null !== (JD = DD.warnings) && void 0 !== JD ? JD : [],
+         kD = DD.errors.length > 0 && 0 === DD.moreErrors && DD.errors.every((DD => null !== DD.file && pD.some((JD => DD.message.includes(JD))) && FD.some((JD => JD.file === DD.file && JD.line === DD.line))));
+       return kD ? {
+         forWarnings: kD,
+         errors: FD,
+         warnings: []
+ ... (70 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L158-L231` → after: `L183-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L183-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/138.js#L183-L195) · [Before (L158-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/138.js#L158-L231)

```diff
-         })
-       }) : null
-     }));
- 
-     function cp() {
-       const pp = Xp(),
-         op = mp(),
-         {
-           crosshairGameView: gp
-         } = (0, Ip.m)(["crosshairGameView"]);
-       return null === pp || !op || gp ? null : (0, Lp.jsx)("div", {
-         className: "MatchReplayMenuRow",
-         children: (0, Lp.jsx)(wp, {
-           offer: pp,
-           close: () => {
-             np(pp.key)
- ... (58 more removed lines; see GitHub link above)
+         };
+       return await (0, UD.replaceShaderPack)(DD, jD, JD) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), jD
+     }
+ 
+     function yD(DD, JD, FD) {
+       return {
+         headerVersion: (0, UD.pageShaderPackValidationVersion)(DD),
+         ok: 0 === JD.length,
+         errors: JD.slice(0, uD),
+         moreErrors: Math.max(0, JD.length - uD),
+         offInStrict: FD.offInStrict,
+         warnings: FD.warnings
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L234` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/138.js#L198) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/138.js#L234)

```diff
-   38586: (pp, op, gp) => {
+   7637: (DD, JD, FD) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L236-L321` → after: `L200-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L200-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/138.js#L200-L208) · [Before (L236-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/138.js#L236-L321)

```diff
-       d: () => qp,
-       g: () => Cp,
-       i: () => ap,
-       j: () => Ip,
-       l: () => jp
-     });
-     var Zp = gp(64),
-       Tp = gp(1670),
-       zp = gp(18);
-     let Op = !1;
-     const Dp = new Tp.b;
- 
-     function ap() {
-       const [pp, op] = (0, Zp.useState)(Op);
-       return (0, Zp.useEffect)((() => (op(Op), Dp.add(op))), []), pp
-     }
- ... (70 more removed lines; see GitHub link above)
+       C: () => UD,
+       G: () => dD,
+       I: () => xD,
+       M: () => kD,
+       O: () => tD,
+       Q: () => zD,
+       S: () => fD,
+       W: () => jD,
+       X: () => pD,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L780-L781` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/138.js#L216-L217) · [Before (L780-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/138.js#L780-L781)

```diff
-       u: () => lp,
-       y: () => dp,
+       t: () => uD,
+       w: () => sD,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L784-L826` → after: `L220-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L220-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/138.js#L220-L238) · [Before (L784-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/138.js#L784-L826)

```diff
-     var Zp = gp(64),
-       Tp = gp(4870),
-       zp = gp(4344),
-       Op = gp(20),
-       Dp = gp(6386);
-     const ap = 8,
-       Bp = "InGameHeaderContainer",
-       Ip = "TopRightElements",
-       lp = "TopRightAlerts";
- 
-     function bp(pp) {
-       const [op] = (0, Tp.c)(), [gp, zp] = (0, Zp.useState)(!1);
-       return (0, Zp.useLayoutEffect)((() => {
-         if (!pp) return;
-         const op = document.querySelector(`.${Bp}`),
-           gp = document.querySelector(`.${Ip}`),
- ... (27 more removed lines; see GitHub link above)
+     const kD = ["forest", "desert", "water", "night", "cave"];
+     const sD = {
+         full: {
+           width: 3840,
+           height: 2160
+         },
+         large: {
+           width: 1920,
+           height: 1080
+         },
+         thumb: {
+           width: 640,
+           height: 360
+         }
+       },
+       UD = ["popular", "updated", "newest"],
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L829` → after: `L241-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L241-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/138.js#L241-L250) · [Before (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/138.js#L829)

```diff
-       return Sp(pp).some((pp => Rp(pp, op)))
+       return DD.slice(0, JD).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const zD = 64,
+       jD = 512,
+       tD = 18e5;
+ 
+     function eD(DD) {
+       const JD = DD,
+         FD = null === JD || void 0 === JD ? void 0 : JD.files;
+       return "number" === typeof(null === JD || void 0 === JD ? void 0 : JD.apiVersion) && "string" === typeof JD.name && (null === JD.author || "string" === typeof JD.author) && (void 0 === JD.keepCircleShadows || "boolean" === typeof JD.keepCircleShadows) && "object" === typeof … [truncated]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L833-L840` → after: `L254-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L254-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/138.js#L254-L273) · [Before (L833-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/138.js#L833-L840)

```diff
-       return Sp(pp).some((pp => {
-         var gp;
-         return pp.getBoundingClientRect().bottom > op.top && 0 !== (null === (gp = pp.closest(`.${Dp.g}-exit`)) || void 0 === gp ? void 0 : gp.getBoundingClientRect().height) && Rp(pp, op)
-       }))
-     }
- 
-     function Sp(pp) {
-       return Array.from(pp.querySelectorAll(`:scope > .${Dp.g} .NotificationToast`))
+       return {
+         apiVersion: JD.apiVersion,
+         name: DD.name,
+         author: DD.ownerName,
+         description: DD.description || null,
+         keepCircleShadows: !0 === JD.keepCircleShadows
+       }
+     }
+     const hD = "Bloxdhub",
+       rD = "https://bloxdhub.com/shaders";
+ 
+     function GD(DD) {
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(DD)}`
+     }
+     const BD = "Screenshot generation failed.",
+       LD = "Its screenshots couldn't be generated:";
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L844-L1031` → after: `L277-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L277-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/138.js#L277-L285) · [Before (L844-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/138.js#L844-L1031)

```diff
-       const gp = pp.getBoundingClientRect(),
-         Zp = new DOMMatrixReadOnly(getComputedStyle(pp).transform).m41;
-       return gp.width > 0 && op.left < gp.right - Zp + ap && op.right > gp.left - Zp - ap
-     }
-     const Fp = {
-       top: null,
-       bottom: null,
-       belowToasts: null
-     };
- 
-     function Ap(pp) {
-       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp,
-         gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         Tp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const [Dp, Bp] = (0, Zp.useState)(Fp), Ip = (0, Zp.useRef)(null);
-       return (0, Zp.useLayoutEffect)((() => {
- ... (172 more removed lines; see GitHub link above)
+       return `shaderPacks/${DD}/${JD}.json`
+     }
+ 
+     function nD(DD, JD, FD, kD) {
+       return null === JD.renderId ? qD(DD, JD.baselineVersion, FD, kD) : `${DD}/${function(DD,JD,FD,kD){return`shaderPacks/${DD}/${JD}/${FD}-${kD}.webp`}(JD.packId,JD.renderId,FD,kD)}`
+     }
+ 
+     function qD(DD, JD, FD, kD) {
+       return `${DD}/${function(DD,JD,FD){return`shaderPacks/baseline/${DD}/${JD}-${FD}.webp`}(JD,FD,kD)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/139.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/139.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226)

#### 1. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L2)

```diff
- export const ids = [139];
+ export const ids = [139, 188];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L4-L188` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L4) · [Before (L4-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L4-L188)

```diff
-   41491: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => ip,
-       f: () => rp,
-       h: () => jp,
-       k: () => Vp,
-       m: () => bp,
-       n: () => dp,
-       q: () => Up
-     });
-     var Zp = gp(38201),
-       Tp = gp(4273),
-       zp = gp(4281),
-       Op = gp(11654),
-       Dp = gp(1946),
-       ap = gp(41109),
- ... (169 more removed lines; see GitHub link above)
+   43768: (DD, JD, FD) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L191-L236` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L7) · [Before (L191-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L191-L236)

```diff
-       e: () => Tp,
-       i: () => zp
-     });
-     var Zp = gp(64);
- 
-     function Tp(pp) {
-       return Dp(pp, ap)
-     }
- 
-     function zp(pp) {
-       return Dp(pp, Bp)
-     }
- 
-     function Op(pp) {
-       return `${Math.floor(pp/60)}:${String(pp%60).padStart(2,"0")}`
-     }
- ... (30 more removed lines; see GitHub link above)
+       installListedShaderPack: () => jD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L238-L250` → after: `L9-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L9-L26) · [Before (L238-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L238-L250)

```diff
-     let Zp = null;
-     const Tp = function(pp) {
-         const op = {
-           cycle: pp,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return Zp = op, () => {
-           Zp === op && (Zp = null)
-         }
-       },
-       zp = () => {
-         var pp;
-         return null !== (pp = Zp) && void 0 !== pp && pp.canCycle() ? Zp.cycle : null
+     var kD = FD(7637),
+       sD = FD(5586),
+       UD = FD(1455),
+       xD = FD(9478),
+       dD = FD(5579),
+       uD = FD(5576),
+       pD = FD(9517),
+       zD = FD(9502);
+     async function jD(DD) {
+       const JD = await (0, xD.loadPageShaderPackCompiler)();
+       if (null === JD) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const FD = await tD(DD, JD);
+       return "failed" === FD.kind ? FD : await (0, pD.saveShaderPack)(FD.stored, JD) ? ((0, uD.c)(), FD) : {
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L282-L326` → after: `L29-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L29-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L29-L45) · [Before (L282-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L282-L326)

```diff
- 
-     function ap() {
-       Zp.e.Zl(zp)
-     }
- 
-     function Bp(pp) {
-       return Op = pp, ap(), () => {
-         Op === pp && (Op = null, ap())
-       }
-     }
-     const Ip = "clientGameHeldItemLabelChanged";
-     let lp = null;
- 
-     function bp() {
-       return (0, Tp.f)() ? null : lp
-     }
- ... (29 more removed lines; see GitHub link above)
+     async function tD(DD, JD) {
+       const FD = await async function(DD) {
+         let {
+           packId: JD,
+           sourceHash: FD
+         } = DD;
+         try {
+           const DD = await fetch(`${UD.clientSideServerUrls.s3Url}/${(0,kD.S)(JD,FD)}`, {
+             headers: {
+               Accept: "application/json"
+             }
+           });
+           if (!DD.ok) return console.error(`Failed to download shader pack ${JD} (${DD.status})`), null;
+           const sD = await DD.json();
+           return "object" !== typeof sD || null === sD ? (console.error(`Shader pack ${JD}'s source isn't an object`), null) : sD
+         } catch (sD) {
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L328-L348` → after: `L47-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L47-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L47-L54) · [Before (L328-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L328-L348)

```diff
-       }
-     }
- 
-     function Op(pp, op) {
-       return (0, Tp.b)(pp.sliceEvent(op), (() => pp.get(op)))
-     }
-   },
-   65396: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Dp
-     });
-     var Zp = gp(1396),
-       Tp = gp.n(Zp),
-       zp = gp(41491),
-       Op = gp(1620);
- 
- ... (5 more removed lines; see GitHub link above)
+       }(DD);
+       if (null === FD) return {
+         kind: "failed",
+         reason: "download"
+       };
+       const {
+         apiVersion: xD,
+         keepCircleShadows: uD
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L350-L352` → after: `L56-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L56-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L56-L73) · [Before (L350-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L350-L352)

```diff
-       return "OverHotbar" !== op ? (0, Op.jsx)("div", {
-         className: Tp()("ClientGameCentreSlot", op, {
-           Hidden: gp
+       if (!(0, dD.g)(xD)) return {
+         kind: "failed",
+         reason: "apiVersion"
+       };
+       const jD = (0, sD.x)(FD.files);
+       if ("string" === typeof jD) return console.error(`A listed shader pack breaks the pack rules: ${jD}`), {
+         kind: "failed",
+         reason: "invalid"
+       };
+       const tD = await (0, zD.l)(JD, jD);
+       if (!1 === (null === tD || void 0 === tD ? void 0 : tD.ok)) return {
+         kind: "failed",
+         reason: "errors"
+       };
+       const eD = {
+         manifest: (0, kD.n)(DD, {
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L354-L361` → after: `L75-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L75-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L75-L81) · [Before (L354-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L354-L361)

```diff
-         children: Zp
-       }) : (0, Op.jsx)(zp.f, {
-         children: (0, Op.jsx)("div", {
-           className: "ClientGameOverHotbar",
-           children: (0, Op.jsx)("div", {
-             className: "ClientGameCentreSlot OverHotbar",
-             children: Zp
-           })
+         files: jD
+       };
+       return {
+         kind: "loaded",
+         stored: (0, pD.toStoredShaderPack)(eD, tD, {
+           packId: DD.packId,
+           sourceHash: DD.sourceHash
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L363-L382` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L83) · [Before (L363-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L363-L382)

```diff
-       })
-     }
-   },
-   65375: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => Op
-     });
-     var Zp = gp(2670),
-       Tp = gp(65353),
-       zp = gp(1620);
- 
-     function Op(pp) {
-       let {
-         status: op,
-         cards: gp
-       } = pp;
- ... (4 more removed lines; see GitHub link above)
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L385` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L86) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L385)

```diff
-   65379: (pp, op, gp) => {
+   55391: (DD, JD, FD) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L387-L390` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L88) · [Before (L387-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L387-L390)

```diff
-       d: () => ip,
-       g: () => rp,
-       i: () => qp,
-       k: () => Up
+       followListingUpdates: () => yD
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L392-L398` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L90) · [Before (L392-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L392-L398)

```diff
-     var Zp = gp(64),
-       Tp = gp(1396),
-       zp = gp.n(Tp),
-       Op = gp(1875),
-       Dp = gp(1607),
-       ap = gp(38592),
-       Bp = gp(41516),
+     var kD = FD(132),
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L400-L571` → after: `L92-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L92-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L92-L178) · [Before (L400-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L400-L571)

```diff
-       lp = gp(1521),
-       bp = gp(1620);
-     const jp = 10;
- 
-     function qp(pp) {
-       let {
-         waiting: op,
-         waitingFor: gp,
-         startsAt: Tp,
-         lead: zp,
-         children: Op
-       } = pp;
-       const [Bp, Ip] = (0, Zp.useState)(null), [lp, jp] = (0, Zp.useState)(null), {
-         top: qp
-       } = (0, ap.I)(Bp, lp);
-       return (0, bp.jsx)("div", {
- ... (156 more removed lines; see GitHub link above)
+       UD = FD(1927),
+       xD = FD(1393),
+       dD = FD(9478),
+       uD = FD(5579),
+       pD = FD(5576),
+       zD = FD(43768),
+       jD = FD(9517),
+       tD = FD(5597);
+     const eD = ["apiVersion", "invalid", "errors"];
+     async function yD(DD, JD) {
+       const FD = await xD.userContextManager.getCurrentUserContext(),
+         yD = await UD.b.getShaderPackVersions(FD, [JD.packId]),
+         hD = function(DD, JD, FD) {
+           var kD;
+           if (void 0 === FD || "unlisted" === FD.status) return {
+             kind: "none"
+ ... (71 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L573-L618` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L180-L181) · [Before (L573-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L573-L618)

```diff
-       }
-       getView() {
-         return this.view
-       }
-       onCards(pp) {
-         const op = pp.map((pp => pp[0])).join("\n");
-         if (op !== this.cardsKey) return this.cardsKey = op, this.unsent = !1, void this.set({
-           hidden: !1,
-           pending: null
-         });
-         const gp = this.view.pending;
-         if (null === gp) return;
-         const Zp = pp.find((pp => pp[0] === gp));
-         (!Zp || Zp[6] && !this.unsent) && (this.unsent = !1, this.set({
-           ...this.view,
-           pending: null
- ... (30 more removed lines; see GitHub link above)
+       }(DD, JD, hD, GD);
+       return void 0 === BD || (await (0, jD.replaceShaderPack)(DD, BD, GD) ? (null !== BD && BD.files === DD.files || (0, pD.c)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, tD.i)( … [truncated]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L621` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L184) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L621)

```diff
-   65383: (pp, op, gp) => {
+   9502: (DD, JD, FD) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L623` → after: `L186-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L186-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L186-L188) · [Before (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L623)

```diff
-       c: () => io
+       d: () => zD,
+       h: () => eD,
+       l: () => jD
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L625-L658` → after: `L190-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L190-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L190-L196) · [Before (L625-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L625-L658)

```diff
-     var Zp = gp(64),
-       Tp = gp(1396),
-       zp = gp.n(Tp),
-       Op = gp(65346),
-       Dp = gp(41491),
-       ap = gp(1875),
-       Bp = gp(38237),
-       Ip = gp(2699),
-       lp = gp(2682),
-       bp = gp(7537),
-       jp = gp(1607),
-       qp = gp(4191),
-       Cp = gp(2561),
-       ip = gp(6651),
-       Up = gp(5196),
-       rp = gp(1946),
- ... (18 more removed lines; see GitHub link above)
+     var kD = FD(5564),
+       sD = FD(9509),
+       UD = FD(9517),
+       xD = FD(5606),
+       dD = FD(773);
+     const uD = 100,
+       pD = ["Not implemented as constant expression", "invalid `switch` case selector value"];
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L662-L680` → after: `L200-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L200-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L200-L210) · [Before (L662-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L662-L680)

```diff
-       let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lp;
-       return null !== (op = (0, Jp.b)(gp, pp)) && void 0 !== op ? op : null
-     }
-     var Mp = gp(45343),
-       np = gp(2246),
-       Xp = gp(4604);
-     var mp = gp(4208),
-       Wp = gp(2611),
-       cp = gp(1780),
-       Gp = gp(1591),
-       wp = gp(4544),
-       Pp = gp(1620);
-     const Hp = 1e4,
-       Yp = 6e4;
-     let xp = null;
- 
- ... (3 more removed lines; see GitHub link above)
+       const FD = null !== (JD = DD.warnings) && void 0 !== JD ? JD : [],
+         kD = DD.errors.length > 0 && 0 === DD.moreErrors && DD.errors.every((DD => null !== DD.file && pD.some((JD => DD.message.includes(JD))) && FD.some((JD => JD.file === DD.file && JD.line === DD.line))));
+       return kD ? {
+         forWarnings: kD,
+         errors: FD,
+         warnings: []
+       } : {
+         forWarnings: kD,
+         errors: DD.errors,
+         warnings: FD
+       }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L683-L702` → after: `L213-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L213-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L213-L229) · [Before (L683-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L683-L702)

```diff
-     function Ep(pp, op, gp, Tp) {
-       const {
-         t: zp
-       } = (0, Fp.D)(), [Dp, ap] = (0, Zp.useState)(!1), [Bp, Ip] = (0, Zp.useState)(!1), lp = Tp && "open" === (null === pp || void 0 === pp ? void 0 : pp[0]) ? pp[1] : null, bp = Tp && "pending" === (null === pp || void 0 === pp ? void 0 : pp[0]);
-       (0, Zp.useEffect)((() => {
-         if (!Tp) return;
-         op.showAddMap(!0);
-         const pp = setInterval((() => {
-           op.showAddMap(!0)
-         }), Hp);
-         return () => {
-           clearInterval(pp), op.showAddMap(!1)
-         }
-       }), [Tp, op]), (0, Zp.useEffect)((() => {
-         if (!Bp) return;
-         const pp = setTimeout((() => {
- ... (4 more removed lines; see GitHub link above)
+     function jD(DD, JD, FD) {
+       let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dD.p)();
+       return tD(DD, DD.rY(JD, (0, xD.shaderPackTextures)()), FD, kD)
+     }
+     async function tD(DD, JD, FD, sD) {
+       if (JD.errors.length > 0) return yD(DD, JD.errors, JD);
+       const UD = await
+       function(DD) {
+         return (0, dD.b)(DD, "validate the shader pack")
+       }(sD);
+       if (!UD) return null;
+       if (void 0 !== FD && (0, kD.r)(FD)) return yD(DD, [], JD);
+       const xD = await async function(DD) {
+         try {
+           return await DD.requestDevice()
+         } catch (JD) {
+ ... (1 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L704-L729` → after: `L231-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L231-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L231-L253) · [Before (L704-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L704-L729)

```diff
-       }), [Bp, pp]);
-       const jp = bp || void 0 !== pp && null !== pp && "open" !== pp[0];
-       (0, Zp.useEffect)((() => {
-         jp && Bp && Ip(!1)
-       }), [jp, Bp]), (0, Zp.useEffect)((() => {
-         null === lp && ap(!1)
-       }), [lp]);
-       return {
-         maps: lp,
-         adding: bp || Bp,
-         pickerOpen: Dp && null !== lp,
-         pressAdd: () => {
-           (0, np.f)({
-             id: "map_vote.add_map"
-           }), ap(!0)
-         },
- ... (10 more removed lines; see GitHub link above)
+       }(UD);
+       if (!xD) return null;
+       let uD = !1;
+       xD.lost.then((() => {
+         uD = !0
+       }));
+       try {
+         const FD = await Promise.all(JD.validationModules.map((JD => async function(DD, JD, FD) {
+           JD.pushErrorScope("validation");
+           const kD = JD.createShaderModule({
+               code: FD.code
+             }),
+             sD = JD.popErrorScope(),
+             {
+               messages: UD
+             } = await kD.getCompilationInfo(),
+ ... (7 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L731-L752` → after: `L255-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L255-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L255-L261) · [Before (L731-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L731-L752)

```diff
-           const Bp = function() {
-             var pp, op;
-             const gp = null !== (pp = null === (op = wp.premiumCurrencyWalletStore.getState().data) || void 0 === op ? void 0 : op.balance) && void 0 !== pp ? pp : null,
-               Zp = Qp();
-             if (null === gp || null === Zp) return null;
-             return gp < Zp ? "short" : "decline"
-           }();
-           (async function(pp, op, gp) {
-             const Zp = kp(pp);
-             return null === Zp ? null : await (0, Xp.k)(op, gp, Zp.price, `inGameItem:${pp}`) ? Zp.price : null
-           })(Op.d, zp("mapPick:confirmTitle", {
-             map: Tp
-           }), (0, Pp.jsx)(hp, {
-             name: Tp,
-             src: `/textures/games/${gp}/${Dp}`
-           })).then((pp => {
- ... (6 more removed lines; see GitHub link above)
+           return xD
+         }(DD, xD, JD))));
+         return uD ? null : yD(DD, DD.fY(FD.flat()), JD)
+       } catch (pD) {
+         return console.error("Couldn't validate the shader pack on WebGPU.", pD), null
+       } finally {
+         xD.destroy()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L755-L987` → after: `L264-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L264-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L264-L275) · [Before (L755-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L755-L987)

```diff
- 
-     function hp(pp) {
-       let {
-         name: op,
-         src: gp
-       } = pp;
-       const {
-         t: Zp
-       } = (0, Fp.D)();
-       return (0, Pp.jsxs)("div", {
-         className: "MapAddConfirmCard",
-         children: [(0, Pp.jsx)("img", {
-           alt: "",
-           src: gp
-         }), (0, Pp.jsx)("div", {
-           className: "MapAddConfirmName",
- ... (217 more removed lines; see GitHub link above)
+     async function eD(DD, JD) {
+       var FD, kD;
+       let uD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => JD.rY((0, UD.storedShaderPackFiles)(DD), (0, xD.shaderPackTextures)());
+       if (!(0, UD.shaderPackNeedsCheck)(DD, JD) || (0, UD.isOtherApiVersion)(DD) || null !== (FD = DD.validation) && void 0 !== FD && FD.failedInGame) return DD;
+       const pD = await tD(JD, uD(), (0, sD.shippedPresetOf)(DD), (0, dD.p)());
+       if (!pD) return DD;
+       const zD = !1 === (null === (kD = DD.validation) || void 0 === kD ? void 0 : kD.ok) && !DD.validation.fromRecheck,
+         jD = {
+           ...DD,
+           validation: zD ? pD : {
+             ...pD,
+             fromRecheck: !0
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1009-L1410` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L278) · [Before (L1009-L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L1009-L1410)

```diff
-         return window.addEventListener("pointerdown", pp, {
-           capture: !0
-         }), () => {
-           window.removeEventListener("pointerdown", pp, {
-             capture: !0
-           })
-         }
-       }), [Ao, Jp]);
-       const yo = wp && !Np;
-       (0, Zp.useEffect)((() => {
-         yo && (0, lp.f)()
-       }), [yo]);
-       const so = null !== (op = null !== (gp = tp.pending) && void 0 !== gp ? gp : null === (Tp = dp.find((pp => pp[6]))) || void 0 === Tp ? void 0 : Tp[0]) && void 0 !== op ? op : null,
-         Jo = null !== (bp = null === (qp = dp.find((pp => pp[0] === so))) || void 0 === qp ? void 0 : qp[1]) && void 0 !== bp ? bp : null;
-       return Np ? null : tp.hidden ? (0, Pp.jsx)(Dp.f, {
-         children: (0, Pp.jsxs)(jp.b, {
- ... (386 more removed lines; see GitHub link above)
+       return await (0, UD.replaceShaderPack)(DD, jD, JD) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), jD
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1423-L1462` → after: `L281-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L281-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L281-L289) · [Before (L1423-L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L1423-L1462)

```diff
-     function ap(pp) {
-       let {
-         killerId: op,
-         eyebrow: gp,
-         title: ap,
-         detail: Bp,
-         state: Ip
-       } = pp;
-       return (0, Dp.jsxs)(Tp.b, {
-         level: 3,
-         surface: "panel",
-         className: "MatchDeathKiller",
-         children: [null !== op && (0, Dp.jsx)("div", {
-           className: "MatchDeathHead",
-           children: (0, Dp.jsx)(Op.c, {
-             playerId: op
- ... (24 more removed lines; see GitHub link above)
+     function yD(DD, JD, FD) {
+       return {
+         headerVersion: (0, UD.pageShaderPackValidationVersion)(DD),
+         ok: 0 === JD.length,
+         errors: JD.slice(0, uD),
+         moreErrors: Math.max(0, JD.length - uD),
+         offInStrict: FD.offInStrict,
+         warnings: FD.warnings
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1465` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L292) · [Before (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L1465)

```diff
-   65353: (pp, op, gp) => {
+   7637: (DD, JD, FD) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1468-L1469` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L304) · [Before (L1468-L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L1468-L1469)

```diff
-       e: () => ip,
-       g: () => Cp,
+       f: () => GD,
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1471-L1472` → after: `L306-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L306-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L306-L312) · [Before (L1471-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L1471-L1472)

```diff
-       l: () => qp,
-       n: () => lp
+       k: () => eD,
+       m: () => SD,
+       n: () => yD,
+       q: () => qD,
+       t: () => uD,
+       w: () => sD,
+       z: () => nD
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1474-L1481` → after: `L314-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L314-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L314-L332) · [Before (L1474-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L1474-L1481)

```diff
-     var Zp = gp(64),
-       Tp = gp(1396),
-       zp = gp.n(Tp),
-       Op = gp(2670),
-       Dp = gp(4191),
-       ap = gp(1607),
-       Bp = gp(1591),
-       Ip = gp(1620);
+     const kD = ["forest", "desert", "water", "night", "cave"];
+     const sD = {
+         full: {
+           width: 3840,
+           height: 2160
+         },
+         large: {
+           width: 1920,
+           height: 1080
+         },
+         thumb: {
+           width: 640,
+           height: 360
+         }
+       },
+       UD = ["popular", "updated", "newest"],
+ ... (3 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1483-L1485` → after: `L334-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L334-L335) · [Before (L1483-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L1483-L1485)

```diff
-     function lp() {
-       const pp = (0, Op.i)("hiddenPlayerNames");
-       return (0, Zp.useCallback)((op => "" === op ? "" : (0, Bp.d)(op, pp)), [pp])
+     function pD(DD, JD) {
+       return DD.slice(0, JD).replace(/[\uD800-\uDBFF]$/, "")
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1489-L1504` → after: `L342-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L342-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L342-L344) · [Before (L1489-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L1489-L1504)

```diff
-       var op;
-       let {
-         playerId: gp
-       } = pp;
-       const Zp = null === (op = (0, Op.i)("players").byId[gp]) || void 0 === op ? void 0 : op.cosmetics;
-       return (0, Ip.jsx)(Dp.d, {
-         cosmetics: null !== Zp && void 0 !== Zp ? Zp : {}
-       })
-     }
- 
-     function jp() {
-       return (0, Op.h)("players", (pp => pp.localId))
-     }
- 
-     function qp() {
-       return (0, Op.h)("connectedGame", (pp => pp.replay))
+       const JD = DD,
+         FD = null === JD || void 0 === JD ? void 0 : JD.files;
+       return "number" === typeof(null === JD || void 0 === JD ? void 0 : JD.apiVersion) && "string" === typeof JD.name && (null === JD.author || "string" === typeof JD.author) && (void 0 === JD.keepCircleShadows || "boolean" === typeof JD.keepCircleShadows) && "object" === typeof … [truncated]
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1507-L1528` → after: `L347-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L347-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L347-L354) · [Before (L1507-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L1507-L1528)

```diff
-     function Cp(pp) {
-       let {
-         icon: op,
-         value: gp,
-         label: Zp,
-         gold: Tp = !1,
-         surface: Op
-       } = pp;
-       return (0, Ip.jsxs)(ap.b, {
-         level: 2,
-         surface: Op,
-         className: "MatchStat",
-         children: [(0, Ip.jsxs)("b", {
-           className: zp()("FullyFancyText", {
-             Gold: Tp
-           }),
- ... (6 more removed lines; see GitHub link above)
+     function yD(DD, JD) {
+       return {
+         apiVersion: JD.apiVersion,
+         name: DD.name,
+         author: DD.ownerName,
+         description: DD.description || null,
+         keepCircleShadows: !0 === JD.keepCircleShadows
+       }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1532-L1538` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L360) · [Before (L1532-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L1532-L1538)

```diff
-       let {
-         children: op
-       } = pp;
-       return (0, Ip.jsx)("div", {
-         className: "MatchResultsTitle FullyFancyText",
-         children: op
-       })
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(DD)}`
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1540-L1546` → after: `L362-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L362-L363) · [Before (L1540-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L1540-L1546)

```diff
-   },
-   65417: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => zp
-     });
-     var Zp = gp(64),
-       Tp = gp(4273);
+     const BD = "Screenshot generation failed.",
+       LD = "Its screenshots couldn't be generated:";
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1572-L1579` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L367) · [Before (L1572-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L1572-L1579)

```diff
-       const Tp = (0, Zp.useRef)(performance.now()),
-         Op = (0, Zp.useRef)(op);
-       !op && Op.current && (Tp.current = performance.now()), Op.current = op;
-       const Dp = (0, Zp.useRef)(null);
-       return pp && zp(pp.at, Tp.current) && (Dp.current = {
-         diedAt: Tp.current,
-         wire: pp.wire
-       }), (null === (gp = Dp.current) || void 0 === gp ? void 0 : gp.diedAt) === Tp.current ? Dp.current.wire : null
+       return DD === BD || null !== (JD = null === DD || void 0 === DD ? void 0 : DD.startsWith(LD)) && void 0 !== JD && JD
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1594` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L371) · [Before (L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L1594)

```diff
-       (0, Zp.d)(null === op ? null : pp, op, Tp)
+       return `shaderPacks/${DD}/${JD}.json`
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1607-L1701` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L375) · [Before (L1607-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L1607-L1701)

```diff
-       const ap = (0, Zp.useRef)(Dp);
-       ap.current = Dp, (0, Zp.useLayoutEffect)((() => {
-         if (!pp) return;
-         const {
-           offsetVar: op,
-           gapRem: Zp,
-           find: Dp,
-           watch: Bp
-         } = gp, Ip = pp => {
-           const gp = null === pp ? "" : `${pp}px`;
-           document.body.style.getPropertyValue(op) !== gp && (document.body.style.setProperty(op, gp), zp.e.Zl(Tp.e))
-         }, lp = new ResizeObserver((() => {
-           jp()
-         }));
-         lp.observe(pp);
-         let bp = [];
- ... (79 more removed lines; see GitHub link above)
+       return null === JD.renderId ? qD(DD, JD.baselineVersion, FD, kD) : `${DD}/${function(DD,JD,FD,kD){return`shaderPacks/${DD}/${JD}/${FD}-${kD}.webp`}(JD.packId,JD.renderId,FD,kD)}`
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L1714-L1716` → after: `L378-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L378-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/139.js#L378-L379) · [Before (L1714-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/139.js#L1714-L1716)

```diff
-     function Tp(pp, op) {
-       const gp = pp.reduce(((pp, op) => pp + op[5]), 0);
-       return 0 === gp ? 0 === pp.length ? 0 : Math.round(100 / pp.length) : Math.round(pp[op][5] / gp * 100)
+     function qD(DD, JD, FD, kD) {
+       return `${DD}/${function(DD,JD,FD){return`shaderPacks/baseline/${DD}/${JD}-${FD}.webp`}(JD,FD,kD)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/140.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/140.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/140.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/140.js#L2)

```diff
- export const ids = [87, 140];
+ export const ids = [140];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4-L185` → after: `L4-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L4-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/140.js#L4-L42) · [Before (L4-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/140.js#L4-L185)

```diff
-   41750: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => rp,
-       i: () => Sp,
-       k: () => vp,
-       m: () => Up,
-       n: () => Vp
-     });
-     var Zp = gp(64),
-       Tp = gp(79),
-       zp = gp(4036),
-       Op = gp(41355),
-       Dp = gp(11776),
-       ap = gp(2611),
-       Bp = gp(4821),
-       Ip = gp(1735),
- ... (166 more removed lines; see GitHub link above)
+   7641: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       default: () => nD
+     });
+     var kD = FD(1952),
+       sD = FD(66),
+       UD = FD(1447),
+       xD = FD(1385),
+       dD = FD(1377),
+       uD = FD(2906),
+       pD = FD(1942),
+       zD = FD(1875),
+       jD = FD(1368),
+       tD = FD(1324),
+       eD = FD(1862),
+       yD = FD(6352),
+ ... (23 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L634-L676` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/140.js#L48-L50) · [Before (L634-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/140.js#L634-L676)

```diff
-       } = (0, Rp.D)(), op = (0, dp.k)(), [gp, Zp] = (0, Tp.useState)((() => !Sp.j.getItem(Fp))), zp = (0, Tp.useRef)(0);
-       if ((0, Tp.useEffect)((() => {
-           if (!gp || op) return;
-           Sp.j.setItem(Fp, !0);
-           const pp = performance.now(),
-             Tp = setTimeout((() => {
-               Zp(!1)
-             }), 9e3 - zp.current);
-           return () => {
-             clearTimeout(Tp), zp.current += performance.now() - pp
-           }
-         }), [gp, op]), !gp) return null;
-       const Dp = [
-         ["Stick", pp("controls:touchCardMove")],
-         ["Swipe", pp("controls:touchCardLook")],
-         ["Hold", pp("controls:touchCardBreak")],
- ... (27 more removed lines; see GitHub link above)
+       } = (0, UD.I)(), FD = (0, pD.useNavigatePreserveSearch)(), nD = (0, kD.p)(), {
+         isUserContextUpdating: qD
+       } = (0, xD.b)(), ID = (0, uD.g)("studio"), cD = (0, dD.m)(), CD = (ZD = nD.pathname).startsWith(BD.u) ? null : ZD.startsWith(fD.docs) ? "docs" : ZD.startsWith(fD.leaderboard) ? "leaderboard" : "myGames";
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L678-L1403` → after: `L52-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L52-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/140.js#L52-L74) · [Before (L678-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/140.js#L678-L1403)

```diff
-       const op = null === (pp = document.querySelector(".JoystickZone")) || void 0 === pp ? void 0 : pp.getBoundingClientRect();
-       return op && op.width > 0 ? op : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
-     }
-     const Mp = (0, Tp.memo)((function() {
-         const {
-           t: pp
-         } = (0, Rp.D)(), op = (0, dp.k)();
-         (0, sp.c)();
-         const [gp, Zp] = (0, Tp.useState)((() => Sp.j.getItem(Fp) ? null : "move")), zp = (0, Tp.useRef)({
-           step: gp,
-           covered: op
-         });
-         zp.current = {
-           step: gp,
-           covered: op
-         };
- ... (710 more removed lines; see GitHub link above)
+       const VD = null === (DD = (0, hD.g)()) || void 0 === DD ? void 0 : DD.pageNav,
+         bD = function(DD) {
+           return DD.startsWith(BD.u) ? {
+             title: "studio:backToStudio",
+             icon: "arrow-left",
+             to: fD.myGames
+           } : {
+             title: "studio:leaveStudio",
+             icon: "left-from-bracket",
+             to: "/"
+           }
+         }(nD.pathname);
+       return (0, sD.useEffect)((() => {
+         tD.d.close({
+           gameState: "studio"
+         })
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L1405-L1414` → after: `L76-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L76-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/140.js#L76-L87) · [Before (L1405-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/140.js#L1405-L1414)

```diff
-             className: Op()("HotBar", {
-               HoverDisabled: sp
-             }),
-             children: [zp && (0, Ip.jsx)(ho, {
-               useFullInventory: gp,
-               inventoryOpen: bp,
-               bagHidden: Cp
-             }), !zp && (0, Ip.jsxs)(Ip.Fragment, {
-               children: [(0, Ip.jsx)("div", {
-                 className: "HotBarEndRoom"
+             className: "StudioTop",
+             children: [void 0 === VD && (0, LD.jsx)(jD.b, {
+               show: !0,
+               socialBarIsDocked: ID
+             }), (0, LD.jsxs)("nav", {
+               className: "StudioNav",
+               children: [(0, LD.jsx)(yD.d, {
+                 icon: bD.icon,
+                 onClick: () => {
+                   FD(bD.to)
+                 },
+                 children: JD(bD.title)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L1416-L1448` → after: `L89-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L89-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/140.js#L89-L94) · [Before (L1416-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/140.js#L1416-L1448)

```diff
-                 className: "HotBarFiller"
-               })]
-             }), (0, Ip.jsx)("div", {
-               className: "HotBarGameItemsContainer",
-               children: new Array(10).fill(0).map(((pp, op) => (0, Ip.jsx)(Zo, {
-                 idx: op,
-                 draggedInfo: Mp,
-                 specialItemInfo: np,
-                 craftFlyHoldbackInfo: Io(cp, op),
-                 setHovered: Xp(op),
-                 pointerDown: mp(op),
-                 pointerUp: Wp(op),
-                 variation: kp,
-                 isSelected: op === Rp,
-                 hotbarHighlighted: !0 === (null === Zp || void 0 === Zp ? void 0 : Zp.includes(op)),
-                 hoverDisabled: sp,
- ... (17 more removed lines; see GitHub link above)
+                 className: "StudioNavTabs",
+                 children: SD.map((DD => (0, LD.jsxs)(eD.X, {
+                   active: CD === DD.id,
+                   href: fD[DD.id],
+                   onClick: () => {
+                     FD(fD[DD.id])
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L1450-L1451` → after: `L96-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L96-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/140.js#L96-L99) · [Before (L1450-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/140.js#L1450-L1451)

```diff
-                   children: (0, Ip.jsx)(Ko, {})
-                 })]
+                   children: [(0, LD.jsx)(rD.e, {
+                     name: DD.icon
+                   }), !cD && JD(DD.title)]
+                 }, DD.id)))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L1454-L2134` → after: `L102-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L102-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/140.js#L102-L109) · [Before (L1454-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/140.js#L1454-L2134)

```diff
-           }), (0, Ip.jsx)(Do, {
-             slotIdx: Rp
-           })]
-         })
-       })),
-       ho = (0, Tp.memo)((function(pp) {
-         let {
-           useFullInventory: op,
-           inventoryOpen: gp,
-           bagHidden: Zp
-         } = pp;
-         const zp = (0, vp.d)("maxAuraLevel"),
-           Dp = (0, Tp.useRef)(null),
-           ap = (0, Qp.g)(),
-           Bp = (0, xp.d)() && !ap;
-         return function(pp, op, gp) {
- ... (665 more removed lines; see GitHub link above)
+           }), (0, LD.jsxs)("main", {
+             className: "StudioBottom",
+             children: [qD && (0, LD.jsx)("div", {
+               className: "StudioCentredMessage",
+               children: (0, LD.jsx)(zD.c, {})
+             }), !qD && (0, LD.jsx)("div", {
+               className: "StudioContent",
+               children: (0, LD.jsx)(kD.g, {})
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L2136-L2266` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/140.js#L111-L112) · [Before (L2136-L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/140.js#L2136-L2266)

```diff
-           })
-         })
-     }
-     const wg = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
-     var Pg = gp(4213),
-       Hg = gp(4220),
-       ug = gp(41474),
-       Yg = gp(7443);
-     const xg = "AtFloatingSpot",
-       Qg = "--floating-stick-size";
- 
-     function Eg(pp, op, gp, Zp) {
-       pp.style.display = "";
-       const Tp = pp.offsetWidth,
-         zp = pp.offsetHeight,
-         Op = Math.min(Math.max((op.left + op.right) / 2 - Tp / 2, 8), window.innerWidth - 8 - Tp);
- ... (115 more removed lines; see GitHub link above)
+           })]
+         }), void 0 !== VD && (0, LD.jsx)(VD, {})]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/141.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/141.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417)

#### 1. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/141.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/141.js#L4)

```diff
-   41309: (pp, op, gp) => {
+   7660: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L8-L12` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/141.js#L8) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/141.js#L8-L12)

```diff
-     var Zp = gp(1607),
-       Tp = gp(64),
-       zp = gp(79),
-       Op = gp(1521),
-       Dp = gp(1396),
+     var kD = FD(1319),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L14` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/141.js#L10) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/141.js#L14)

```diff
-       Bp = gp(2348),
+       UD = FD(1788),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L16-L21` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/141.js#L12-L16) · [Before (L16-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/141.js#L16-L21)

```diff
-       lp = gp(1631),
-       bp = gp(1981),
-       jp = gp(2255),
-       qp = gp(1977),
-       Cp = gp(1620);
-     const ip = 14;
+       dD = FD(4987),
+       uD = FD(791),
+       pD = FD(4928),
+       zD = FD(6306),
+       jD = FD(1349);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L25-L27` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/141.js#L20) · [Before (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/141.js#L25-L27)

```diff
-         className: op,
-         triggerElementRef: gp,
-         options: Dp
+         game: JD
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L31-L34` → after: `L77-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L77-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/141.js#L77-L131) · [Before (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/141.js#L31-L34)

```diff
-       } = (0, Op.D)(), [rp, dp] = (0, Tp.useState)(!1), [Vp, vp] = (0, Tp.useState)({
-         x: 0,
-         y: 0
-       }), Sp = (0, Tp.useRef)(null);
+       } = (0, pD.I)(), JD = (0, rD.useNavigatePreserveSearch)(), FD = (0, SD.q)(), sD = (0, kD.useMemo)((() => [...LD.d].sort(((JD, kD) => {
+         var sD, UD;
+         const xD = (null !== (sD = (0, SD.e)(kD, FD)) && void 0 !== sD ? sD : 0) - (null !== (UD = (0, SD.e)(JD, FD)) && void 0 !== UD ? UD : 0);
+         return 0 !== xD ? xD : (0, nD.o)(JD, DD).localeCompare((0, nD.o)(kD, DD))
+       }))), [FD, DD]);
+       return (0, qD.jsxs)(qD.Fragment, {
+         children: [(0, qD.jsx)("div", {
+           className: "StudioPageHeader",
+           children: (0, qD.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: DD("studio:firstPartyGames")
+           })
+         }), (0, qD.jsx)(yD.b, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+ ... (39 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L36-L100` → after: `L133-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L133-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/141.js#L133-L169) · [Before (L36-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/141.js#L36-L100)

```diff
-         let pp = null;
-         const op = op => {
-             pp = {
-               x: op.clientX,
-               y: op.clientY
-             }
-           },
-           Zp = op => {
-             if (null === pp || !(0, qp.d)(pp, op)) return;
-             pp = null;
-             const gp = ip * (0, Bp.getRemInPx)();
-             vp({
-               x: Math.min(op.clientX, window.innerWidth - gp - 5),
-               y: op.clientY
-             }), dp((pp => !pp))
-           },
- ... (49 more removed lines; see GitHub link above)
+         sD || (TD(!1), jD.b.getPublishedGamePreviews(FD, {
+           searchQuery: null,
+           pageNumber: 1,
+           pageSize: 50,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !0,
+           onlyApprovedGames: !1,
+           schematicIdsToExclude: [],
+           gameCategories: [],
+           upAndComing: !1
+         }).then((DD => {
+           CD({
+             ...DD,
+             results: (0, xD.ab)(DD.results)
+           })
+         })).catch((DD => {
+ ... (21 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L102-L111` → after: `L171-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L171-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/141.js#L171-L232) · [Before (L102-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/141.js#L102-L111)

```diff
-               name: op
-             }), (0, Cp.jsx)("div", {
-               children: Up(gp)
-             })]
-           }, gp)
-         }))
-       }), function() {
-         var pp;
-         return null !== (pp = document.querySelector(".WholeAppWrapperInner")) && void 0 !== pp ? pp : document.body
-       }()) : null
+               name: "plus"
+             }), " ", DD("homePage:createCustomGame")]
+           })]
+         }), mD && (0, qD.jsx)("div", {
+           className: "StudioPageLoader AnimFadeIn",
+           children: (0, qD.jsx)(hD.c, {})
+         }), bD && (0, qD.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: DD("studio:failedToLoadGames")
+         }), KD && (0, qD.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: DD("studio:noGamesYet")
+         }), !mD && !bD && !KD && (0, qD.jsx)(yD.b, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+ ... (46 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L114-L228` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/141.js#L235) · [Before (L114-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/141.js#L114-L228)

```diff
-   41314: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => lp
-     });
-     var Zp = gp(2637),
-       Tp = gp(4260),
-       zp = gp(41323),
-       Op = gp(41327);
-     const Dp = {
-       kick: "lobbyManageEntry:kicked",
-       ban: "lobbyManageEntry:banned",
-       unban: "lobbyManageEntry:unbanned"
-     };
- 
-     function ap(pp, op) {
-       return async () => function(pp, op, gp) {
- ... (99 more removed lines; see GitHub link above)
+   7665: (DD, JD, FD) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L231` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/141.js#L238) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/141.js#L231)

```diff
-       g: () => ap
+       h: () => UD
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L233-L237` → after: `L240-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/141.js#L240-L241) · [Before (L233-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/141.js#L233-L237)

```diff
-     var Zp = gp(1981),
-       Tp = gp(2637),
-       zp = gp(2611);
-     const Op = 1e4;
-     let Dp = 0;
+     var kD = FD(1968),
+       sD = FD(1349);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L240-L317` → after: `L244-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L244-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/141.js#L244-L268) · [Before (L240-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/141.js#L240-L317)

```diff
-       const op = ++Dp;
-       return new Promise((gp => {
-         const Dp = op => {
-             ap(), clearTimeout(Bp), !1 === (null === op || void 0 === op ? void 0 : op.ok) && (0, Zp.reportAnalyticsClick)({
-               id: "lobby_manage.refused",
-               value: pp.type
-             }), gp(op)
-           },
-           ap = Tp.d.subscribe("lobbyManage", (pp => {
-             const gp = function(pp, op) {
-               var gp;
-               return null !== (gp = null === pp || void 0 === pp ? void 0 : pp.results.find((pp => pp.requestId === op))) && void 0 !== gp ? gp : null
-             }(pp, op);
-             null !== gp && Dp(gp)
-           })),
-           Bp = setTimeout((() => {
- ... (62 more removed lines; see GitHub link above)
+       let {
+         thumbnail: JD,
+         name: FD
+       } = DD;
+       return (0, sD.jsxs)("div", {
+         className: "StudioTableGameCell",
+         children: [(0, sD.jsx)("div", {
+           className: "StudioTableThumbnail",
+           children: JD
+         }), (0, sD.jsx)("span", {
+           className: "StudioTableGameName",
+           children: FD
+         })]
+       })
+     }
+ 
+ ... (9 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L320-L420` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/141.js#L271) · [Before (L320-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/141.js#L320-L420)

```diff
-   41327: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => Dp,
-       i: () => lp,
-       j: () => Ip,
-       k: () => Bp,
-       o: () => Op,
-       p: () => Zp,
-       t: () => zp
-     });
-     const Zp = 2;
- 
-     function Tp(pp, op, gp) {
-       const Zp = pp.filter((pp => pp.name !== op)),
-         Tp = Zp.filter((pp => "none" === pp.role)).sort(((pp, op) => op.at - pp.at)),
-         zp = Zp.filter((pp => "none" !== pp.role)).sort(((pp, op) => gp.indexOf(pp.role) - gp.indexOf(op.role) || op.at - pp.at));
- ... (85 more removed lines; see GitHub link above)
+   7663: (DD, JD, FD) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L424-L425` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/141.js#L275-L276) · [Before (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/141.js#L424-L425)

```diff
-     var Zp = gp(64),
-       Tp = gp(1396),
+     var kD = FD(66),
+       sD = FD(1319),
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L427` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/141.js#L278) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/141.js#L427)

```diff
-       Op = gp(1620);
+       xD = FD(1349);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L453-L685` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/141.js#L304) · [Before (L453-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/141.js#L453-L685)

```diff
-   41785: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => zp
-     });
-     var Zp = gp(64),
-       Tp = gp(4239);
- 
-     function zp() {
-       const pp = (0, Tp.h)("lobbyLeaderboardInfo");
-       return (0, Zp.useMemo)((() => function(pp) {
-         if (null === pp) return null;
-         const op = Object.entries(pp),
-           gp = op.filter((pp => {
-             let [, op] = pp;
-             return void 0 !== op
-           }));
- ... (217 more removed lines; see GitHub link above)
+   7651: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/142.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/142.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088)

#### 1. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L4)

```diff
-   7561: (pp, op, gp) => {
+   7660: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L6-L8)

```diff
-       e: () => bp,
-       i: () => lp,
-       j: () => jp
+       b: () => tD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L10-L12` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L8) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L10-L12)

```diff
-     var Zp = gp(1607),
-       Tp = (gp(7569), gp(1521)),
-       zp = gp(1396),
+     var kD = FD(1319),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L14-L15` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L10) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L14-L15)

```diff
-       Dp = gp(1847),
-       ap = (gp(64), gp(6499)),
+       UD = FD(1788),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L17` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L12-L16) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L17)

```diff
-       Ip = gp(1620);
+       dD = FD(4987),
+       uD = FD(791),
+       pD = FD(4928),
+       zD = FD(6306),
+       jD = FD(1349);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L21-L26` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L20) · [Before (L21-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L21-L26)

```diff
-         children: op,
-         label: gp,
-         className: zp,
-         circleInfoText: ap,
-         disabled: lp,
-         onLabelClick: bp
+         game: JD
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L28-L40` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L22-L25) · [Before (L28-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L28-L40)

```diff
-       const {
-         t: jp
-       } = (0, Tp.D)(), qp = (0, Ip.jsxs)(Zp.b, {
-         level: 2,
-         surface: "panel",
-         className: Op()("Label", {
-           ClickableLabel: void 0 !== bp
-         }),
-         onClick: bp,
-         children: [jp(gp), ap && (0, Ip.jsx)(Bp.e, {
-           name: "circle-info"
-         })]
-       });
+       const FD = (0, uD.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         kD = (0, pD.f)(JD, FD),
+         tD = (0, dD.e)(kD),
+         eD = void 0 !== tD.blurhash;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L42-L49` → after: `L27-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L27-L32) · [Before (L42-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L42-L49)

```diff
-         className: Op()("LabeledInput", {
-           [zp]: zp,
-           DisabledLabelInput: lp
-         }),
-         children: [ap && (0, Ip.jsx)(Dp.d, {
-           tooltipInner: (0, Ip.jsx)("div", {
-             className: "LabeledInputTooltip",
-             children: jp(ap)
+         className: "SchematicImageContainer",
+         children: [tD.isLoading && !eD && (0, jD.jsx)(xD.c, {
+           loaderType: "Secondary"
+         }), !tD.failed && (null !== tD.src || eD) && (0, jD.jsx)("div", {
+           className: sD()("SchematicImage", zD.i, {
+             SchematicImageFadeIn: tD.fadeIn && !eD
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L51-L173` → after: `L34-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L34-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L34-L41) · [Before (L51-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L51-L173)

```diff
-           children: qp
-         }), !ap && qp, op]
-       })
-     }
- 
-     function bp(pp) {
-       let {
-         checked: op,
-         setChecked: gp,
-         disabled: Tp = !1
-       } = pp;
-       return (0, Ip.jsx)(Zp.b, {
-         level: 2,
-         surface: "panel",
-         className: "OtherInput ClickableOtherInput",
-         "data-pad-focusable": !0,
- ... (107 more removed lines; see GitHub link above)
+           style: (0, zD.h)(tD),
+           children: (0, jD.jsx)(zD.e, {
+             image: tD
+           })
+         }), tD.failed && (0, jD.jsx)("div", {
+           className: "SchematicImageError",
+           children: (0, jD.jsx)(UD.e, {
+             name: "face-dizzy"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L254-L257` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L47-L49) · [Before (L254-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L254-L257)

```diff
-   7579: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => Vp,
-       f: () => vp
+   9356: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       default: () => ND
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L259-L260` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L51-L53) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L259-L260)

```diff
-     var Zp = gp(64),
-       Tp = gp(1396),
+     FD(7651);
+     var kD = FD(66),
+       sD = FD(1319),
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L262-L265` → after: `L55-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L55-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L55-L67) · [Before (L262-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L262-L265)

```diff
-       Op = gp(79),
-       Dp = gp(3957),
-       ap = gp(1521),
-       Bp = gp(7561),
+       xD = FD(414),
+       dD = FD(1299),
+       uD = FD(409),
+       pD = FD(1293),
+       zD = FD(1447),
+       jD = FD(1927),
+       tD = FD(6332),
+       eD = FD(1385),
+       yD = FD(7660),
+       hD = FD(4724),
+       rD = FD(1862),
+       GD = FD(6780),
+       BD = FD(7663),
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L267-L279` → after: `L69-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L69-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L69-L95) · [Before (L267-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L267-L279)

```diff
-       lp = gp(1844),
-       bp = gp(1954),
-       jp = gp(6706),
-       qp = gp(7585),
-       Cp = gp(1620);
- 
-     function ip(pp) {
-       return (0, Op.createPortal)((0, Cp.jsx)(lp.c, {
-         ...pp
-       }), document.body)
-     }
-     const Up = Dp.C.map((pp => `worldBuilder:publishingPolicy_${pp}`)),
-       rp = Object.keys(Dp.G).map((pp => `worldBuilder:publishingPolicy_${pp}`));
+       SD = FD(1942),
+       fD = FD(6774),
+       nD = FD(4349),
+       qD = FD(7665),
+       ID = FD(9175),
+       cD = FD(1968),
+       CD = FD(1349);
+     const ZD = [{
+         scope: "customGames",
+         title: "studio:leaderboardCustomGames"
+       }, {
+         scope: "allGames",
+         title: "studio:leaderboardAllGames"
+       }, {
+         scope: "dormantGames",
+         title: "studio:leaderboardDormantGames"
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L283` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L99) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L283)

```diff
-         onScrolledToEnd: op
+         position: JD
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L285-L294` → after: `L101-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L101-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L101-L105) · [Before (L285-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L285-L294)

```diff
-       const gp = (0, Zp.useRef)(null),
-         {
-           after: Tp
-         } = (0, jp.e)(gp, "y");
-       return (0, Zp.useEffect)((() => {
-         Tp || null === op || void 0 === op || op()
-       }), [Tp, op]), (0, Cp.jsx)("div", {
-         ref: gp,
-         className: zp()("PublishingPolicyRows", {
-           PublishingPolicyRowsMoreBelow: Tp
+       const FD = ID.c[JD];
+       return (0, CD.jsxs)("td", {
+         className: UD()("StudioLeaderboardPosition", {
+           StudioLeaderboardTopPosition: void 0 !== FD,
+           [`StudioLeaderboardTopPosition${JD}`]: void 0 !== FD
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L296-L301` → after: `L107-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L107-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L107-L111) · [Before (L296-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L296-L301)

```diff
-         tabIndex: 0,
-         "data-pad-focusable": !0,
-         children: (0, Cp.jsx)(qp.d, {
-           allowed: Up,
-           notAllowed: rp
-         })
+         children: [void 0 !== FD && (0, CD.jsx)("img", {
+           className: "StudioLeaderboardPositionItem",
+           src: FD,
+           alt: ""
+         }), JD]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L307` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L117) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L307)

```diff
-         onAnswer: op
+         discoverability: JD
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L355-L356` → after: `L120-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L120-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L120-L123) · [Before (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L355-L356)

```diff
-         t: pp
-       } = (0, ap.D)(), [op, gp] = (0, Zp.useState)(!1);
+         playsPerDay: FD,
+         avgPlaytimeMinutes: sD,
+         retention: UD
+       } = null === JD ? KD : (0, tD.l)(JD);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L358-L374` → after: `L125-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L125-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L125-L130) · [Before (L358-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L358-L374)

```diff
-         children: [(0, Cp.jsxs)(bp.Y, {
-           className: "PublishingPolicyLink",
-           onClick: () => {
-             gp(!0)
-           },
-           children: [(0, Cp.jsx)(Ip.e, {
-             name: "shield-halved"
-           }), " ", pp("worldBuilder:publishingPolicy")]
-         }), op && (0, Cp.jsx)(ip, {
-           close: () => {
-             gp(!1)
-           },
-           body: (0, Cp.jsx)(lp.i, {
-             className: "PublishingPolicyPopup",
-             title: "worldBuilder:publishingPolicy",
-             children: (0, Cp.jsx)(dp, {})
- ... (1 more removed lines; see GitHub link above)
+         children: [(0, CD.jsx)("td", {
+           children: null !== FD ? (0, tD.e)(FD) : "-"
+         }), (0, CD.jsx)("td", {
+           children: null !== sD ? (0, tD.g)(sD) : "-"
+         }), (0, CD.jsx)("td", {
+           children: null !== UD ? (0, tD.i)(UD) : "-"
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L408-L411` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L137) · [Before (L408-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L408-L411)

```diff
-         icon: op,
-         title: gp,
-         disabled: Zp,
-         children: Tp
+         discoverability: JD
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L413-L437` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L139-L141) · [Before (L413-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L413-L437)

```diff
-       return (0, vp.jsxs)(Vp.b, {
-         level: 3,
-         surface: "control",
-         className: jp()("ManageCard", {
-           ManageCardDisabled: Zp
-         }),
-         children: [(0, vp.jsxs)("div", {
-           className: "ManageCardHead",
-           children: [(0, vp.jsx)("div", {
-             className: "ManageCardIcon",
-             children: (0, vp.jsx)(Ip.e, {
-               name: op
-             })
-           }), (0, vp.jsx)("div", {
-             children: (0, vp.jsx)("h2", {
-               className: "ManageCardTitle",
- ... (9 more removed lines; see GitHub link above)
+       return (0, CD.jsx)("td", {
+         className: "StudioLeaderboardEngagementScore",
+         children: void 0 !== (null === JD || void 0 === JD ? void 0 : JD.engagementScore) ? (0, uD.N)(Math.round(JD.engagementScore)) : "-"
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L441-L486` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L145) · [Before (L441-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L441-L486)

```diff
-     function Rp(pp) {
-       let {
-         label: op,
-         caption: gp,
-         children: Zp
-       } = pp;
-       return (0, vp.jsxs)("div", {
-         className: "ManageStackedField",
-         children: [(0, vp.jsx)("div", {
-           className: "ManageStackedFieldLabel",
-           children: op
-         }), Zp, gp && (0, vp.jsx)("div", {
-           className: "ManageStackedFieldCaption",
-           children: gp
-         })]
-       })
- ... (30 more removed lines; see GitHub link above)
+     function ND() {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L496-L689` → after: `L149-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L149-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L149-L159) · [Before (L496-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L496-L689)

```diff
-       } = (0, Dp.D)(), Bp = !zp, Ip = {
-         tpRequests: {
-           isEnabled: () => !Zp.disableTpRequests,
-           dF: pp => Tp("disableTpRequests", !pp)
-         },
-         spawnProtection: {
-           isEnabled: () => !Zp.disableSpawnProtection,
-           dF: pp => Tp("disableSpawnProtection", !pp)
-         },
-         spawnReset: {
-           isEnabled: () => !!Zp.enableSpawnReset,
-           dF: pp => Tp("enableSpawnReset", pp)
-         },
-         smpMarketplace: {
-           isEnabled: () => !!Zp.enableSmpMarketplace,
-           dF: pp => Tp("enableSmpMarketplace", pp)
- ... (178 more removed lines; see GitHub link above)
+       } = (0, zD.I)(), sD = (0, SD.useNavigatePreserveSearch)(), {
+         userContext: UD,
+         isUserContextUpdating: ID
+       } = (0, eD.b)(), KD = (0, nD.q)(), [ND, aD] = (0, fD.n)(), RD = (HD = ND.get(bD), ZD.some((DD => DD.scope === HD)) ? HD : iD);
+       var HD;
+       const oD = function(DD) {
+           return xD.V.includes(DD) ? DD : null
+         }(ND.get(TD)),
+         gD = (0, fD.g)(ND.get(fD.c)),
+         [vD, PD] = (0, kD.useState)(null),
+         [lD, OD] = (0, kD.useState)(!1);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L691-L730` → after: `L161-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L161-L163) · [Before (L691-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L691-L730)

```diff
-     function Kp(pp, op) {
-       const gp = document.createElement("canvas"),
-         {
-           width: Zp,
-           height: Tp
-         } = function(pp, op) {
-           const gp = Math.min(1, Yp / Math.max(pp, op));
-           return {
-             width: Math.max(1, Math.round(pp * gp)),
-             height: Math.max(1, Math.round(op * gp))
-           }
-         }(pp.naturalWidth, pp.naturalHeight);
-       gp.width = Zp, gp.height = Tp;
-       const zp = gp.getContext("2d");
-       if (!zp) throw new Error(`No 2d context for a ${Zp}x${Tp} canvas`);
-       zp.imageSmoothingQuality = "high", zp.drawImage(pp, 0, 0, Zp, Tp);
- ... (24 more removed lines; see GitHub link above)
+       function QD(DD) {
+         aD((JD => {
+           (0, fD.j)(JD, bD, DD.scope === iD ? null : DD.scope), (0, fD.j)(JD, TD, DD.category), (0, fD.l)(JD, DD.page)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L745-L797` → after: `L166-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L166-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L166-L214) · [Before (L745-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L745-L797)

```diff
-     }
- 
-     function po(pp) {
-       var op;
-       let {
-         schematicId: gp,
-         hasReadUploadPolicy: Tp,
-         onPolicyValidationError: ap,
-         onThumbnailReady: Bp
-       } = pp;
-       const {
-         t: bp
-       } = (0, Dp.D)(), [qp, Cp] = (0, Zp.useState)(null), [ip, Up] = (0, Zp.useState)(""), [rp, dp] = (0, Zp.useState)(""), [Vp, Sp] = (0, Zp.useState)(!0), [Rp, Fp] = (0, Zp.useState)(!1), Ap = (0, Zp.useRef)(!1), [yp, sp] = (0, Zp.useState)(null), [Jp, Lp] = (0, Zp.useState)(!1 … [truncated]
-         getRootProps: cp,
-         getInputProps: Gp,
-         isDragActive: Yp
- ... (37 more removed lines; see GitHub link above)
+       const XD = !ID && UD.playerHasRank("developer"),
+         wD = XD && "allGames" === RD,
+         WD = XD && "dormantGames" === RD;
+       (0, kD.useEffect)((() => {
+         if (ID) return;
+         let DD = !1;
+         return PD(null), OD(!1), jD.b.getPublishedGamePreviews(UD, {
+           searchQuery: null,
+           pageNumber: gD,
+           pageSize: VD,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !1,
+           onlyApprovedGames: !1,
+           schematicIdsToExclude: [],
+           gameCategories: null !== oD ? [oD] : [],
+           upAndComing: !1,
+ ... (33 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L799-L800` → after: `L216-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L216-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L216-L227) · [Before (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L799-L800)

```diff
-                 key: "thumbnail:failedToUploadImage",
-                 reportCode: "thumbnail_process"
+                 key: JD.schematicId,
+                 position: uD,
+                 thumbnail: (0, CD.jsx)(yD.b, {
+                   game: JD
+                 }),
+                 name: JD.name,
+                 owner: DD.owner,
+                 category: JD.gameCategory,
+                 ccu: JD.ccu,
+                 favourites: JD.favourites,
+                 discoverability: (0, tD.n)(JD) ? JD : null,
+                 url: (0, cD.s)((0, dD.b)(JD.schematicId))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L893-L1148` → after: `L230-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L230-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L230-L250) · [Before (L893-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L893-L1148)

```diff
-           }), bp("thumbnail:setAsThumbnailOnceApproved")]
-         }), Jp && (0, vp.jsx)("div", {
-           className: "ThumbnailUploadWarning",
-           children: bp("thumbnail:heavyCompressionWarning")
-         }), yp && (0, vp.jsx)("div", {
-           className: "ThumbnailUploadError",
-           children: yp
-         }), (0, vp.jsx)(zp.m, {
-           disabled: Rp,
-           className: "ThumbnailUploadButton",
-           onClick: async () => {
-             if (Mp(!0), !Ap.current && qp && po && Tp) {
-               Ap.current = !0, Fp(!0), sp(null);
-               try {
-                 await Bp(qp.base64Jpg, Kp, Vp ? gp : null)
-               } catch (pp) {
- ... (240 more removed lines; see GitHub link above)
+             const pD = DD.gameNameWithVariation,
+               zD = (0, dD.e)(pD, !0);
+             return {
+               key: pD,
+               position: uD,
+               thumbnail: (0, CD.jsx)(qD.e, {
+                 game: pD
+               }),
+               name: (0, cD.o)(pD, sD),
+               owner: null,
+               category: (0, cD.h)(pD),
+               ccu: (0, nD.e)(pD, JD),
+               favourites: null,
+               discoverability: null !== (xD = FD[zD]) && void 0 !== xD ? xD : null,
+               url: (0, cD.s)(zD)
+             }
+ ... (5 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1150` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L252) · [Before (L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L1150)

```diff
-         className: "ManageWarningBanner ThumbnailRejectionNotice",
+         className: "StudioPage StudioLeaderboard",
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1152-L1185` → after: `L254-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L254-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L254-L258) · [Before (L1152-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L1152-L1185)

```diff
-           className: "ThumbnailRejectionNoticeTitle",
-           children: Tp("thumbnail:rejectedByModerators")
-         }), op.map((pp => (0, vp.jsx)(ao, {
-           rejected: pp
-         }, pp.thumbnail.id))), (0, vp.jsx)(zp.m, {
-           className: "ThumbnailRejectionNoticeButton",
-           onClick: Zp,
-           disabled: gp,
-           children: gp ? (0, vp.jsx)(ap.d, {}) : Tp("thumbnail:gotIt")
-         })]
-       })
-     }
- 
-     function ao(pp) {
-       var op;
-       let {
- ... (18 more removed lines; see GitHub link above)
+           className: "StudioPageHeader",
+           children: (0, CD.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: FD("studio:leaderboard")
+           })
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1187-L1190` → after: `L260-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L260-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L260-L264) · [Before (L1187-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L1187-L1190)

```diff
-           className: "RejectedThumbnailDetails",
-           children: [(0, vp.jsx)("div", {
-             className: "RejectedThumbnailName",
-             children: gp.name
+           className: "StudioLeaderboardBanner",
+           children: [!WD && (0, CD.jsx)("div", {
+             children: FD("studio:leaderboardBanner")
+           }), WD && (0, CD.jsx)("div", {
+             children: FD("studio:leaderboardDormantBanner")
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1192-L1198` → after: `L266-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L266-L267) · [Before (L1192-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L1192-L1198)

```diff
-             children: null !== Zp.gameName ? Tp("thumbnail:rejectedGameAndDate", {
-               game: Zp.gameName,
-               date: Op
-             }) : Op
-           }), null !== Zp.reason && (0, vp.jsx)("div", {
-             children: Tp("creatorModeration:moderatorNote", {
-               reason: Zp.reason
+             children: FD("studio:leaderboardMetricsBanner", {
+               days: mD
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1212-L1495` → after: `L270-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L270-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L270-L282) · [Before (L1212-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L1212-L1495)

```diff
-         })]
-       })
-     }
-     var Bo = gp(1531);
- 
-     function Io(pp) {
-       return null !== pp.preview ? pp.preview : pp.approved ? `${Bo.clientSideServerUrls.s3Url}/${(0,sp.e)(pp.id)}` : null
-     }
- 
-     function bo(pp) {
-       return null !== pp.pendingKey ? {
-         pendingKey: pp.pendingKey
-       } : {
-         thumbnailId: pp.id
-       }
-     }
- ... (268 more removed lines; see GitHub link above)
+         }), XD && (0, CD.jsx)("div", {
+           className: "StudioLeaderboardScopes",
+           children: ZD.map((DD => (0, CD.jsx)(rD.X, {
+             active: RD === DD.scope,
+             onClick: () => {
+               QD({
+                 scope: DD.scope,
+                 category: oD,
+                 page: 1
+               })
+             },
+             children: FD(DD.title)
+           }, DD.scope)))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1497-L1503` → after: `L284-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L284-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L284-L286) · [Before (L1497-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L1497-L1503)

```diff
-           className: "TexturePackList",
-           children: [(0, vp.jsx)(Vp.b, {
-             level: 3,
-             className: jp()("TexturePack", {
-               Selected: null === ap && !bp,
-               Disabled: !ip
-             }),
+           className: "StudioLeaderboardCategories",
+           children: [(0, CD.jsx)(rD.X, {
+             active: null === oD,
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1505` → after: `L288-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L288-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L288-L292) · [Before (L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L1505)

```diff
-               ip && (Bp(null), gp(null), lp(null))
+               QD({
+                 scope: RD,
+                 category: null,
+                 page: 1
+               })
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1507-L1515` → after: `L294-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L294-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L294-L304) · [Before (L1507-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L1507-L1515)

```diff
-             children: (0, vp.jsx)("div", {
-               className: "TexturePackName",
-               children: "No Override"
-             })
-           }), Object.values(qo.o).map((pp => (0, vp.jsx)(io.f, {
-             id: pp,
-             isSelected: pp === ap,
-             setSelected: rp,
-             disabled: !ip
+             children: FD("studio:leaderboardAllCategories")
+           }), xD.V.map((DD => (0, CD.jsx)(rD.X, {
+             active: oD === DD,
+             onClick: () => {
+               QD({
+                 scope: RD,
+                 category: DD,
+                 page: 1
+               })
+             },
+             children: (0, xD.fb)(DD)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1517-L1555` → after: `L306-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L306-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L306-L316) · [Before (L1517-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L1517-L1555)

```diff
-         }), ap === qo.o.CUSTOM && (0, vp.jsx)(Uo.d, {
-           folderName: Ip,
-           onTexturePackUpdated: rp,
-           disabled: !ip,
-           maxFileSizeMb: 25,
-           packOwner: "customGame"
-         })]
-       })
-     }
-     var Vo = gp(7656);
- 
-     function vo(pp) {
-       var op;
-       let {
-         gameCategory: gp,
-         setGameCategory: Zp,
- ... (23 more removed lines; see GitHub link above)
+         }), FJ && (0, CD.jsx)("div", {
+           className: "StudioPageLoader AnimFadeIn",
+           children: (0, CD.jsx)(LD.c, {})
+         }), lD && (0, CD.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: FD("studio:failedToLoadLeaderboard")
+         }), kJ && (0, CD.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: FD("studio:leaderboardEmpty")
+         }), !FJ && !lD && !kJ && (0, CD.jsx)("div", {
+           className: "StudioLeaderboardTableScroll AnimFadeIn",
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1557-L1561` → after: `L318-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L318-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L318-L352) · [Before (L1557-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L1557-L1561)

```diff
-             level: 2,
-             surface: "panel",
-             className: "GameCategoryOptions",
-             children: qp.U[Op].map((pp => (0, vp.jsx)(zp.Y, {
-               active: pp === gp,
+             className: "StudioTable",
+             columns: [{
+               key: "position",
+               header: "#"
+             }, {
+               key: "game",
+               header: FD("general:game")
+             }, {
+               key: "owner",
+               header: FD("general:owner")
+             }, ...null === oD ? [{
+               key: "category",
+               header: FD("general:category")
+             }] : [], ...XD ? [{
+               key: "engagementScore",
+               header: "engagementScore"
+ ... (19 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1563` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L354) · [Before (L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L1563)

```diff
-                 Zp(pp)
+                 sD(DD.url)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1565-L1609` → after: `L356-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L356-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L356-L380) · [Before (L1565-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L1565-L1609)

```diff
-               children: (0, qp.fb)(pp)
-             }, pp)))
-           })
-         })]
-       })
-     }
-     var So = gp(7579);
- 
-     function Ro(pp) {
-       let {
-         editor: op,
-         onClose: gp
-       } = pp;
-       const {
-         t: Zp
-       } = (0, Dp.D)(), {
- ... (29 more removed lines; see GitHub link above)
+               children: [(0, CD.jsx)(ED, {
+                 position: DD.position
+               }), (0, CD.jsx)("td", {
+                 children: (0, CD.jsx)(qD.h, {
+                   thumbnail: DD.thumbnail,
+                   name: DD.name
+                 })
+               }), (0, CD.jsxs)("td", {
+                 className: "StudioLeaderboardOwner",
+                 children: [null === DD.owner && "-", null !== DD.owner && (0, CD.jsx)(hD.d, {
+                   playerSocialPreview: DD.owner,
+                   showLocation: !1,
+                   opensProfileCard: !1
+                 })]
+               }), null === oD && (0, CD.jsx)("td", {
+                 children: (0, xD.fb)(DD.category)
+ ... (9 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1644` → after: `L408-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L408-L409) · [Before (L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L1644)

```diff
-         editor: op
+         thumbnail: JD,
+         name: FD
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1646-L1679` → after: `L411-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L411-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L411-L418) · [Before (L1646-L1679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L1646-L1679)

```diff
-       const {
-         t: gp
-       } = (0, Dp.D)(), {
-         schematicData: Zp,
-         formEnabled: Tp,
-         hasUnsavedChanges: Op,
-         publishSuspendedUntil: lp
-       } = op, bp = (0, Wp.g)(), jp = !0 === Zp.gamePublished ? lp : null, qp = Tp && Op && null === jp;
-       return (0, vp.jsxs)("footer", {
-         className: "SchematicPageFooter",
-         children: [null !== jp && (0, vp.jsx)("div", {
-           className: "SchematicPageFooterNotice",
-           children: bp(jp)
-         }), Tp && Op && null === jp && (0, vp.jsxs)("div", {
-           className: "SchematicPageFooterStatus",
-           children: [(0, vp.jsx)("span", {
- ... (18 more removed lines; see GitHub link above)
+       return (0, sD.jsxs)("div", {
+         className: "StudioTableGameCell",
+         children: [(0, sD.jsx)("div", {
+           className: "StudioTableThumbnail",
+           children: JD
+         }), (0, sD.jsx)("span", {
+           className: "StudioTableGameName",
+           children: FD
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1686-L1690` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L425) · [Before (L1686-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L1686-L1690)

```diff
-         schematic: op,
-         onSchematicUpdate: gp,
-         onClose: Tp,
-         inSourceWorld: Op,
-         presetGameCategory: ap
+         game: JD
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1692-L1726` → after: `L427-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L427-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L427-L430) · [Before (L1692-L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L1692-L1726)

```diff
-       const {
-         t: Bp
-       } = (0, Dp.D)();
- 
-       function Ip() {
-         null === Tp || void 0 === Tp || Tp()
-       }
-       const lp = (0, Vo.d)(op, {
-         onNavigateAway: Ip,
-         inSourceWorld: Op,
-         presetGameCategory: ap
-       });
-       return (0, Zp.useEffect)((() => {
-         null === gp || void 0 === gp || gp(lp.schematicData)
-       }), [lp.schematicData, gp]), (0, vp.jsxs)("div", {
-         className: "SchematicPage SchematicPagePopupVariant",
- ... (19 more removed lines; see GitHub link above)
+       return (0, sD.jsx)("img", {
+         className: "StudioTableThumbnailImage",
+         src: (0, kD.n)(JD),
+         alt: ""
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1729-L1749` → after: `L433-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L433-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L433-L441) · [Before (L1729-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L1729-L1749)

```diff
- 
-     function yo(pp) {
-       let {
-         schematic: op,
-         onSchematicUpdate: gp,
-         onClose: Zp,
-         inSourceWorld: zp,
-         presetGameCategory: Op
-       } = pp;
-       Tp.NotificationProvider.showCustomPopup({
-         body: pp => (0, vp.jsx)(Ao, {
-           schematic: op,
-           onSchematicUpdate: gp,
-           onClose: pp,
-           inSourceWorld: zp,
-           presetGameCategory: Op
- ... (5 more removed lines; see GitHub link above)
+   },
+   9175: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => kD
+     });
+     const kD = {
+       1: FD(9184),
+       2: FD(9192),
+       3: FD(9201)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1752` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L444) · [Before (L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L1752)

```diff
-   7577: (pp, op, gp) => {
+   7663: (DD, JD, FD) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1754` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L446) · [Before (L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L1754)

```diff
-       e: () => ip
+       b: () => dD
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1756-L1758` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L448-L449) · [Before (L1756-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L1756-L1758)

```diff
-     var Zp = gp(64),
-       Tp = gp(79),
-       zp = gp(1396),
+     var kD = FD(66),
+       sD = FD(1319),
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1760-L1768` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L451) · [Before (L1760-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L1760-L1768)

```diff
-       Dp = gp(1521),
-       ap = gp(1875),
-       Bp = gp(1954),
-       Ip = gp(1847),
-       lp = gp(1962),
-       bp = gp(7579),
-       jp = gp(1844),
-       qp = gp(7590),
-       Cp = gp(1620);
+       xD = FD(1349);
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1772-L1774` → after: `L455-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L455-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L455-L459) · [Before (L1772-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L1772-L1774)

```diff
-         editor: op,
-         className: gp,
-         publishRefusal: zp = null
+         columns: JD,
+         rows: FD,
+         getRowKey: sD,
+         renderRow: dD,
+         className: uD
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1776-L1809` → after: `L461-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L461-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L461-L467) · [Before (L1776-L1809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L1776-L1809)

```diff
-       const {
-         t: ip
-       } = (0, Dp.D)(), {
-         schematicData: Up,
-         formEnabled: rp,
-         publishFormEnabled: dp,
-         publishSuspendedUntil: Vp
-       } = op, vp = !rp || !dp, Sp = (0, qp.g)(), [Rp, Fp] = (0, Zp.useState)(!1), Ap = () => {
-         Fp(!1)
-       };
-       return (0, Cp.jsxs)("div", {
-         className: Op()("PublishButtonContainer", gp),
-         children: [op.canEditSourceWorld && (0, Cp.jsxs)(Bp.d, {
-           onClick: op.editSourceWorld,
-           disabled: !rp,
-           children: [(0, Cp.jsx)(ap.e, {
- ... (18 more removed lines; see GitHub link above)
+       return (0, xD.jsxs)("table", {
+         className: UD()("Table", uD),
+         children: [(0, xD.jsx)("thead", {
+           children: (0, xD.jsx)("tr", {
+             children: JD.map((DD => (0, xD.jsx)("th", {
+               children: DD.header
+             }, DD.key)))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1811-L1850` → after: `L469-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L469-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L469-L473) · [Before (L1811-L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L1811-L1850)

```diff
-         }), !0 === Up.gamePublished && (0, Cp.jsxs)(Cp.Fragment, {
-           children: [(0, Cp.jsx)(Ip.d, {
-             tooltipInner: (0, Cp.jsx)("div", {
-               className: "PublishButtonTooltip",
-               children: ip("worldBuilder:unpublishAsGameDescription")
-             }),
-             children: (0, Cp.jsxs)(Bp.T, {
-               onClick: op.unpublishSchematic,
-               disabled: vp,
-               children: [(0, Cp.jsx)(ap.e, {
-                 name: "rocket-launch"
-               }), " ", ip("worldBuilder:unpublishAsGame"), " ", (0, Cp.jsx)(ap.e, {
-                 name: "info-circle"
-               })]
-             })
-           }), (0, Cp.jsxs)(Bp.d, {
- ... (24 more removed lines; see GitHub link above)
+         }), (0, xD.jsx)("tbody", {
+           children: FD.map(((DD, JD) => (0, xD.jsx)(kD.Fragment, {
+             children: dD(DD, JD)
+           }, sD(DD))))
+         })]
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1854-L1878` → after: `L477-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L477-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L477-L479) · [Before (L1854-L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L1854-L1878)

```diff
-   7621: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Op,
-       d: () => zp
-     });
-     var Zp = gp(1531),
-       Tp = gp(2011);
-     async function zp(pp, op) {
-       try {
-         return await Tp.d.getGame(pp, op, !0)
-       } catch (gp) {
-         if ((0, Tp.f)(gp)) throw gp;
-         return console.error("Failed to get game, asking again", gp), await Tp.d.getGame(pp, op, !0)
-       }
-     }
-     async function Op(pp) {
- ... (9 more removed lines; see GitHub link above)
+   7651: () => {},
+   9184: DD => {
+     DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L1880-L2111` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L481-L482) · [Before (L1880-L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L1880-L2111)

```diff
-   7590: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => Dp,
-       f: () => ap,
-       g: () => Bp
-     });
-     var Zp = gp(64),
-       Tp = gp(2011),
-       zp = gp(1521),
-       Op = gp(1437);
- 
-     function Dp() {
-       let pp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const {
-         userContext: op
-       } = (0, Op.d)(), [gp, zp] = (0, Zp.useState)((() => ({
- ... (216 more removed lines; see GitHub link above)
+   9192: DD => {
+     DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L2113` → after: `L484-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L484-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/142.js#L484-L486) · [Before (L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/142.js#L2113)

```diff
-   7569: () => {}
+   9201: DD => {
+     DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/143.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/143.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L4-L12` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L4-L5) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L4-L12)

```diff
-   37613: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => ap
-     });
-     var Zp = gp(1396),
-       Tp = gp.n(Zp),
-       zp = gp(64),
-       Op = gp(6706),
-       Dp = gp(1620);
+   7736: (DD, JD, FD) => {
+     var kD = FD(7739);
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L14-L29` → after: `L7-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L7-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L7-L45) · [Before (L14-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L14-L29)

```diff
-     function ap(pp) {
-       let {
-         locked: op,
-         children: gp
-       } = pp;
-       const Zp = (0, zp.useRef)(null),
-         ap = (0, Op.e)(Zp, "y");
-       return (0, Dp.jsx)("div", {
-         ref: Zp,
-         className: Tp()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: ap.before,
-           CreateCustomLobbyBodyMoreBelow: ap.after
-         }),
-         "data-pad-ignore": op || void 0,
-         children: gp
-       })
+     function sD() {}
+ 
+     function UD() {}
+     UD.resetWarningCache = sD, DD.exports = function() {
+       function DD(DD, JD, FD, sD, UD, xD) {
+         if (xD !== kD) {
+           var dD = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw dD.name = "Invariant Violation", dD
+         }
+       }
+ 
+       function JD() {
+         return DD
+       }
+       DD.isRequired = DD;
+       var FD = {
+ ... (23 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L32` → after: `L48-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L48-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L48-L54) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L32)

```diff
-   41164: (pp, op, gp) => {
+   7727: (DD, JD, FD) => {
+     DD.exports = FD(7736)()
+   },
+   7739: DD => {
+     DD.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
+   },
+   37982: (DD, JD, FD) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L34` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L56) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L34)

```diff
-       showFirstWorldSetupV2Popup: () => ip
+       CreateCustomLobby: () => iD
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L36-L67` → after: `L58-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L58-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L58-L85) · [Before (L36-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L36-L67)

```diff
-     gp(7569), gp(37600);
-     var Zp = gp(6752),
-       Tp = gp(64),
-       zp = gp(3033),
-       Op = gp(1521),
-       Dp = gp(1840),
-       ap = gp(37613),
-       Bp = gp(7574),
-       Ip = gp(1954),
-       lp = gp(1655),
-       bp = gp(2958),
-       jp = gp(37611),
-       qp = gp(6746),
-       Cp = gp(1620);
- 
-     function ip(pp) {
- ... (16 more removed lines; see GitHub link above)
+     var kD = FD(1530),
+       sD = (FD(37986), FD(6837)),
+       UD = FD(66),
+       xD = FD(2204),
+       dD = FD(1319),
+       uD = FD.n(dD),
+       pD = FD(5051),
+       zD = FD(1393),
+       jD = FD(1455),
+       tD = FD(3095),
+       eD = FD(1862),
+       yD = FD(37991),
+       hD = FD(1447),
+       rD = FD(123),
+       GD = FD(1942),
+       BD = FD(18),
+ ... (12 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L71` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L90) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L71)

```diff
-         flow: op,
+         gameNameWithVariation: mD,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L73-L76` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L92) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L73-L76)

```diff
-         onCreating: Dp,
-         onCreated: ip,
-         onFailedClosed: Up,
-         join: rp
+         initialDefaultGamemode: ED
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L80-L90` → after: `L96-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L96-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L96-L175) · [Before (L80-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L80-L90)

```diff
-       } = (0, Op.D)(), [Vp, vp] = (0, Tp.useState)(Zp.w), [Sp, Rp] = (0, Tp.useState)(!1), [Fp, Ap] = (0, Tp.useState)(""), yp = (0, bp.d)();
-       (0, Tp.useEffect)((() => {
-         (0, qp.B)()
-       }), []);
-       const sp = pp => ({
-         isEnabled: () => Vp.plugins[pp],
-         dF: op => {
-           (0, qp.u)({
-             plugin: pp,
-             enabled: op
-           }), vp({
+       } = (0, hD.I)(), MD = (0, GD.useNavigatePreserveSearch)(), [ND, aD] = (0, UD.useState)("Enter"), [RD, HD] = (0, UD.useState)(""), oD = UD.useRef(null), gD = null === (JD = nD.b[mD]) || void 0 === JD ? void 0 : JD.showWorldsInsteadOfCustomLobbies, vD = gD ? 1 : null === (FD  … [truncated]
+       ED || (ED = "classic_creative" === mD || "classic_creativeFlat" === mD ? "creative" : "classic" === mD ? "peaceful" : "survival");
+       const OD = {
+         baseOptions: {
+           gameNameWithVariation: gD ? "classic" : mD,
+           name: "",
+           visibility: "unlisted"
+         },
+         listedOptions: {
+           description: "",
+           color: "",
+           emojis: ""
+         },
+         mapOptions: {
+           mapType: "classic_creativeFlat" === mD ? "flat" : "default",
+           schematicIdList: []
+ ... (64 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L92-L94` → after: `L177-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L177-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L177-L227) · [Before (L92-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L92-L94)

```diff
-             plugins: {
-               ...Vp.plugins,
-               [pp]: op
+             baseOptions: {
+               ...JD.baseOptions,
+               name: DD
+             }
+           }))
+         })).catch((DD => {
+           console.error("Error getting new starter name:", DD)
+         }))
+       }), []), (0, UD.useEffect)((() => {
+         "customSchematic" === QD.mapOptions.mapType && null === wD && (0, zD.postJsonWithMetricsCookiesAndJsonResponse)(`${jD.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
+           retries: 0,
+           minTimeout: 3e3
+         }).then((DD => {
+           WD(DD)
+         }))
+       }), [QD.mapOptions.mapType, wD]);
+ ... (35 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L97-L98` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L251) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L97-L98)

```diff
-         }
-       });
+         });
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L100-L103` → after: `L253-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L253-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L253-L278) · [Before (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L100-L103)

```diff
-         className: "CreateCustomLobby",
-         children: [(0, Cp.jsx)(lp.b, {
-           children: dp("homePage:myWorld")
-         }), (0, Cp.jsx)(ap.c, {
+         className: uD()("CreateCustomLobby", {
+           CreateCustomLobbySuccess: "Success" === ND,
+           AdvancedMode: PD
+         }),
+         children: [(0, TD.jsx)(bD.c, {
+           children: YD(gD ? "homePage:createWorld" : "homePage:createCustomLobby")
+         }), "Success" === ND && (0, TD.jsxs)("div", {
+           className: "CreateCustomLobbySuccessOverlay",
+           children: [(0, TD.jsxs)("div", {
+             className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
+             children: [(0, TD.jsx)(CD.e, {
+               name: "check"
+             }), (0, TD.jsx)(LD.c, {})]
+           }), (0, TD.jsx)("div", {
+             className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
+             children: (0, TD.jsx)(eD.q, {
+ ... (10 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L107-L108` → after: `L282-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L282-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L282-L307) · [Before (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L107-L108)

```diff
-             children: [(0, Cp.jsx)(jp.e, {
-               value: Vp.defaultGamemode,
+             children: [!PD && UJ, PD && (0, TD.jsxs)("div", {
+               className: "BloxdForm",
+               children: [(0, TD.jsx)("div", {
+                 className: "SectionTitle",
+                 children: YD("customLobby:generalOptions")
+               }), (0, TD.jsxs)(kD.e, {
+                 level: 2,
+                 className: "SectionBody",
+                 children: [UJ, (0, TD.jsx)(fD.g, {
+                   label: "customLobby:visibility",
+                   circleInfoText: YD("customLobby:visibilityDescription"),
+                   disabled: "Enter" !== ND,
+                   children: (0, TD.jsx)(pD.e, {
+                     options: sD.r.map((DD => ({
+                       value: DD,
+                       label: sD.d[DD]
+ ... (10 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L110-L115` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L309) · [Before (L110-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L110-L115)

```diff
-                 (0, Zp.y)(pp) && pp !== Vp.defaultGamemode && ((0, qp.u)({
-                   defaultGamemode: pp
-                 }), vp({
-                   ...Vp,
-                   defaultGamemode: pp
-                 }))
+                 JJ("defaultGamemode", DD)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L117` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L311) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L117)

```diff
-               showAll: !1,
+               showAll: PD,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L119-L121` → after: `L313-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L313-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L313-L315) · [Before (L119-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L119-L121)

```diff
-             }), (0, Cp.jsx)(jp.h, {
-               mapTypes: Zp.h,
-               value: Vp.mapType,
+             }), (gD || !(0, SD.B)(vD) && vD > 0) && (0, TD.jsx)(ZD.f, {
+               mapTypes: gD ? sD.G : sD.n,
+               value: QD.mapOptions.mapType,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L123-L126` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L317) · [Before (L123-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L123-L126)

```diff
-                 (0, Zp.A)(pp) && pp !== Vp.mapType && ((0, qp.u)({
-                   mapType: pp
-                 }), vp({
-                   ...Vp,
+                 const JD = {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L128-L136` → after: `L319-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L319-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L319-L320) · [Before (L128-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L128-L136)

```diff
-                 }))
-               },
-               showAll: !1,
-               disabled: Sp
-             }), (0, Cp.jsx)(Bp.c, {
-               callbacks: {
-                 dayNight: sp("dayNight"),
-                 fallDamage: sp("fallDamage"),
-                 survivalGuns: sp("survivalGuns")
+                 };
+                 "customSchematic" !== DD && (JD.schematicIdList = []), FJ(JD)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L139` → after: `L324-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L324-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L324-L497) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L139)

```diff
-               advancedMode: !1
+               children: "customSchematic" === QD.mapOptions.mapType && (0, TD.jsxs)(TD.Fragment, {
+                 children: [(0, TD.jsxs)("div", {
+                   className: "SchematicListTitle AnimFadeIn",
+                   children: [gD && YD("customLobby:selectWorldSchematic"), !gD && YD("customLobby:selectCustomLobbySchematics", {
+                     schematicLimit: vD
+                   })]
+                 }), (0, TD.jsx)("div", {
+                   className: uD()("SchematicListContainer AnimFadeIn", {
+                     SchematicListContainerDisabled: "Enter" !== ND
+                   }),
+                   children: (0, TD.jsx)(yD.b, {
+                     loading: null === wD,
+                     schematics: null !== wD && void 0 !== wD ? wD : [],
+                     onSchematicPicked: function(DD) {
+                       const JD = QD.mapOptions.schematicIdList;
+                       if (JD.includes(DD.schematicId)) FJ({
+ ... (158 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L144` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L502) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L144)

```diff
-           children: [(0, Cp.jsx)(Ip.m, {
+           children: [(0, TD.jsx)(eD.q, {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L147` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L505) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L147)

```diff
-             loading: Sp,
+             loading: "Enter" !== ND,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L149-L156` → after: `L507-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L507-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L507-L516) · [Before (L149-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L149-L156)

```diff
-               op.requested = !0, Rp(!0), Dp(!0), Ap(""), (0, qp.y)(Vp), zp.e.createPersonalWorld(Vp).then((pp => {
-                 Dp(!1);
-                 const Zp = ip(pp);
-                 !op.closed && yp.current ? (gp(), rp(pp)) : Zp || (0, qp.q)("Ol")
-               }), (pp => {
-                 if (console.error("Failed to create personal world:", pp), Dp(!1), op.requested = !1, op.closed || !yp.current) return (0, qp.q)("none"), void Up(pp);
-                 Ap(pp.message), Rp(!1)
-               }))
+               !async function() {
+                 if ("Enter" === ND) {
+                   aD("Loading"), HD("");
+                   try {
+                     await tD.d.createCustomLobby(QD), aD("Success")
+                   } catch (DD) {
+                     HD(DD.message), console.error(DD.message), aD("Enter")
+                   }
+                 }
+               }()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L158` → after: `L518-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L518-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L518-L532) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L158)

```diff
-             children: dp("general:play")
+             children: YD("general:create")
+           }), gD && (0, TD.jsx)("div", {
+             className: "CreateCustomLobbyAdvancedToggle",
+             "data-pad-ignore": sJ || void 0,
+             children: (0, TD.jsx)(fD.g, {
+               label: "customLobby:showAdvancedOptions",
+               disabled: sJ,
+               onLabelClick: () => {
+                 lD(!PD)
+               },
+               children: (0, TD.jsx)(fD.c, {
+                 checked: PD,
+                 setChecked: lD
+               })
+             })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L167` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L541) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L167)

```diff
-   7574: (pp, op, gp) => {
+   38004: (DD, JD, FD) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L169` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L543) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L169)

```diff
-       c: () => Ip
+       e: () => uD
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L171` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L545) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L171)

```diff
-     var Zp = gp(1396),
+     var kD = FD(1319),
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L173-L177` → after: `L547-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L547-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L547-L619) · [Before (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L173-L177)

```diff
-       zp = gp(6752),
-       Op = gp(1521),
-       Dp = gp(1607),
-       ap = gp(1620);
-     const Bp = [...zp.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+       UD = FD(66),
+       xD = FD(6797),
+       dD = FD(1349);
+ 
+     function uD(DD) {
+       let {
+         locked: JD,
+         children: FD
+       } = DD;
+       const kD = (0, UD.useRef)(null),
+         uD = (0, xD.f)(kD, "y");
+       return (0, dD.jsx)("div", {
+         ref: kD,
+         className: sD()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: uD.before,
+           CreateCustomLobbyBodyMoreBelow: uD.after
+ ... (57 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L185-L204` → after: `L629-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L629-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L629-L663) · [Before (L185-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L185-L204)

```diff
-       } = (0, Op.D)(), Tp = (pp.advancedMode ? Bp.map((op => [op, pp.callbacks[op]])) : zp.i.map((op => [op, pp.callbacks[op]]))).map((pp => {
-         let [gp, Zp] = pp;
-         return (0, ap.jsx)(lp, {
-           plugin: gp,
-           callbacks: Zp,
-           disabled: op
-         }, gp)
-       }));
-       return gp ? (0, ap.jsx)("div", {
-         className: "PluginsGrid",
-         children: Tp
-       }) : (0, ap.jsxs)("div", {
-         className: "BloxdForm",
-         children: [(0, ap.jsx)("div", {
-           className: "SectionTitle",
-           children: Zp("worldBuilder:pluginsSection")
- ... (4 more removed lines; see GitHub link above)
+       } = (0, UD.I)(), [dD, eD] = (0, kD.useState)(null);
+       return (0, jD.jsxs)("div", {
+         className: "SchematicListWindow",
+         children: [null === dD && (0, jD.jsxs)(jD.Fragment, {
+           children: [(0, jD.jsx)(zD.c, {
+             role: "heading",
+             "aria-level": 1,
+             children: xD("worldBuilder:schematicList")
+           }), (0, jD.jsxs)("div", {
+             className: "SchematicPopupBody",
+             children: [(0, jD.jsx)("h2", {
+               className: "SchematicPopupSubtitle",
+               children: xD("worldBuilder:clickSchematicForOptions")
+             }), (0, jD.jsx)(pD.e, {
+               level: 2,
+               className: "SchematicPopupSchematicListContainer",
+ ... (19 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L211-L215` → after: `L670-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L670-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L670-L805) · [Before (L211-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L211-L215)

```diff
-         plugin: op,
-         callbacks: {
-           isEnabled: gp,
-           dF: Zp
-         },
+         ownedSchematics: JD,
+         currentWorldSchematicId: FD,
+         onClose: kD
+       } = DD;
+       sD.NotificationProvider.showCustomPopup({
+         body: DD => (0, jD.jsx)(eD, {
+           ownedSchematics: JD,
+           currentWorldSchematicId: FD,
+           onClose: DD
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: kD,
+         unlockPointerKey: "schematicListPopup"
+       })
+     }
+   },
+ ... (120 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L220-L226` → after: `L893-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L893-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L893-L1006) · [Before (L220-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L220-L226)

```diff
-       } = (0, Op.D)(), Ip = gp();
-       return (0, ap.jsxs)(Dp.b, {
-         level: 2,
-         className: Tp()("PluginCard", {
-           PluginCardEnabled: Ip,
-           PluginCardDisabledForm: zp
-         }),
+       } = (0, UD.I)(), jD = (0, kD.useRef)(null);
+       return (0, uD.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, uD.jsx)("input", {
+           ref: jD,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+           onChange: function(DD) {
+             const JD = Array.from(DD.target.files);
+             DD.target.value = "", xD(JD)
+           }
+         }), pD() && (0, uD.jsx)(sD.h, {
+           disabled: JD,
+           onClick: FD,
+ ... (98 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L230` → after: `L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L1015) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L230)

```diff
-           zp || Zp(!Ip)
+           jD || zD || xD(SD.current)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L233-L249` → after: `L1018-L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1018-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L1018-L1030) · [Before (L233-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L233-L249)

```diff
-           className: "PluginCardIcon",
-           children: (0, ap.jsx)("img", {
-             src: `/textures/games/classic/customGames/${op}.png`,
-             alt: op
-           })
-         }), (0, ap.jsxs)("div", {
-           className: "PluginCardBody",
-           children: [(0, ap.jsx)("div", {
-             className: "PluginCardTitle",
-             children: Bp(bp[op])
-           }), (0, ap.jsx)("div", {
-             className: "PluginCardDescription",
-             children: Bp(jp[op])
-           })]
-         }), (0, ap.jsx)("span", {
-           className: "PluginCardToggleLabel",
- ... (1 more removed lines; see GitHub link above)
+           className: "TexturePackBg",
+           style: {
+             backgroundImage: BD ? `url(${BD})` : void 0
+           }
+         }), jD && (0, yD.jsx)("div", {
+           className: "TexturePackName",
+           children: (0, yD.jsx)(pD.c, {})
+         }), !jD && eD && (0, yD.jsx)("div", {
+           className: "TexturePackName",
+           children: eD
+         }), !jD && rD && (0, yD.jsx)("div", {
+           className: "TexturePackAuthor",
+           children: rD
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L253-L269` → after: `L1034-L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1034-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L1034-L1086) · [Before (L253-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L253-L269)

```diff
-     const bp = {
-         fallDamage: "classic:enableFallDamage",
-         tpRequests: "classic:enableTpRequests",
-         spawnProtection: "classic:enableSpawnProtection",
-         spawnReset: "classic:enableSpawnReset",
-         smpMarketplace: "classic:enableSmpMarketplace",
-         survivalGuns: "classic:enableSurvivalGuns",
-         dayNight: "classic:enableDayNight"
-       },
-       jp = {
-         fallDamage: "classic:enableFallDamageDescription",
-         tpRequests: "classic:enableTpRequestsDescription",
-         spawnProtection: "classic:enableSpawnProtectionDescription",
-         spawnReset: "classic:enableSpawnResetDescription",
-         smpMarketplace: "classic:enableSmpMarketplaceDescription",
-         survivalGuns: "classic:enableSurvivalGunsDescription",
- ... (1 more removed lines; see GitHub link above)
+   },
+   7772: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => dD,
+       d: () => xD,
+       f: () => UD
+     });
+     var kD = FD(5579);
+     const sD = [DD => DD.strict ? "strict" : "nonStrict", DD => DD.program];
+ 
+     function UD(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const kD = {};
+       for (const sD in FD) kD[sD] = `\0${sD}\0`;
+       return DD(JD, kD).replace(/\0(\w+)\0/g, ((DD, JD) => FD[JD]))
+     }
+ ... (37 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L272` → after: `L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L1091) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L272)

```diff
-   37611: (pp, op, gp) => {
+   37998: (DD, JD, FD) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L274-L275` → after: `L1093-L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1093-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L1093-L1094) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L274-L275)

```diff
-       e: () => Ip,
-       h: () => lp
+       b: () => zD,
+       f: () => jD
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L277-L278` → after: `L1096-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1096-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L1096-L1097) · [Before (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L277-L278)

```diff
-     var Zp = gp(1607),
-       Tp = (gp(64), gp(1396)),
+     var kD = FD(1530),
+       sD = (FD(66), FD(1319)),
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L280-L283` → after: `L1099-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1099-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L1099-L1102) · [Before (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L280-L283)

```diff
-       Op = gp(6752),
-       Dp = gp(432),
-       ap = gp(1521),
-       Bp = gp(1620);
+       xD = FD(6837),
+       dD = FD(414),
+       uD = FD(1447),
+       pD = FD(1349);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L294` → after: `L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L1113) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L294)

```diff
-       } = (0, ap.D)();
+       } = (0, uD.I)();
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L302` → after: `L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L1121) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L302)

```diff
-         }), (0, Bp.jsx)(Zp.b, {
+         }), (0, pD.jsx)(kD.e, {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L305` → after: `L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L1124) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L305)

```diff
-           children: Op.C.map((pp => Tp || (0, Op.y)(pp) ? (0, Bp.jsx)("button", {
+           children: xD.D.map((DD => sD || (0, xD.z)(DD) ? (0, pD.jsx)("button", {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L315` → after: `L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L1134) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L315)

```diff
-               "--background-image": `url(${Dp.C[pp]})`
+               "--background-image": `url(${dD.s[DD]})`
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L317` → after: `L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L1136) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L317)

```diff
-             children: Dp.y[pp]
+             children: dD.q[DD]
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L334` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L1153) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L334)

```diff
-       } = (0, ap.D)();
+       } = (0, uD.I)();
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L342` → after: `L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L1161) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L342)

```diff
-         }), (0, Bp.jsx)(Zp.b, {
+         }), (0, pD.jsx)(kD.e, {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L355` → after: `L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L1174) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L355)

```diff
-               "--background-image": `url(${Dp.s[pp]})`
+               "--background-image": `url(${dD.l[DD]})`
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L357` → after: `L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L1176) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L357)

```diff
-             children: Dp.o[pp]
+             children: dD.i[DD]
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L363-L364` → after: `L1182-L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L1182-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/143.js#L1182-L1237) · [Before (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/143.js#L363-L364)

```diff
-   7569: () => {},
-   37600: () => {}
+   7788: (DD, JD, FD) => {
+     function kD(DD, JD) {
+       return xD(DD, JD)
+     }
+ 
+     function sD(DD, JD) {
+       return xD(UD(DD), UD(JD))
+     }
+ 
+     function UD(DD) {
+       var JD, FD, kD, sD, UD;
+       return {
+         textureOverrides: null !== (JD = DD.textureOverrides) && void 0 !== JD ? JD : {},
+         modelOverrides: null !== (FD = DD.modelOverrides) && void 0 !== FD ? FD : {},
+         skyBoxes: null !== (kD = DD.skyBoxes) && void 0 !== kD ? kD : {},
+         customCss: null !== (sD = DD.customCss) && void 0 !== sD ? sD : {
+ ... (40 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/144.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/144.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L4` → after: `L4-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L4-L54) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L4)

```diff
-   37613: (pp, op, gp) => {
+   7736: (DD, JD, FD) => {
+     var kD = FD(7739);
+ 
+     function sD() {}
+ 
+     function UD() {}
+     UD.resetWarningCache = sD, DD.exports = function() {
+       function DD(DD, JD, FD, sD, UD, xD) {
+         if (xD !== kD) {
+           var dD = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw dD.name = "Invariant Violation", dD
+         }
+       }
+ 
+       function JD() {
+         return DD
+ ... (35 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L6` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L56-L57) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L6)

```diff
-       c: () => ap
+       b: () => tD,
+       d: () => yD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L8-L12` → after: `L59-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L59-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L59-L151) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L8-L12)

```diff
-     var Zp = gp(1396),
-       Tp = gp.n(Zp),
-       zp = gp(64),
-       Op = gp(6706),
-       Dp = gp(1620);
+     var kD = FD(66),
+       sD = FD(1748),
+       UD = FD(1447),
+       xD = FD(1875),
+       dD = FD(6275),
+       uD = FD(7673),
+       pD = FD(1530),
+       zD = FD(1558),
+       jD = FD(1349);
+ 
+     function tD(DD) {
+       let {
+         loading: JD,
+         schematics: FD,
+         onSchematicPicked: kD,
+         selectedSchematicIdList: sD = [],
+ ... (77 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L16-L17` → after: `L155-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L155-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L155-L157) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L16-L17)

```diff
-         locked: op,
-         children: gp
+         ownedSchematics: JD,
+         currentWorldSchematicId: FD,
+         onClose: kD
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L19-L25` → after: `L159-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L159-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L159-L163) · [Before (L19-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L19-L25)

```diff
-       const Zp = (0, zp.useRef)(null),
-         ap = (0, Op.e)(Zp, "y");
-       return (0, Dp.jsx)("div", {
-         ref: Zp,
-         className: Tp()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: ap.before,
-           CreateCustomLobbyBodyMoreBelow: ap.after
+       sD.NotificationProvider.showCustomPopup({
+         body: DD => (0, jD.jsx)(eD, {
+           ownedSchematics: JD,
+           currentWorldSchematicId: FD,
+           onClose: DD
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L27-L28` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L165-L167) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L27-L28)

```diff
-         "data-pad-ignore": op || void 0,
-         children: gp
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: kD,
+         unlockPointerKey: "schematicListPopup"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L32-L34` → after: `L171-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L171-L173) · [Before (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L32-L34)

```diff
-   41166: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       showFirstWorldSetupPopup: () => Up
+   7660: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => tD
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L36-L42` → after: `L175-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L175-L177) · [Before (L36-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L36-L42)

```diff
-     gp(7569), gp(37600);
-     var Zp = gp(6752),
-       Tp = gp(64),
-       zp = gp(3033),
-       Op = gp(1521),
-       Dp = gp(1840),
-       ap = gp(37613),
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(1788),
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L44-L50` → after: `L179-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L179-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L179-L183) · [Before (L44-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L44-L50)

```diff
-       Ip = gp(7574),
-       lp = gp(1954),
-       bp = gp(1655),
-       jp = gp(2958),
-       qp = gp(37611),
-       Cp = gp(6746),
-       ip = gp(1620);
+       dD = FD(4987),
+       uD = FD(791),
+       pD = FD(4928),
+       zD = FD(6306),
+       jD = FD(1349);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L53-L74` → after: `L186-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L186-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L186-L210) · [Before (L53-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L53-L74)

```diff
-       const op = {
-         requested: !1,
-         closed: !1,
-         requestClose: () => {}
-       };
-       Dp.NotificationProvider.showCustomPopup({
-         body: gp => (0, ip.jsx)(rp, {
-           flow: op,
-           close: gp,
-           ...pp
-         }),
-         middleScreenPopupClassName: "CreateCustomLobbyPopup",
-         ignoreBackgroundPress: !0,
-         onExitButton: () => {
-           op.requestClose("x")
-         },
- ... (6 more removed lines; see GitHub link above)
+       let {
+         game: JD
+       } = DD;
+       const FD = (0, uD.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         kD = (0, pD.f)(JD, FD),
+         tD = (0, dD.e)(kD),
+         eD = void 0 !== tD.blurhash;
+       return (0, jD.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [tD.isLoading && !eD && (0, jD.jsx)(xD.c, {
+           loaderType: "Secondary"
+         }), !tD.failed && (null !== tD.src || eD) && (0, jD.jsx)("div", {
+           className: sD()("SchematicImage", zD.i, {
+             SchematicImageFadeIn: tD.fadeIn && !eD
+           }),
+           style: (0, zD.h)(tD),
+ ... (9 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L80-L85` → after: `L234-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L234-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L234-L238) · [Before (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L80-L85)

```diff
-         flow: op,
-         close: gp,
-         onCreating: Dp,
-         onCreated: Up,
-         onFailedClosed: rp,
-         join: dp
+         folderName: JD,
+         onTexturePackUpdated: sD,
+         disabled: rD = !1,
+         maxFileSizeMb: GD,
+         packOwner: BD
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L89-L106` → after: `L242-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L242-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L242-L253) · [Before (L89-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L89-L106)

```diff
-       } = (0, Op.D)(), [vp, Sp] = (0, Tp.useState)(Zp.w), [Rp, Fp] = (0, Tp.useState)(!1), [Ap, yp] = (0, Tp.useState)(!1), [sp, Jp] = (0, Tp.useState)(""), Lp = (0, Tp.useRef)(performance.now()), kp = (0, jp.d)();
-       (0, Tp.useEffect)((() => {
-         (0, Cp.B)()
-       }), []);
-       const Mp = () => (performance.now() - Lp.current) / 1e3,
-         np = pp => ({
-           isEnabled: () => vp.plugins[pp],
-           dF: op => {
-             (0, Cp.u)({
-               plugin: pp,
-               enabled: op
-             }), Sp({
-               ...vp,
-               plugins: {
-                 ...vp.plugins,
-                 [pp]: op
- ... (2 more removed lines; see GitHub link above)
+       } = (0, uD.I)(), [SD, fD] = (0, kD.useState)(!1), [nD, qD] = (0, kD.useState)(null), [ID, cD] = (0, kD.useState)(null), CD = (0, kD.useRef)(null);
+       async function ZD(DD) {
+         fD(!0);
+         try {
+           const JD = await (0, pD.k)(DD);
+           if ("customGame" === BD && (0, zD.k)(JD)) return void qD(LD(zD.d));
+           if (void 0 !== GD) {
+             const DD = JSON.stringify(JD).length / 1048576;
+             if (DD > GD) return void qD(LD("customTexturePack:packTooBig", {
+               size: DD.toFixed(1),
+               max: GD
+             }))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L108-L122` → after: `L255-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L255-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L255-L278) · [Before (L108-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L108-L122)

```diff
-         }),
-         Xp = pp => {
-           (0, Cp.j)(pp, Mp()), op.requested = !0, yp(!0), Dp(!0), Jp(""), (0, Cp.y)(vp), zp.e.createPersonalWorld(vp).then((pp => {
-             Dp(!1);
-             const Zp = Up(pp);
-             !op.closed && kp.current ? (gp(), dp(pp)) : Zp || (0, Cp.q)("Ol")
-           }), (pp => {
-             if (console.error("Failed to create personal world:", pp), Dp(!1), op.requested = !1, op.closed || !kp.current) return (0, Cp.q)("none"), void rp(pp);
-             Jp(pp.message), yp(!1)
-           }))
-         };
-       (0, Tp.useLayoutEffect)((() => {
-         op.requestClose = pp => {
-           if (op.requested || sp) return (0, Cp.j)(pp, Mp()), void gp();
-           Xp(pp)
+           qD(null), cD(null), sD(JD), CD.current = JD,
+             function(DD, JD) {
+               const kD = DD.modelOverrides;
+               kD && Promise.all([FD.e(300), FD.e(299)]).then((() => FD(39096))).then((FD => {
+                 let {
+                   packDisplayName: sD,
+                   refusedPackModels: UD,
+                   packModelSummary: xD
+                 } = FD;
+                 const dD = sD(DD.metaData);
+                 JD(xD(dD, UD(dD, kD, !1)))
+               })).catch((DD => {
+                 console.error("Checking the texture pack's models failed:", DD)
+               }))
+             }(JD, (DD => {
+               CD.current === JD && cD(DD)
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L124-L125` → after: `L280-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L280-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L280-L292) · [Before (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L124-L125)

```diff
-       }));
-       const mp = (0, Cp.g)(vp, Vp);
+       }
+       const {
+         getRootProps: VD,
+         getInputProps: bD,
+         isDragActive: TD,
+         open: iD
+       } = (0, xD.d)({
+         onDrop: ZD,
+         noClick: !0,
+         noKeyboard: !0,
+         useFsAccessApi: !1,
+         disabled: rD
+       });
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L127-L129` → after: `L294-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L294-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L294-L308) · [Before (L127-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L127-L129)

```diff
-         className: "CreateCustomLobby FirstWorldSetup",
-         children: [(0, ip.jsx)(bp.b, {
-           children: Vp("homePage:myWorld")
+         className: "CustomTexturePackContainer",
+         children: [(0, hD.jsxs)("div", {
+           className: "CustomTextureWarning",
+           children: [LD("settingsMenu:customTextureWarning"), ".", (0, hD.jsx)("br", {}), LD("settingsMenu:viewDocumentation"), ":", " ", (0, hD.jsx)("a", {
+             href: "https://github.com/Bloxdy/texturePacks",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "github.com/Bloxdy/texturePacks"
+           })]
+         }), nD && (0, hD.jsxs)("div", {
+           className: "CustomTextureError",
+           children: [LD("general:error"), ": ", nD]
+         }), ID && (0, hD.jsx)("div", {
+           className: "CustomTextureError",
+           children: ID
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L131-L142` → after: `L310-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L310-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L310-L319) · [Before (L131-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L131-L142)

```diff
-           className: "FirstWorldSetupLead",
-           children: [(0, ip.jsx)("div", {
-             className: "FirstWorldSetupSummary",
-             children: mp
-           }), (0, ip.jsx)(lp.m, {
-             className: "FirstWorldSetupPlay",
-             padDefaultFocus: !0,
-             loading: Ap,
-             onClick: () => {
-               Xp("play")
-             },
-             children: Vp("general:play")
+           ...VD({
+             className: UD()("CustomTextureFolderUpload", {
+               ActiveDrag: TD,
+               Disabled: rD
+             })
+           }),
+           children: [(0, hD.jsx)("input", {
+             ...bD({
+               webkitdirectory: "true"
+             })
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L144-L155` → after: `L321-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L321-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L321-L331) · [Before (L144-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L144-L155)

```diff
-             className: "CreateCustomLobbyError AnimFadeInScaleUp",
-             children: sp
-           }), (0, ip.jsxs)("button", {
-             type: "button",
-             className: "FirstWorldSetupCustomise",
-             "aria-expanded": Rp,
-             disabled: Ap,
-             onClick: () => {
-               Rp || (0, Cp.m)(), Fp(!Rp)
-             },
-             children: [Vp("general:customize"), (0, ip.jsx)(Bp.e, {
-               name: Rp ? "caret-up" : "caret-down"
+             className: "CustomTextureFolderUploadLoading",
+             children: (0, hD.jsx)(dD.c, {})
+           }), !SD && !TD && JD && (0, hD.jsxs)(hD.Fragment, {
+             children: [(0, hD.jsx)("div", {
+               className: "CustomTextureFolderUploadIcon Active",
+               children: (0, hD.jsx)(jD.e, {
+                 name: "folder-image"
+               })
+             }), (0, hD.jsx)("div", {
+               className: "CustomTextureFolderUploadInstructions Active",
+               children: JD
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L157-L194` → after: `L333-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L333-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L333-L341) · [Before (L157-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L157-L194)

```diff
-           })]
-         }), Rp && (0, ip.jsx)(ap.c, {
-           locked: Ap,
-           children: (0, ip.jsxs)("div", {
-             className: "CreateCustomLobbyFields",
-             children: [(0, ip.jsx)(qp.e, {
-               value: vp.defaultGamemode,
-               onChange: pp => {
-                 (0, Zp.y)(pp) && pp !== vp.defaultGamemode && ((0, Cp.u)({
-                   defaultGamemode: pp
-                 }), Sp({
-                   ...vp,
-                   defaultGamemode: pp
-                 }))
-               },
-               showAll: !1,
- ... (22 more removed lines; see GitHub link above)
+           }), !SD && (TD || !JD) && (0, hD.jsxs)(hD.Fragment, {
+             children: [(0, hD.jsx)("div", {
+               className: "CustomTextureFolderUploadIcon",
+               children: (0, hD.jsx)(jD.e, {
+                 name: "up-from-bracket"
+               })
+             }), (0, hD.jsx)("div", {
+               className: "CustomTextureFolderUploadInstructions",
+               children: LD((0, yD.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L196` → after: `L343-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L343-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L343-L349) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L196)

```diff
-           })
+           }), !SD && (0, hD.jsx)(yD.e, {
+             disabled: rD,
+             openFolderPicker: iD,
+             onFiles: DD => {
+               ZD(DD)
+             }
+           })]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L201` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L354) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L201)

```diff
-   7574: (pp, op, gp) => {
+   7781: (DD, JD, FD) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L203` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L356-L357) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L203)

```diff
-       c: () => Ip
+       e: () => zD,
+       f: () => pD
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L205-L211` → after: `L359-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L359-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L359-L368) · [Before (L205-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L205-L211)

```diff
-     var Zp = gp(1396),
-       Tp = gp.n(Zp),
-       zp = gp(6752),
-       Op = gp(1521),
-       Dp = gp(1607),
-       ap = gp(1620);
-     const Bp = [...zp.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+     var kD = FD(66),
+       sD = FD(1862),
+       UD = FD(1447),
+       xD = FD(105),
+       dD = FD(5864),
+       uD = FD(1349);
+ 
+     function pD() {
+       return !(0, xD.isMobile)()
+     }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L214` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L371) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L214)

```diff
-       const {
+       let {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L216-L217` → after: `L373-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L373-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L373-L376) · [Before (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L216-L217)

```diff
-         hideWrapper: gp
-       } = pp, {
+         openFolderPicker: FD,
+         onFiles: xD
+       } = DD;
+       const {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L219-L238` → after: `L378-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L378-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L378-L400) · [Before (L219-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L219-L238)

```diff
-       } = (0, Op.D)(), Tp = (pp.advancedMode ? Bp.map((op => [op, pp.callbacks[op]])) : zp.i.map((op => [op, pp.callbacks[op]]))).map((pp => {
-         let [gp, Zp] = pp;
-         return (0, ap.jsx)(lp, {
-           plugin: gp,
-           callbacks: Zp,
-           disabled: op
-         }, gp)
-       }));
-       return gp ? (0, ap.jsx)("div", {
-         className: "PluginsGrid",
-         children: Tp
-       }) : (0, ap.jsxs)("div", {
-         className: "BloxdForm",
-         children: [(0, ap.jsx)("div", {
-           className: "SectionTitle",
-           children: Zp("worldBuilder:pluginsSection")
- ... (4 more removed lines; see GitHub link above)
+       } = (0, UD.I)(), jD = (0, kD.useRef)(null);
+       return (0, uD.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, uD.jsx)("input", {
+           ref: jD,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+           onChange: function(DD) {
+             const JD = Array.from(DD.target.files);
+             DD.target.value = "", xD(JD)
+           }
+         }), pD() && (0, uD.jsx)(sD.h, {
+           disabled: JD,
+           onClick: FD,
+ ... (7 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L245-L250` → after: `L477-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L477-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L477-L480) · [Before (L245-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L245-L250)

```diff
-         plugin: op,
-         callbacks: {
-           isEnabled: gp,
-           dF: Zp
-         },
-         disabled: zp
+         id: JD,
+         isSelected: FD,
+         setSelected: xD,
+         disabled: zD = !1
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L252-L260` → after: `L482-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L482-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L482-L491) · [Before (L252-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L252-L260)

```diff
-       const {
-         t: Bp
-       } = (0, Op.D)(), Ip = gp();
-       return (0, ap.jsxs)(Dp.b, {
-         level: 2,
-         className: Tp()("PluginCard", {
-           PluginCardEnabled: Ip,
-           PluginCardDisabledForm: zp
-         }),
+       const [jD, tD] = (0, UD.useState)(!0), [eD, hD] = (0, UD.useState)(""), [rD, GD] = (0, UD.useState)(""), [BD, LD] = (0, UD.useState)(""), SD = (0, UD.useRef)({});
+       return (0, UD.useEffect)((() => {
+         (0, kD.j)(JD).then((DD => {
+           var JD;
+           DD && (SD.current = DD, tD(!1), hD(SD.current.metaData.name), GD(SD.current.metaData.author), LD(null !== (JD = SD.current.metaData.previewImage) && void 0 !== JD ? JD : ""))
+         })).catch((DD => {
+           console.warn(`Failed to fetch texture pack ${JD}`, DD)
+         }))
+       }), [JD]), (0, yD.jsxs)(uD.e, {
+         level: 3,
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L264` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L500) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L264)

```diff
-           zp || Zp(!Ip)
+           jD || zD || xD(SD.current)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L267-L283` → after: `L503-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L503-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L503-L515) · [Before (L267-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L267-L283)

```diff
-           className: "PluginCardIcon",
-           children: (0, ap.jsx)("img", {
-             src: `/textures/games/classic/customGames/${op}.png`,
-             alt: op
-           })
-         }), (0, ap.jsxs)("div", {
-           className: "PluginCardBody",
-           children: [(0, ap.jsx)("div", {
-             className: "PluginCardTitle",
-             children: Bp(bp[op])
-           }), (0, ap.jsx)("div", {
-             className: "PluginCardDescription",
-             children: Bp(jp[op])
-           })]
-         }), (0, ap.jsx)("span", {
-           className: "PluginCardToggleLabel",
- ... (1 more removed lines; see GitHub link above)
+           className: "TexturePackBg",
+           style: {
+             backgroundImage: BD ? `url(${BD})` : void 0
+           }
+         }), jD && (0, yD.jsx)("div", {
+           className: "TexturePackName",
+           children: (0, yD.jsx)(pD.c, {})
+         }), !jD && eD && (0, yD.jsx)("div", {
+           className: "TexturePackName",
+           children: eD
+         }), !jD && rD && (0, yD.jsx)("div", {
+           className: "TexturePackAuthor",
+           children: rD
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L306` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L520) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L306)

```diff
-   37611: (pp, op, gp) => {
+   7772: (DD, JD, FD) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L308-L309` → after: `L522-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L522-L524) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L308-L309)

```diff
-       e: () => Ip,
-       h: () => lp
+       c: () => dD,
+       d: () => xD,
+       f: () => UD
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L311-L312` → after: `L526-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L526-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L526-L586) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L311-L312)

```diff
-     var Zp = gp(1607),
-       Tp = (gp(64), gp(1396)),
+     var kD = FD(5579);
+     const sD = [DD => DD.strict ? "strict" : "nonStrict", DD => DD.program];
+ 
+     function UD(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const kD = {};
+       for (const sD in FD) kD[sD] = `\0${sD}\0`;
+       return DD(JD, kD).replace(/\0(\w+)\0/g, ((DD, JD) => FD[JD]))
+     }
+ 
+     function xD(DD) {
+       return null === DD.file ? null : DD.line > 0 ? `${DD.file}:${DD.line}` : DD.file
+     }
+ 
+     function dD(DD) {
+       const JD = new Map(DD.map((DD => [uD(DD).join("."), DD])));
+ ... (45 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L314-L317` → after: `L588-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L588-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L588-L596) · [Before (L314-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L314-L317)

```diff
-       Op = gp(6752),
-       Dp = gp(432),
-       ap = gp(1521),
-       Bp = gp(1620);
+       jD = FD(66),
+       tD = FD(1748),
+       eD = FD(1862),
+       yD = FD(424),
+       hD = FD(1447),
+       rD = FD(1788),
+       GD = FD(1530),
+       BD = FD(1558),
+       LD = FD(1349);
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L321-L324` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L600) · [Before (L321-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L321-L324)

```diff
-         value: op,
-         onChange: gp,
-         showAll: Tp,
-         disabled: Ip = !1
+         onFilePicked: JD
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L328` → after: `L604-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L604-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L604-L613) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L328)

```diff
-       } = (0, ap.D)();
+       } = (0, hD.I)(), [kD, sD] = (0, jD.useState)(null), {
+         getRootProps: UD,
+         getInputProps: xD,
+         isDragActive: dD
+       } = (0, uD.d)({
+         onDrop: DD => {
+           DD.length > 0 && sD(DD[0])
+         },
+         useFsAccessApi: !1
+       }), pD = kD && kD.size > 1024 * yD.gd;
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L330-L346` → after: `L615-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L615-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L615-L772) · [Before (L330-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L330-L346)

```diff
-         className: zp()("BloxdForm GamemodeForm", {
-           BasicOptions: !Tp
-         }),
-         children: [(0, Bp.jsx)("div", {
-           className: "SectionTitle",
-           children: lp("classic:defaultGamemode")
-         }), (0, Bp.jsx)(Zp.b, {
-           level: 2,
-           className: "SectionBody",
-           children: Op.C.map((pp => Tp || (0, Op.y)(pp) ? (0, Bp.jsx)("button", {
-             type: "button",
-             className: zp()("WorldGamemode", {
-               Selected: op === pp
-             }),
-             disabled: Ip,
-             onClick: () => {
- ... (1 more removed lines; see GitHub link above)
+         className: "SchematicUploadContainer",
+         children: [(0, LD.jsxs)("div", {
+           ...UD({
+             className: zD()("SchematicUpload", {
+               ActiveDrag: dD
+             })
+           }),
+           children: [(0, LD.jsx)("input", {
+             ...xD({
+               accept: ".bloxdschem"
+             })
+           }), !dD && kD ? (0, LD.jsxs)(LD.Fragment, {
+             children: [(0, LD.jsx)("div", {
+               className: zD()("SchematicUploadIcon", "Active", {
+                 TooBig: pD
+               }),
+ ... (142 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L348-L349` → after: `L774-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L774-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L774-L775) · [Before (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L348-L349)

```diff
-             style: {
-               "--background-image": `url(${Dp.C[pp]})`
+             onBack: () => {
+               zD("choose")
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L351-L352` → after: `L777-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L777-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L777-L778) · [Before (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L351-L352)

```diff
-             children: Dp.y[pp]
-           }, pp) : null))
+             prepopName: "existing" === rD ? null === (JD = FD.find((DD => DD.schematicId === tD))) || void 0 === JD ? void 0 : JD.name : null
+           })]
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L359-L364` → after: `L785-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L785-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L785-L789) · [Before (L359-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L359-L364)

```diff
-         mapTypes: op,
-         value: gp,
-         onChange: Tp,
-         showAll: Ip,
-         disabled: lp = !1,
-         children: bp
+         type: JD,
+         prepopName: FD,
+         ownedSchematics: kD,
+         onSubmit: sD,
+         onBack: UD
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L368` → after: `L793-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L793-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L793-L798) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L368)

```diff
-       } = (0, ap.D)();
+       } = (0, hD.I)(), [dD, uD] = (0, jD.useState)(""), [pD, tD] = (0, jD.useState)(""), [yD, rD] = (0, jD.useState)(null), [GD, BD] = (0, jD.useState)(!0), SD = DD => {
+         var sD;
+         DD = null !== (sD = DD) && void 0 !== sD ? sD : dD;
+         const UD = (0, cD.ob)(DD, "new" === JD || "existing" === JD && DD !== FD);
+         return UD ? (rD(xD(UD.translationKey, UD.params)), !1) : "new" === JD && kD.find((JD => JD.name === DD)) ? (rD(xD("worldBuilder:schematicAlreadyExists")), !1) : (rD(null), !0)
+       };
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L370-L375` → after: `L800-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L800-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L800-L803) · [Before (L370-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L370-L375)

```diff
-         className: zp()("BloxdForm MapTypeForm", {
-           BasicOptions: !Ip
-         }),
-         children: [(0, Bp.jsx)("div", {
-           className: "SectionTitle",
-           children: jp("customLobby:mapType")
+         className: "SaveSchematicWindow",
+         children: [(0, LD.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+           children: xD("general:name")
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L377-L386` → after: `L805-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L805-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L805-L839) · [Before (L377-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L377-L386)

```diff
-           level: 2,
-           className: "SectionBody",
-           children: op.map((pp => Ip || (0, Op.A)(pp) ? (0, Bp.jsx)("button", {
-             type: "button",
-             className: zp()("MapType", {
-               Selected: gp === pp
-             }),
-             disabled: lp,
-             onClick: () => {
-               Tp(pp)
+           className: zD()("SaveSchematicName", {
+             Error: yD
+           }),
+           forcedText: FD,
+           onValueChange: DD => {
+             uD(DD), SD(DD)
+           },
+           placeholderText: xD("worldBuilder:schematicNamePlaceholder"),
+           maxLength: cD.hb
+         }), (0, LD.jsx)("h2", {
+           className: zD()("SaveSchematicError", {
+             Hidden: !yD
+           }),
+           children: yD
+         }), (0, LD.jsx)("h2", {
+           className: zD()("SchematicPopupSubtitle", {
+ ... (19 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L388-L389` → after: `L841-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L841-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L841-L855) · [Before (L388-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L388-L389)

```diff
-             style: {
-               "--background-image": `url(${Dp.s[pp]})`
+             disabled: !1,
+             className: "SaveSchematicCheckbox"
+           }), (0, LD.jsx)("h1", {
+             className: "SchematicPopupSubtitle",
+             children: xD("existing" === JD ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
+           })]
+         }), "existing" === JD && (0, LD.jsx)("div", {
+           className: "SaveSchematicLobbyCodeWarning",
+           children: xD("worldBuilder:lobbyCodeWarning")
+         }), (0, LD.jsxs)("div", {
+           className: "SaveSchematicButtons",
+           children: [(0, LD.jsx)(eD.q, {
+             className: "SaveSchematicButton",
+             onClick: () => {
+               SD() && sD(GD, dD, pD)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L391-L393` → after: `L857-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L857-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L857-L863) · [Before (L391-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L391-L393)

```diff
-             children: Dp.o[pp]
-           }, pp) : null))
-         }), bp]
+             children: xD("file" === JD ? "general:download" : "general:save")
+           }), (0, LD.jsx)(eD.S, {
+             className: "SaveSchematicButton",
+             onClick: UD,
+             children: xD("general:cancel")
+           })]
+         })]
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L397-L398` → after: `L1125-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L1125-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/144.js#L1125-L1143) · [Before (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/144.js#L397-L398)

```diff
-   7569: () => {},
-   37600: () => {}
+   7784: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => xD,
+       h: () => dD
+     });
+     var kD = FD(3047),
+       sD = FD(7788);
+     let UD = null;
+ 
+     function xD(DD) {
+       UD = {
+         pack: DD.metaData.id === kD.c ? null : DD
+       }
+     }
+ 
+     function dD(DD) {
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/145.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/145.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L4-L19` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L4) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L4-L19)

```diff
-   7617: (pp, op) => {
-     op.b = function(pp, op) {
-       if (pp && op) {
-         var gp = Array.isArray(op) ? op : op.split(","),
-           Zp = pp.name || "",
-           Tp = (pp.type || "").toLowerCase(),
-           zp = Tp.replace(/\/.*$/, "");
-         return gp.some((function(pp) {
-           var op = pp.trim().toLowerCase();
-           return "." === op.charAt(0) ? Zp.toLowerCase().endsWith(op) : op.endsWith("/*") ? zp === op.replace(/\/.*$/, "") : Tp === op
-         }))
-       }
-       return !0
-     }
-   },
-   7593: (pp, op, gp) => {
+   39011: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L21` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L6-L9) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L21)

```diff
-       d: () => Co
+       b: () => YD,
+       c: () => MD,
+       f: () => aD,
+       h: () => ND
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L23-L25` → after: `L11-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L11-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L11-L23) · [Before (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L23-L25)

```diff
-     var Zp = gp(64),
-       Tp = gp(7600),
-       zp = gp.n(Tp);
+     var kD = FD(66),
+       sD = FD(414),
+       UD = FD(4150),
+       xD = FD(1530),
+       dD = FD(1862),
+       uD = FD(1788),
+       pD = FD(1447),
+       zD = FD(18),
+       jD = FD(1334),
+       tD = FD(39018),
+       eD = FD(39026),
+       yD = FD(39057);
+     const hD = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L27-L35` → after: `L25-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L25-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L25-L58) · [Before (L27-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L27-L35)

```diff
-     function Op(pp, op, gp, Zp) {
-       return new(gp || (gp = Promise))((function(Tp, zp) {
-         function Op(pp) {
-           try {
-             ap(Zp.next(pp))
-           } catch (op) {
-             zp(op)
-           }
-         }
+     function rD(DD, JD) {
+       const FD = 0 === DD.kills ? null : JD(1 === DD.kills && DD.finalKill ? "postMatch:potgFinalKill" : hD[Math.min(DD.kills, hD.length - 1)]);
+       if (0 === DD.beds) return null !== FD && void 0 !== FD ? FD : "";
+       if (null === FD) return 1 === DD.beds ? JD("postMatch:potgBedBreak") : JD("postMatch:potgBedBreaks", {
+         count: String(DD.beds)
+       });
+       const kD = 1 === DD.beds ? JD("postMatch:potgBedBreakJoined") : JD("postMatch:potgBedBreaks", {
+         count: String(DD.beds)
+       });
+       return JD("postMatch:potgKillsAndBeds", {
+         kills: FD,
+         beds: kD
+       })
+     }
+     var GD = FD(39064),
+       BD = FD(1855),
+ ... (18 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L38-L42` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L61) · [Before (L38-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L38-L42)

```diff
-           try {
-             ap(Zp.throw(pp))
-           } catch (op) {
-             zp(op)
-           }
+           return DD.map((DD => document.querySelector(DD))).filter((DD => null !== DD))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L45` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L64) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L45)

```diff
-         function ap(pp) {
+         function xD() {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L47-L49` → after: `L66-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L66-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L66-L93) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L47-L49)

```diff
-           pp.done ? Tp(pp.value) : (op = pp.value, op instanceof gp ? op : new gp((function(pp) {
-             pp(op)
-           }))).then(Op, Dp)
+           const JD = function() {
+               const DD = UD(cD),
+                 JD = [...DD, ...UD(CD)];
+               for (const FD of JD) sD.includes(FD) || kD.observe(FD);
+               for (const FD of sD) JD.includes(FD) || kD.unobserve(FD);
+               return sD = JD, DD
+             }(),
+             xD = FD.offsetParent;
+           if (FD.style.removeProperty(qD), FD.removeAttribute(ZD), null === xD) return;
+           const dD = FD.getBoundingClientRect(),
+             uD = xD.getBoundingClientRect(),
+             pD = function(DD, JD, FD) {
+               const kD = JD.filter((JD => JD.height > 0 && JD.left < DD.right && JD.right > DD.left));
+               let sD = DD.top,
+                 UD = !1;
+               for (let xD = 0; xD <= kD.length; xD++) {
+ ... (12 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L51-L52` → after: `L95-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L95-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L95-L104) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L51-L52)

```diff
-         ap((Zp = Zp.apply(pp, op || [])).next())
-       }))
+         kD.observe(FD);
+         for (const DD of document.querySelectorAll(`${ID}, ${ID} .${LD.t}`)) kD.observe(DD);
+         xD();
+         const dD = setInterval(xD, 1e3);
+         window.addEventListener("resize", xD);
+         const uD = (0, nD.j)(SD.e, xD);
+         return () => {
+           kD.disconnect(), clearInterval(dD), window.removeEventListener("resize", xD), uD(), FD.style.removeProperty(qD), FD.removeAttribute(ZD)
+         }
+       }), [DD, JD])
```
