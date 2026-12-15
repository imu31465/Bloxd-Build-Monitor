# Changed — Bundle Modifications Report (Part 011 / 077)

- **Updated at**: `2026-12-16T01:21 JST`
- **Part**: `11 / 77` (**281** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 010](part-010.md) · [Part 012 →](part-012.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/254.js` (bgtm8b.a4ed267c → f5x29.8b65fa83 · continued)

- **File**: `bundles/bloxd.io/chunks/js/254.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6)

#### 6. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L256-L373` → after: `L218-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L218-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/254.js#L218-L314) · [Before (L256-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/254.js#L256-L373)

```diff
-       }), []);
-       const MO = !vO && void 0 !== EO.heldInWallet,
-         Oy = (0, kO.useRef)(null),
-         [yy, Ey] = (0, kO.useState)(!1);
- 
-       function ky() {
-         var OO;
-         let yO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if ("show" !== PO.current) return;
-         const EO = MO ? function() {
-           for (const OO of DO.e.getLandings(DO.d))
-             if (GO(OO)) return OO;
-           return null
-         }() : null;
-         if (MO && null === EO && null === Oy.current && !yO) return ZO(!0), void setTimeout((() => {
-           ny.current(!0)
- ... (102 more removed lines; see GitHub link above)
+       })), (0, kD.useMemo)((() => null === DD ? null : {
+         state: DD,
+         send: (DD, JD, kD) => {
+           const sD = xD.send(DD, JD, null !== kD && void 0 !== kD ? kD : null);
+           return FD(), sD
+         },
+         statusOf: DD => xD.statusOf(DD, Date.now()),
+         showStatus: (DD, JD) => {
+           xD.show(DD, JD)
+         },
+         isPending: DD => xD.isPending(DD)
+       }), [DD, JD, xD])
+     }
+ 
+     function dD() {
+       const [DD, JD] = (0, kD.useState)(new Map);
+ ... (81 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L375-L502` → after: `L316-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L316-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/254.js#L316-L424) · [Before (L375-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/254.js#L375-L502)

```diff
-           }), (0, UO.jsxs)("div", {
-             className: "GemsBoughtStage",
-             children: [(0, UO.jsx)("div", {
-               className: "GemsBoughtRays"
-             }), (0, UO.jsx)("div", {
-               className: "GemsBoughtGlow"
-             }), (0, UO.jsx)("div", {
-               className: "GemsBoughtRing"
-             }), rO.big && (0, UO.jsx)("div", {
-               className: "GemsBoughtRing GemsBoughtRingSecond"
-             }), (0, UO.jsx)("div", {
-               className: "GemsBoughtShards",
-               children: YO.slice(0, rO.shards).map(((OO, yO) => {
-                 let [EO, kO] = OO;
-                 return (0, UO.jsx)("div", {
-                   className: "GemsBoughtShard",
- ... (112 more removed lines; see GitHub link above)
+           }));
+           return JD.length > 0 ? JD : null
+         }(JD);
+         if (null === kD) return;
+         FD.e(371).then((() => FD(55808))).then((DD => {
+           let {
+             openSeasonPassRewardsCreditedPopup: JD
+           } = DD;
+           JD(kD)
+         })).catch((JD => {
+           console.error(`Game message ${DD} failed`, JD)
+         }))
+       } else(0, uD.c)() && Promise.all([FD.e(250), FD.e(315), FD.e(293)]).then((() => FD(44559))).then((DD => {
+         let {
+           achievementClientState: FD
+         } = DD;
+ ... (93 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L504-L735` → after: `L426-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L426-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/254.js#L426-L432) · [Before (L504-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/254.js#L504-L735)

```diff
-       stop: () => ZO,
-       fade: () => ZO,
-       rate: () => ZO,
-       stopsAtOnce: () => !1,
-       isAlive: () => !1,
-       getDurationMs: () => 0,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => ZO,
-       setPannerAttr: () => ZO,
-       setPosition: () => ZO,
-       setMuffle: () => ZO
-     };
-     class vO {
-       constructor(OO, yO) {
-         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new BO.i, this._volumeMultiplier.setMultiplierType("globalVolume", yO), this._howl = (0, dO.countDecodesAs)(new zO.Howl({
- ... (216 more removed lines; see GitHub link above)
+         logs: "worldCodeLogsInChat",
+         errors: "worldCodeErrorsInChat"
+       },
+       sD = "init";
+     const UD = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
+       xD = "worldCodeCallbackActivity",
+       dD = "codeBlockRun"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/255.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/255.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c)

#### 1. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/255.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/255.js#L4-L6)

```diff
-   37513: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => LO
+   12672: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       LegacyTouchCodeEditorIcon: () => GD,
+       LegacyTouchMenusRightOfCamera: () => rD
```

#### 2. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L8` → after: `L9-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/255.js#L9-L20) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/255.js#L8)

```diff
-     var kO = EO(3154);
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(1324),
+       dD = FD(22),
+       uD = FD(2888),
+       pD = FD(4136),
+       zD = FD(4203),
+       jD = FD(4252),
+       tD = FD(4261),
+       eD = FD(12675),
+       yD = FD(1349);
```

#### 3. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L11` → after: `L23-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L23-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/255.js#L23-L84) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/255.js#L11)

```diff
-       return OO === (0, kO.h)().vx ? (0, kO.h)().Nx : OO
+       let {
+         menuIcon: JD
+       } = DD;
+       return (0, yD.jsx)(pD.e, {
+         menuIcon: JD,
+         className: "TopRightIcon"
+       })
+     }
+ 
+     function rD(DD) {
+       let {
+         placed: JD,
+         column: FD,
+         movedKey: sD
+       } = DD;
+       const [rD, GD] = (0, kD.useState)(!1), BD = (0, xD.l)(), LD = (0, zD.fb)().hudLayouts.portrait, SD = (0, eD.d)(), fD = (0, eD.h)(), nD = (0, jD.O)(LD, fD.map((DD => DD.hudId))), qD = fD.filter((DD => nD.inTray.includes(DD.hudId))), ID = fD.filter((DD => nD.outOfTray.include … [truncated]
+ ... (46 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L14-L17` → after: `L87-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L87-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/255.js#L87-L91) · [Before (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/255.js#L14-L17)

```diff
-   37505: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       soundManager: () => JO,
-       soundVolumes: () => GO
+   12675: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => nD,
+       h: () => SD,
+       l: () => fD
```

#### 5. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L19-L39` → after: `L93-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L93-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/255.js#L93-L106) · [Before (L19-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/255.js#L19-L39)

```diff
-     var kO = EO(12277),
-       LO = EO(809),
-       zO = EO(7338),
-       nO = EO(12273),
-       dO = EO(37510),
-       BO = EO(37571),
-       HO = EO(37513),
-       QO = EO(412),
-       hO = EO.n(QO),
-       VO = EO(3154),
-       tO = EO(37566),
-       gO = EO(24),
-       wO = EO(21),
-       bO = EO(37517),
-       DO = EO(37520),
-       UO = EO(37528),
- ... (5 more removed lines; see GitHub link above)
+     var kD = FD(2711),
+       sD = FD(2772),
+       UD = FD(4192),
+       xD = FD(4144),
+       dD = FD(4203),
+       uD = FD(4252),
+       pD = FD(4136),
+       zD = FD(4168),
+       jD = FD(4150),
+       tD = FD(4199);
+     const eD = {
+         ...pD.x,
+         hudId: "tasks"
+       },
```

#### 6. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L41-L45` → after: `L108-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L108-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/255.js#L108-L133) · [Before (L41-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/255.js#L41-L45)

```diff
-         gunHeadshot: .96,
-         bulletShellBounce: .18,
-         firstPersonReload: .24,
-         thirdPersonReload: .08,
-         gunShot: .4
+         ...pD.i,
+         hudId: "cosmetics"
+       },
+       hD = {
+         ...pD.p,
+         hudId: "scoreboard"
+       },
+       rD = {
+         ...pD.l,
+         hudId: "emotes"
+       },
+       GD = {
+         ...pD.m,
+         hudId: "invite"
+       },
+       BD = {
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L47-L179` → after: `L135-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L135-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/255.js#L135-L147) · [Before (L47-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/255.js#L47-L179)

```diff
-     const ZO = {
-       stop: () => ZO,
-       fade: () => ZO,
-       rate: () => ZO,
-       stopsAtOnce: () => !1,
-       isAlive: () => !1,
-       getDurationMs: () => 0,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => ZO,
-       setPannerAttr: () => ZO,
-       setPosition: () => ZO,
-       setMuffle: () => ZO
-     };
-     class vO {
-       constructor(OO, yO) {
- ... (117 more removed lines; see GitHub link above)
+ 
+     function SD() {
+       return function(DD, JD) {
+         const FD = [...DD, ...JD];
+         return (0, uD.K)(dD.A).flatMap((DD => FD.filter((JD => JD.hudId === DD))))
+       }(function() {
+         const DD = !!(0, jD.n)("canCustomiseChar"),
+           JD = [];
+         return (0, pD.D)() && JD.push(eD), DD && JD.push(yD), JD.push(hD, rD), JD
+       }(), function() {
+         const DD = (0, sD.h)("connectedGame", tD.c);
+         return (0, UD.d)() ? [GD] : DD ? [BD] : []
+       }())
```

#### 8. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L181-L277` → after: `L149-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L149-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/255.js#L149-L158) · [Before (L181-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/255.js#L181-L277)

```diff
-     const JO = new class {
-       constructor() {
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new bO.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, gO.l.subscribe("appManagerUpdated|soundVolume", (OO => {
-           const yO = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
-           for (const EO of yO) EO.setGlobalVolume(OO)
-         }))
-       }
-       play(OO, yO) {
-         var EO;
-         let zO, nO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (EO = (0, VO.h)()) || void 0 === EO ? void 0 : EO.Nx,
-           dO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tO.b,
-           BO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tO.e,
-           QO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         var gO;
-         (0, VO.h)() ? zO = !!Array.isArray(nO) || (0, HO.d)(nO) !== (null === (gO = (0, VO.h)()) || void 0 === gO ? void 0 : gO.Nx): zO = !1;
-         const wO = (0, kO.n)(OO),
- ... (81 more removed lines; see GitHub link above)
+ 
+     function fD() {
+       const DD = SD();
+       return dD.A.filter((JD => !uD.o.has(JD) || DD.some((DD => DD.hudId === JD))))
+     }
+ 
+     function nD() {
+       return {
+         rightOfCamera: (0, zD.e)() ? pD.t : null,
+         leftEnd: null === (0, pD.B)() ? null : LD
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/256.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/256.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f)

#### 1. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L2)

```diff
- export const ids = [255, 256];
+ export const ids = [256];
```

#### 2. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L4)

```diff
-   41024: (OO, yO, EO) => {
+   39078: (DD, JD, FD) => {
```

#### 3. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L6)

```diff
-       GiftOpening: () => ny
+       LegacyEverythingMenu: () => qx
```

#### 4. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L8-L9` → after: `L8-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L8-L23) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L8-L9)

```diff
-     var kO = EO(58),
-       LO = EO(1230),
+     var kD = FD(66),
+       sD = FD(84),
+       UD = FD(18),
+       xD = FD(1862),
+       dD = FD(1534),
+       uD = FD(1896),
+       pD = FD(38704),
+       zD = FD(6738),
+       jD = FD(1447),
+       tD = FD(791),
+       eD = FD(1710),
+       yD = FD(6159),
+       hD = FD(414),
+       rD = FD(6264),
+       GD = FD(38710),
+       BD = FD(1319),
```

#### 5. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L11-L27` → after: `L25-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L25-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L25-L32) · [Before (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L11-L27)

```diff
-       nO = EO(1358),
-       dO = EO(21),
-       BO = EO(1787),
-       HO = EO(38235),
-       QO = EO(6501),
-       hO = EO(1768),
-       VO = EO(1674),
-       tO = EO(4038),
-       gO = EO(4606),
-       wO = EO(4028),
-       bO = EO(1284),
-       DO = EO(5658),
-       UO = EO(1265);
-     const RO = {
-       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
-       sweater: "\u2744"
- ... (1 more removed lines; see GitHub link above)
+       SD = FD(1788),
+       fD = FD(2894),
+       nD = FD(1377),
+       qD = FD(1349);
+ 
+     function ID(DD) {
+       return !!DD.iconElement || !!DD.faIcon
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L31` → after: `L36-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L36-L39) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L31)

```diff
-         wrap: yO,
+         items: JD,
+         link: FD,
+         onClick: kD,
+         selectedItemId: sD,
```

#### 7. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L33-L36` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L41) · [Before (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L33-L36)

```diff
-         rootRef: kO,
-         bodyRef: LO,
-         lidRef: nO,
-         seamRef: dO
+         padStartsOnTab: dD = !0
```

#### 8. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L38` → after: `L43-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L43-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L43-L56) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L38)

```diff
-       const BO = RO[yO];
+       const {
+         t: uD
+       } = (0, jD.I)(), pD = (0, nD.m)(), zD = [];
+       for (const xD of JD) {
+         var tD;
+         const DD = zD[zD.length - 1];
+         var eD;
+         if (DD && DD.title === (null !== (tD = xD.section) && void 0 !== tD ? tD : null)) DD.items.push(xD);
+         else zD.push({
+           title: null !== (eD = xD.section) && void 0 !== eD ? eD : null,
+           items: [xD]
+         })
+       }
+       const yD = pD && JD.every(ID);
```

#### 9. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L40-L84` → after: `L58-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L58-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L58-L90) · [Before (L40-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L40-L84)

```diff
-         className: zO()("GiftBox", `GiftBoxWrap_${yO}`, EO),
-         ref: kO,
-         children: [(0, UO.jsx)("div", {
-           className: "GiftBoxPlinth"
-         }), (0, UO.jsxs)("div", {
-           className: "GiftBoxBody",
-           ref: LO,
-           children: [(0, UO.jsxs)("div", {
-             className: "GiftBoxCube",
-             children: [(0, UO.jsxs)("div", {
-               className: "GiftBoxFace GiftBoxFront",
-               children: [BO && (0, UO.jsx)("span", {
-                 className: "GiftBoxPrint",
-                 children: BO
-               }), "blocks" === yO && (0, UO.jsxs)("svg", {
-                 className: "GiftBoxCracks",
- ... (29 more removed lines; see GitHub link above)
+         className: LD()("LegacyMenuSideBarBody", UD),
+         "data-pad-tabs": "2",
+         children: [zD.map(((DD, JD) => {
+           var FD;
+           return (0, qD.jsxs)("div", {
+             className: "MenuSideBarSection",
+             children: [DD.title && (0, qD.jsx)("div", {
+               className: "MenuSideBarSectionTitle",
+               children: uD(DD.title)
+             }), DD.items.map((DD => {
+               var JD;
+               const FD = ID(DD);
+               return (0, qD.jsxs)("div", {
+                 "data-pad-tab": !0,
+                 "data-menu-tab": DD.id,
+                 "data-pad-selected": sD === DD.id ? "true" : void 0,
+ ... (17 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L86-L90` → after: `L92-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L92-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L92-L111) · [Before (L86-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L86-L90)

```diff
-               })]
-             })]
-           }), (0, UO.jsx)("div", {
-             className: "GiftBoxSeam",
-             ref: dO
+               }, DD.id)
+             }))]
+           }, null !== (FD = DD.title) && void 0 !== FD ? FD : JD)
+         })), FD && (0, qD.jsxs)("div", {
+           ...(0, xD.gb)(),
+           "data-pad-destructive": !0,
+           className: "MenuSideBarBodyTab MenuSideBarLink",
+           "aria-label": yD ? uD(FD.title) : void 0,
+           title: yD ? uD(FD.title) : void 0,
+           onClick: FD.onClick,
+           children: [(0, qD.jsx)("div", {
+             className: "MenuSideBarBodyTabIcon",
+             children: (0, qD.jsx)(SD.e, {
+               name: FD.faIcon
+             })
+           }), !yD && (0, qD.jsx)("div", {
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L95-L97` → after: `L116-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L116-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L116-L130) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L95-L97)

```diff
-     var cO = EO(6271),
-       FO = EO(4756),
-       fO = EO(3871);
+     var CD = FD(38792),
+       ZD = FD(2342),
+       VD = FD(2317),
+       bD = FD(2679),
+       TD = FD(1812),
+       iD = FD(12098),
+       mD = FD(11850),
+       KD = FD(2227),
+       ED = FD(5509),
+       YD = FD(105),
+       MD = FD(1385),
+       ND = FD(3116),
+       aD = FD(5178),
+       RD = FD(5172),
+       HD = FD(5300);
```

#### 12. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L99-L108` → after: `L132-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L132-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L132-L149) · [Before (L99-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L99-L108)

```diff
-     function GO(OO, yO) {
-       const [EO] = yO.cosmeticPacks;
-       return void 0 !== EO ? (0, fO.f)(EO) : yO.superDays > 0 ? OO("paymentHistory:superRankDays", {
-         count: yO.superDays
-       }) : yO.hyperDays > 0 ? OO("paymentHistory:hyperRankDays", {
-         count: yO.hyperDays
-       }) : void 0 !== yO.seasonPassLevel ? OO("paymentHistory:seasonPassLevel", {
-         level: yO.seasonPassLevel
-       }) : OO("paymentHistory:premiumCurrency", {
-         count: yO.premiumCurrency
+     function oD() {
+       const {
+         t: DD
+       } = (0, jD.I)(), {
+         partyInformation: JD
+       } = (0, ND.i)();
+       return (0, qD.jsx)(xD.G, {
+         className: "PlayWithFriendsButton SmallTextLight PlayWithFriendsButtonIconOnly",
+         showPress: !0,
+         ariaLabel: DD("socialBar:playWithFriends"),
+         title: DD("socialBar:playWithFriends"),
+         analyticsClick: (0, RD.l)("in_game_menu", null !== JD),
+         onClick: () => {
+           (0, aD.g)()
+         },
+         children: (0, qD.jsx)(SD.e, {
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L112-L113` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L153) · [Before (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L112-L113)

```diff
-     function ZO(OO) {
-       var yO, EO;
+     function gD() {
```

#### 14. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L115-L119` → after: `L155-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L155-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L155-L213) · [Before (L115-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L115-L119)

```diff
-         t: kO
-       } = (0, nO.B)(), LO = (0, FO.i)(null !== (yO = OO.message) && void 0 !== yO ? yO : "");
-       return null === LO ? null : kO(LO.key, {
-         name: OO.recipientName,
-         tier: null !== (EO = OO.tierLabel) && void 0 !== EO ? EO : ""
+         gameState: DD
+       } = (0, UD.p)(["gameState"]);
+       return "inGame" !== DD || !YD.featureFlags.useSocialFeatures || (0, HD.e)() ? null : (0, qD.jsx)(oD, {})
+     }
+     var vD = FD(4381),
+       PD = FD(1902),
+       lD = FD(4915),
+       OD = FD(38820),
+       QD = FD(38753),
+       XD = FD(4054),
+       wD = FD(4398),
+       WD = FD(39006);
+     var AD = FD(5755),
+       DJ = FD(39011),
+       JJ = FD(4325),
+       FJ = FD(5147),
+ ... (43 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L125-L126` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L231) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L125-L126)

```diff
-         gift: yO,
-         shown: EO
+         setApplySettingsCallback: JD
```

#### 16. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L129-L130` → after: `L234-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L234-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L234-L250) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L129-L130)

```diff
-         t: kO
-       } = (0, nO.B)(), LO = ZO(yO);
+         clientEscMenuOptions: FD
+       } = (0, UD.p)(["clientEscMenuOptions"]), [sD, dD] = (0, kD.useState)(!1), [uD, pD] = (0, kD.useState)(!1), [zD, jD] = (0, kD.useState)(6400), [tD, eD] = (0, kD.useState)(3600), [yD, hD] = (0, kD.useState)(!1), [rD, GD] = (0, kD.useState)(!1);
+ 
+       function BD(DD) {
+         const JD = "screenshot" === DD ? pD : dD;
+         JD(!0);
+         const FD = yD ? "normals" : rD ? "depth" : null;
+         BJ.devTools.downloadScene(DD, {
+           width: zD,
+           height: tD,
+           colouring: FD
+         }).catch((DD => {
+           console.error("Couldn't download the scene", DD)
+         })).finally((() => {
+           JD(!1)
+         }))
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L132-L143` → after: `L252-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L252-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L252-L368) · [Before (L132-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L132-L143)

```diff
-         className: zO()("GiftOpeningCard", {
-           GiftOpeningCardShown: EO
-         }),
-         children: [(0, UO.jsx)("div", {
-           className: "GiftOpeningItem SmallTextBold",
-           children: GO(kO, yO.items)
-         }), null !== LO && (0, UO.jsx)("div", {
-           className: "GiftOpeningCardMessage SmallTextLight",
-           children: LO
-         }), (0, UO.jsx)("div", {
-           className: "GiftOpeningFrom SmallTextLight",
-           children: yO.senderName
+         className: "DeveloperToolsCategory",
+         children: [(0, qD.jsxs)("div", {
+           className: "SettingBox",
+           children: [(0, qD.jsx)("div", {
+             className: "SettingLabel",
+             children: "Console logs"
+           }), (0, qD.jsx)(xD.h, {
+             onClick: LJ.g,
+             children: "Open Console"
+           })]
+         }), (0, qD.jsx)(GJ.d, {
+           label: "Disable Ambient Occlusion",
+           checked: FD.disableAmbientOcclusion,
+           onClick: DD => {
+             UD.e.setClientEscMenuOptions({
+               disableAmbientOcclusion: DD
+ ... (101 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L150` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L406) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L150)

```diff
-         gift: yO
+         showing: JD
```

#### 19. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L152-L155` → after: `L408-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L408-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L408-L438) · [Before (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L152-L155)

```diff
-       const EO = ZO(yO);
-       return null === EO ? null : (0, UO.jsx)("div", {
-         className: "GiftOpeningIntroMessage SmallTextLight",
-         children: `"${EO}"`
+       const {
+         t: FD
+       } = (0, jD.I)(), {
+         data: kD,
+         failed: sD
+       } = (0, wJ.e)(XJ.g, JD);
+       return 0 === (null === kD || void 0 === kD ? void 0 : kD.length) || null === kD && !sD ? null : (0, qD.jsxs)("div", {
+         className: "SettingBox AccountSettingsPaymentHistory",
+         children: [(0, qD.jsx)("div", {
+           className: "AccountSettingsLabel",
+           children: FD("paymentHistory:title")
+         }), null === kD && sD && (0, qD.jsx)("div", {
+           className: "AccountSettingsPaymentHistoryError",
+           children: FD("paymentHistory:loadFailed")
+         }), null !== kD && (0, qD.jsx)("ul", {
+           className: "PaymentHistoryList",
+ ... (15 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L161-L165` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L455) · [Before (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L161-L165)

```diff
-         gift: yO,
-         preview: EO,
-         analyticsValue: kO,
-         onReplay: LO,
-         onClose: zO
+         showing: JD
```

#### 21. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L169-L171` → after: `L462-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L462-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L462-L467) · [Before (L169-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L169-L171)

```diff
-       } = (0, nO.B)(), {
-         gameState: QO
-       } = (0, dO.r)(["gameState"]), tO = !EO && yO.items.cosmeticPacks.length > 0 && !(0, dO.h)(QO);
+       } = (0, jD.I)(), [uD, pD] = (0, kD.useState)(!1), [zD, yD] = (0, kD.useState)(null), [hD, rD] = (0, kD.useState)(null), GD = (0, kD.useRef)(JD);
+       (0, kD.useEffect)((() => (GD.current = JD, () => {
+         GD.current = !1
+       })), [JD]);
+       const BD = sD || uD,
+         LD = uD || sD && (null === hD || void 0 === hD ? void 0 : hD.account) === FD.whamm;
```

#### 22. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L173-L189` → after: `L469-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L469-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L469-L528) · [Before (L173-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L173-L189)

```diff
-         className: "GiftOpeningButtons",
-         children: [EO && (0, UO.jsxs)(hO.d, {
-           className: "GiftOpeningButton",
-           touchPressOn: "pointerup",
-           onClick: LO,
-           children: [(0, UO.jsx)(VO.c, {
-             name: "rotate-right"
-           }), " ", HO("giftOpening:replay")]
-         }), tO && (0, UO.jsx)(hO.d, {
-           className: "GiftOpeningButton",
-           padDefaultFocus: !0,
-           touchPressOn: "pointerup",
-           onClick: () => {
-             (0, BO.reportAnalyticsClick)({
-               id: "gift.open_customise",
-               value: kO
- ... (1 more removed lines; see GitHub link above)
+         className: "AccountSettingsDeleteAccountButtonContainer",
+         children: [(0, qD.jsxs)(xD.S, {
+           onClick: async function() {
+             if (!uD) {
+               pD(!0);
+               try {
+                 const DD = await async function() {
+                   const [DD, JD] = await Promise.all([(0, uF.d)(), eF(FD)]);
+                   if (!GD.current) return FF.d.ok();
+                   const kD = (0, kF.d)(FD.getPlayerName(), !YD.featureFlags.canSeeRealPlayerNames);
+                   if (!0 !== await sF.NotificationProvider.showPromptPopup({
+                       title: "auth:deleteAccountPopupTitleNamed",
+                       textOpts: {
+                         title: {
+                           playerName: kD
+                         }
+ ... (44 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L191-L197` → after: `L530-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L530-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L530-L538) · [Before (L191-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L191-L197)

```diff
-           children: HO("general:customize")
-         }), (0, UO.jsx)(hO.d, {
-           className: "GiftOpeningButton",
-           padDefaultFocus: !tO,
-           touchPressOn: "pointerup",
-           onClick: zO,
-           children: HO(EO ? "giftOpening:back" : "giftOpening:done")
+           className: "AccountSettingsDeleteAccountButton",
+           disabled: BD,
+           children: [LD && (0, qD.jsx)("div", {
+             className: "DeletingAccountLoader",
+             children: (0, qD.jsx)(rJ.c, {})
+           }), dD("auth:deleteAccount")]
+         }), zD && (0, qD.jsx)("div", {
+           className: "DeleteAccountError",
+           children: zD
```

#### 24. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L220` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L544) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L220)

```diff
-       return "sting" === OO ? jO[yO] : sO[OO]
+       return (0, tD.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : DD ? "auth:deleteAccountLossWarning" : JD ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
```

#### 25. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L222-L224` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L546) · [Before (L222-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L222-L224)

```diff
- 
-     function lO(OO, yO) {
-       let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+     async function eF(DD) {
```

#### 26. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L812-L884` → after: `L549-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L549-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L549-L555) · [Before (L812-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L812-L884)

```diff
-           clientWidth: yO,
-           clientHeight: EO
-         } = this.canvas, kO = performance.now(), LO = (kO < this.embersUntil ? this.count(14) : 0) + (kO < this.rainUntil ? this.count(50) : 0);
-         for (this.spawnCarry += LO * OO / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, kO < this.rainUntil && Math.random() < .75 ? this.add({
-           sprite: SO(this.sprites.rain),
-           x: Math.random() * yO,
-           y: -20,
-           Tm: 60 * (Math.random() - .5),
-           vy: eO([160, 320]),
-           gravity: 500,
-           drag: .2,
-           spin: 8 * (Math.random() - .5),
-           flutterSpeed: eO([6, 12]),
-           size: eO([.6, 1]),
-           lifeMs: 2200
-         }) : this.add({
- ... (57 more removed lines; see GitHub link above)
+           accountCreatedAt: JD
+         } = await (0, xF.i)(iJ.b.getPlayerProfile(DD, {
+           lowerCaseName: DD.getPlayerName().toLowerCase()
+         }), 5e3, "The player's profile got no answer in 5 s");
+         return null !== JD && Date.now() - JD >= 7 * mJ.l
+       } catch (JD) {
+         return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", JD), !0
```

#### 27. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L887-L892` → after: `L558-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L558-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L558-L561) · [Before (L887-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L887-L892)

```diff
-     var Oy = EO(4004),
-       yy = EO(1868),
-       Ey = EO(1877),
-       ky = EO(3074);
-     var Ly = EO(4524);
-     const zy = 5e3;
+     FD(38455);
+     var yF = FD(5205),
+       hF = FD(6373),
+       rF = FD(6366);
```

#### 28. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L896` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L565) · [Before (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L896)

```diff
-         request: yO
+         showing: JD
```

#### 29. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L900-L928` → after: `L569-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L569-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L569-L583) · [Before (L900-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L900-L928)

```diff
-       } = (0, nO.B)(), {
-         userContext: LO
-       } = (0, bO.d)(), {
-         gift: RO,
-         preview: FO
-       } = yO, {
-         isTouchScreen: fO
-       } = (0, dO.r)(["isTouchScreen"]), GO = function(OO) {
-         var yO;
-         const EO = qO.j.find((yO => yO.id === OO));
-         return null !== (yO = null === EO || void 0 === EO ? void 0 : EO.id) && void 0 !== yO ? yO : "classic"
-       }(RO.wrap), ZO = (jO = RO.gems) >= xO[3] ? 3 : jO >= xO[2] ? 2 : 1;
-       var jO;
-       const sO = `${GO}:t${ZO}`,
-         [oO] = (0, kO.useState)((() => function(OO, yO) {
-           const [EO] = OO.cosmeticPacks;
- ... (13 more removed lines; see GitHub link above)
+       } = (0, jD.I)(), {
+         data: kD,
+         failed: sD
+       } = (0, wJ.e)(yF.e, JD), UD = null === kD ? null : (0, yF.f)(kD);
+       return (0, qD.jsxs)("div", {
+         className: "SettingBox BlockedAndIgnoredPlayers",
+         children: [(0, qD.jsx)("div", {
+           className: "AccountSettingsLabel",
+           children: FD("settingsMenu:blockedAndIgnoredPlayers")
+         }), null === UD && !sD && (0, qD.jsx)(rJ.c, {}), null === UD && sD && (0, qD.jsxs)("div", {
+           className: "BlockedAndIgnoredPlayersError",
+           children: [FD("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, qD.jsx)(xD.h, {
+             className: "SmallTextLight",
+             onClick: () => {
+               yF.e.refresh()
```

#### 30. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L930-L1016` → after: `L585-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L585-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L585-L702) · [Before (L930-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L930-L1016)

```diff
-             dO = new Set;
-           for (const BO of (0, ky.f)(EO)) {
-             const [OO, yO] = BO.split("|");
-             dO.has(OO) || (dO.add(OO), nO[OO] = yO)
-           }
-           return {
-             cosmetics: nO,
-             badge: kO
-           }
-         }(RO.items, {
-           ...LO.getPlayerCosmetics()
-         }))),
-         [lO, TO] = (0, kO.useState)("arrive"),
-         [NO, XO] = (0, kO.useState)(0),
-         [aO, CO] = (0, kO.useState)(!1),
-         [PO, rO] = (0, kO.useState)(!1),
- ... (71 more removed lines; see GitHub link above)
+             children: FD("general:tryAgain")
+           })]
+         }), 0 === (null === UD || void 0 === UD ? void 0 : UD.length) && (0, qD.jsx)("div", {
+           className: "BlockedAndIgnoredPlayersEmpty",
+           children: FD("settingsMenu:noBlockedOrIgnoredPlayers")
+         }), null !== UD && UD.length > 0 && (0, qD.jsx)("ul", {
+           className: "BlockedAndIgnoredPlayersList",
+           children: UD.map((DD => {
+             let {
+               name: JD,
+               exclusion: kD
+             } = DD;
+             const sD = rF.h[kD];
+             return (0, qD.jsxs)("li", {
+               className: "BlockedAndIgnoredPlayer",
+               children: [(0, qD.jsx)("div", {
+ ... (102 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1018-L1044` → after: `L704-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L704-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L704-L713) · [Before (L1018-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1018-L1044)

```diff
-       }), [NO]);
-       const SO = () => {
-           (0, cO.d)(yO)
-         },
-         ny = () => {
-           var OO;
-           FO || (0, BO.reportAnalyticsClick)({
-             id: "gift.open_skip",
-             value: `${sO}:${lO}`
-           }), null === (OO = AO.current) || void 0 === OO || OO.skip()
-         },
-         dy = aO || PO,
-         By = "arrive" === lO || "wait" === lO || "charge" === lO,
-         Hy = "charge" === lO || "reveal" === lO || "card" === lO || "wait" === lO && dy,
-         Qy = {
-           "--gift-tier": YO[ZO]
- ... (11 more removed lines; see GitHub link above)
+       }), [FD, sJ, rD, hD]), (0, qD.jsxs)("div", {
+         className: "SettingsMenuRightInner AccountSettings",
+         children: [sD && (0, qD.jsx)(lJ.e, {
+           level: 3,
+           className: "AccountSettingsInGameWarning",
+           children: dD("settingsMenu:accountSettingsInGameWarning")
+         }), (0, qD.jsxs)("div", {
+           ref: lD,
+           className: LD()("AccountSettingsLockable", {
+             AccountSettingsLocked: sD
```

#### 32. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1046-L1051` → after: `L715-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L715-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L715-L767) · [Before (L1046-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1046-L1051)

```diff
-           style: Qy,
-           ref: eO.shake,
-           children: [(0, UO.jsx)("div", {
-             className: "GiftOpeningBackdrop"
-           }), (0, UO.jsx)("div", {
-             className: "GiftOpeningRays"
+           "data-pad-ignore": sD || void 0,
+           children: [(0, qD.jsxs)("div", {
+             className: "SettingBox SetAccountNameDiv SmallTextLight",
+             children: [(0, qD.jsxs)("div", {
+               className: "AccountSettingsLabel AccountSettingsNameLabel",
+               children: [dD("homePage:discordNamePopupTitle"), (0, qD.jsxs)(CJ.LinkPreserveSearch, {
+                 className: "AccountSettingsViewProfile",
+                 to: (0, ZJ.k)({
+                   name: hD.getPlayerName()
+                 }),
+                 onClick: () => {
+                   kJ.d.close()
+                 },
+                 children: [(0, qD.jsx)(SD.e, {
+                   name: "arrow-up-right-from-square"
+                 }), " ", dD("profileCard:viewProfile")]
+ ... (37 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1053` → after: `L769-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L769-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L769-L785) · [Before (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1053)

```diff
-             className: "GiftOpeningStage",
+             className: "SettingBox",
+             children: [(0, qD.jsx)("div", {
+               className: "AccountSettingsLabel",
+               children: dD(wD ? "auth:loginOrSwitchAccount" : "auth:login")
+             }), (0, qD.jsx)(bJ.c, {
+               showProgressUpdateMessage: !0,
+               screenLocksInGame: !0,
+               withLostAccountLink: !0
+             }), (0, qJ.f)(hD) && (0, qD.jsxs)(qD.Fragment, {
+               children: [(0, qD.jsx)("div", {
+                 className: "AccountSettingsLoginDivider"
+               }), (0, qD.jsx)(qJ.d, {
+                 className: "AccountSettingsSignedInButton"
+               })]
+             })]
+           }), null !== HD && (0, qD.jsxs)("div", {
+ ... (1 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1055-L1056` → after: `L787-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L787-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L787-L804) · [Before (L1055-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1055-L1056)

```diff
-               className: "GiftOpeningBeam",
-               ref: eO.beam
+               className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
+               children: (0, qD.jsx)(EJ.e, {
+                 tierId: HD.tier
+               })
+             }), (0, qD.jsx)(oJ.b, {
+               showing: FD
+             })]
+           }), !mD && zD && (0, qD.jsxs)("div", {
+             className: "SettingBox AccountSettingsHyperRank",
+             children: [(0, qD.jsx)("div", {
+               className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
+               children: (0, qD.jsx)(EJ.e, {
+                 tierId: nD.id
+               })
+             }), null !== ED && (0, qD.jsx)(MJ.e, {
+               className: "AccountSettingsHyperRankRetired SmallTextBold",
+ ... (2 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1058-L1084` → after: `L806-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L806-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L806-L867) · [Before (L1058-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1058-L1084)

```diff
-               className: "GiftOpeningCharacter",
-               ref: eO.character,
-               children: [(0, UO.jsx)(kO.Suspense, {
-                 fallback: null,
-                 children: (0, UO.jsx)(gO.b, {
-                   ref: WO,
-                   framing: "store",
-                   owner: "other",
-                   turntableFromYaw: By ? null : HO.d.store.yaw,
-                   onReady: () => {
-                     var OO, yO;
-                     null === (OO = WO.current) || void 0 === OO || OO.resetCamera(), null === (yO = WO.current) || void 0 === yO || yO.setAllCosmetics(oO.cosmetics)
-                   },
-                   onDrawn: () => {
-                     CO(!0)
-                   }
- ... (11 more removed lines; see GitHub link above)
+               className: "AccountSettingsHyperRankProlongContainer",
+               children: [(0, qD.jsxs)(xD.q, {
+                 className: "AccountSettingsHyperRankProlong",
+                 onClick: () => {
+                   (0, ZD.m)({
+                     mode: "self",
+                     source: "accountSettings",
+                     openItem: "superRank"
+                   })
+                 },
+                 children: [(0, qD.jsx)(EJ.h, {}), dD(null !== ED ? "store:upgradeToHyperRank" : CD.getKey)]
+               }), null !== ED && (0, qD.jsx)(NJ.e, {
+                 className: "AccountSettingsHyperRankProlong"
+               }), iD]
+             }), (0, qD.jsx)(JF.d, {
+               ...eD
+ ... (46 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1096-L1097` → after: `L870-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L870-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L870-L871) · [Before (L1096-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1096-L1097)

```diff
-               className: "GiftOpeningRing",
-               ref: eO.ring
+               className: "SettingBox SettingsBoxWarning",
+               children: dD(WD ? "auth:deleteGuestAccountSettingsWarning" : "auth:deleteAccountSettingsWarning")
```

#### 37. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1099-L1106` → after: `L873-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L873-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L873-L915) · [Before (L1099-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1099-L1106)

```diff
-           }), (0, UO.jsx)("canvas", {
-             className: "GiftOpeningFx",
-             ref: eO.canvas
-           }), (0, UO.jsx)("div", {
-             className: "GiftOpeningFlash",
-             ref: eO.flash
-           }), By && (0, UO.jsxs)("div", {
-             className: "GiftOpeningTitle",
+           })]
+         })]
+       })
+     }));
+ 
+     function LF(DD, JD) {
+       return DD ? JD ? "auth:deleteGuestAccountButtonTitle" : "auth:deleteGuestAccountNoLoginButtonTitle" : "auth:deleteAccountButtonTitle"
+     }
+     FD(38463);
+     var SF = FD(38470),
+       fF = FD(5051),
+       nF = FD(1495),
+       qF = FD(1851),
+       IF = FD(38486),
+       cF = FD(38459),
+       CF = FD(38491),
+ ... (27 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1108-L1113` → after: `L917-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L917-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L917-L950) · [Before (L1108-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1108-L1113)

```diff
-               className: "SmallTextBold",
-               children: EO("giftOpening:sentYou", {
-                 name: RO.senderName
-               })
-             }), (0, UO.jsx)(JO, {
-               gift: RO
+               className: "SettingsMenuInviteHeader",
+               children: FD("settingsMenu:inviteLink")
+             }), (0, qD.jsx)(SF.d, {})]
+           }), (0, qD.jsxs)("div", {
+             className: "SettingBox",
+             children: [(0, qD.jsx)("div", {
+               className: "SliderText",
+               style: {
+                 marginBottom: "10px"
+               },
+               children: FD("settingsMenu:language")
+             }), (0, qD.jsx)(fF.e, {
+               options: Object.entries(jD.o).map((DD => {
+                 let [JD, FD] = DD;
+                 return {
+                   label: (0, qD.jsxs)("div", {
+ ... (18 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1115-L1128` → after: `L952-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L952-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L952-L971) · [Before (L1115-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1115-L1128)

```diff
-           }), "wait" === lO && dy && (0, UO.jsx)("div", {
-             className: "GiftOpeningHint SmallTextBold",
-             children: EO("giftOpening:tapToOpen")
-           }), (0, UO.jsx)(vO, {
-             gift: RO,
-             shown: "card" === lO || "done" === lO
-           }), "done" !== lO && (0, UO.jsx)("button", {
-             type: "button",
-             className: "GiftOpeningTap",
-             "data-pad-default-focus": !0,
-             "aria-label": EO("giftOpening:tapToOpen"),
-             onClick: () => {
-               var OO;
-               ("wait" !== lO || dy) && (null === (OO = AO.current) || void 0 === OO || OO.tap())
+           }), (0, qD.jsx)(GJ.e, {
+             label: FD("settingsMenu:uiSize"),
+             options: VF.map((DD => ({
+               value: String(DD),
+               label: `${Math.round(100*DD)}%`
+             }))),
+             value: String(sD.uiSize),
+             onChange: DD => {
+               UD.e.setClientEscMenuOptions({
+                 uiSize: Number(DD)
+               })
+             },
+             circleInfoText: FD("settingsMenu:uiSizeInfo")
+           }), JD && dD && (0, ZF.b)() && (0, qD.jsx)(CF.b, {}), !(0, YD.isMobileApp)() && (0, qF.i)() && YD.featureFlags.useForceRotateForceFullscreenOverlay && (0, qD.jsx)(GJ.d, {
+             label: FD("settingsMenu:disableFullscreenMode"),
+             checked: sD.disableFullscreen,
+ ... (4 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1130-L1141` → after: `L973-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L973-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L973-L1013) · [Before (L1130-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1130-L1141)

```diff
-           }), Hy && (0, UO.jsxs)(hO.g, {
-             className: "GiftOpeningSkip",
-             onClick: ny,
-             children: [EO("giftOpening:skip"), " ", (0, UO.jsx)(VO.c, {
-               name: "arrow-right"
-             })]
-           }), "done" === lO && (0, UO.jsx)(pO, {
-             gift: RO,
-             preview: FO,
-             analyticsValue: sO,
-             onReplay: () => {
-               XO(NO + 1)
+           }), (0, qD.jsx)(GJ.d, {
+             label: FD(zD),
+             checked: sD.showCoordinates,
+             onClick: DD => {
+               UD.e.setClientEscMenuOptions({
+                 showCoordinates: DD
+               })
+             },
+             disabled: uD
+           }), (0, qD.jsx)(GJ.d, {
+             label: FD(tD),
+             checked: sD.showChunkCoordinates,
+             onClick: DD => {
+               UD.e.setClientEscMenuOptions({
+                 showChunkCoordinates: DD
+               })
+ ... (25 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1143` → after: `L1015-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L1015-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L1015-L1049) · [Before (L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1143)

```diff
-             onClose: SO
+             disabled: null !== pD,
+             note: (0, cF.h)(pD, FD)
+           }), (0, qD.jsx)(GJ.d, {
+             label: FD("settingsMenu:showDebugOverlay"),
+             checked: xD,
+             onClick: DD => {
+               UD.e.set({
+                 showDebugOverlay: DD
+               })
+             }
+           }), YD.featureFlags.useSocialFeatures && (0, qD.jsx)(GJ.d, {
+             label: FD("settingsMenu:showFriendOnlineToasts"),
+             checked: sD.showFriendOnlineToasts,
+             onClick: DD => {
+               UD.e.setClientEscMenuOptions({
+                 showFriendOnlineToasts: DD
+ ... (19 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1146-L1152` → after: `L1052-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L1052-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L1052-L1103) · [Before (L1146-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1146-L1152)

```diff
-       })
-     }
-   },
-   38235: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => zO
-     });
+       })),
+       TF = (0, kD.memo)((function() {
+         const {
+           t: DD
+         } = (0, jD.I)(), {
+           soundVolume: JD,
+           musicVolume: FD,
+           clientEscMenuOptions: kD
+         } = (0, UD.p)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
+         return (0, qD.jsxs)("div", {
+           className: "SettingsMenuRightInner",
+           children: [(0, qD.jsx)(GJ.f, {
+             name: DD("settingsMenu:musicVolume"),
+             min: 0,
+             max: 1,
+             step: .01,
+ ... (36 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1154-L1162` → after: `L1105-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L1105-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L1105-L1116) · [Before (L1154-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1154-L1162)

```diff
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       LO = {
-         ...kO,
-         radius: 33,
-         target: [0, 3.9, 0]
+         toastAndTray: {
+           label: "notificationSettings:friendRequestsAll",
+           info: "notificationSettings:friendRequestsAllInfo"
+         },
+         trayOnly: {
+           label: "notificationSettings:friendRequestsQuiet",
+           info: "notificationSettings:friendRequestsQuietInfo"
+         },
+         off: {
+           label: "notificationSettings:friendRequestsOff",
+           info: "notificationSettings:friendRequestsOffInfo"
+         }
```

#### 44. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1165-L1169` → after: `L1119-L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L1119-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L1119-L1125) · [Before (L1165-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1165-L1169)

```diff
-         player: kO,
-         store: LO,
-         showcase: {
-           ...LO,
-           target: [0, 1.9, 0]
+         remindersOn: {
+           label: "dailyDrop:settingReminders",
+           reportAs: "reminders"
+         },
+         hidden: {
+           label: "dailyDrop:settingHide",
+           reportAs: "hidden"
```

#### 45. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1171-L1177` → after: `L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L1127) · [Before (L1171-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1171-L1177)

```diff
-       }
-   },
-   37513: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => LO
-     });
-     var kO = EO(3154);
+       };
```

#### 46. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1180-L1236` → after: `L1130-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L1130-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L1130-L1141) · [Before (L1180-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1180-L1236)

```diff
-       return OO === (0, kO.h)().vx ? (0, kO.h)().Nx : OO
-     }
-   },
-   37505: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       soundManager: () => JO,
-       soundVolumes: () => GO
-     });
-     var kO = EO(12277),
-       LO = EO(809),
-       zO = EO(7338),
-       nO = EO(12273),
-       dO = EO(37510),
-       BO = EO(37571),
-       HO = EO(37513),
-       QO = EO(412),
- ... (41 more removed lines; see GitHub link above)
+       let {
+         setting: JD,
+         value: FD
+       } = DD;
+       const {
+         t: sD
+       } = (0, jD.I)(), UD = (0, KF.b)(), [xD, dD] = (0, kD.useState)(null), [uD, pD] = (0, kD.useState)(!1), [zD, tD] = (0, kD.useState)(null);
+       return (0, kD.useEffect)((() => {
+         "remindersOn" === JD && (0, YF.f)().then((DD => {
+           UD.current && tD((() => DD))
+         }), (DD => {
+           console.error("Couldn't tell whether this device can take push notifications:", DD)
```

#### 47. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1238-L1248` → after: `L1143-L1185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L1143-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L1143-L1185) · [Before (L1238-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1238-L1248)

```diff
-       }
-       play() {
-         let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const yO = this._howl.play(nO.e);
-         OO && this._howl.loop(!0, yO);
-         let EO = 1;
-         (0, nO.g)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), yO);
-         const kO = {
-           stop: () => {
-             var OO;
-             return null === (OO = this.liveHowl()) || void 0 === OO || OO.stop(yO), kO
+       }), [JD, UD]), (0, qD.jsx)(GJ.d, {
+         className: LD()({
+           DailyDropSettingFailed: uD
+         }),
+         label: sD(NF[JD].label),
+         checked: null !== xD && void 0 !== xD ? xD : FD,
+         note: uD ? sD("dailyDrop:settingFailed") : void 0,
+         onClick: DD => {
+           null === xD && (dD(DD), pD(!1), DD && null !== zD && zD().catch((DD => {
+             console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", DD)
+           })), (0, wD.t)("daily_drop.setting", `${NF[JD].reportAs}_${DD?"on":"off"}`), "remindersOn" === JD && (0, EF.i)(), (0, wD.v)("hidden" === JD ? {
+             hidden: DD
+           } : {
+             remindersOn: DD
+           }).catch((DD => {
+             console.error(`Failed to save the Lucky Skin Block's ${JD} setting:`, DD), UD.current && pD(!0)
+ ... (27 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1250-L1252` → after: `L1187-L1293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L1187-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L1187-L1293) · [Before (L1250-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1250-L1252)

```diff
-           fade: (OO, EO, LO) => {
-             var zO;
-             return null === (zO = this.liveHowl()) || void 0 === zO || zO.fade(OO, EO, LO, yO), kO
+           circleInfoText: (0, qD.jsx)("div", {
+             className: "NotificationSettingLevelsInfo",
+             children: iF.d.map((JD => (0, qD.jsxs)("div", {
+               children: [(0, qD.jsx)("b", {
+                 children: DD(MF[JD].label)
+               }), ": ", DD(MF[JD].info)]
+             }, JD)))
+           })
+         }), null !== kD && (0, qD.jsxs)(qD.Fragment, {
+           children: [(0, qD.jsx)(aF, {
+             setting: "remindersOn",
+             value: kD.remindersOn
+           }), (0, qD.jsx)(aF, {
+             setting: "hidden",
+             value: kD.hidden
+           })]
+ ... (91 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1254-L1256` → after: `L1295-L1307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR1295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L1295-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L1295-L1307) · [Before (L1254-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1254-L1256)

```diff
-           rate: OO => {
-             var EO;
-             return null === (EO = this.liveHowl()) || void 0 === EO || EO.rate(OO, yO), kO
+           circleInfoText: tD("settingsMenu:chunkLoadDistanceInfo")
+         }), (0, qD.jsx)(GJ.f, {
+           name: tD("settingsMenu:verticalChunkLoadDistance"),
+           min: dD[1],
+           max: oD,
+           selectableMax: vD,
+           cappedNote: PD,
+           cappedNoteOnPush: !0,
+           formatLabel: (0, WF.k)(vD, QD, dD),
+           step: 1,
+           initValue: Math.min(null !== (sD = uD("chunkVertAddDist")) && void 0 !== sD ? sD : dD[1], vD),
+           onChange: DD => {
+             pD("chunkVertAddDist", DD, QD.toSave(DD, vD, dD)), QF.h.zj("updatedChunkLoadDist")
```

#### 50. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1258-L1261` → after: `L1309-L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR1309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L1309-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L1309-L1317) · [Before (L1258-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1258-L1261)

```diff
-           stopsAtOnce: () => this._howl.playing(yO) && !this._howl._playLock,
-           isAlive: () => {
-             const OO = this._howl._soundById(yO);
-             return !this._loadFailed && !!OO && !OO._ended
+           circleInfoText: tD("settingsMenu:chunkLoadDistanceInfo"),
+           className: "VerticalChunkLoadSlider"
+         }), (0, qD.jsx)(GJ.d, {
+           label: tD("settingsMenu:chunkFadeIn"),
+           checked: eD.chunkFadeIn,
+           onClick: DD => {
+             UD.e.setClientEscMenuOptions({
+               chunkFadeIn: DD
+             })
```

#### 51. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1263-L1270` → after: `L1319-L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L1319-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L1319-L1326) · [Before (L1263-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1263-L1270)

```diff
-           getDurationMs: () => this._howl._soundById(yO) ? 1e3 * this._howl.duration(yO) / this._howl.rate(yO) : 0,
-           getVolume: () => EO * this._volumeMultiplier.getTotalMultipliedVal(),
-           getRelativeVolume: () => EO,
-           setRelativeVolume: OO => {
-             if (OO > 1) throw new Error("Volume should be <= 1");
-             EO = wO.e.get("soundOnFromAd") ? OO : 0;
-             const LO = this.liveHowl();
-             return LO && (0, nO.g)(LO, Math.min(1, EO * this._volumeMultiplier.getTotalMultipliedVal()), yO), kO
+           circleInfoText: tD("settingsMenu:chunkFadeInInfo")
+         }), BJ.devTools.supports("chunkBorders") && (0, qD.jsx)(GJ.d, {
+           label: tD("settingsMenu:showChunkBorders"),
+           checked: eD.showChunkBorders,
+           onClick: DD => {
+             UD.e.setClientEscMenuOptions({
+               showChunkBorders: DD
+             })
```

#### 52. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1272-L1293` → after: `L1328-L1335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L1328-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L1328-L1335) · [Before (L1272-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1272-L1293)

```diff
-           setPannerAttr: OO => {
-             let {
-               coneInnerAngle: EO,
-               coneOuterAngle: LO = 360,
-               coneOuterGain: zO,
-               distanceModel: nO,
-               maxDistance: dO,
-               panningModel: BO,
-               refDistance: HO,
-               rolloffFactor: QO
-             } = OO;
-             return this._setPannerAttr({
-               id: yO,
-               coneInnerAngle: EO,
-               coneOuterAngle: LO,
-               coneOuterGain: zO,
- ... (6 more removed lines; see GitHub link above)
+           circleInfoText: tD("settingsMenu:showChunkBordersInfo")
+         }), (0, qD.jsx)(GJ.d, {
+           label: tD(KD),
+           checked: eD.enableLighting,
+           onClick: DD => {
+             UD.e.setClientEscMenuOptions({
+               enableLighting: DD
+             })
```

#### 53. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1295-L1297` → after: `L1337-L1378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR1337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L1337-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L1337-L1378) · [Before (L1295-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1295-L1297)

```diff
-           setPosition: OO => {
-             var EO;
-             return null === (EO = this.liveHowl()) || void 0 === EO || EO.pos(OO[2], OO[1], OO[0], yO), kO
+           disabled: mD
+         }), (0, qD.jsxs)("div", {
+           className: "SettingBoxGroup",
+           children: [(0, qD.jsx)(GJ.d, {
+             label: tD(RD),
+             checked: eD.showFog,
+             onClick: DD => {
+               UD.e.setClientEscMenuOptions({
+                 showFog: DD
+               })
+             },
+             disabled: aD,
+             className: LD()({
+               SettingBoxWarning: XD
+             })
+           }), (0, qD.jsx)(GJ.f, {
+ ... (26 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1299-L1348` → after: `L1380-L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR1380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L1380-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L1380-L1421) · [Before (L1299-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1299-L1348)

```diff
-           setMuffle: OO => {
-             const EO = this.liveHowl();
-             return EO && (0, FO.b)(EO, yO, OO), kO
-           }
-         };
-         return kO
-       }
-       liveHowl() {
-         return this._unloaded ? null : this._howl
-       }
-       loaded() {
-         return "loaded" === this._howl.state()
-       }
-       unloadOnceIdle() {
-         (0, nO.i)(this._howl, (() => {
-           this._unloaded = !0
- ... (34 more removed lines; see GitHub link above)
+           circleInfoText: tD("settingsMenu:disableViewBobbingInfo")
+         }), (0, qD.jsx)(GJ.d, {
+           label: tD("settingsMenu:antiAliasing"),
+           checked: eD.antiAliasing,
+           onClick: DD => {
+             ED({
+               antiAliasing: DD
+             }), (0, Dk.f)("antiAliasing"), UD.e.setClientEscMenuOptions({
+               antiAliasing: DD
+             })
+           },
+           circleInfoText: tD("settingsMenu:antiAliasingInfo")
+         }), (0, qD.jsx)(AF.b, {}), (0, qD.jsx)(GJ.d, {
+           label: tD("settingsMenu:pixelSmoothing"),
+           checked: eD.pixelSmoothing,
+           onClick: DD => {
+ ... (26 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1350-L1397` → after: `L1423-L1447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L1423-L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L1423-L1447) · [Before (L1350-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1350-L1397)

```diff
-     const JO = new class {
-       constructor() {
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new bO.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, gO.l.subscribe("appManagerUpdated|soundVolume", (OO => {
-           const yO = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
-           for (const EO of yO) EO.setGlobalVolume(OO)
-         }))
-       }
-       play(OO, yO) {
-         var EO;
-         let zO, nO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (EO = (0, VO.h)()) || void 0 === EO ? void 0 : EO.Nx,
-           dO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tO.b,
-           BO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tO.e,
-           QO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         var gO;
-         (0, VO.h)() ? zO = !!Array.isArray(nO) || (0, HO.d)(nO) !== (null === (gO = (0, VO.h)()) || void 0 === gO ? void 0 : gO.Nx): zO = !1;
-         const wO = (0, kO.n)(OO),
- ... (32 more removed lines; see GitHub link above)
+     var xk = FD(6690),
+       dk = (FD(12116), FD(2686)),
+       uk = FD(2688),
+       pk = FD(770),
+       zk = FD(2696),
+       jk = FD(2698),
+       tk = FD(12124),
+       ek = FD(12132),
+       yk = FD(12141),
+       hk = FD(12147),
+       rk = FD(12159),
+       Gk = FD(12172),
+       Bk = FD(12675);
+ 
+     function Lk() {
+       var DD, JD, FD, kD;
+ ... (9 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1399-L1421` → after: `L1449-L1494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR1449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L1449-L1494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L1449-L1494) · [Before (L1399-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1399-L1421)

```diff
-         return FO = DO.play(QO), FO.setRelativeVolume(yO), FO.setPannerAttr({
-           refDistance: BO
-         }), FO.setPosition([RO[0], RO[1] + LO.i.Ot * LO.i.playerEyeToHeightRatio, RO[2]]), !QO && (0, cO.g)() && (0, cO.e)(wO, OO, RO[0] - KO[0], RO[2] - KO[2]), FO
-       }
-       preload(OO) {
-         const yO = (0, kO.r)(OO) ? [OO] : (0, kO.y)(OO);
-         if (0 === yO.length) throw new Error(`Invalid sound name ${OO} (no sound has it or starts with it)`);
-         for (const EO of yO) this.loadSound(this.stereoSounds, EO)
-       }
-       preloadAtIdle(OO) {
-         let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RO.c;
-         const EO = OO.filter((OO => !this.idlePreloads.has(OO)));
-         for (const LO of EO) this.idlePreloads.add(LO);
-         const kO = this.idlePreloadGeneration;
-         (0, UO.d)(EO, {
-           ...yO,
- ... (7 more removed lines; see GitHub link above)
+       })
+     }
+     const Sk = [function() {
+       return (0, qD.jsx)(Gk.b, {
+         Editor: Lk
+       })
+     }, hk.c, yk.d, function() {
+       return (0, qD.jsx)(ek.b, {})
+     }, rk.b];
+ 
+     function fk() {
+       return (0, qD.jsx)(qD.Fragment, {
+         children: Sk.map(((DD, JD) => (0, qD.jsx)(DD, {}, JD)))
+       })
+     }
+     var nk = FD(12257),
+ ... (30 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1424-L1434` → after: `L1544-L1886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR1544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L1544-L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L1544-L1886) · [Before (L1424-L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1424-L1434)

```diff
-         })
-       }
-       loadSound(OO, yO) {
-         const EO = OO[yO];
-         if (EO) return EO;
-         const LO = this.makeSound(OO, yO);
-         for (const nO of null !== (zO = (0, kO.t)(yO)) && void 0 !== zO ? zO : []) {
-           var zO;
-           OO[nO] || this.makeSound(OO, nO)
-         }
-         return LO
+         }), !(0, YD.isMobile)() && (0, qD.jsx)(GJ.f, {
+           name: DD("settingsMenu:mouseSensitivity"),
+           min: 1,
+           max: 200,
+           step: 1,
+           initValue: FD.mouseSensitivity,
+           onChange: DD => {
+             UD.e.setClientEscMenuOptions({
+               mouseSensitivity: DD
+             })
+           }
+         }), !(0, YD.isMobile)() && (0, qD.jsxs)("div", {
+           className: "ControlsContainer",
+           children: [(0, qD.jsx)("div", {
+             className: "SliderText",
+             children: DD("settingsMenu:keyBindings")
+ ... (327 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1436-L1439` → after: `L1888-L1951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR1888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L1888-L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L1888-L1951) · [Before (L1436-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1436-L1439)

```diff
-       makeSound(OO, yO) {
-         (0, RO.g)(yO);
-         const EO = new vO(yO, wO.e.get("soundVolume"));
-         return OO[yO] = EO, EO
+     };
+ 
+     function vk() {
+       return Promise.all([FD.e(107), FD.e(182), FD.e(181), FD.e(137), FD.e(361)]).then((() => FD(45796))).then((DD => ({
+         default: DD.LegacyShaderPackCategory
+       })), (DD => (console.error("Failed to load the shader pack settings", DD), {
+         default: Pk
+       })))
+     }
+ 
+     function Pk() {
+       const {
+         t: DD
+       } = (0, jD.I)();
+       return (0, qD.jsx)("div", {
+         className: "SettingsMenuRightInner",
+ ... (48 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1441-L1442` → after: `L1953-L2675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR1953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L1953-L2675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L1953-L2675) · [Before (L1441-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1441-L1442)

```diff
-       freeSoundsAfterGame() {
-         (0, KO.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       return ""
+     }
+ 
+     function ss(DD, JD) {
+       const FD = Ds(JD).slice(0, 40) || "blank";
+       return `${(Ds(DD.toLowerCase())||"none").slice(0,Math.max(23,lk.eb-1-FD.length))}:${FD}`.slice(0, lk.eb)
+     }
+     var Us = FD(38253),
+       xs = (FD(38671), FD(38249)),
+       ds = FD(2114),
+       us = FD(4850),
+       ps = FD(38678),
+       zs = FD(38681),
+       ts = FD(38683),
+       es = FD(38685);
+ 
+ ... (707 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L1444-L1446` → after: `L2677-L4289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR2677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L2677-L4289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/256.js#L2677-L4289) · [Before (L1444-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/256.js#L1444-L1446)

```diff
-       freeSounds() {
-         for (const OO of [this.stereoSounds, this.spatialSounds])
-           for (const [yO, EO] of Object.entries(OO)) !DO.b.has((0, kO.n)(yO)) && EO.loaded() && (EO.unloadOnceIdle(), delete OO[yO])
+ 
+       function fJ(DD) {
+         (0, vs.l)({
+           name: DD.name,
+           cosmetics: DD.cosmetics
+         }), hD(dU), iD((JD => {
+           var FD;
+           return {
+             name: DD.name,
+             seq: (null !== (FD = null === JD || void 0 === JD ? void 0 : JD.seq) && void 0 !== FD ? FD : 0) + 1
+           }
+         }))
+       }
+       async function qJ(DD) {
+         var JD, FD;
+         if (OD.current) return;
+ ... (1597 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/257.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/257.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558)

#### 1. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/257.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/257.js#L2)

```diff
- export const ids = [255, 257];
+ export const ids = [257];
```

#### 2. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L4-L1212` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/257.js#L4) · [Before (L4-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/257.js#L4-L1212)

```diff
-   41057: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       openTeamRace: () => Qy,
-       showTeamRaceResult: () => hy
-     });
-     EO(4420), EO(38353), EO(38356);
-     var kO = EO(1230),
-       LO = EO.n(kO),
-       zO = EO(58),
-       nO = EO(1358),
-       dO = EO(1631),
-       BO = EO(37505),
-       HO = EO(3966),
-       QO = EO(1674),
-       hO = EO(2992),
-       VO = EO(1768),
- ... (1193 more removed lines; see GitHub link above)
+   12805: (DD, JD, FD) => {
```

#### 3. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L1214-L1225` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/257.js#L6-L7) · [Before (L1214-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/257.js#L1214-L1225)

```diff
-       d: () => LO
-     });
-     var kO = EO(3154);
- 
-     function LO(OO) {
-       return OO === (0, kO.h)().vx ? (0, kO.h)().Nx : OO
-     }
-   },
-   37505: (OO, yO, EO) => {
-     EO.r(yO), EO.d(yO, {
-       soundManager: () => JO,
-       soundVolumes: () => GO
+       e: () => sD,
+       f: () => UD
```

#### 4. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L1227-L1487` → after: `L9-L1526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/257.js#L9-L1526) · [Before (L1227-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/257.js#L1227-L1487)

```diff
-     var kO = EO(12277),
-       LO = EO(809),
-       zO = EO(7338),
-       nO = EO(12273),
-       dO = EO(37510),
-       BO = EO(37571),
-       HO = EO(37513),
-       QO = EO(412),
-       hO = EO.n(QO),
-       VO = EO(3154),
-       tO = EO(37566),
-       gO = EO(24),
-       wO = EO(21),
-       bO = EO(37517),
-       DO = EO(37520),
-       UO = EO(37528),
- ... (245 more removed lines; see GitHub link above)
+     var kD = FD(12728);
+     const sD = "Air",
+       UD = Object.freeze(new kD.g(sD, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+   },
+   30467: DD => {
+     DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAD4klEQVR4nO3cP2vbQBjH8XtLImAInfJ69BYCnavhtu7JkrG0Htq0Y7cOHprF4GaonyaBppChUApdrsSxXdfoz8kn+bmzvsMPDInlR/d8bP07yWT20jTEJR7TQVwENfSSfay8dgBgAQAACwAAWAAAwAIAABYAALAAMAB4 … [truncated]
+   },
+   37055: DD => {
+     DD.exports = "data:model/gltf-binary;base64,Z2xURgIAAADsSwAAtDQAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6ImdsVEYtVHJhbnNmb3JtIHY0LjMuMCIsInZlcnNpb24iOiIyLjAifSwiYWNjZXNzb3JzIjpbeyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjM2fSx7InR5cGUiOiJWRUMzIiwiY29tcG9uZW50VHlw … [truncated]
+   },
+   37058: DD => {
+     DD.exports = "data:model/gltf-binary;base64,Z2xURgIAAABkWAAACBEAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6ImdsVEYtVHJhbnNmb3JtIHY0LjMuMCIsInZlcnNpb24iOiIyLjAifSwiZXh0cmFzIjp7ImJsb3hkQnVpbGRIYXNoIjoiZDk5YzM4OTQifSwiYWNjZXNzb3JzIjpbeyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyNSwi … [truncated]
+   },
+   30474: DD => {
+     DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAD4klEQVR4nO3cP2vbQBjH8XtLImAInfJ69BYCnavhtu7JkrG0Htq0Y7cOHprF4GaonyaBppChUApdrsSxXdfoz8kn+bmzvsMPDInlR/d8bP07yWT20jTEJR7TQVwENfSSfay8dgBgAQAACwAAWAAAwAIAABYAALAAMAB4 … [truncated]
+   },
+ ... (1502 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/258.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/258.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d)

#### 1. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/258.js#L4-L13) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/258.js#L4)

```diff
-   37578: (OO, yO, EO) => {
+   38142: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       FORMER_BLOCK_IMAGE_NAMES: () => kD,
+       textureAnimationData: () => sD.q,
+       textureNameToIndex: () => sD.s
+     });
+     const kD = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((DD => [DD, `${DD}_block`])));
+     var sD = FD(12684)
+   },
+   12805: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L6` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/258.js#L15-L16) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/258.js#L6)

```diff
-       encode: () => lO
+       e: () => sD,
+       f: () => UD
```

#### 3. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L8-L423` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/258.js#L18-L20) · [Before (L8-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/258.js#L8-L423)

```diff
-     var kO = (OO => (OO[OO.Border = -1] = "Border", OO[OO.Data = 0] = "Data", OO[OO.Function = 1] = "Function", OO[OO.Position = 2] = "Position", OO[OO.Timing = 3] = "Timing", OO[OO.Alignment = 4] = "Alignment", OO))(kO || {});
-     const LO = [1, 0],
-       zO = [2, 3],
-       nO = [3, 2],
-       dO = {
-         L: [0, 1],
-         M: LO,
-         Q: zO,
-         H: nO
-       },
-       BO = /^\d*$/,
-       HO = /^[A-Z0-9 $%*+./:-]*$/,
-       QO = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
-       hO = 1,
-       VO = 40,
-       tO = [
- ... (400 more removed lines; see GitHub link above)
+     var kD = FD(12728);
+     const sD = "Air",
+       UD = Object.freeze(new kD.g(sD, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/259.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/259.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b)

#### 1. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/259.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/259.js#L2)

```diff
- export const ids = [258, 259];
+ export const ids = [259];
```

#### 2. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L4-L12` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/259.js#L4-L5) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/259.js#L4-L12)

```diff
-   37834: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => BO
-     });
-     var kO = EO(5019),
-       LO = EO(1358),
-       zO = EO(5056),
-       nO = EO(1768),
-       dO = EO(1265);
+   43066: (DD, JD, FD) => {
+     var kD = FD(43075);
```

#### 3. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L15-L45` → after: `L8-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/259.js#L8-L91) · [Before (L15-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/259.js#L15-L45)

```diff
-       let {
-         text: yO,
-         shareLabel: EO
-       } = OO;
-       const {
-         t: BO
-       } = (0, LO.B)(), [HO, QO] = (0, zO.h)(), hO = void 0 !== EO && (0, zO.e)();
-       return (0, dO.jsxs)("div", {
-         className: "CopyTextRow",
-         children: [(0, dO.jsx)("div", {
-           className: "CopyTextRowText",
-           children: yO
-         }), (0, dO.jsx)(nO.d, {
-           className: "CopyTextRowButton",
-           onClick: () => {
-             hO ? (0, zO.g)(yO, {
- ... (15 more removed lines; see GitHub link above)
+       for (var JD, FD, sD = 0, UD = DD.length, xD = 0; xD < DD.length;) {
+         for (JD = DD[xD], FD = 0; xD < UD && DD[xD] === JD;) ++xD, ++FD;
+         sD += kD.log2(FD) / 7 | 0, sD += kD.log2(JD >>> 0) / 7 | 0, sD += 2
+       }
+       return sD
+     }
+     JD.size = sD, JD.encode = function(DD, JD) {
+       JD || (JD = new Uint8Array(sD(DD)));
+       for (var FD, kD, UD = 0, xD = JD.length, dD = 0; dD < DD.length;) {
+         for (FD = DD[dD], kD = 0; dD < DD.length && DD[dD] === FD;) ++dD, ++kD;
+         for (; UD < xD && kD >= 128;) JD[UD++] = 128 + (127 & kD), kD >>>= 7;
+         if (UD >= xD) throw new Error("RLE buffer overflow");
+         for (JD[UD++] = kD, FD >>>= 0; UD < xD && FD >= 128;) JD[UD++] = 128 + (127 & FD), FD >>>= 7;
+         if (UD >= xD) throw new Error("RLE buffer overflow");
+         JD[UD++] = FD
+       }
+ ... (68 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L47` → after: `L93-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L93-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/259.js#L93-L95) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/259.js#L47)

```diff
-       DevPhoneTestOverlay: () => bO
+       emptyColumnHeight: () => LD,
+       loadHeatmapSchematic: () => SD,
+       readSchematicBlocks: () => fD
```

#### 5. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L49-L59` → after: `L97-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L97-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/259.js#L97-L310) · [Before (L49-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/259.js#L49-L59)

```diff
-     var kO = EO(58),
-       LO = EO(37578),
-       zO = EO(776),
-       nO = EO(371),
-       dO = EO(37834),
-       BO = EO(5658),
-       HO = EO(1468),
-       QO = EO(5676),
-       hO = EO(5681),
-       VO = EO(1265);
-     const tO = "DevPhoneTest";
+     var kD = FD(3376),
+       sD = FD.n(kD),
+       UD = FD(3335),
+       xD = FD(43066),
+       dD = FD(870),
+       uD = FD(12684),
+       pD = FD(43077);
+     const zD = [{
+         name: "x",
+         type: "int"
+       }, {
+         name: "y",
+         type: "int"
+       }, {
+         name: "z",
+         type: "int"
+ ... (198 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L62-L94` → after: `L313-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L313-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/259.js#L313-L323) · [Before (L62-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/259.js#L62-L94)

```diff
-       const [OO, yO] = (0, kO.useState)((() => {
-         if ((0, hO.l)(window.location.hostname, (0, QO.l)())) return window.location.href;
-         const OO = (0, QO.s)();
-         return null !== OO ? (0, hO.s)(window.location.href, OO) : void 0
-       }));
-       return (0, kO.useEffect)((() => {
-         if (void 0 !== OO) return;
-         let EO = !0;
-         return async function() {
-           if ((0, zO.p)(nO.e.localDomain)) return nO.e.localDomain;
-           try {
-             const OO = await fetch(zO.e, {
-                 cache: "no-store"
-               }),
-               {
-                 addresses: yO
- ... (17 more removed lines; see GitHub link above)
+       return new Promise((DD => {
+         setTimeout(DD, 0)
+       }))
+     }
+   },
+   43077: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => sD
+     });
+     var kD = FD(43086);
+     async function sD() {
```

#### 7. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L96-L164` → after: `L325-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L325-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/259.js#L325-L330) · [Before (L96-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/259.js#L96-L164)

```diff
-         data: EO,
-         size: zO
-       } = (0, kO.useMemo)((() => (0, LO.encode)(yO, {
-         ecc: "M",
-         border: 4
-       })), [yO]), nO = EO.flatMap(((OO, yO) => OO.map(((OO, EO) => OO ? `M${EO} ${yO}h1v1h-1z` : "")))).join("");
-       return (0, VO.jsxs)("svg", {
-         className: "DevPhoneTestQr",
-         viewBox: `0 0 ${zO} ${zO}`,
-         shapeRendering: "crispEdges",
-         role: "img",
-         "aria-label": yO,
-         children: [(0, VO.jsx)("rect", {
-           width: zO,
-           height: zO,
-           fill: "white"
- ... (53 more removed lines; see GitHub link above)
+         averageColors: DD
+       } = await FD.e(10).then((() => FD(39111)));
+       return new kD.d(DD)
+     }
+   },
+   43086: (DD, JD, FD) => {
```

#### 8. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L166` → after: `L332-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/259.js#L332-L333) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/259.js#L166)

```diff
-       encode: () => lO
+       d: () => dD,
+       f: () => xD
```

#### 9. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L168-L176` → after: `L335-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L335-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/259.js#L335-L338) · [Before (L168-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/259.js#L168-L176)

```diff
-     var kO = (OO => (OO[OO.Border = -1] = "Border", OO[OO.Data = 0] = "Data", OO[OO.Function = 1] = "Function", OO[OO.Position = 2] = "Position", OO[OO.Timing = 3] = "Timing", OO[OO.Alignment = 4] = "Alignment", OO))(kO || {});
-     const LO = [1, 0],
-       zO = [2, 3],
-       nO = [3, 2],
-       dO = {
-         L: [0, 1],
-         M: LO,
-         Q: zO,
-         H: nO
+     var kD = FD(12684);
+     const sD = {
+         Water: [63, 118, 228],
+         Lava: [232, 110, 30]
```

#### 10. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L178-L194` → after: `L340-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/259.js#L340-L341) · [Before (L178-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/259.js#L178-L194)

```diff
-       BO = /^\d*$/,
-       HO = /^[A-Z0-9 $%*+./:-]*$/,
-       QO = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
-       hO = 1,
-       VO = 40,
-       tO = [
-         [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
-         [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
-         [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
-         [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
-       ],
-       gO = [
-         [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
-         [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
-         [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
-         [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
- ... (1 more removed lines; see GitHub link above)
+       UD = [150, 150, 150],
+       xD = -2147483648;
```

#### 11. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L196-L304` → after: `L343-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L343-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/259.js#L343-L358) · [Before (L196-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/259.js#L196-L304)

```diff
-       constructor(OO, yO, EO, kO) {
-         if (this.version = OO, this.ecc = yO, OO < hO || OO > VO) throw new RangeError("Version value out of range");
-         if (kO < -1 || kO > 7) throw new RangeError("Mask value out of range");
-         this.size = 4 * OO + 17;
-         const LO = Array.from({
-           length: this.size
-         }).fill(!1);
-         for (let nO = 0; nO < this.size; nO++) this.modules.push(LO.slice()), this.types.push(LO.map((() => 0)));
-         this.drawFunctionPatterns();
-         const zO = this.addEccAndInterleave(EO);
-         if (this.drawCodewords(zO), -1 === kO) {
-           let OO = 1e9;
-           for (let yO = 0; yO < 8; yO++) {
-             this.applyMask(yO), this.drawFormatBits(yO);
-             const EO = this.getPenaltyScore();
-             EO < OO && (kO = yO, OO = EO), this.applyMask(yO)
- ... (93 more removed lines; see GitHub link above)
+       constructor(DD) {
+         this.averages = DD, this.byId = new Map
+       }
+       get(DD) {
+         var JD, FD, xD, dD, uD;
+         const pD = this.byId.get(DD);
+         if (void 0 !== pD) return pD;
+         const zD = null !== (JD = null === (FD = kD.h[DD]) || void 0 === FD ? void 0 : FD.name) && void 0 !== JD ? JD : "",
+           jD = zD.split("|")[0],
+           tD = null !== (xD = this.averages[zD]) && void 0 !== xD ? xD : this.averages[jD],
+           eD = null !== (dD = null !== (uD = null === tD || void 0 === tD ? void 0 : tD[0]) && void 0 !== uD ? uD : sD[jD]) && void 0 !== dD ? dD : 0 === (null === tD || void 0 === tD ? void 0 : tD.length) ? null : UD;
+         return this.byId.set(DD, eD), eD
+       }
+       getDrawnIds() {
+         const DD = new Uint8Array(65536);
+         for (let JD = 1; JD < 65536; JD++) void 0 !== kD.h[JD] && null !== this.get(JD) && (DD[JD] = 1);
```

#### 12. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L307-L583` → after: `L361-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L361-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/259.js#L361-L378) · [Before (L307-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/259.js#L307-L583)

```diff
-       drawCodewords(OO) {
-         if (OO.length !== Math.floor(jO(this.version) / 8)) throw new RangeError("Invalid argument");
-         let yO = 0;
-         for (let EO = this.size - 1; EO >= 1; EO -= 2) {
-           6 === EO && (EO = 5);
-           for (let kO = 0; kO < this.size; kO++)
-             for (let LO = 0; LO < 2; LO++) {
-               const zO = EO - LO,
-                 nO = 0 === (EO + 1 & 2) ? this.size - 1 - kO : kO;
-               !this.types[nO][zO] && yO < 8 * OO.length && (this.modules[nO][zO] = DO(OO[yO >>> 3], 7 - (7 & yO)), yO++)
-             }
-         }
-       }
-       applyMask(OO) {
-         if (OO < 0 || OO > 7) throw new RangeError("Mask value out of range");
-         for (let yO = 0; yO < this.size; yO++)
- ... (261 more removed lines; see GitHub link above)
+       drawPixel(DD, JD, FD, kD, sD, UD) {
+         const dD = function(DD, JD, FD) {
+             const kD = DD - JD + (DD - FD);
+             return Math.max(.65, Math.min(1.2, .97 + .055 * kD))
+           }(kD, sD === xD ? kD : sD, UD === xD ? kD : UD),
+           uD = this.get(FD);
+         DD[JD] = uD[0] * dD, DD[JD + 1] = uD[1] * dD, DD[JD + 2] = uD[2] * dD, DD[JD + 3] = 255
+       }
+     }
+   },
+   12805: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => sD,
+       f: () => UD
+     });
+     var kD = FD(12728);
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/260.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/260.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073)

#### 1. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L4-L8` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/260.js#L4-L10) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/260.js#L4-L8)

```diff
-   37581: function(OO) {
-     var yO;
-     "undefined" !== typeof self && self, yO = function() {
-       return function(OO) {
-         var yO = {};
+   66711: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => xD
+     });
+     var kD = FD(66714),
+       sD = FD(1349);
+     const UD = 1.5;
```

#### 2. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L10-L158` → after: `L12-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L12-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/260.js#L12-L85) · [Before (L10-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/260.js#L10-L158)

```diff
-         function EO(kO) {
-           if (yO[kO]) return yO[kO].exports;
-           var LO = yO[kO] = {
-             i: kO,
-             l: !1,
-             exports: {}
-           };
-           return OO[kO].call(LO.exports, LO, LO.exports, EO), LO.l = !0, LO.exports
-         }
-         return EO.m = OO, EO.c = yO, EO.d = function(OO, yO, kO) {
-           EO.o(OO, yO) || Object.defineProperty(OO, yO, {
-             configurable: !1,
-             enumerable: !0,
-             get: kO
-           })
-         }, EO.n = function(OO) {
- ... (133 more removed lines; see GitHub link above)
+     function xD(DD) {
+       let {
+         zoom: JD,
+         zoomInLabel: FD,
+         zoomOutLabel: xD
+       } = DD;
+       return (0, sD.jsxs)("div", {
+         className: "ClientGameMapZoomControls",
+         children: [(0, sD.jsx)("button", {
+           type: "button",
+           "aria-label": FD,
+           disabled: JD.view.zoom >= kD.c,
+           onClick: () => {
+             JD.zoomBy(UD)
+           },
+           children: "+"
+ ... (58 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L160-L188` → after: `L87-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/260.js#L87-L89) · [Before (L160-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/260.js#L160-L188)

```diff
-         function dO(OO) {
-           var yO = nO.locate(OO);
-           if (!yO) return null;
-           for (var EO = 0, kO = yO; EO < kO.length; EO++) {
-             var dO = kO[EO],
-               BO = zO.extract(OO, dO),
-               HO = LO.decode(BO.matrix);
-             if (HO) return {
-               binaryData: HO.bytes,
-               data: HO.text,
-               chunks: HO.chunks,
-               version: HO.version,
-               location: {
-                 topRightCorner: BO.mappingFunction(dO.dimension, 0),
-                 topLeftCorner: BO.mappingFunction(0, 0),
-                 bottomRightCorner: BO.mappingFunction(dO.dimension, dO.dimension),
- ... (13 more removed lines; see GitHub link above)
+     function dD(DD, JD, FD) {
+       return Math.min(FD, Math.max(JD, DD))
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L190-L209` → after: `L91-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L91-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/260.js#L91-L100) · [Before (L190-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/260.js#L190-L209)

```diff
-         function HO(OO, yO, EO, LO) {
-           void 0 === LO && (LO = {});
-           var zO = BO;
-           Object.keys(zO || {}).forEach((function(OO) {
-             zO[OO] = LO[OO] || zO[OO]
-           }));
-           var nO = "attemptBoth" === zO.inversionAttempts || "invertFirst" === zO.inversionAttempts,
-             HO = "onlyInvert" === zO.inversionAttempts || "invertFirst" === zO.inversionAttempts,
-             QO = kO.binarize(OO, yO, EO, nO),
-             hO = QO.binarized,
-             VO = QO.inverted,
-             tO = dO(HO ? VO : hO);
-           return tO || "attemptBoth" !== zO.inversionAttempts && "invertFirst" !== zO.inversionAttempts || (tO = dO(HO ? hO : VO)), tO
-         }
-         HO.default = HO, yO.default = HO
-       }, function(OO, yO, EO) {
- ... (4 more removed lines; see GitHub link above)
+     function uD(DD, JD, FD) {
+       const kD = Math.min(1, FD * JD / DD),
+         sD = Math.min(1, DD / (FD * JD));
+       return {
+         x0: (1 - kD) / 2,
+         y0: (1 - sD) / 2,
+         x1: (1 + kD) / 2,
+         y1: (1 + sD) / 2
+       }
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L211-L278` → after: `L102-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L102-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/260.js#L102-L107) · [Before (L211-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/260.js#L211-L278)

```diff
-         function LO(OO, yO, EO) {
-           return OO < yO ? yO : OO > EO ? EO : OO
-         }
-         var zO = function() {
-           function OO(OO, yO) {
-             this.width = OO, this.data = new Uint8ClampedArray(OO * yO)
-           }
-           return OO.prototype.get = function(OO, yO) {
-             return this.data[yO * this.width + OO]
-           }, OO.prototype.set = function(OO, yO, EO) {
-             this.data[yO * this.width + OO] = EO
-           }, OO
-         }();
-         yO.binarize = function(OO, yO, EO, nO) {
-           if (OO.length !== yO * EO * 4) throw new Error("Malformed data passed to binarizer.");
-           for (var dO = new zO(yO, EO), BO = 0; BO < yO; BO++)
- ... (52 more removed lines; see GitHub link above)
+     function pD(DD, JD, FD, kD) {
+       const sD = JD * (kD - FD);
+       if (sD <= 1) return .5 - JD * (FD + kD) / 2;
+       const UD = xD * Math.min(1, sD - 1);
+       return dD(DD, 1 - JD * kD - UD, UD - JD * FD)
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L280-L283` → after: `L109-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L109-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/260.js#L109-L116) · [Before (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/260.js#L280-L283)

```diff
-         function dO(OO, yO) {
-           for (var EO = OO ^ yO, kO = 0; EO;) kO++, EO &= EO - 1;
-           return kO
-         }
+     function zD(DD, JD) {
+       const FD = dD(DD.zoom, 1, sD);
+       return {
+         zoom: FD,
+         x: pD(DD.x, FD, JD.x0, JD.x1),
+         y: pD(DD.y, FD, JD.y0, JD.y1)
+       }
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L285-L497` → after: `L118-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L118-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/260.js#L118-L127) · [Before (L285-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/260.js#L285-L497)

```diff
-         function BO(OO, yO) {
-           return yO << 1 | OO
-         }
-         var HO = [{
-             bits: 21522,
-             formatInfo: {
-               errorCorrectionLevel: 1,
-               dataMask: 0
-             }
-           }, {
-             bits: 20773,
-             formatInfo: {
-               errorCorrectionLevel: 1,
-               dataMask: 1
-             }
-           }, {
- ... (197 more removed lines; see GitHub link above)
+     function jD(DD, JD, FD, kD) {
+       let xD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : UD;
+       const uD = dD(DD.zoom * JD, 1, sD),
+         pD = uD / DD.zoom;
+       return zD({
+         zoom: uD,
+         x: FD - (FD - DD.x) * pD,
+         y: kD - (kD - DD.y) * pD
+       }, xD)
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L499-L644` → after: `L129-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L129-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/260.js#L129-L144) · [Before (L499-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/260.js#L499-L644)

```diff
-         function hO(OO, yO, EO) {
-           for (var LO = QO[EO.dataMask], zO = OO.height, nO = function(OO) {
-               var yO = 17 + 4 * OO.versionNumber,
-                 EO = kO.BitMatrix.createEmpty(yO, yO);
-               EO.setRegion(0, 0, 9, 9, !0), EO.setRegion(yO - 8, 0, 8, 9, !0), EO.setRegion(0, yO - 8, 9, 8, !0);
-               for (var LO = 0, zO = OO.alignmentPatternCenters; LO < zO.length; LO++)
-                 for (var nO = zO[LO], dO = 0, BO = OO.alignmentPatternCenters; dO < BO.length; dO++) {
-                   var HO = BO[dO];
-                   6 === nO && 6 === HO || 6 === nO && HO === yO - 7 || nO === yO - 7 && 6 === HO || EO.setRegion(nO - 2, HO - 2, 5, 5, !0)
-                 }
-               return EO.setRegion(6, 9, 1, yO - 17, !0), EO.setRegion(9, 6, yO - 17, 1, !0), OO.versionNumber > 6 && (EO.setRegion(yO - 11, 0, 3, 6, !0), EO.setRegion(0, yO - 11, 6, 3, !0)), EO
-             }(yO), dO = [], HO = 0, hO = 0, VO = !0, tO = zO - 1; tO > 0; tO -= 2) {
-             6 === tO && tO--;
-             for (var gO = 0; gO < zO; gO++)
-               for (var wO = VO ? zO - 1 - gO : gO, bO = 0; bO < 2; bO++) {
-                 var DO = tO - bO;
- ... (130 more removed lines; see GitHub link above)
+     function tD(DD, JD, FD) {
+       let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UD;
+       return zD({
+         zoom: DD.zoom,
+         x: DD.x + JD,
+         y: DD.y + FD
+       }, kD)
+     }
+   },
+   66740: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => xD
+     });
+     var kD = FD(66),
+       sD = FD(66749),
+       UD = FD(1349);
```

#### 9. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L646-L657` → after: `L146-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L146-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/260.js#L146-L268) · [Before (L646-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/260.js#L646-L657)

```diff
-         function HO(OO, yO) {
-           for (var EO = [], kO = "", LO = [9, 11, 13][yO], zO = OO.readBits(LO); zO >= 2;) {
-             var nO = OO.readBits(11),
-               dO = Math.floor(nO / 45),
-               HO = nO % 45;
-             EO.push(BO[dO].charCodeAt(0), BO[HO].charCodeAt(0)), kO += BO[dO] + BO[HO], zO -= 2
-           }
-           return 1 === zO && (dO = OO.readBits(6), EO.push(BO[dO].charCodeAt(0)), kO += BO[dO]), {
-             bytes: EO,
-             text: kO
-           }
-         }
+     function xD(DD) {
+       let {
+         icon: JD
+       } = DD;
+       const FD = (0, kD.useCallback)((DD => {
+         null === DD || void 0 === DD || DD.replaceChildren((0, sD.b)(JD))
+       }), [JD]);
+       return (0, UD.jsx)("span", {
+         className: "SkyblockMapIconSlot",
+         ref: FD
+       })
+     }
+   },
+   66749: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => qD,
+ ... (107 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L659-L673` → after: `L270-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L270-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/260.js#L270-L273) · [Before (L659-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/260.js#L659-L673)

```diff
-         function QO(OO, yO) {
-           for (var EO = [], kO = "", LO = [8, 16, 16][yO], zO = OO.readBits(LO), nO = 0; nO < zO; nO++) {
-             var dO = OO.readBits(8);
-             EO.push(dO)
-           }
-           try {
-             kO += decodeURIComponent(EO.map((function(OO) {
-               return "%" + ("0" + OO.toString(16)).substr(-2)
-             })).join(""))
-           } catch (BO) {}
-           return {
-             bytes: EO,
-             text: kO
-           }
-         }
+     function fD(DD, JD) {
+       const FD = document.createElement("img");
+       return FD.className = JD, FD.src = DD, FD.alt = "", FD.draggable = !1, FD
+     }
```

#### 11. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L675-L9509` → after: `L275-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L275-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/260.js#L275-L277) · [Before (L675-L9509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/260.js#L675-L9509)

```diff
-         function hO(OO, yO) {
-           for (var EO = [], kO = "", LO = [8, 10, 12][yO], zO = OO.readBits(LO), dO = 0; dO < zO; dO++) {
-             var BO = OO.readBits(13),
-               HO = Math.floor(BO / 192) << 8 | BO % 192;
-             HO += HO < 7936 ? 33088 : 49472, EO.push(HO >> 8, 255 & HO), kO += String.fromCharCode(nO.shiftJISTable[HO])
-           }
-           return {
-             bytes: EO,
-             text: kO
-           }
-         }
-         yO.decode = function(OO, yO) {
-           for (var EO, nO, BO, VO, tO = new zO.BitStream(OO), gO = yO <= 9 ? 0 : yO <= 26 ? 1 : 2, wO = {
-               text: "",
-               bytes: [],
-               chunks: [],
- ... (8819 more removed lines; see GitHub link above)
+     function nD(DD) {
+       return Object.hasOwn(SD, DD) || DD.startsWith("npc_")
+     }
```

#### 12. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L9511-L9515` → after: `L279-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L279-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/260.js#L279-L294) · [Before (L9511-L9515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/260.js#L9511-L9515)

```diff
-         function LO(OO) {
-           return OO.reduce((function(OO, yO) {
-             return OO + yO
-           }))
-         }
+     function qD(DD) {
+       var JD;
+       const FD = null !== (JD = SD[DD]) && void 0 !== JD ? JD : DD.startsWith("npc_") ? xD : yD;
+       if ("portal" !== DD) return fD(FD, "SkyblockMapIcon");
+       const kD = document.createElement("span");
+       kD.className = "SkyblockMapIcon Portal";
+       const sD = document.createElement("span");
+       return sD.className = "SkyblockMapIconTint", sD.style.maskImage = sD.style.webkitMaskImage = `url("${jD}")`, kD.append(fD(FD, "SkyblockMapIconLayer"), sD, fD(jD, "SkyblockMapIconLayer SkyblockMapIconShade")), kD
+     }
+   },
+   66781: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => UD
+     });
+     var kD = FD(5500),
+       sD = FD(1447);
```

#### 13. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L9517-L9538` → after: `L296-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L296-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/260.js#L296-L314) · [Before (L9517-L9538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/260.js#L9517-L9538)

```diff
-         function zO(OO, yO, EO, LO) {
-           var zO, nO, dO, BO, HO = [{
-               x: Math.floor(OO.x),
-               y: Math.floor(OO.y)
-             }],
-             QO = Math.abs(yO.y - OO.y) > Math.abs(yO.x - OO.x);
-           QO ? (zO = Math.floor(OO.y), nO = Math.floor(OO.x), dO = Math.floor(yO.y), BO = Math.floor(yO.x)) : (zO = Math.floor(OO.x), nO = Math.floor(OO.y), dO = Math.floor(yO.x), BO = Math.floor(yO.y));
-           for (var hO = Math.abs(dO - zO), VO = Math.abs(BO - nO), tO = Math.floor(-hO / 2), gO = zO < dO ? 1 : -1, wO = nO < BO ? 1 : -1, bO = !0, DO = zO, UO = nO; DO !== dO + gO; DO += gO) {
-             var RO = QO ? UO : DO,
-               KO = QO ? DO : UO;
-             if (EO.get(RO, KO) !== bO && (bO = !bO, HO.push({
-                 x: RO,
-                 y: KO
-               }), HO.length === LO + 1)) break;
-             if ((tO += VO) > 0) {
-               if (UO === BO) break;
- ... (6 more removed lines; see GitHub link above)
+     function UD(DD, JD, FD) {
+       const {
+         t: UD
+       } = (0, sD.I)();
+       (0, kD.d)(15e3, FD);
+       const xD = Math.ceil((JD - Date.now()) / 6e4);
+       return xD <= 0 ? UD(DD.rotatesSoon) : xD < 60 ? UD(DD.rotatesMinutes, {
+         minutes: String(xD)
+       }) : UD(DD.rotatesHours, {
+         hours: String(Math.floor(xD / 60)),
+         minutes: String(xD % 60)
+       })
+     }
+   },
+   66699: (DD, JD, FD) => {
+     FD.d(JD, {
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L9540-L9550` → after: `L316-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L316-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/260.js#L316-L327) · [Before (L9540-L9550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/260.js#L9540-L9550)

```diff
-         function nO(OO, yO, EO, kO) {
-           var LO, nO = yO.y - OO.y,
-             dO = yO.x - OO.x,
-             BO = zO(OO, yO, EO, Math.ceil(kO / 2)),
-             HO = zO(OO, {
-               x: OO.x - dO,
-               y: OO.y - nO
-             }, EO, Math.ceil(kO / 2)),
-             QO = BO.shift() + HO.shift() - 1;
-           return (LO = HO.concat(QO)).concat.apply(LO, BO)
-         }
+     function sD(DD, JD) {
+       DD.playSound(JD, (0, kD.i)("rpgHandleSmallLeather"), 1, 1), DD.playSound(JD, "chestOpen", .6, 1)
+     }
+   },
+   66723: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => dD
+     });
+     var kD = FD(66),
+       sD = FD(66714);
+     const UD = 4,
+       xD = .0015;
```

#### 15. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L9552-L9560` → after: `L329-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L329-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/260.js#L329-L388) · [Before (L9552-L9560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/260.js#L9552-L9560)

```diff
-         function dO(OO, yO) {
-           var EO = LO(OO) / LO(yO),
-             kO = 0;
-           return yO.forEach((function(yO, LO) {
-             kO += Math.pow(OO[LO] - yO * EO, 2)
-           })), {
-             averageSize: EO,
-             error: kO
-           }
+     function dD(DD, JD, FD, dD) {
+       const [uD, pD] = (0, kD.useState)(sD.d);
+       (0, kD.useEffect)((() => {
+         pD(sD.d)
+       }), [FD]), (0, kD.useEffect)((() => {
+         const FD = DD.current;
+         if (!JD || !FD) return;
+         const kD = () => (0, sD.h)(FD.clientWidth, FD.clientHeight, dD),
+           uD = DD => {
+             const JD = FD.getBoundingClientRect();
+             return {
+               x: (DD.clientX - JD.left) / JD.width,
+               y: (DD.clientY - JD.top) / JD.height
+             }
+           },
+           zD = new Map;
+ ... (44 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L9562-L9590` → after: `L390-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L390-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/260.js#L390-L395) · [Before (L9562-L9590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/260.js#L9562-L9590)

```diff
- 
-         function BO(OO, yO, EO) {
-           try {
-             var kO = nO(OO, {
-                 x: -1,
-                 y: OO.y
-               }, EO, yO.length),
-               LO = nO(OO, {
-                 x: OO.x,
-                 y: -1
-               }, EO, yO.length),
-               zO = nO(OO, {
-                 x: Math.max(0, OO.x - OO.y) - 1,
-                 y: Math.max(0, OO.y - OO.x) - 1
-               }, EO, yO.length),
-               BO = nO(OO, {
- ... (13 more removed lines; see GitHub link above)
+       }), [DD, JD, FD, dD]);
+       return {
+         view: uD,
+         zoomBy: JD => {
+           const FD = DD.current;
+           FD && pD((DD => (0, sD.n)(DD, JD, .5, .5, (0, sD.h)(FD.clientWidth, FD.clientHeight, dD))))
```

#### 17. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L9593-L9601` → after: `L587-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L587-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/260.js#L587-L594) · [Before (L9593-L9601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/260.js#L9593-L9601)

```diff
-         function HO(OO, yO) {
-           for (var EO = Math.round(yO.x); OO.get(EO, Math.round(yO.y));) EO--;
-           for (var kO = Math.round(yO.x); OO.get(kO, Math.round(yO.y));) kO++;
-           for (var LO = (EO + kO) / 2, zO = Math.round(yO.y); OO.get(Math.round(LO), zO);) zO--;
-           for (var nO = Math.round(yO.y); OO.get(Math.round(LO), nO);) nO++;
-           return {
-             x: LO,
-             y: (zO + nO) / 2
-           }
+     function sD(DD) {
+       let JD, FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof DD) {
+         if (!Number.isFinite(DD)) return "0";
+         if (Math.abs(DD) < 100) {
+           const JD = DD < 0 ? "-" : "",
+             FD = Math.abs(DD);
+           return FD >= 10 ? `${JD}${FD.toFixed(1).replace(/\.0$/,"")}` : `${JD}${FD.toFixed(2).replace(/\.?0+$/,"")}`
```

#### 18. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L9604-L9822` → after: `L632-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L632-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/260.js#L632-L637) · [Before (L9604-L9822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/260.js#L9604-L9822)

```diff
-         function QO(OO, yO, EO, zO, dO) {
-           var HO, QO, hO;
-           try {
-             HO = function(OO, yO, EO, zO) {
-               var dO = (LO(nO(OO, EO, zO, 5)) / 7 + LO(nO(OO, yO, zO, 5)) / 7 + LO(nO(EO, OO, zO, 5)) / 7 + LO(nO(yO, OO, zO, 5)) / 7) / 4;
-               if (dO < 1) throw new Error("Invalid module size");
-               var BO = Math.round(kO(OO, yO) / dO),
-                 HO = Math.round(kO(OO, EO) / dO),
-                 QO = Math.floor((BO + HO) / 2) + 7;
-               switch (QO % 4) {
-                 case 0:
-                   QO++;
-                   break;
-                 case 2:
-                   QO--
-               }
- ... (203 more removed lines; see GitHub link above)
+     function xD(DD) {
+       const JD = Math.abs(DD),
+         FD = DD < 0 ? "-" : "";
+       for (const {
+           threshold: kD,
+           suffix: sD
```

#### 19. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L9824-L9825` → after: `L639-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L639-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/260.js#L639-L676) · [Before (L9824-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/260.js#L9824-L9825)

```diff
-       }]).default
-     }, OO.exports = yO()
+         of UD)
+         if (JD >= kD) {
+           const DD = JD / kD;
+           if (DD >= 1e3) return `${FD}${JD.toExponential(2).replace("e+","e")}`;
+           let UD;
+           return UD = DD >= 100 ? Math.floor(DD).toString() : DD >= 10 ? DD.toFixed(1).replace(/\.0$/, "") : DD.toFixed(2).replace(/\.?0+$/, ""), `${FD}${UD}${sD}`
+         } return `${FD}${JD}`
+     }
+   },
+   21738: DD => {
+     DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
+   },
+   23800: DD => {
+     DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kc8rRFEUxz9miMYIsbCweGlYDflREymLmRgKizHKYPPmmTejZsbrvZFkq2wVJTZ+LfgL2CprpYiUbFkTG/ScZ6Zmkjm3c8/nfu89p3vPBVc0rWWsym7IZHNmJBxUZmKzSvUzNbTSyCAeVbOMiamRKGXt444K … [truncated]
+   },
+   26199: DD => {
+ ... (22 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/261.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/261.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9)

#### 1. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4` → after: `L4-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/261.js#L4-L167) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/261.js#L4)

```diff
-   37590: (OO, yO, EO) => {
+   41927: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => cD
+     });
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(5432),
+       dD = FD(22),
+       uD = FD(3170),
+       pD = FD(5205),
+       zD = FD(2767),
+       jD = FD(18),
+       tD = FD(2677),
+       eD = FD(41935),
+       yD = FD(3945),
+ ... (148 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L6-L40` → after: `L169-L7367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L169-L7367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/261.js#L169-L7367) · [Before (L6-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/261.js#L6-L40)

```diff
-       PRESET_SOURCES: () => kO
-     });
-     const kO = {
-       low: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
-         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
-       },
-       high: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
-         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
-         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
- ... (19 more removed lines; see GitHub link above)
+       CodeEditor: () => ks
+     });
+     var kD = FD(66),
+       sD = FD(22),
+       UD = FD(1855),
+       xD = FD(414),
+       dD = FD(2711),
+       uD = FD(42261),
+       pD = FD(2772),
+       zD = FD(3368),
+       jD = FD(1393),
+       tD = FD(1530),
+       eD = FD(6738),
+       yD = FD(4150),
+       hD = FD(1862),
+       rD = FD(105),
+ ... (7183 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/262.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/262.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e)

#### 1. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/262.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/262.js#L4)

```diff
-   37597: (OO, yO, EO) => {
+   38010: (DD, JD, FD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/262.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/262.js#L6-L7)

```diff
-       harnessPackFiles: () => nO,
-       harnessPresetPack: () => dO
+       getLatestPublishedUpdateLog: () => dD,
+       updateLogsData: () => xD
```

#### 3. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L9-L52` → after: `L9-L2891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L9-L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/262.js#L9-L2891) · [Before (L9-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/262.js#L9-L52)

```diff
-     const kO = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
-     async function LO(OO) {
-       return [{
-         path: "pack.wgsl",
-         source: (await OO).default
-       }]
-     }
-     const zO = {
-       water: () => LO(Promise.resolve().then((function() {
-         var OO = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
-         throw OO.code = "MODULE_NOT_FOUND", OO
-       }))),
-       sway: () => LO(Promise.resolve().then((function() {
-         var OO = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
-         throw OO.code = "MODULE_NOT_FOUND", OO
-       }))),
- ... (28 more removed lines; see GitHub link above)
+     var kD = FD(193),
+       sD = FD(414);
+     const UD = "\xa0\xa0\xa0\xa0",
+       xD = [{
+         author: ["Xander", "pegasys"],
+         date: new Date("2026-12-11T15:00:00Z"),
+         title: "Snowball Forts \u2744\ufe0f",
+         description: "Team Ice vs Team Snow! Freeze the other team with snowballs to push the line, build ice and snow walls and thaw your friends.\n\n\ud83c\udf81 Win 10 rounds before 4pm (UK time) on 26 December to earn the Christmas Trousers + Shoes\n\ud83c\udf84 They go with  … [truncated]
+         image: "snowball_forts_jolly_jim.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "snowballForts"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Play now",
+ ... (2867 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L55-L67` → after: `L2894-L2897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR2894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L2894-L2897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/262.js#L2894-L2897) · [Before (L55-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/262.js#L55-L67)

```diff
-       return "swizzle" === OO ? Promise.resolve([{
-         path: "surface.wgsl",
-         source: kO
-       }]) : zO[OO]()
-     }
-     async function dO() {
-       const [{
-         checkShaderPackPreset: OO
-       }, {
-         loadShaderPackPreset: yO,
-         toStoredPreset: kO
-       }] = await Promise.all([EO.e(263).then((() => EO(37603))), EO.e(175).then((() => EO(9195)))]);
-       return OO(new URLSearchParams(location.search)), kO(await yO("low"), null, "low")
+       const JD = Date.now();
+       let FD = null;
+       for (const kD of xD) kD.date.getTime() > JD || DD && !DD(kD) || (!FD || kD.date.getTime() > FD.date.getTime()) && (FD = kD);
+       return FD
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/263.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/263.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2)

#### 1. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/263.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/263.js#L2)

```diff
- export const ids = [263];
+ export const ids = [263, 264];
```

#### 2. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/263.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/263.js#L4)

```diff
-   37603: (OO, yO, EO) => {
+   38012: (DD, JD, FD) => {
```

#### 3. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/263.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/263.js#L6-L10)

```diff
-       RENDERER_STORAGE_KEY: () => BO,
-       checkShaderPackPreset: () => gO,
-       parseHarnessParams: () => QO,
-       parseShaderPack: () => bO,
-       sceneWithWorldParams: () => RO
+       logProfilePictureLayerFailure: () => UD
```

#### 4. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L12-L24` → after: `L8-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/263.js#L8-L27) · [Before (L12-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/263.js#L12-L24)

```diff
-     const kO = 72e4,
-       LO = {
-         dawn: 675,
-         sunrise: 697.5,
-         day: 0,
-         midday: 195,
-         afternoon: 195,
-         evening: 390,
-         sunset: 412.5,
-         dusk: 390,
-         night: 435,
-         midnight: 555
-       };
+     var kD = FD(1585),
+       sD = FD(38014);
+ 
+     function UD(DD, JD, FD, UD) {
+       (0, kD.logClientLineFromEveryPage)("profile picture layer failed to load", {
+         site: "profilePicture",
+         layer: DD,
+         src: JD,
+         outcome: FD,
+         failures: String(UD),
+         ...(0, sD.deviceLogFields)()
+       })
+     }
+   },
+   38014: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L27-L33` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/263.js#L30) · [Before (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/263.js#L27-L33)

```diff
-       if (null === OO) return null;
-       const yO = OO.trim().toLowerCase();
-       if (Object.hasOwn(LO, yO)) return LO[yO];
-       const EO = Number(yO);
-       if ("" === yO || !Number.isFinite(EO)) throw new Error(`Expected skyTime= as seconds from the start of day or one of ${Object.keys(LO).join(", ")}, got "${OO}"`);
-       const zO = kO / 1e3;
-       return (EO % zO + zO) % zO
+       return "number" === typeof DD && Number.isFinite(DD) && DD > 0 ? String(DD) : "unknown"
```

#### 6. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L36-L92` → after: `L33-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L33-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/263.js#L33-L38) · [Before (L36-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/263.js#L36-L92)

```diff
-     function nO(OO) {
-       const yO = OO.get("skyTimePerFrame");
-       if (null === yO) return null;
-       const EO = Number(yO);
-       if ("" === yO || !Number.isFinite(EO) || EO <= 0) throw new Error(`Expected skyTimePerFrame= in seconds, above 0, got "${yO}"`);
-       if (!OO.has("skyTime")) throw new Error("skyTimePerFrame= needs skyTime=, the time it starts from");
-       if (OO.has("sunDegreesPerFrame")) throw new Error("skyTimePerFrame= and sunDegreesPerFrame= both move the sky: use one");
-       return EO
-     }
-     var dO = EO(5346);
-     const BO = "bloxdRenderer";
- 
-     function HO(OO) {
-       return "babylon" !== OO
-     }
- 
- ... (41 more removed lines; see GitHub link above)
+     function xD() {
+       var DD;
+       return {
+         gpu: null !== (DD = (0, sD.v)()) && void 0 !== DD ? DD : "unknown",
+         deviceMemory: UD((0, kD.w)()),
+         cores: UD(navigator.hardwareConcurrency)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/264.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/264.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6)

#### 1. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/264.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/264.js#L2)

```diff
- export const ids = [264, 265];
+ export const ids = [264];
```

#### 2. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/264.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/264.js#L4)

```diff
-   37616: (OO, yO, EO) => {
+   38014: (DD, JD, FD) => {
```

#### 3. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/264.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/264.js#L6-L7)

```diff
-       reportJsMainStall: () => dO,
-       resetJsMainStallReport: () => BO
+       deviceLogFields: () => xD
```

#### 4. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L9-L12` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/264.js#L8-L9) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/264.js#L9-L12)

```diff
-     var kO = EO(37625),
-       LO = EO(2195),
-       zO = EO(37630);
-     let nO = !1;
+     var kD = FD(3132),
+       sD = FD(905);
```

#### 5. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L14-L15` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/264.js#L11-L12) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/264.js#L14-L15)

```diff
-     function dO(OO, yO, EO, dO) {
-       nO || (nO = !0, (0, LO.reportClientError)("wasm_load", (0, zO.c)(OO, yO, EO, dO, (0, zO.f)()), "JS-mainStall", !0, kO.CAPPED_COUNTS_VISIT_CAP))
+     function UD(DD) {
+       return "number" === typeof DD && Number.isFinite(DD) && DD > 0 ? String(DD) : "unknown"
```

#### 6. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19` → after: `L16-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L16-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/264.js#L16-L21) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/264.js#L19)

```diff
-       nO = !1
+       var DD;
+       return {
+         gpu: null !== (DD = (0, sD.v)()) && void 0 !== DD ? DD : "unknown",
+         deviceMemory: UD((0, kD.w)()),
+         cores: UD(navigator.hardwareConcurrency)
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/265.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/265.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89)

#### 1. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/265.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/265.js#L2)

```diff
- export const ids = [265];
+ export const ids = [264, 265];
```

#### 2. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/265.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/265.js#L4)

```diff
-   37625: (OO, yO, EO) => {
+   55388: (DD, JD, FD) => {
```

#### 3. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/265.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/265.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => zO,
-       reportCappedWasmFailure: () => BO,
-       reportUncappedWasmFailure: () => dO,
-       reportWasmCrash: () => LO,
-       reportWasmFailure: () => nO
+       CharacterPreview: () => qD
```

#### 4. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L12` → after: `L8-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L8-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/265.js#L8-L335) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/265.js#L12)

```diff
-     var kO = EO(2195);
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(66),
+       xD = FD(5516),
+       dD = FD(757),
+       uD = FD(4429),
+       pD = FD(4706),
+       zD = FD(38865),
+       jD = FD(5465),
+       tD = FD(4575),
+       eD = FD(1585),
+       yD = FD(4701),
+       hD = FD(4708),
+       rD = FD(38014),
+       GD = FD(1349);
+ 
+ ... (312 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L15-L35` → after: `L338-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L338-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/265.js#L338-L545) · [Before (L15-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/265.js#L15-L35)

```diff
-       (0, kO.reportClientError)("wasm_load", OO.message, OO.code)
-     }
-     const zO = kO.MAX_ERRORS_PER_VISIT - 4;
- 
-     function nO(OO, yO, EO, LO) {
-       (0, kO.reportClientError)(OO, yO, EO, !1, kO.MAX_ERRORS_PER_VISIT, {
-         context: LO
-       })
-     }
- 
-     function dO(OO, yO, EO, LO) {
-       (0, kO.reportClientError)(OO, yO, EO, !1, 1 / 0, {
-         context: LO
-       })
-     }
- 
- ... (5 more removed lines; see GitHub link above)
+       return "number" === typeof DD && Number.isFinite(DD) && DD > 0 ? String(DD) : "unknown"
+     }
+ 
+     function xD() {
+       var DD;
+       return {
+         gpu: null !== (DD = (0, sD.v)()) && void 0 !== DD ? DD : "unknown",
+         deviceMemory: UD((0, kD.w)()),
+         cores: UD(navigator.hardwareConcurrency)
+       }
+     }
+   },
+   38869: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => UD,
+       i: () => pD
+ ... (192 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/266.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/266.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e)

#### 1. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L2)

```diff
- export const ids = [266, 279];
+ export const ids = [266];
```

#### 2. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4-L171` → after: `L4-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L4-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L4-L567) · [Before (L4-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L4-L171)

```diff
-   38262: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => QO
-     });
-     var kO = EO(892),
-       LO = EO(2096),
-       zO = EO(2531),
-       nO = EO(1358),
-       dO = EO(4572),
-       BO = EO(1265);
- 
-     function HO() {
-       return (0, dO.c)(kO.L, null !== LO.appBridge.appHello && null === (0, zO.appHelloStore)())
-     }
- 
-     function QO() {
- ... (152 more removed lines; see GitHub link above)
+   38020: function(module, __unused_webpack_exports, __webpack_require__) {
+     var n;
+     this || self, n = function() {
+       return function() {
+         var __webpack_modules__ = {
+             4264: function(DD, JD, FD) {
+               DD.exports = FD(7588)
+             },
+             5036: function(DD, JD, FD) {
+               FD(1719), FD(5677), FD(6394), FD(5334), FD(6969), FD(2021), FD(8328), FD(2129);
+               var kD = FD(1287);
+               DD.exports = kD.Promise
+             },
+             2582: function(DD, JD, FD) {
+               FD(1646), FD(6394), FD(2004), FD(462), FD(8407), FD(2429), FD(1172), FD(8288), FD(1274), FD(8201), FD(6626), FD(3211), FD(9952), FD(15), FD(9831), FD(7521), FD(2972), FD(6956), FD(5222), FD(2257);
+               var kD = FD(1287);
+ ... (548 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L173-L258` → after: `L569-L9284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L569-L9284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L569-L9284) · [Before (L173-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L173-L258)

```diff
-             })]
-           })]
-         }), "ready" === EO.kind && (0, bO.jsx)(VO.j, {
-           className: "DailyDropTileOpen",
-           onClick: zO,
-           loading: LO,
-           children: dO("dailyDrop:open")
-         }), "waiting" === EO.kind && (0, bO.jsx)("div", {
-           className: "DailyDropTileWait SmallTextBold",
-           children: dO("dailyDrop:nextIn", {
-             count: EO.hours
-           })
-         })]
-       })
-     }
-     var UO = EO(3080),
- ... (70 more removed lines; see GitHub link above)
+             },
+             2938: function(DD, JD, FD) {
+               var kD = FD(7386),
+                 sD = FD(8257),
+                 UD = FD(8987),
+                 xD = kD(kD.bind);
+               DD.exports = function(DD, JD) {
+                 return sD(DD), void 0 === JD ? DD : UD ? xD(DD, JD) : function() {
+                   return DD.apply(JD, arguments)
+                 }
+               }
+             },
+             8987: function(DD, JD, FD) {
+               var kD = FD(6544);
+               DD.exports = !kD((function() {
+                 var DD = function() {}.bind();
+ ... (8700 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L260-L332` → after: `L9286-L9449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR9286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L9286-L9449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L9286-L9449) · [Before (L260-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L260-L332)

```diff
-           document.addEventListener("visibilitychange", yO)
-         })) : Promise.resolve());
-         const EO = Math.min(yO(), iO);
-         if (EO <= 0) return null;
-         const kO = await OO.captureFrame(EO);
-         if (null !== kO || !qO()) return null !== kO && TO(kO) ? (uO(kO), null) : kO
-       }
-     }
-     async function NO(OO, yO) {
-       const EO = performance.now();
-       let kO = 0,
-         LO = qO() ? EO : null;
-       const zO = () => {
-           qO() ? LO ??= performance.now() : null !== LO && (kO += performance.now() - LO, LO = null)
-         },
-         nO = () => {
- ... (57 more removed lines; see GitHub link above)
+           var Pk = function() {
+               function DD(DD, JD) {
+                 var FD = this;
+                 this.XMLReq = void 0, this.item = void 0, this.onUpdateCallback = void 0, this.XMLReq = DD, this.XMLReq.onreadystatechange = function() {
+                   FD.onReadyStateChange()
+                 }, this.XMLReq.onabort = function() {
+                   FD.onAbort()
+                 }, this.XMLReq.ontimeout = function() {
+                   FD.onTimeout()
+                 }, this.item = new gk, this.item.requestType = "xhr", this.onUpdateCallback = JD
+               }
+               var FD = DD.prototype;
+               return FD.get = function(DD, JD) {
+                 switch (JD) {
+                   case "_noVConsole":
+                     return this.item.noVConsole;
+ ... (148 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L334-L427` → after: `L9451-L9610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR9451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L9451-L9610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L9451-L9610) · [Before (L334-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L334-L427)

```diff
-           }()) {
-           if (!kO()) break;
-           OO.turnCamera(mO(zO));
-           const EO = 0 === zO ? await NO(yO, kO) : await xO(yO);
-           if (!kO()) {
-             null !== EO && uO(EO);
-             break
-           }
-           if (null !== EO) UO.current[zO] = EO, LO++, 0 === zO && gO("stills");
-           else if (0 === zO) break
-         }
-         LO > 0 && console.info(`Lucky Skin Block's Before: ${LO} stills in ${Math.round(performance.now()-EO)} ms`)
-       }
- 
-       function oO(OO) {
-         var yO, EO;
- ... (78 more removed lines; see GitHub link above)
+           }
+           lk.origXMLHttpRequest = XMLHttpRequest;
+           var Xk = function() {
+               function DD(DD, JD, FD) {
+                 this.resp = void 0, this.item = void 0, this.onUpdateCallback = void 0, this.resp = DD, this.item = JD, this.onUpdateCallback = FD, this.mockReader()
+               }
+               var FD = DD.prototype;
+               return FD.set = function(DD, JD, FD) {
+                 return Reflect.set(DD, JD, FD)
+               }, FD.get = function(DD, JD) {
+                 var FD = this,
+                   kD = Reflect.get(DD, JD);
+                 switch (JD) {
+                   case "arrayBuffer":
+                   case "blob":
+                   case "formData":
+ ... (144 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L429-L438` → after: `L9612-L10020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR9612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L9612-L10020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L9612-L10020) · [Before (L429-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L429-L438)

```diff
-                         if (VO.current !== OO) return;
-                         UO.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, zO.o)("daily_drop.before_head", "no_front_still"), gO("head")), null === cO.current && (KO.current = sO(KO.current, UO.current)), … [truncated]
-                         const kO = new Promise((OO => {
-                           setTimeout(OO, XO)
-                         }));
-                         await Promise.race([OO.ensureReadyForCapture(EO), kO]).catch((OO => {
-                           console.error("Failed to draw the Lucky Skin Block's piece on the character preview", OO)
-                         })), VO.current === OO && DO(!0)
-                       }()
-                     }))
+                       }
+                       throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+                     }(xD.searchParams); !(dD = uD()).done;) {
+                     var pD = dD.value,
+                       zD = pD[0],
+                       jD = pD[1];
+                     UD.getData[zD] = jD
+                   }
+                 }
+                 UD.postData = Rk(sD), UD.startTime || (UD.startTime = Date.now()), this.onUpdateCallback(UD);
+                 var tD = DD.apply(JD, FD);
+                 return tD ? (UD.endTime = Date.now(), UD.costTime = UD.endTime - (UD.startTime || UD.endTime), UD.status = 0, UD.statusText = "Sent", UD.readyState = 4) : (UD.status = 500, UD.statusText = "Unknown"), this.onUpdateCallback(UD), tD
+               }, DD
+             }(),
+             ks = function() {
+               function DD() {}
+ ... (393 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L440-L597` → after: `L10022-L10153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10022-L10153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L10022-L10153) · [Before (L440-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L440-L597)

```diff
-                 })
-               })
-             }), !wO && (0, bO.jsx)(IO.d, {}), (0, bO.jsx)("div", {
-               className: "DailyDropRevealTurn",
-               ...lO
-             })]
-           }), (0, bO.jsx)("span", {
-             className: "DailyDropRevealFigureLabel SmallTextBold",
-             children: HO("dailyDrop:after")
-           })]
-         })]
-       })
-     }
-     var PO = EO(37868),
-       rO = EO(2930);
-     const WO = {
- ... (142 more removed lines; see GitHub link above)
+                   for (; sD < jD.length; sD += 1) jD[sD].d(1);
+                   jD.length = zD.length
+                 }
+               },
+               i: function(DD) {
+                 pD || ((0, xD.Ui)(dD.$$.fragment, DD), pD = !0)
+               },
+               o: function(DD) {
+                 (0, xD.etI)(dD.$$.fragment, DD), pD = !1
+               },
+               d: function(DD) {
+                 DD && (0, xD.ogt)(JD), (0, xD.vpE)(dD), (0, xD.RMB)(jD, DD)
+               }
+             }
+           }
+ 
+ ... (116 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L599-L700` → after: `L10155-L10187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10155-L10187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L10155-L10187) · [Before (L599-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L599-L700)

```diff
-                     await uO()
-                   }()
-                 },
-                 children: LO("dailyDrop:equip")
-               })]
-             }), mO && (0, bO.jsx)("div", {
-               className: "DailyDropRevealError SmallTextBold",
-               children: LO("dailyDrop:equipFailed")
-             }), !(0, FO.h)(TO) && (0, bO.jsxs)(GO.e, {
-               disabled: JO,
-               onClick: () => {
-                 (0, zO.o)("daily_drop.customise", yO), (0, RO.h)(vO.nk), EO()
-               },
-               children: [LO("dailyDrop:customise"), " ", (0, bO.jsx)(ZO.c, {
-                 name: "arrow-right",
-                 className: "DailyDropRevealCustomiseArrow"
- ... (86 more removed lines; see GitHub link above)
+                   }, function(DD) {
+                     return DD.item ? 1024 : 0
+                   }],
+                   empty: [Ls],
+                   header: [Bs]
+                 },
+                 $$scope: {
+                   ctx: DD
+                 }
+               }
+             }), {
+               c: function() {
+                 JD = (0, xD.bGB)("div"), FD = (0, xD.bGB)("div"), (0, xD.YCL)(kD.$$.fragment), (0, xD.Ljt)(FD, "class", "vc-plugin-content"), (0, xD.Ljt)(JD, "class", "vc-table")
+               },
+               m: function(DD, UD) {
+                 (0, xD.$Tr)(DD, JD, UD), (0, xD.R3I)(JD, FD), (0, xD.yef)(kD, FD, null), sD = !0
+ ... (17 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L703-L901` → after: `L10190-L10238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10190-L10238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L10190-L10238) · [Before (L703-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L703-L901)

```diff
-           },
-           closeReveal: KO
-         }
-       }(OO, yO);
-       return {
-         shown: (0, zO.m)(LO.view) || null !== LO.reveal,
-         tile: LO.state && LO.view && (0, bO.jsx)(DO, {
-           state: LO.state,
-           view: LO.view,
-           claiming: LO.claiming,
-           onOpen: LO.open
-         }),
-         claimFailed: LO.claimFailed && (0, bO.jsx)("div", {
-           className: "StoreNotice StoreNoticeError",
-           children: EO("dailyDrop:claimFailed")
-         }),
- ... (183 more removed lines; see GitHub link above)
+           }
+ 
+           function Ks(DD, FD, kD) {
+             var sD;
+             (0, xD.FIv)(DD, ss, (function(DD) {
+               return kD(6, sD = DD)
+             }));
+             var UD = 0,
+               uD = function(DD) {
+                 kD(0, UD = Object.keys(DD).length)
+               },
+               pD = ss.subscribe(uD);
+             uD(sD);
+             var zD = [],
+               jD = function(DD) {
+                 (0, xD.fxP)(ss, sD[DD].actived = !sD[DD].actived, sD)
+ ... (33 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L903-L905` → after: `L10240-L10386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10240-L10386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L10240-L10386) · [Before (L903-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L903-L905)

```diff
-                 return {
-                   files: kO,
-                   refusal: LO
+               }]), FD
+             }(xD.f_C),
+             Ys = Es,
+             Ms = function(DD) {
+               function JD() {
+                 for (var JD, FD = arguments.length, kD = new Array(FD), sD = 0; sD < FD; sD++) kD[sD] = arguments[sD];
+                 return (JD = DD.call.apply(DD, [this].concat(kD)) || this).model = Us.getSingleton(Us, "VConsoleNetworkModel"), JD
+               }(0, UD.Z)(JD, DD);
+               var FD = JD.prototype;
+               return FD.add = function(DD) {
+                 var JD = new vk(new gk);
+                 for (var FD in DD) JD[FD] = DD[FD];
+                 return JD.startTime = JD.startTime || Date.now(), JD.requestType = JD.requestType || "custom", this.model.updateRequest(JD.id, JD), JD
+               }, FD.update = function(DD, JD) {
+                 this.model.updateRequest(DD, JD)
+               }, FD.clear = function() {
+ ... (131 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L907-L908` → after: `L10388-L10391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10388-L10391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L10388-L10391) · [Before (L907-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L907-L908)

```diff
-               }(yO, zO, LO);
-               RO(nO.refusal), EO(nO.files)
+               },
+               d: function(DD) {
+                 DD && (0, xD.ogt)(JD), (0, xD.RMB)(kD, DD)
+               }
```

#### 12. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L910-L1362` → after: `L10393-L10409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10393-L10409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L10393-L10409) · [Before (L910-L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L910-L1362)

```diff
-           }), (0, hO.jsx)(HO.d, {
-             className: "PlayerFeedbackAttachButton",
-             disabled: tO || yO.length >= LO.maxFiles,
-             padMouseOnly: !0,
-             onClick: () => {
-               (0, zO.f)(DO.current)
-             },
-             children: gO("feedback:attach")
-           })]
-         }), yO.length > 0 && (0, hO.jsx)("ul", {
-           className: "PlayerFeedbackFiles",
-           "data-replay-redact": !0,
-           children: yO.map(((OO, kO) => {
-             return (0, hO.jsxs)(BO.b, {
-               level: 2,
-               surface: "card",
- ... (437 more removed lines; see GitHub link above)
+           }
+ 
+           function JU(DD) {
+             var JD, FD = DD[11].name + "";
+             return {
+               c: function() {
+                 JD = (0, xD.fLW)(FD)
+               },
+               m: function(DD, FD) {
+                 (0, xD.$Tr)(DD, JD, FD)
+               },
+               p: function(DD, kD) {
+                 1 & kD && FD !== (FD = DD[11].name + "") && (0, xD.rTO)(JD, FD)
+               },
+               d: function(DD) {
+                 DD && (0, xD.ogt)(JD)
+ ... (1 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1364-L1528` → after: `L10411-L10415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10411-L10415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L10411-L10415) · [Before (L1364-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L1364-L1528)

```diff
-           })]
-         }, OO.pack.packageId))), QO && (0, gO.jsx)("div", {
-           className: "NewPlayerDealUnder",
-           children: (0, gO.jsx)(dO.b, {
-             level: 2,
-             as: "span",
-             className: "NewPlayerDealLimit",
-             children: VO("newPlayerDeal:limit")
-           })
-         })]
-       })
-     }
-   },
-   38273: (OO, yO, EO) => {
-     EO.d(yO, {
-       b: () => VO
- ... (149 more removed lines; see GitHub link above)
+           }
+ 
+           function FU(DD) {
+             var JD, FD, kD, sD, UD, dD = DD[11].name + "",
+               uD = DD[11].value + "";
```

#### 14. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1530-L1534` → after: `L10417-L10428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10417-L10428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L10417-L10428) · [Before (L1530-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L1530-L1534)

```diff
-               sku: OO.pack.packageId,
-               tier: OO.tier,
-               amount: OO.pack.gems,
-               bonusPercent: 0,
-               package: OO.package
+               c: function() {
+                 JD = (0, xD.fLW)(dD), FD = (0, xD.fLW)('="'), kD = (0, xD.bGB)("i"), sD = (0, xD.fLW)(uD), UD = (0, xD.fLW)('"'), (0, xD.Ljt)(kD, "class", "vcelm-v")
+               },
+               m: function(DD, dD) {
+                 (0, xD.$Tr)(DD, JD, dD), (0, xD.$Tr)(DD, FD, dD), (0, xD.$Tr)(DD, kD, dD), (0, xD.R3I)(kD, sD), (0, xD.$Tr)(DD, UD, dD)
+               },
+               p: function(DD, FD) {
+                 1 & FD && dD !== (dD = DD[11].name + "") && (0, xD.rTO)(JD, dD), 1 & FD && uD !== (uD = DD[11].value + "") && (0, xD.rTO)(sD, uD)
+               },
+               d: function(DD) {
+                 DD && (0, xD.ogt)(JD), DD && (0, xD.ogt)(FD), DD && (0, xD.ogt)(kD), DD && (0, xD.ogt)(UD)
+               }
```

#### 15. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L1536-L2036` → after: `L10430-L10436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10430-L10436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L10430-L10436) · [Before (L1536-L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L1536-L2036)

```diff
-           }(zO), null, "newPlayerDeal", {
-             followPending: !1
-           }).then((OO => {
-             ! function(OO, yO, EO) {
-               const LO = (0, DO.c)(yO);
-               switch (OO.kind) {
-                 case "completed":
-                   FO(LO, EO);
-                   break;
-                 case "pending":
-                 case "blocked":
-                   cO.followForPage(OO.intentId, (() => {
-                     wO.premiumCurrencyWalletStore.refresh(), FO(LO, EO)
-                   }));
-                   break;
-                 case "unknownPackage":
- ... (485 more removed lines; see GitHub link above)
+           }
+ 
+           function kU(DD) {
+             var JD, FD;
+ 
+             function kD(DD, JD) {
+               return "" !== DD[11].value ? FU : JU
```

#### 16. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2038-L2471` → after: `L10438-L10452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10438-L10452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L10438-L10452) · [Before (L2038-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L2038-L2471)

```diff
-           })
-         } return (0, GO.jsx)(GO.Fragment, {
-         children: HO.map((OO => {
-           let {
-             key: yO,
-             name: EO,
-             previewUrl: kO,
-             icon: zO,
-             prize: nO
-           } = OO;
-           return (0, GO.jsxs)("button", {
-             type: "button",
-             className: BO()("SeasonGiftingRowPrize", {
-               SeasonGiftingRowCrown: "crown" === zO
-             }),
-             title: EO,
- ... (418 more removed lines; see GitHub link above)
+             var sD = kD(DD),
+               UD = sD(DD);
+             return {
+               c: function() {
+                 JD = (0, xD.fLW)("\xa0\n            "), UD.c(), FD = (0, xD.cSb)()
+               },
+               m: function(DD, kD) {
+                 (0, xD.$Tr)(DD, JD, kD), UD.m(DD, kD), (0, xD.$Tr)(DD, FD, kD)
+               },
+               p: function(DD, JD) {
+                 sD === (sD = kD(DD)) && UD ? UD.p(DD, JD) : (UD.d(1), (UD = sD(DD)) && (UD.c(), UD.m(FD.parentNode, FD)))
+               },
+               d: function(DD) {
+                 DD && (0, xD.ogt)(JD), UD.d(DD), DD && (0, xD.ogt)(FD)
+               }
```

#### 17. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2473-L3554` → after: `L10454-L10456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10454-L10456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L10454-L10456) · [Before (L2473-L3554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L2473-L3554)

```diff
-           }, EO)
-         }))
-       })
-     }
-   },
-   37897: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => tO
-     });
-     var kO = EO(58),
-       LO = EO(21),
-       zO = EO(92),
-       nO = EO(6444),
-       dO = EO(1358),
-       BO = EO(37905),
-       HO = EO(1768),
- ... (1066 more removed lines; see GitHub link above)
+           }
+ 
+           function sU(DD) {
```

#### 18. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3556-L3618` → after: `L10458-L10507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10458-L10507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L10458-L10507) · [Before (L3556-L3618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L3556-L3618)

```diff
-             if (!OO || nO.has(OO) || zO.has(OO)) return;
-             nO.add(OO);
-             const LO = null !== (EO = kO[OO]) && void 0 !== EO ? EO : OO;
-             dO.push({
-               name: OO,
-               label: LO,
-               lowerLabel: LO.toLowerCase(),
-               lowerName: OO.toLowerCase(),
-               category: yO
-             })
-           };
-         for (const QO of (0, ny.creativeItemIds)()) {
-           var HO;
-           (0, ny.itemIsDisabled)(QO, !0, !0, !1) || (0, ny.showOnlyInCreativeSearch)(QO) || BO((0, Hy.d)(QO), null !== (HO = (0, ny.creativeCategoryOf)(QO)) && void 0 !== HO ? HO : "other")
-         }
-         for (const QO of yO) BO(QO, "other");
- ... (47 more removed lines; see GitHub link above)
+             return {
+               c: function() {
+                 JD = (0, xD.fLW)("/")
+               },
+               m: function(DD, FD) {
+                 (0, xD.$Tr)(DD, JD, FD)
+               },
+               d: function(DD) {
+                 DD && (0, xD.ogt)(JD)
+               }
+             }
+           }
+ 
+           function UU(DD) {
+             var JD, FD, kD, sD, UD = [dU, xU],
+               dD = [];
+ ... (34 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3621-L3971` → after: `L10545-L10573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10545-L10573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L10545-L10573) · [Before (L3621-L3971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L3621-L3971)

```diff
-           }, yO.searchBoxKey)
-         }), EO]
-       })
-     }
- 
-     function my(OO) {
-       let {
-         browser: yO,
-         recentLabel: EO,
-         children: kO
-       } = OO;
-       const {
-         t: LO
-       } = (0, TO.B)();
-       return (0, fO.jsxs)("div", {
-         className: "SmpViewBar",
- ... (335 more removed lines; see GitHub link above)
+           }
+ 
+           function dU(DD) {
+             var JD;
+             return {
+               c: function() {
+                 JD = (0, xD.fLW)("...")
+               },
+               m: function(DD, FD) {
+                 (0, xD.$Tr)(DD, JD, FD)
+               },
+               p: xD.ZTd,
+               i: xD.ZTd,
+               o: xD.ZTd,
+               d: function(DD) {
+                 DD && (0, xD.ogt)(JD)
+ ... (13 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3973-L3991` → after: `L10575-L10590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10575-L10590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L10575-L10590) · [Before (L3973-L3991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L3973-L3991)

```diff
-               children: (0, fO.jsx)(AO, {
-                 item: yO,
-                 amount: EO
-               })
-             }, yO)
-           })) : (0, fO.jsx)("span", {
-             className: "SmpMuted",
-             children: gO("smpShop:nothingToList")
-           })
-         }), ("list" === DO || !UO) && (0, fO.jsxs)("div", {
-           className: "SmpItemSearch",
-           children: [(0, fO.jsx)(iO.d, {
-             className: "SmpSearchInput",
-             placeholderText: gO("list" === DO ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
-             defaultValue: vO,
-             onValueChange: JO,
- ... (3 more removed lines; see GitHub link above)
+               m: function(DD, sD) {
+                 (0, xD.yef)(JD, DD, sD), (0, xD.$Tr)(DD, FD, sD), kD = !0
+               },
+               p: function(DD, FD) {
+                 var kD = {};
+                 1 & FD && (kD.node = DD[8]), JD.$set(kD)
+               },
+               i: function(DD) {
+                 kD || ((0, xD.Ui)(JD.$$.fragment, DD), kD = !0)
+               },
+               o: function(DD) {
+                 (0, xD.etI)(JD.$$.fragment, DD), kD = !1
+               },
+               d: function(DD) {
+                 (0, xD.vpE)(JD, DD), DD && (0, xD.ogt)(FD)
+               }
```

#### 21. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L3993-L4131` → after: `L10592-L10607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10592-L10607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L10592-L10607) · [Before (L3993-L4131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L3993-L4131)

```diff
-           }, pO), Qy.length > 0 && (0, fO.jsx)("div", {
-             className: "SmpPicker",
-             children: Qy.map((OO => {
-               let {
-                 name: yO
-               } = OO;
-               return (0, fO.jsx)("button", {
-                 type: "button",
-                 title: yO,
-                 className: zO()("SmpPickerSlot", {
-                   SmpPickerSlotOn: yO === UO
-                 }),
-                 onClick: () => {
-                   WO(yO)
-                 },
-                 children: (0, fO.jsx)(AO, {
- ... (123 more removed lines; see GitHub link above)
+           }
+ 
+           function pU(DD) {
+             var JD, FD, kD, sD, UD = DD[0].nodeName + "";
+             return {
+               c: function() {
+                 JD = (0, xD.bGB)("span"), FD = (0, xD.fLW)("</"), kD = (0, xD.fLW)(UD), sD = (0, xD.fLW)(">"), (0, xD.Ljt)(JD, "class", "vcelm-node")
+               },
+               m: function(DD, UD) {
+                 (0, xD.$Tr)(DD, JD, UD), (0, xD.R3I)(JD, FD), (0, xD.R3I)(JD, kD), (0, xD.R3I)(JD, sD)
+               },
+               p: function(DD, JD) {
+                 1 & JD && UD !== (UD = DD[0].nodeName + "") && (0, xD.rTO)(kD, UD)
+               },
+               d: function(DD) {
+                 DD && (0, xD.ogt)(JD)
```

#### 22. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4166-L4232` → after: `L10610-L10616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10610-L10616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L10610-L10616) · [Before (L4166-L4232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L4166-L4232)

```diff
-           }), nO.length > 0 && (0, fO.jsx)(Yy, {
-             entries: nO
-           })]
-         }),
-         listControls: (0, fO.jsx)(Ty, {
-           view: bO,
-           onChange: DO
-         }),
-         summary: VO && (BO.length > 0 ? yO(1 === BO.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
-           count: BO.length,
-           price: CO(oy(BO, "min"))
-         }) : yO("smpShop:noOneSelling", {
-           item: Ry(QO.names, VO)
-         })),
-         list: tO ? (0, fO.jsx)(MO, {
-           grid: UO
- ... (51 more removed lines; see GitHub link above)
+           }
+ 
+           function zU(DD) {
+             var JD, FD, kD = DD[1](DD[0].textContent) + "";
+             return {
+               c: function() {
+                 JD = (0, xD.bGB)("span"), FD = (0, xD.fLW)(kD), (0, xD.Ljt)(JD, "class", "vcelm-t vcelm-noc")
```

#### 23. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4234-L4333` → after: `L10618-L10626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10618-L10626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L10618-L10626) · [Before (L4234-L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L4234-L4333)

```diff
-               max: 9999999,
-               step: zy,
-               label: EO("smpShop:pricePerItem")
-             }), (0, fO.jsxs)(dO.o, {
-               loading: kO.isPending(HO),
-               onClick: () => {
-                 kO.act(HO, String(VO))
-               },
-               children: [EO("smpShop:list"), " ", (0, fO.jsx)(SO, {
-                 amount: VO
-               })]
-             })]
-           }, HO)
-         }))
-       })
-     }
- ... (84 more removed lines; see GitHub link above)
+               m: function(DD, kD) {
+                 (0, xD.$Tr)(DD, JD, kD), (0, xD.R3I)(JD, FD)
+               },
+               p: function(DD, JD) {
+                 1 & JD && kD !== (kD = DD[1](DD[0].textContent) + "") && (0, xD.rTO)(FD, kD)
+               },
+               d: function(DD) {
+                 DD && (0, xD.ogt)(JD)
+               }
```

#### 24. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4335-L4381` → after: `L10628-L10631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10628-L10631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L10628-L10631) · [Before (L4335-L4381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L4335-L4381)

```diff
-           }) : (0, fO.jsx)("span", {
-             className: "SmpMuted",
-             children: yO("smpShop:tapToSell")
-           })
-         })]
-       })
-     }
- 
-     function Cy(OO) {
-       var yO, EO, kO, LO;
-       let {
-         entry: zO,
-         choice: nO,
-         onChoose: BO
-       } = OO;
-       const {
- ... (31 more removed lines; see GitHub link above)
+           }
+ 
+           function jU(DD) {
+             var JD, FD, kD = DD[0] && Ws(DD);
```

#### 25. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4383-L4386` → after: `L10633-L10653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10633-L10653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L10633-L10653) · [Before (L4383-L4386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L4383-L4386)

```diff
-               value: yO,
-               label: kO ? HO("smpShop:all", {
-                 count: EO
-               }) : String(EO)
+               c: function() {
+                 kD && kD.c(), JD = (0, xD.cSb)()
+               },
+               m: function(DD, sD) {
+                 kD && kD.m(DD, sD), (0, xD.$Tr)(DD, JD, sD), FD = !0
+               },
+               p: function(DD, FD) {
+                 var sD = FD[0];
+                 DD[0] ? kD ? (kD.p(DD, sD), 1 & sD && (0, xD.Ui)(kD, 1)) : ((kD = Ws(DD)).c(), (0, xD.Ui)(kD, 1), kD.m(JD.parentNode, JD)) : kD && ((0, xD.dvw)(), (0, xD.etI)(kD, 1, 1, (function() {
+                   kD = null
+                 })), (0, xD.gbL)())
+               },
+               i: function(DD) {
+                 FD || ((0, xD.Ui)(kD), FD = !0)
+               },
+               o: function(DD) {
+ ... (5 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4388-L4672` → after: `L10655-L10731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10655-L10731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L10655-L10731) · [Before (L4388-L4672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L4388-L4672)

```diff
-           })),
-           value: nO,
-           onChange: BO,
-           ariaLabel: HO("smpShop:quantity")
-         }), (0, fO.jsxs)(dO.o, {
-           loading: QO.isPending(VO),
-           disabled: null === nO,
-           onClick: () => {
-             QO.act(VO, nO)
-           },
-           children: [HO("smpShop:sellButton"), " ", (0, fO.jsx)(SO, {
-             amount: bO
-           })]
-         })]
-       })
-     }
- ... (269 more removed lines; see GitHub link above)
+           }
+ 
+           function tU(DD, JD, FD) {
+             var kD;
+             (0, xD.FIv)(DD, os, (function(DD) {
+               return FD(3, kD = DD)
+             }));
+             var sD = JD.node,
+               UD = (0, dD.x)(),
+               uD = ["br", "hr", "img", "input", "link", "meta"];
+             return (0, dD.H3)((function() {
+               Qs.use()
+             })), (0, dD.ev)((function() {
+               Qs.unuse()
+             })), DD.$$set = function(DD) {
+               "node" in DD && FD(0, sD = DD.node)
+ ... (61 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4674-L4875` → after: `L10733-L10735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10733-L10735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L10733-L10735) · [Before (L4674-L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L4674-L4875)

```diff
-           }, OO.key)))
-         }) : BO ? (0, fO.jsx)(yy, {
-           entry: BO
-         }) : (0, fO.jsx)(MO, {
-           count: 3
-         })
-       })
-     }
- 
-     function LE() {
-       var OO;
-       const {
-         t: yO
-       } = (0, TO.B)(), EO = fy(), kO = hy(null === (OO = EO.shopInfo[EO.categoryKey]) || void 0 === OO ? void 0 : OO.items, "myOrder");
-       return 0 === kO.length ? (0, fO.jsx)("div", {
-         className: "SmpScreen",
- ... (186 more removed lines; see GitHub link above)
+           }
+ 
+           function rU(DD, JD, FD) {
```

#### 28. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4877-L5131` → after: `L10737-L10767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10737-L10767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L10737-L10767) · [Before (L4877-L5131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L4877-L5131)

```diff
-             return null !== (yO = pO.current[OO]) && void 0 !== yO ? yO : 0
-           },
-           act: iO,
-           notify: jO
-         })), [BO, VO, OO.canAfford, bO, iO, jO]),
-         qO = Math.min(...Object.values(bO).map((OO => OO.at))),
-         xO = oO && Date.now() - qO > 1500,
-         NO = UO.length > 1,
-         IO = null !== (EO = null === (LO = BO[VO]) || void 0 === LO ? void 0 : LO.customTitle) && void 0 !== EO ? EO : VO,
-         YO = null === (nO = BO[VO]) || void 0 === nO ? void 0 : nO.description;
-       let aO = null;
-       return "market" === tO ? aO = (0, fO.jsx)(Iy, {}) : "sell" === tO ? aO = (0, fO.jsx)(ay, {}) : "collect" === tO ? aO = (0, fO.jsx)(OE, {}) : "orders" === tO ? aO = (0, fO.jsx)(kE, {}) : "myOrders" === tO && (aO = (0, fO.jsx)(LE, {})), (0, fO.jsx)(Fy.Provider, {
-         value: uO,
-         children: (0, fO.jsx)("div", {
-           className: "SmpShopHost",
-           hidden: !wO,
- ... (239 more removed lines; see GitHub link above)
+             return (0, xD.FIv)(DD, Hs, (function(DD) {
+               return FD(0, kD = DD)
+             })), [kD, function(JD) {
+               xD.cKT.call(this, DD, JD)
+             }]
+           }
+           var GU = function(DD) {
+               function JD(JD) {
+                 var FD;
+                 return FD = DD.call(this) || this, (0, xD.S1n)((0, sD.Z)(FD), JD, rU, hU, xD.N8, {}), FD
+               }
+               return (0, UD.Z)(JD, DD), JD
+             }(xD.f_C),
+             BU = GU,
+             LU = function(DD) {
+               function JD(JD, FD, kD) {
+ ... (15 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5134-L5875` → after: `L10793-L10914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10793-L10914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L10793-L10914) · [Before (L5134-L5875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L5134-L5875)

```diff
-               })]
-             }, OO)
-           }))
-         }), (0, fO.jsx)(JE, {
-           entry: yO,
-           buy: nO,
-           canAfford: dO,
-           currency: BO
-         })]
-       })
-     }
- 
-     function vE(OO) {
-       let {
-         entry: yO,
-         buy: EO,
- ... (726 more removed lines; see GitHub link above)
+               }, FD._handleMutation = function(DD) {
+                 switch (DD.type) {
+                   case "childList":
+                     DD.removedNodes.length > 0 && this._onChildRemove(DD), DD.addedNodes.length > 0 && this._onChildAdd(DD);
+                     break;
+                   case "attributes":
+                     this._onAttributesChange(DD);
+                     break;
+                   case "characterData":
+                     this._onCharacterDataChange(DD)
+                 }
+               }, FD._onChildRemove = function(DD) {
+                 var JD = this.nodeMap.get(DD.target);
+                 if (JD) {
+                   for (var FD = 0; FD < DD.removedNodes.length; FD++) {
+                     var kD = this.nodeMap.get(DD.removedNodes[FD]);
+ ... (106 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5877-L5910` → after: `L10916-L10932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10916-L10932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L10916-L10932) · [Before (L5877-L5910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L5877-L5910)

```diff
-         }
-       }(((OO, yO, EO) => {
-         var kO;
-         const LO = null === (kO = document.elementFromPoint(yO, EO)) || void 0 === kO ? void 0 : kO.closest("[data-qb-slot]"),
-           zO = LO ? Math.min(Number(LO.dataset.qbSlot), nO.length - 1) : -1; - 1 !== zO && nO[zO] !== OO && dO(IE(nO, OO, zO))
-       })), UO = yO[EO].items;
-       if (EO !== LO.categoryKey) return (0, fO.jsx)("div", {
-         className: "BedwarsShopGrid",
-         children: (0, NE.H)(UO).map((OO => {
-           var yO;
-           const EO = UO[OO],
-             kO = null === (yO = EO.bedwars) || void 0 === yO ? void 0 : yO.pin,
-             LO = void 0 !== kO && nO.includes(kO);
-           return (0, fO.jsx)(Ok, {
-             itemKey: OO,
-             item: EO,
- ... (18 more removed lines; see GitHub link above)
+ 
+           function fU(DD) {
+             return function() {
+               var JD = this,
+                 FD = arguments;
+               return new Promise((function(kD, sD) {
+                 var UD = DD.apply(JD, FD);
+ 
+                 function xD(DD) {
+                   SU(UD, kD, sD, xD, dD, "next", DD)
+                 }
+ 
+                 function dD(DD) {
+                   SU(UD, kD, sD, xD, dD, "throw", DD)
+                 }
+                 xD(void 0)
+ ... (1 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5912-L5919` → after: `L10934-L10943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10934-L10943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L10934-L10943) · [Before (L5912-L5919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L5912-L5919)

```diff
-           }, OO)
-         }))
-       });
-       const RO = function(OO) {
-           const yO = new Map;
-           for (const {
-               categoryKey: kO,
-               tab: LO
+           }
+           var nU = __nested_webpack_require_223763__(8270);
+ 
+           function qU(DD, JD) {
+             var FD = Object.keys(DD);
+             if (Object.getOwnPropertySymbols) {
+               var kD = Object.getOwnPropertySymbols(DD);
+               JD && (kD = kD.filter((function(JD) {
+                 return Object.getOwnPropertyDescriptor(DD, JD).enumerable
+               }))), FD.push.apply(FD, kD)
```

#### 32. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5921-L5930` → after: `L10945-L10955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR10945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L10945-L10955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L10945-L10955) · [Before (L5921-L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L5921-L5930)

```diff
-             of(0, NE.h)(OO)) {
-             if (null === LO || "quickBuy" === LO) continue;
-             const zO = OO[kO].items;
-             for (const OO in zO) {
-               var EO;
-               const LO = null === (EO = zO[OO].bedwars) || void 0 === EO ? void 0 : EO.pin;
-               void 0 === LO || yO.has(LO) || yO.set(LO, {
-                 categoryKey: kO,
-                 itemKey: OO
-               })
+             return FD
+           }
+ 
+           function IU(DD) {
+             for (var JD = 1; JD < arguments.length; JD++) {
+               var FD = null != arguments[JD] ? arguments[JD] : {};
+               JD % 2 ? qU(Object(FD), !0).forEach((function(JD) {
+                 (0, nU.Z)(DD, JD, FD[JD])
+               })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : qU(Object(FD)).forEach((function(JD) {
+                 Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
+               }))
```

#### 33. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5933-L5944` → after: `L11294-L11295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11294-L11295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L11294-L11295) · [Before (L5933-L5944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L5933-L5944)

```diff
-           return yO
-         }(yO),
-         cO = nO.flatMap((OO => {
-           const EO = RO.get(OO);
-           return EO ? [{
-             pin: OO,
-             ...EO,
-             item: yO[EO.categoryKey].items[EO.itemKey]
-           }] : []
-         })),
-         FO = function(OO) {
-           return (0, NE.H)(OO).filter((yO => {
+ 
+           function KU(DD) {
```

#### 34. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L5946-L6744` → after: `L11297-L11307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11297-L11307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L11297-L11307) · [Before (L5946-L6744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L5946-L6744)

```diff
-             return void 0 === (null === (EO = OO[yO].bedwars) || void 0 === EO ? void 0 : EO.pin)
-           }))
-         }(UO),
-         ZO = Math.max(0, tO - cO.length),
-         vO = DO.dragging && RO.get(DO.dragging.pin),
-         JO = OO => {
-           null !== bO && dO(IE(nO, bO, Math.min(OO, nO.length - 1))), wO(null)
-         };
-       return (0, fO.jsxs)("div", {
-         className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
-         children: [cO.map(((OO, yO) => {
-           var EO, LO;
-           let {
-             pin: tO,
-             itemKey: gO,
-             item: UO
- ... (783 more removed lines; see GitHub link above)
+             return {
+               c: function() {
+                 (JD = (0, xD.bGB)("div")).textContent = "Empty", (0, xD.Ljt)(JD, "class", "vc-plugin-empty")
+               },
+               m: function(DD, FD) {
+                 (0, xD.$Tr)(DD, JD, FD)
+               },
+               p: xD.ZTd,
+               d: function(DD) {
+                 DD && (0, xD.ogt)(JD)
+               }
```

#### 35. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6747-L6790` → after: `L11310-L11327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11310-L11327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L11310-L11327) · [Before (L6747-L6790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L6747-L6790)

```diff
-         }
-         return new Kk(yO)
-       }
-       anyCategoryHasRedDots() {
-         for (const OO in this.info)
-           if (this.categoryHasRedDot(OO)) return !0;
-         return !1
-       }
-       doesCategoryExist(OO) {
-         return !(0, RO.C)(this.info[OO])
-       }
-       categoryHasRedDot(OO) {
-         return !0 === this.info[OO].redDot
-       }
-       updateCategoryRedDot(OO, yO) {
-         this.info[OO].redDot = yO
- ... (28 more removed lines; see GitHub link above)
+ 
+           function EU(DD) {
+             var JD, FD, kD, sD, UD, dD = DD[20] + "",
+               uD = DD[5](DD[21]) + "";
+             return {
+               c: function() {
+                 JD = (0, xD.bGB)("div"), FD = (0, xD.fLW)(dD), kD = (0, xD.DhX)(), sD = (0, xD.bGB)("div"), UD = (0, xD.fLW)(uD), (0, xD.Ljt)(JD, "class", "vc-table-col"), (0, xD.Ljt)(sD, "class", "vc-table-col vc-table-col-2")
+               },
+               m: function(DD, dD) {
+                 (0, xD.$Tr)(DD, JD, dD), (0, xD.R3I)(JD, FD), (0, xD.$Tr)(DD, kD, dD), (0, xD.$Tr)(DD, sD, dD), (0, xD.R3I)(sD, UD)
+               },
+               p: function(DD, JD) {
+                 1 & JD && dD !== (dD = DD[20] + "") && (0, xD.rTO)(FD, dD), 1 & JD && uD !== (uD = DD[5](DD[21]) + "") && (0, xD.rTO)(UD, uD)
+               },
+               d: function(DD) {
+                 DD && (0, xD.ogt)(JD), DD && (0, xD.ogt)(kD), DD && (0, xD.ogt)(sD)
+ ... (2 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6792-L6862` → after: `L11329-L11344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11329-L11344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L11329-L11344) · [Before (L6792-L6862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L6792-L6862)

```diff
-         }
-       }
-       return kO
-     }
- 
-     function fk(OO, yO, EO, kO, LO) {
-       if (null !== yO && !kO) return yO;
-       if (null === EO || !OO[EO] || LO && !kO) {
-         const yO = (0, NE.k)(OO);
-         return yO.length > 0 ? yO[0] : null
-       }
-       return EO
-     }
- 
-     function Gk(OO, yO, EO) {
-       if ((0, RO.C)(OO) || 0 === Object.keys(OO).length) return {
- ... (55 more removed lines; see GitHub link above)
+ 
+           function YU(DD) {
+             var JD, FD, kD, sD, UD, dD, uD;
+             return {
+               c: function() {
+                 JD = (0, xD.bGB)("div"), FD = (0, xD.bGB)("textarea"), kD = (0, xD.DhX)(), sD = (0, xD.bGB)("div"), UD = (0, xD.bGB)("textarea"), (0, xD.Ljt)(FD, "class", "vc-table-input"), (0, xD.Ljt)(JD, "class", "vc-table-col"), (0, xD.Ljt)(UD, "class", "vc-table-input"), (0,  … [truncated]
+               },
+               m: function(pD, zD) {
+                 (0, xD.$Tr)(pD, JD, zD), (0, xD.R3I)(JD, FD), (0, xD.BmG)(FD, DD[2]), (0, xD.$Tr)(pD, kD, zD), (0, xD.$Tr)(pD, sD, zD), (0, xD.R3I)(sD, UD), (0, xD.BmG)(UD, DD[3]), dD || (uD = [(0, xD.oLt)(FD, "input", DD[11]), (0, xD.oLt)(UD, "input", DD[12])], dD = !0)
+               },
+               p: function(DD, JD) {
+                 4 & JD && (0, xD.BmG)(FD, DD[2]), 8 & JD && (0, xD.BmG)(UD, DD[3])
+               },
+               d: function(DD) {
+                 DD && (0, xD.ogt)(JD), DD && (0, xD.ogt)(kD), DD && (0, xD.ogt)(sD), dD = !1, (0, xD.j7q)(uD)
+               }
```

#### 37. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6864-L6877` → after: `L11346-L11386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11346-L11386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L11346-L11386) · [Before (L6864-L6877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L6864-L6877)

```diff
-             case "text":
-             case "number":
-               var wO, bO, DO;
-               if ((null === nO || void 0 === nO ? void 0 : nO.userInput) !== dO.userInput) zO[QO] = null !== (wO = null !== (bO = dO.userInput.initialValue) && void 0 !== bO ? bO : VO) && void 0 !== wO ? wO : "";
-               else zO[QO] = null !== (DO = null !== VO && void 0 !== VO ? VO : dO.userInput.initialValue) && void 0 !== DO ? DO : "";
-               return;
-             case "color":
-               var UO, KO, cO;
-               if ((null === nO || void 0 === nO ? void 0 : nO.userInput) !== dO.userInput) zO[QO] = null !== (UO = null !== (KO = dO.userInput.initialValue) && void 0 !== KO ? KO : VO) && void 0 !== UO ? UO : "#000000";
-               else zO[QO] = null !== (cO = null !== VO && void 0 !== VO ? VO : dO.userInput.initialValue) && void 0 !== cO ? cO : "#000000";
-               return;
-             case "player": {
-               const OO = (0, hO.d)(kO, LO, dO.userInput);
-               return void(VO && OO.includes(VO) ? zO[QO] = VO : zO[QO] = OO.length > 0 ? OO[0] : null)
+           }
+ 
+           function MU(DD) {
+             var JD, FD, kD, sD, UD, dD;
+             return (JD = new zJ.Z({
+               props: {
+                 name: "delete"
+               }
+             })).$on("click", (function() {
+               return DD[14](DD[20])
+             })), kD = new yJ({
+               props: {
+                 content: [DD[20], DD[21]].join("=")
+               }
+             }), (UD = new zJ.Z({
+               props: {
+ ... (25 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6880-L6952` → after: `L11389-L11420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11389-L11420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L11389-L11420) · [Before (L6880-L6952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L6880-L6952)

```diff
-         };
-       for (const BO in OO)
-         for (const EO in OO[BO].items) {
-           var dO;
-           const kO = OO[BO].items[EO];
-           nO(BO, EO, null === (dO = yO[BO]) || void 0 === dO ? void 0 : dO.items[EO], kO)
-         }
-       return zO
-     }
-     const vk = (0, lO.memo)((function(OO) {
-       let {
-         show: yO,
-         LegacySidebar: EO
-       } = OO;
-       const {
-         t: LO
- ... (57 more removed lines; see GitHub link above)
+ 
+           function NU(DD) {
+             var JD, FD, kD, sD;
+             return (JD = new zJ.Z({
+               props: {
+                 name: "cancel"
+               }
+             })).$on("click", DD[9]), (kD = new zJ.Z({
+               props: {
+                 name: "done"
+               }
+             })).$on("click", (function() {
+               return DD[13](DD[20])
+             })), {
+               c: function() {
+                 (0, xD.YCL)(JD.$$.fragment), FD = (0, xD.DhX)(), (0, xD.YCL)(kD.$$.fragment)
+ ... (16 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6954-L6981` → after: `L11422-L11428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11422-L11428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L11422-L11428) · [Before (L6954-L6981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L6954-L6981)

```diff
-           })
-         },
-         Ly = OO => {
-           const yO = Gk(OO, KO, !0);
-           return (0 === Object.keys(yO.shopInfo).length || PO.current && !(0, NE.q)(yO.shopInfo)) && nO.c.closePage(BO.m.SHOP), {
-             ...yO,
-             userInputsPerItem: Zk(yO.shopInfo, KO.shopInfo, KO.userInputsPerItem, HO, QO)
-           }
-         },
-         zy = () => {
-           var OO;
-           return null !== (OO = CO.current) && void 0 !== OO ? OO : KO
-         },
-         ny = OO => {
-           const yO = zy(),
-             EO = Gk(OO, yO, !1);
- ... (12 more removed lines; see GitHub link above)
+           }
+ 
+           function aU(DD) {
+             var JD, FD, kD, sD, UD, dD, uD;
+ 
+             function pD(DD, JD) {
+               return DD[1] === DD[23] ? YU : EU
```

#### 40. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6983-L7029` → after: `L11430-L11436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11430-L11436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L11430-L11436) · [Before (L6983-L7029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L6983-L7029)

```diff
-           })))
-         },
-         By = (OO, yO, EO) => {
-           const kO = KO.selectedCategoryKey,
-             LO = ck(kO, OO),
-             zO = null !== EO && void 0 !== EO ? EO : KO.userInputsPerItem[LO],
-             nO = {
-               categoryKey: kO,
-               itemKey: OO,
-               userInput: zO
-             };
-           if (ZO.current = kO, yO.isRewardedAd) {
-             if (Date.now() - iO.current < 5e3) return;
-             (0, DO.gb)((() => {
-               var EO, kO, zO;
-               console.log("bought rewarded ad");
- ... (31 more removed lines; see GitHub link above)
+             var zD = pD(DD),
+               jD = zD(DD),
+               tD = [NU, MU],
+               eD = [];
+ 
+             function yD(DD, JD) {
+               return DD[1] === DD[23] ? 0 : 1
```

#### 41. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7031-L7114` → after: `L11438-L11459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11438-L11459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L11438-L11459) · [Before (L7031-L7114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L7031-L7114)

```diff
-             yO.onBoughtMessage && ky(yO.onBoughtMessage)
-           }
-         },
-         Hy = (OO, yO) => {
-           if (null === yO || !OO.shopInfo[yO]) return OO;
-           let EO = OO.redDotInfo;
-           return EO.categoryHasRedDot(yO) && (EO.updateCategoryRedDot(yO, !1), EO = EO.shallowCopy()), {
-             ...OO,
-             selectedCategoryKey: yO,
-             redDotInfo: EO
-           }
-         },
-         hy = OO => {
-           dy(), cO((yO => Hy(yO, OO)))
-         };
-       (0, JO.g)(NO.j, (() => {
- ... (68 more removed lines; see GitHub link above)
+             return sD = yD(DD), UD = eD[sD] = tD[sD](DD), {
+               c: function() {
+                 JD = (0, xD.bGB)("div"), jD.c(), FD = (0, xD.DhX)(), kD = (0, xD.bGB)("div"), UD.c(), dD = (0, xD.DhX)(), (0, xD.Ljt)(kD, "class", "vc-table-col vc-table-col-1 vc-table-action"), (0, xD.Ljt)(JD, "class", "vc-table-row")
+               },
+               m: function(DD, UD) {
+                 (0, xD.$Tr)(DD, JD, UD), jD.m(JD, null), (0, xD.R3I)(JD, FD), (0, xD.R3I)(JD, kD), eD[sD].m(kD, null), (0, xD.R3I)(JD, dD), uD = !0
+               },
+               p: function(DD, dD) {
+                 zD === (zD = pD(DD)) && jD ? jD.p(DD, dD) : (jD.d(1), (jD = zD(DD)) && (jD.c(), jD.m(JD, FD)));
+                 var uD = sD;
+                 (sD = yD(DD)) === uD ? eD[sD].p(DD, dD) : ((0, xD.dvw)(), (0, xD.etI)(eD[uD], 1, 1, (function() {
+                   eD[uD] = null
+                 })), (0, xD.gbL)(), (UD = eD[sD]) ? UD.p(DD, dD) : (UD = eD[sD] = tD[sD](DD)).c(), (0, xD.Ui)(UD, 1), UD.m(kD, null))
+               },
+               i: function(DD) {
+                 uD || ((0, xD.Ui)(UD), uD = !0)
+ ... (6 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7140-L7190` → after: `L11462-L11492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11462-L11492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L11462-L11492) · [Before (L7140-L7190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L7140-L7190)

```diff
-           }, BO) : (0, fO.jsxs)(kO.b, {
-             level: 3,
-             size: "medium",
-             interactive: !QO.userInput && DO,
-             className: zO()("ShopItem", {
-               ShopItemNoInput: !QO.userInput,
-               ShopItemNoInputCanBuy: !QO.userInput && DO,
-               ShopItemNoInputSelected: QO.isSelected,
-               ShopItemEnchant: !!UO
-             }),
-             "data-pad-focusable": !QO.userInput || void 0,
-             "data-pad-unavailable": !QO.userInput && !DO || void 0,
-             "data-pad-repeat": null !== (nO = (0, NO.b)(QO)) && void 0 !== nO ? nO : void 0,
-             "data-pad-repeat-wait": KO.awaitingPurchase || void 0,
-             onClick: () => {
-               if (UO && eO.current) {
- ... (35 more removed lines; see GitHub link above)
+           }
+ 
+           function RU(DD) {
+             for (var JD, FD, kD, sD, UD = DD[0], dD = [], uD = 0; uD < UD.length; uD += 1) dD[uD] = aU(mU(DD, UD, uD));
+             var pD = function(DD) {
+                 return (0, xD.etI)(dD[DD], 1, 1, (function() {
+                   dD[DD] = null
+                 }))
+               },
+               zD = null;
+             return UD.length || (zD = KU()), {
+               c: function() {
+                 JD = (0, xD.bGB)("div"), (FD = (0, xD.bGB)("div")).innerHTML = '<div class="vc-table-col">Key</div> \n    <div class="vc-table-col vc-table-col-2">Value</div> \n    <div class="vc-table-col vc-table-col-1 vc-table-action"></div>', kD = (0, xD.DhX)();
+                 for (var DD = 0; DD < dD.length; DD += 1) dD[DD].c();
+                 zD && zD.c(), (0, xD.Ljt)(FD, "class", "vc-table-row"), (0, xD.Ljt)(JD, "class", "vc-table")
+               },
+ ... (15 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7192-L7228` → after: `L11494-L11520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11494-L11520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L11494-L11520) · [Before (L7192-L7228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L7192-L7228)

```diff
-               })
-             }), (0, fO.jsxs)("div", {
-               className: "ShopItemRight",
-               children: [(0, fO.jsxs)("div", {
-                 className: "ShopItemHeader",
-                 children: [(0, fO.jsx)("div", {
-                   className: "ShopItemHeaderTitle",
-                   children: (0, fO.jsx)(sO.b, {
-                     text: RO
-                   })
-                 }), (0, fO.jsx)("div", {
-                   className: "ShopItemHeaderDescription",
-                   children: (0, fO.jsx)(sO.b, {
-                     text: QO.description
-                   })
-                 })]
- ... (21 more removed lines; see GitHub link above)
+               },
+               i: function(DD) {
+                 if (!sD) {
+                   for (var JD = 0; JD < UD.length; JD += 1)(0, xD.Ui)(dD[JD]);
+                   sD = !0
+                 }
+               },
+               o: function(DD) {
+                 dD = dD.filter(Boolean);
+                 for (var JD = 0; JD < dD.length; JD += 1)(0, xD.etI)(dD[JD]);
+                 sD = !1
+               },
+               d: function(DD) {
+                 DD && (0, xD.ogt)(JD), (0, xD.RMB)(dD, DD), zD && zD.d()
+               }
+             }
+ ... (11 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7230-L7330` → after: `L11522-L11531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11522-L11531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L11522-L11531) · [Before (L7230-L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L7230-L7330)

```diff
-                 }), ("dropdown" !== QO.userInput.type || !QO.userInput.autoSubmit) && (0, fO.jsx)(dO.d, {
-                   className: "ItemCostButton",
-                   disabled: !DO && null !== VO,
-                   onClick: () => {
-                     cO()
-                   },
-                   children: (0, fO.jsx)(Jk, {
-                     item: QO,
-                     cost: tO,
-                     currencyAmounts: KO.currencyAmounts
-                   })
-                 })]
-               })]
-             }), !QO.userInput && (0, fO.jsx)("div", {
-               className: "ShopItemNoInputCost",
-               children: (0, fO.jsx)(Jk, {
- ... (85 more removed lines; see GitHub link above)
+ 
+                   function dD(DD) {
+                     try {
+                       uD(kD.throw(DD))
+                     } catch (DD) {
+                       UD(DD)
+                     }
+                   }
+ 
+                   function uD(DD) {
```

#### 45. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7332-L7339` → after: `L11533-L11560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11533-L11560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L11533-L11560) · [Before (L7332-L7339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L7332-L7339)

```diff
-                     return yO === hE ? {
-                       id: yO,
-                       title: OO("loadoutShop:title"),
-                       redDot: !1
-                     } : {
-                       id: yO,
-                       title: OO(null !== (EO = KO.shopInfo[yO].customTitle) && void 0 !== EO ? EO : yO),
-                       redDot: KO.redDotInfo.categoryHasRedDot(yO)
+                     DD.done ? sD(DD.value) : (JD = DD.value, JD instanceof FD ? JD : new FD((function(DD) {
+                       DD(JD)
+                     }))).then(xD, dD)
+                   }
+                   uD((kD = kD.apply(DD, JD || [])).next())
+                 }))
+               },
+               dD = iU.getSingleton(iU, "VConsoleStorageModel"),
+               uD = TU.updateTime;
+             (0, xD.FIv)(DD, uD, (function(DD) {
+               return kD(10, sD = DD)
+             }));
+             var pD = [],
+               zD = -1,
+               jD = "",
+               tD = "",
+ ... (12 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7341-L7377` → after: `L11562-L11563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11562-L11563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L11562-L11563) · [Before (L7341-L7377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L7341-L7377)

```diff
-                   })),
-                   link: RO ? {
-                     faIcon: "users-gear",
-                     title: OO("lobbyManageEntry:manageLobby"),
-                     onClick: Ky
-                   } : void 0,
-                   selectedItemId: Ry ? hE : ty,
-                   onClick: OO => {
-                     OO !== hE ? hy(OO) : Ry || hy(VE(KO.shopInfo)[0].categoryKey)
-                   },
-                   padStartsOnTab: (0, NO.e)(ty)
-                 };
-               return EO ? (0, fO.jsx)(EO, {
-                 ...yO
-               }) : (0, fO.jsx)(jO.d, {
-                 ...yO
- ... (21 more removed lines; see GitHub link above)
+                   }), JD)
+                 })))
```

#### 47. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L7379-L8062` → after: `L11565-L11579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11565-L11579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L11565-L11579) · [Before (L7379-L8062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L7379-L8062)

```diff
-               canAfford: wy,
-               message: KO.onBoughtInfo
-             }), Ry && yO && (0, fO.jsxs)(fO.Fragment, {
-               children: [Gy, (0, fO.jsx)(pE, {
-                 shopInfo: KO.shopInfo,
-                 selectedCategoryKey: ty,
-                 selectCategory: hy,
-                 buy: By,
-                 canAfford: wy,
-                 currencyAmounts: KO.currencyAmounts
-               })]
-             }), null === Uy && !Ry && (0, fO.jsxs)(fO.Fragment, {
-               children: [Gy, (0, fO.jsx)("div", {
-                 className: "ShopItemsWrapper",
-                 children: (0, fO.jsx)("div", {
-                   className: "ShopItemsInner",
- ... (668 more removed lines; see GitHub link above)
+               hD = function(DD) {
+                 return UD(void 0, void 0, void 0, cF().mark((function JD() {
+                   return cF().wrap((function(JD) {
+                     for (;;) switch (JD.prev = JD.next) {
+                       case 0:
+                         if (jD === DD) {
+                           JD.next = 3;
+                           break
+                         }
+                         return JD.next = 3, dD.removeItem(DD);
+                       case 3:
+                         dD.setItem(jD, tD), eD();
+                       case 5:
+                       case "end":
+                         return JD.stop()
```

#### 48. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L8064-L8164` → after: `L11581-L11689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11581-L11689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L11581-L11689) · [Before (L8064-L8164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L8064-L8164)

```diff
-                   },
-                   confirmText: "store:cancelSubscription",
-                   confirmTooltip: "",
-                   cancelText: "store:keepSubscription",
-                   cancelTooltip: "",
-                   destructive: !0,
-                   unlockPointerKey: "rankSubscriptionCancel"
-                 }).getResult()
-               }(HO, GO, lO(DO.currentPeriodEnd, (0, pO.q)(BO.code, "store:cancelKeepsUntil")))))
-             },
-             children: dO("store:cancelSubscription")
-           })]
-         }), null !== VO && (0, iO.jsx)("div", {
-           className: "RankSubscriptionManageError SmallTextBold",
-           children: dO(VO)
-         })]
- ... (85 more removed lines; see GitHub link above)
+                   }), JD)
+                 })))
+               },
+               rD = function(DD, JD, FD) {
+                 return UD(void 0, void 0, void 0, cF().mark((function sD() {
+                   return cF().wrap((function(sD) {
+                     for (;;) switch (sD.prev = sD.next) {
+                       case 0:
+                         kD(2, jD = DD), kD(3, tD = JD), kD(1, zD = FD);
+                       case 3:
+                       case "end":
+                         return sD.stop()
+                     }
+                   }), sD)
+                 })))
+               };
+ ... (93 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L8166-L9167` → after: `L11691-L11753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11691-L11753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L11691-L11753) · [Before (L8166-L9167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L8166-L9167)

```diff
-               })
-             } catch (yO) {
-               DO("refunding", yO, "store:retiredRankRefundFailed")
-             }
-           }().finally((() => {
-             zO(!1)
-           }))
-         },
-         children: EO("store:retiredRankRefund")
-       })
-     }
-   },
-   38199: (OO, yO, EO) => {
-     EO.d(yO, {
-       d: () => rO
-     });
- ... (986 more removed lines; see GitHub link above)
+               }, FD
+             }(dJ),
+             PU = function() {
+               function FD(DD) {
+                 var sD = this;
+                 if (this.version = "3.15.1", this.isInited = !1, this.option = {}, this.compInstance = void 0, this.pluginList = {}, this.log = void 0, this.system = void 0, this.network = void 0, FD.instance && FD.instance instanceof FD) return console.debug("[vConsole] vConsole … [truncated]
+                 if (FD.instance = this, this.isInited = !1, this.option = {
+                     defaultPlugins: ["system", "network", "element", "storage"],
+                     log: {},
+                     network: {},
+                     storage: {}
+                   }, JD.Kn(DD))
+                   for (var UD in DD) this.option[UD] = DD[UD];
+                 void 0 !== this.option.maxLogNumber && (this.option.log.maxLogNumber = this.option.maxLogNumber, console.debug("[vConsole] Deprecated option: `maxLogNumber`, use `log.maxLogNumber` instead.")), void 0 !== this.option.onClearLog && console.debug("[vConsole] Depreca … [truncated]
+                 var xD, dD = function() {
+                   sD.isInited || (sD._initComponent(), sD._autoRun())
+ ... (47 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L9836-L11262` → after: `L11756-L11893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11756-L11893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/266.js#L11756-L11893) · [Before (L9836-L11262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/266.js#L9836-L11262)

```diff
-               })
-             },
-             children: [(0, VO.jsx)(BO.c, {
-               name: gO ? "check" : "copy"
-             }), " ", kO(gO ? "general:copied" : "crosshairSettings:copy")]
-           }), (0, VO.jsx)(QO.d, {
-             className: "CrosshairPaste",
-             domRef: UO,
-             ariaLabel: kO("crosshairSettings:paste"),
-             placeholderText: kO("crosshairSettings:paste"),
-             onValueChange: OO => {
-               const yO = (0, hO.g)(OO);
-               FO(!yO && OO.trim().length >= hO.c), yO && (EO(yO), UO.current.value = "", KO())
-             }
-           })]
-         }), bO && (0, VO.jsx)("input", {
- ... (1411 more removed lines; see GitHub link above)
+                 this._updateComponentByOptions()
+               }, sD._updateComponentByOptions = function() {
+                 if (this.compInstance) {
+                   if (this.compInstance.theme !== this.option.theme) {
+                     var DD = this.option.theme;
+                     DD = "light" !== DD && "dark" !== DD ? "" : DD, this.compInstance.theme = DD
+                   }
+                   this.compInstance.disableScrolling !== this.option.disableLogScrolling && (this.compInstance.disableScrolling = !!this.option.disableLogScrolling)
+                 }
+               }, sD.setSwitchPosition = function(DD, JD) {
+                 this.compInstance.switchButtonPosition = {
+                   x: DD,
+                   y: JD
+                 }
+               }, sD._autoRun = function() {
+                 for (var DD in this.isInited = !0, this.pluginList) this._initPlugin(this.pluginList[DD]);
+ ... (122 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/267.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/267.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8)

#### 1. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/267.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/267.js#L2)

```diff
- export const ids = [267];
+ export const ids = [267, 268];
```

#### 2. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/267.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/267.js#L4)

```diff
-   37744: (OO, yO, EO) => {
+   38027: (DD, JD, FD) => {
```

#### 3. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/267.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/267.js#L6-L7)

```diff
-       coreDevTools: () => LO,
-       devTools: () => zO
+       GemsBought: () => vD
```

#### 4. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L9` → after: `L8-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L8-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/267.js#L8-L502) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/267.js#L9)

```diff
-     var kO = EO(1478);
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(1447),
+       dD = FD(4575),
+       uD = FD(38034),
+       pD = FD(6738),
+       zD = FD(2449),
+       jD = FD(4838),
+       tD = FD(2349),
+       eD = FD(5868),
+       yD = FD(4563),
+       hD = FD(2335),
+       rD = FD(2326),
+       GD = FD(2340),
+       BD = FD(1349);
+ ... (479 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L11-L23` → after: `L504-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L504-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/267.js#L504-L515) · [Before (L11-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/267.js#L11-L23)

```diff
-       tools: EO(37750).c,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
-       },
-       setAmbientLightIntensity: async () => {
-         throw new Error("This client can't set the ambient light")
-       },
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
-       },
-       snapshotNextFrame: async () => {
-         throw new Error("No game is drawing yet")
-       }
+       stop: () => cD,
+       fade: () => cD,
+       rate: () => cD,
+       stopsAtOnce: () => !1,
+       isAlive: () => !1,
+       getDurationMs: () => 0,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => cD,
+       setPannerAttr: () => cD,
+       setPosition: () => cD,
+       setMuffle: () => cD
```

#### 6. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L27-L50` → after: `L639-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L639-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/267.js#L639-L735) · [Before (L27-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/267.js#L27-L50)

```diff
-         this.host = LO
-       }
-       setHost(OO) {
-         this.host = null !== OO && void 0 !== OO ? OO : LO
-       }
-       supports(OO) {
-         return this.host.tools.has(OO)
-       }
-       downloadScene(OO, yO) {
-         return this.host.downloadScene(OO, yO)
-       }
-       setAmbientLightIntensity(OO) {
-         return this.host.setAmbientLightIntensity(OO)
-       }
-       capturePhoto(OO, yO, EO) {
-         return this.host.capturePhoto(OO, yO, EO)
- ... (8 more removed lines; see GitHub link above)
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new rD.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yD.h.subscribe("appManagerUpdated|soundVolume", (DD => {
+           const JD = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
+           for (const FD of JD) FD.setGlobalVolume(DD)
+         }))
+       }
+       play(DD, JD) {
+         var FD;
+         let UD, xD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (FD = (0, tD.e)()) || void 0 === FD ? void 0 : FD.pY,
+           dD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eD.c,
+           uD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : eD.e,
+           zD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         var yD;
+         (0, tD.e)() ? UD = !!Array.isArray(xD) || (0, pD.b)(xD) !== (null === (yD = (0, tD.e)()) || void 0 === yD ? void 0 : yD.pY): UD = !1;
+         const hD = (0, kD.o)(DD),
+           GD = this.loadSound(UD ? this.spatialSounds : this.stereoSounds, DD);
+         if (!UD) {
+ ... (81 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/268.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/268.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658)

#### 1. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/268.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/268.js#L2)

```diff
- export const ids = [267, 268];
+ export const ids = [268];
```

#### 2. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/268.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/268.js#L4)

```diff
-   37750: (OO, yO, EO) => {
+   38043: (DD, JD, FD) => {
```

#### 3. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/268.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/268.js#L6)

```diff
-       c: () => kO
+       b: () => sD
```

#### 4. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L8` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/268.js#L8-L12) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/268.js#L8)

```diff
-     const kO = new Set(["chunkBorders"])
+     var kD = FD(3278);
+ 
+     function sD(DD) {
+       return DD === (0, kD.e)().XE ? (0, kD.e)().pY : DD
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L10` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/268.js#L14) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/268.js#L10)

```diff
-   37744: (OO, yO, EO) => {
+   38034: (DD, JD, FD) => {
```

#### 6. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L12-L13` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/268.js#L16-L17) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/268.js#L12-L13)

```diff
-       coreDevTools: () => LO,
-       devTools: () => zO
+       soundManager: () => ZD,
+       soundVolumes: () => ID
```

#### 7. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L15` → after: `L19-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L19-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/268.js#L19-L46) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/268.js#L15)

```diff
-     var kO = EO(1478);
+     var kD = FD(12619),
+       sD = FD(870),
+       UD = FD(7616),
+       xD = FD(12612),
+       dD = FD(38040),
+       uD = FD(38095),
+       pD = FD(38043),
+       zD = FD(439),
+       jD = FD.n(zD),
+       tD = FD(3278),
+       eD = FD(38087),
+       yD = FD(22),
+       hD = FD(18),
+       rD = FD(38047),
+       GD = FD(38054),
+       BD = FD(38059),
+ ... (12 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L17-L29` → after: `L48-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L48-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/268.js#L48-L59) · [Before (L17-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/268.js#L17-L29)

```diff
-       tools: EO(37750).c,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
-       },
-       setAmbientLightIntensity: async () => {
-         throw new Error("This client can't set the ambient light")
-       },
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
-       },
-       snapshotNextFrame: async () => {
-         throw new Error("No game is drawing yet")
-       }
+       stop: () => cD,
+       fade: () => cD,
+       rate: () => cD,
+       stopsAtOnce: () => !1,
+       isAlive: () => !1,
+       getDurationMs: () => 0,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => cD,
+       setPannerAttr: () => cD,
+       setPosition: () => cD,
+       setMuffle: () => cD
```

#### 9. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L33-L56` → after: `L183-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L183-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/268.js#L183-L279) · [Before (L33-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/268.js#L33-L56)

```diff
-         this.host = LO
-       }
-       setHost(OO) {
-         this.host = null !== OO && void 0 !== OO ? OO : LO
-       }
-       supports(OO) {
-         return this.host.tools.has(OO)
-       }
-       downloadScene(OO, yO) {
-         return this.host.downloadScene(OO, yO)
-       }
-       setAmbientLightIntensity(OO) {
-         return this.host.setAmbientLightIntensity(OO)
-       }
-       capturePhoto(OO, yO, EO) {
-         return this.host.capturePhoto(OO, yO, EO)
- ... (8 more removed lines; see GitHub link above)
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new rD.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yD.h.subscribe("appManagerUpdated|soundVolume", (DD => {
+           const JD = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
+           for (const FD of JD) FD.setGlobalVolume(DD)
+         }))
+       }
+       play(DD, JD) {
+         var FD;
+         let UD, xD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (FD = (0, tD.e)()) || void 0 === FD ? void 0 : FD.pY,
+           dD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eD.c,
+           uD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : eD.e,
+           zD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         var yD;
+         (0, tD.e)() ? UD = !!Array.isArray(xD) || (0, pD.b)(xD) !== (null === (yD = (0, tD.e)()) || void 0 === yD ? void 0 : yD.pY): UD = !1;
+         const hD = (0, kD.o)(DD),
+           GD = this.loadSound(UD ? this.spatialSounds : this.stereoSounds, DD);
+         if (!UD) {
+ ... (81 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/269.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/269.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b)

#### 1. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L2)

```diff
- export const ids = [269];
+ export const ids = [268, 269];
```

#### 2. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L4)

```diff
-   41011: (OO, yO, EO) => {
+   41731: (DD, JD, FD) => {
```

#### 3. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L6-L8)

```diff
-       isMoreOptionsInFooter: () => rO,
-       isOnboardingShort: () => WO,
-       showOnboardingPopup: () => AO
+       GiftOpening: () => xJ
```

#### 4. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L10-L11` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L8-L9) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L10-L11)

```diff
-     var kO = EO(58),
-       LO = EO(1230),
+     var kD = FD(66),
+       sD = FD(1319),
```

#### 5. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L13-L32` → after: `L11-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L11-L27) · [Before (L13-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L13-L32)

```diff
-       nO = EO(1358),
-       dO = EO(1450),
-       BO = EO(1631),
-       HO = EO(2710),
-       QO = EO(1768),
-       hO = EO(1461),
-       VO = EO(1077),
-       tO = EO(6229),
-       gO = EO(1877),
-       wO = EO(404),
-       bO = EO(1868),
-       DO = EO(3080),
-       UO = EO(1286),
-       RO = EO(38308),
-       KO = EO(4028),
-       cO = EO(2762),
- ... (4 more removed lines; see GitHub link above)
+       xD = FD(1447),
+       dD = FD(18),
+       uD = FD(1902),
+       pD = FD(4706),
+       zD = FD(6738),
+       jD = FD(1862),
+       tD = FD(1788),
+       eD = FD(2449),
+       yD = FD(4682),
+       hD = FD(4108),
+       rD = FD(1385),
+       GD = FD(5868),
+       BD = FD(1349);
+     const LD = {
+       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
+       sweater: "\u2744"
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L36-L37` → after: `L31-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L31-L36) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L36-L37)

```diff
-         open: yO,
-         onToggle: EO
+         wrap: JD,
+         className: FD,
+         rootRef: kD,
+         bodyRef: sD,
+         lidRef: xD,
+         seamRef: dD
```

#### 7. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L39-L51` → after: `L38-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L38-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L38-L91) · [Before (L39-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L39-L51)

```diff
-       const {
-         t: kO
-       } = (0, nO.B)();
-       return (0, GO.jsxs)("button", {
-         type: "button",
-         className: "OnboardingMoreOptions",
-         "aria-expanded": yO,
-         "aria-controls": yO ? ZO : void 0,
-         onClick: () => {
-           yO || (0, tO.k)("more"), EO()
-         },
-         children: [kO("homePage:onboardingMoreOptions"), (0, GO.jsx)(fO.c, {
-           name: yO ? "caret-up" : "caret-down"
+       const uD = LD[JD];
+       return (0, BD.jsxs)("div", {
+         className: UD()("GiftBox", `GiftBoxWrap_${JD}`, FD),
+         ref: kD,
+         children: [(0, BD.jsx)("div", {
+           className: "GiftBoxPlinth"
+         }), (0, BD.jsxs)("div", {
+           className: "GiftBoxBody",
+           ref: sD,
+           children: [(0, BD.jsxs)("div", {
+             className: "GiftBoxCube",
+             children: [(0, BD.jsxs)("div", {
+               className: "GiftBoxFace GiftBoxFront",
+               children: [uD && (0, BD.jsx)("span", {
+                 className: "GiftBoxPrint",
+                 children: uD
+ ... (38 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L55-L74` → after: `L95-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L95-L97) · [Before (L55-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L55-L74)

```diff
-     const JO = Object.entries(gO.b).filter((OO => {
-       let [, yO] = OO;
-       return "default" === yO.cosmeticPack
-     }));
- 
-     function pO(OO) {
-       return bO.b.default.colourGroups[OO].colours.map(((OO, yO) => {
-         let {
-           rbg: EO,
-           order: kO
-         } = OO;
-         return {
-           rbg: EO,
-           order: kO,
-           index: yO
-         }
- ... (4 more removed lines; see GitHub link above)
+     var fD = FD(6548),
+       nD = FD(4874),
+       qD = FD(3940);
```

#### 9. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L77-L80` → after: `L100-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L100-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L100-L109) · [Before (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L77-L80)

```diff
-       var EO;
-       if (void 0 === yO || "default" !== (null === (EO = (0, DO.j)(OO, yO)) || void 0 === EO ? void 0 : EO.cosmeticPack)) return null;
-       const kO = (0, DO.h)(yO);
-       return kO && [kO[0], Number(kO[1])]
+       const [FD] = JD.cosmeticPacks;
+       return void 0 !== FD ? (0, qD.j)(FD) : JD.superDays > 0 ? DD("paymentHistory:superRankDays", {
+         count: JD.superDays
+       }) : JD.hyperDays > 0 ? DD("paymentHistory:hyperRankDays", {
+         count: JD.hyperDays
+       }) : void 0 !== JD.seasonPassLevel ? DD("paymentHistory:seasonPassLevel", {
+         level: JD.seasonPassLevel
+       }) : DD("paymentHistory:premiumCurrency", {
+         count: JD.premiumCurrency
+       })
```

#### 10. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L83-L84` → after: `L112-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L112-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L112-L120) · [Before (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L83-L84)

```diff
-     function oO(OO, yO, EO) {
-       return `${OO}_${yO}_${EO}`
+     function cD(DD) {
+       var JD, FD;
+       const {
+         t: kD
+       } = (0, xD.I)(), sD = (0, nD.h)(null !== (JD = DD.message) && void 0 !== JD ? JD : "");
+       return null === sD ? null : kD(sD.key, {
+         name: DD.recipientName,
+         tier: null !== (FD = DD.tierLabel) && void 0 !== FD ? FD : ""
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L89-L92` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L125-L126) · [Before (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L89-L92)

```diff
-         label: yO,
-         colours: EO,
-         picked: kO,
-         onPick: LO
+         gift: JD,
+         shown: FD
```

#### 12. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L96` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L130) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L96)

```diff
-       } = (0, nO.B)();
+       } = (0, xD.I)(), sD = cD(JD);
```

#### 13. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L98` → after: `L132-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L132-L134) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L98)

```diff
-         className: "OnboardingColours",
+         className: UD()("GiftOpeningCard", {
+           GiftOpeningCardShown: FD
+         }),
```

#### 14. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L100` → after: `L136-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L136-L139) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L100)

```diff
-           className: "OnboardingColoursLabel",
+           className: "GiftOpeningItem SmallTextBold",
+           children: ID(kD, JD.items)
+         }), null !== sD && (0, BD.jsx)("div", {
+           className: "GiftOpeningCardMessage SmallTextLight",
```

#### 15. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L103-L128` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L142-L143) · [Before (L103-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L103-L128)

```diff
-           className: "OnboardingSwatches",
-           role: "radiogroup",
-           "aria-label": yO,
-           children: EO.map(((OO, yO) => {
-             let {
-               rbg: EO,
-               index: nO
-             } = OO;
-             return (0, GO.jsx)("button", {
-               type: "button",
-               className: zO()("OnboardingSwatch", {
-                 OnboardingSwatchSelected: nO === kO
-               }),
-               style: {
-                 backgroundColor: `rgb(${EO.join(",")})`
-               },
- ... (10 more removed lines; see GitHub link above)
+           className: "GiftOpeningFrom SmallTextLight",
+           children: JD.senderName
```

#### 16. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L135-L137` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L150) · [Before (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L135-L137)

```diff
-         moreOptions: yO,
-         onToggleMoreOptions: EO,
-         moreOptionsBelowPresets: LO
+         gift: JD
```

#### 17. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L139-L272` → after: `L152-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L152-L155) · [Before (L139-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L139-L272)

```diff
-       const {
-         t: dO
-       } = (0, nO.B)(), {
-         userContext: BO,
-         isUserContextUpdating: HO
-       } = (0, FO.d)(), [, QO] = (0, kO.useReducer)((OO => OO + 1), 0), hO = (0, kO.useRef)({}), VO = (0, kO.useRef)(null), gO = (0, kO.useRef)({}), bO = (0, cO.e)(), DO = {
-         ...BO.getPlayerCosmetics(),
-         ...VO.current
-       }, fO = (0, kO.useRef)(null);
-       (0, kO.useEffect)((() => {
-         var OO;
-         yO && (null === (OO = fO.current) || void 0 === OO || OO.scrollIntoView({
-           block: "nearest"
-         }))
-       }), [yO]);
-       const pO = (OO, yO) => {
- ... (118 more removed lines; see GitHub link above)
+       const FD = cD(JD);
+       return null === FD ? null : (0, BD.jsx)("div", {
+         className: "GiftOpeningIntroMessage SmallTextLight",
+         children: `"${FD}"`
```

#### 18. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L281-L284` → after: `L161-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L161-L165) · [Before (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L281-L284)

```diff
-         disabled: yO,
-         loading: EO,
-         onPress: kO,
-         withIcon: LO
+         gift: JD,
+         preview: FD,
+         analyticsValue: kD,
+         onReplay: sD,
+         onClose: UD
```

#### 19. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L288-L303` → after: `L169-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L169-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L169-L171) · [Before (L288-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L288-L303)

```diff
-       } = (0, nO.B)();
-       return (0, GO.jsxs)(QO.d, {
-         className: "OnboardingSignInButton",
-         disabled: yO,
-         loading: EO,
-         onClick: kO,
-         children: [LO && (0, GO.jsx)(fO.c, {
-           name: "user"
-         }), zO("appPrompts:signInAction")]
-       })
-     }
- 
-     function NO(OO) {
-       const {
-         t: yO
-       } = (0, nO.B)();
+       } = (0, xD.I)(), {
+         gameState: zD
+       } = (0, dD.p)(["gameState"]), eD = !FD && JD.items.cosmeticPacks.length > 0 && !(0, dD.i)(zD);
```

#### 20. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L305-L319` → after: `L173-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L173-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L173-L197) · [Before (L305-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L305-L319)

```diff
-         className: "OnboardingSignIn",
-         children: [(0, GO.jsx)(fO.c, {
-           className: "OnboardingSignInIcon",
-           name: "user"
-         }), (0, GO.jsxs)("div", {
-           className: "OnboardingSignInText",
-           children: [(0, GO.jsx)("span", {
-             children: yO("appPrompts:signInTitle")
-           }), (0, GO.jsx)("span", {
-             className: "OnboardingSignInOptional",
-             children: yO("appPrompts:optional")
-           })]
-         }), (0, GO.jsx)(xO, {
-           ...OO,
-           withIcon: !1
+         className: "GiftOpeningButtons",
+         children: [FD && (0, BD.jsxs)(jD.h, {
+           className: "GiftOpeningButton",
+           touchPressOn: "pointerup",
+           onClick: sD,
+           children: [(0, BD.jsx)(tD.e, {
+             name: "rotate-right"
+           }), " ", pD("giftOpening:replay")]
+         }), eD && (0, BD.jsx)(jD.h, {
+           className: "GiftOpeningButton",
+           padDefaultFocus: !0,
+           touchPressOn: "pointerup",
+           onClick: () => {
+             (0, uD.reportAnalyticsClick)({
+               id: "gift.open_customise",
+               value: kD
+ ... (9 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L323-L327` → after: `L201-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L201-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L201-L217) · [Before (L323-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L323-L327)

```diff
-     var IO = EO(1418),
-       YO = EO(21),
-       XO = EO(37762),
-       aO = EO(1772),
-       CO = EO(2086);
+     var bD = FD(38034);
+     const TD = {
+         1: "harp_pling",
+         2: "exp_levelup",
+         3: "trumpetFlare"
+       },
+       iD = {
+         wobble: "chestClose",
+         pop: "chestOpen",
+         sparkle: "exp_collect"
+       },
+       mD = {
+         wobble: .55,
+         pop: .8,
+         sparkle: .4,
+         sting: .7
+ ... (1 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L329-L346` → after: `L219-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L219-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L219-L245) · [Before (L329-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L329-L346)

```diff
-     function PO(OO) {
-       const {
-         t: yO
-       } = (0, nO.B)(), {
-         userContext: EO,
-         isUserContextUpdating: LO
-       } = (0, FO.d)(), zO = LO ? null : EO.getPlayerName(), dO = (0, kO.useRef)(null), [BO, HO] = (0, kO.useState)((() => null === zO ? (0, IO.g)() : null)), [hO, VO] = (0, kO.useState)(null), [gO, wO] = (0, kO.useState)(!1), [bO, DO] = (0, kO.useState)(!1), UO = (0, kO.useRef)(" … [truncated]
-         dO.current && (dO.current.value = OO), HO(OO)
-       }, jO = (0, kO.useRef)(!1);
-       (0, kO.useEffect)((() => {
-         var OO, yO;
-         !bO && jO.current && (jO.current = !1, null === (OO = dO.current) || void 0 === OO || OO.focus(), null === (yO = dO.current) || void 0 === yO || yO.select())
-       }), [bO]);
-       const sO = (0, kO.useRef)(null);
-       (0, kO.useEffect)((() => {
-         var OO;
- ... (2 more removed lines; see GitHub link above)
+     function KD(DD, JD) {
+       return "sting" === DD ? TD[JD] : iD[DD]
+     }
+ 
+     function ED(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       try {
+         bD.soundManager.play(KD(DD, JD), mD[DD]).rate(Math.pow(2, 2 * FD / 12))
+       } catch (kD) {
+         console.warn("[gift-opening] a sound failed to play", kD)
+       }
+     }
+     const YD = "cubic-bezier(0.22, 1, 0.36, 1)";
+     class MD {
+       constructor(DD, JD) {
+         this.parts = DD, this.options = JD, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
+ ... (11 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L348-L352` → after: `L247-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L247-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L247-L277) · [Before (L348-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L348-L352)

```diff
-       }), [hO]);
-       const oO = (OO, yO) => {
-         const EO = document.activeElement === dO.current || jO.current;
-         DO(!0), VO(null), OO.then((OO => {
-           RO.current && (DO(!1), jO.current = EO, yO(OO))
+       }
+       markOpened() {
+         this.opened || (this.opened = !0, this.options.onOpened())
+       }
+       arrive() {
+         const {
+           timeline: DD,
+           reducedMotion: JD
+         } = this.options, FD = JD ? [{
+           opacity: 0
+         }, {
+           opacity: 1
+         }] : [{
+           transform: "translateY(-140%) scale(0.9)",
+           opacity: 0,
+           easing: "cubic-bezier(0.55, 0, 1, 0.45)"
+ ... (15 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L354-L371` → after: `L279-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L279-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L279-L359) · [Before (L354-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L354-L371)

```diff
-       };
-       (0, kO.useEffect)((() => {
-         var OO, yO;
-         YO.e.get("isTouchScreen") || (null === (OO = dO.current) || void 0 === OO || OO.focus(), null === (yO = dO.current) || void 0 === yO || yO.select())
-       }), []);
-       const iO = () => {
-           (0, tO.o)(UO.current), OO()
-         },
-         lO = (OO, yO) => {
-           var EO, kO;
-           if (vO.current === OO) return UO.current = null !== (EO = null === (kO = pO.current) || void 0 === kO ? void 0 : kO.outcome) && void 0 !== EO ? EO : "hh", void iO();
-           vO.current = OO, VO(yO)
-         },
-         TO = OO => "refused" === OO.outcome ? OO.message : yO((0, XO.f)(OO.failure)),
-         uO = OO => !(OO.length >= IO.j) && (VO({
-           kind: "error",
- ... (2 more removed lines; see GitHub link above)
+       }
+       tap() {
+         switch (this.phase) {
+           case "wait":
+             return void(this.options.reducedMotion ? this.openQuietly() : this.charge());
+           case "charge":
+             return this.clearTimers(), this.cancelAnimations(), void this.burst(this.options.timeline.burstAt);
+           case "reveal":
+           case "card":
+             return void this.skip()
+         }
+       }
+       openQuietly() {
+         this.setPhase("reveal"), this.markOpened(), this.animate(this.parts.body, [{
+           opacity: 1
+         }, {
+ ... (65 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L373-L397` → after: `L361-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L361-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L361-L488) · [Before (L373-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L373-L397)

```diff
-         }), !0),
-         qO = OO => {
-           var kO, LO, nO;
-           OO.toLowerCase() !== (null === (kO = null !== (LO = null === (nO = pO.current) || void 0 === nO ? void 0 : nO.name) && void 0 !== LO ? LO : zO) || void 0 === kO ? void 0 : kO.toLowerCase()) ? uO(OO) || oO((0, XO.e)(EO, OO), (EO => {
-             "taken" !== EO.outcome ? "refused" !== EO.outcome && "failed" !== EO.outcome ? EO.name !== OO ? (UO.current = "suffixed", pO.current = {
-               name: EO.name,
-               outcome: UO.current
-             }, mO(EO.name), VO({
-               kind: "suffixed",
-               taken: OO,
-               name: EO.name
-             })) : iO() : lO(OO, {
-               kind: "error",
-               message: TO(EO)
-             }) : lO(OO, {
-               kind: "error",
- ... (9 more removed lines; see GitHub link above)
+         })), dD.push({
+           opacity: 1,
+           transform: "translate(-50%, -50%) scale(1.3)"
+         }), this.animate(this.parts.seam, dD, {
+           duration: sD,
+           easing: "linear"
+         });
+         const uD = this.parts.box.querySelector(".GiftBoxCracks");
+         uD && this.animate(uD, [{
+           opacity: 0
+         }, {
+           opacity: 1
+         }], {
+           duration: sD,
+           easing: "steps(3, end)"
+         });
+ ... (112 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L403-L485` → after: `L491-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L491-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L491-L550) · [Before (L403-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L403-L485)

```diff
-       }), [bO, zO]), (0, kO.useEffect)((() => {
-         if (null === zO) return;
-         const OO = KO.current && "hh" === UO.current && EO.isLoggedIn();
-         KO.current = !1, vO.current = null, "noAccount" === (null === hO || void 0 === hO ? void 0 : hO.kind) && VO(null), OO && mO(zO), ZO.current && (ZO.current = !1, DO(!1), qO(OO ? zO : JO))
-       }), [zO]);
-       const xO = "error" === (null === hO || void 0 === hO ? void 0 : hO.kind) ? hO.message : "noAccount" === (null === hO || void 0 === hO ? void 0 : hO.kind) ? yO("homePage:onboardingNameNoAccount") : null;
-       return {
-         field: (0, GO.jsxs)("div", {
-           className: "OnboardingNameField",
-           ref: sO,
-           onFocus: OO => {
-             OO.target === dO.current && wO(!0)
-           },
-           children: [(0, GO.jsx)("div", {
-             className: "OnboardingSubtitle",
-             children: yO("general:name")
- ... (67 more removed lines; see GitHub link above)
+         ED("pop", FD), ED("sparkle", FD, 2);
+         const {
+           x: xD,
+           y: dD,
+           floorY: uD
+         } = this.boxCentre();
+         null === kD || void 0 === kD || kD.burst(xD, dD, JD.burstParticles, uD), this.at(sD(JD.revealAt), (() => {
+           this.reveal()
+         })), this.at(sD(JD.cardAt), (() => {
+           this.setPhase("card")
+         })), this.at(sD(JD.buttonsAt), (() => {
+           this.setPhase("done")
+         }))
+       }
+       reveal() {
+         const {
+ ... (44 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L490` → after: `L601-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L601-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L601-L605) · [Before (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L490)

```diff
-       return OO < 500
+       const JD = RD[DD];
+       return {
+         ...JD,
+         burstAt: JD.chargeMs + JD.hitStopMs
+       }
```

#### 28. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L494` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L700-L701) · [Before (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L494)

```diff
-       return OO < 320
+       let [JD, FD] = DD;
+       return JD + Math.random() * (FD - JD)
```

#### 29. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L497-L521` → after: `L704-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L704-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L704-L766) · [Before (L497-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L497-L521)

```diff
-     function AO() {
-       const OO = {
-           finished: !1,
-           signIn: !1
-         },
-         yO = {
-           press: null
-         };
-       return BO.NotificationProvider.showCustomPopup({
-         body: EO => (0, GO.jsx)(eO, {
-           onFinish: yO => {
-             OO.finished || ((0, tO.h)(), yO && (0, tO.x)(), OO.finished = !0, OO.signIn = yO, EO())
-           },
-           doneRef: yO
-         }),
-         middleScreenPopupClassName: "OnboardingPopup",
- ... (9 more removed lines; see GitHub link above)
+     function WD(DD) {
+       return DD[Math.floor(Math.random() * DD.length)]
+     }
+     class AD {
+       constructor(DD, JD) {
+         var FD, kD, sD;
+         this.canvas = DD, this.options = JD, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const JD = Math.min(DD - this.lastAt, 50);
+           this.lastAt = DD, this.spawnLingering(JD), this.step(JD), this.draw();
+           const FD = DD < this.embersUntil || DD < this.rainUntil;
+           this.frame = this.particles.length > 0 || FD ? requestAnimationFrame(this.Yj) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+         }, this.context = DD.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, JD.phone ? 1.5 : 2), this.sprites = (FD = JD.wrap, kD = oD[JD.tier], sD = this.scale, {
+           burst: QD[FD](sD),
+           spark: OD(kD, sD),
+           rain: [lD("#ffc83d", sD, 16), vD("#ffc83d", sD), vD("#fff1b8", sD)]
+         }), this.resize()
+ ... (47 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L523` → after: `L768-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L768-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L768-L885) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L523)

```diff
-       })
+       }
+       burst(DD, JD, FD, kD) {
+         const sD = XD[this.options.wrap];
+         for (let UD = 0; UD < this.count(FD); UD++) {
+           const FD = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
+             UD = wD(sD.speed);
+           this.add({
+             sprite: WD(this.sprites.burst),
+             x: DD + 30 * (Math.random() - .5),
+             y: JD,
+             vx: Math.cos(FD) * UD,
+             vy: Math.sin(FD) * UD,
+             gravity: sD.gravity,
+             drag: sD.drag,
+             spin: 14 * (Math.random() - .5),
+             flutterSpeed: sD.flutter ? wD([8, 16]) : 0,
+ ... (102 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L528-L529` → after: `L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L896) · [Before (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L528-L529)

```diff
-         onFinish: yO,
-         doneRef: EO
+         request: JD
```

#### 32. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L533-L572` → after: `L900-L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L900-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L900-L958) · [Before (L533-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L533-L572)

```diff
-       } = (0, nO.B)(), [BO, HO] = (0, kO.useState)(!1), gO = (0, kO.useRef)(!1), wO = PO((() => {
-         yO(gO.current)
-       })), bO = OO => {
-         gO.current = OO, HO(OO), wO.submit()
-       };
-       (0, kO.useEffect)((() => {
-         !wO.busy && BO && HO(!1)
-       }), [wO.busy, BO]);
-       const DO = wO.busy ? BO ? "signIn" : "done" : null,
-         UO = OO => ({
-           loading: DO === OO,
-           disabled: !wO.ready || null !== DO && DO !== OO
-         }),
-         RO = wO.ready && !wO.busy ? () => {
-           bO(!1)
-         } : null,
- ... (24 more removed lines; see GitHub link above)
+       } = (0, xD.I)(), {
+         userContext: sD
+       } = (0, rD.b)(), {
+         gift: LD,
+         preview: nD
+       } = JD, {
+         isTouchScreen: qD
+       } = (0, dD.p)(["isTouchScreen"]), ID = function(DD) {
+         var JD;
+         const FD = ND.i.find((JD => JD.id === DD));
+         return null !== (JD = null === FD || void 0 === FD ? void 0 : FD.id) && void 0 !== JD ? JD : "classic"
+       }(LD.wrap), cD = (TD = LD.gems) >= aD[3] ? 3 : TD >= aD[2] ? 2 : 1;
+       var TD;
+       const iD = `${ID}:t${cD}`,
+         [mD] = (0, kD.useState)((() => function(DD, JD) {
+           const [FD] = DD.cosmeticPacks;
+ ... (43 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L574-L589` → after: `L960-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L960-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L960-L1017) · [Before (L574-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L574-L589)

```diff
-       (0, kO.useEffect)((() => (EO.press = RO, () => {
-         EO.press = null
-       })));
-       const [ZO, JO] = (0, kO.useState)(!1), pO = function(OO) {
-         const [yO, EO] = (0, kO.useState)(!1);
-         return (0, kO.useLayoutEffect)((() => {
-           if (OO) return (0, dO.d)((OO => {
-             let {
-               height: yO
-             } = OO;
-             EO(WO(yO))
-           }))
-         }), [OO]), OO && yO
-       }(wO.hadFocus), mO = (0, kO.useRef)(null);
-       (0, kO.useLayoutEffect)((() => {
-         pO && mO.current && (mO.current.scrollTop = 0)
+       (0, GD.h)("paused"), (0, kD.useEffect)((() => {
+         const DD = setTimeout((() => {
+           OD(!0)
+         }), UJ);
+         return () => {
+           clearTimeout(DD)
+         }
+       }), []), (0, kD.useEffect)((() => {
+         const DD = (0, sJ.b)(),
+           FD = wD.canvas.current,
+           kD = FD && !DD ? new AD(FD, {
+             wrap: ID,
+             tier: cD,
+             phone: qD
+           }) : null,
+           sD = () => {
+ ... (42 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L591` → after: `L1019-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1019-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L1019-L1021) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L591)

```diff
-       const jO = (0, VO.p)(((OO, yO) => rO(yO))) || pO,
+       const WD = () => {
+           (0, fD.b)(JD)
+         },
```

#### 35. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L593` → after: `L1023-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1023-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L1023-L1033) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L593)

```diff
-           JO(!ZO)
+           var DD;
+           nD || (0, uD.reportAnalyticsClick)({
+             id: "gift.open_skip",
+             value: `${iD}:${ED}`
+           }), null === (DD = XD.current) || void 0 === DD || DD.skip()
+         },
+         dJ = vD || lD,
+         uJ = "arrive" === ED || "wait" === ED || "charge" === ED,
+         pJ = "charge" === ED || "reveal" === ED || "card" === ED || "wait" === ED && dJ,
+         zJ = {
+           "--gift-tier": oD[cD]
```

#### 36. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L595-L626` → after: `L1035-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1035-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L1035-L1126) · [Before (L595-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L595-L626)

```diff
-       return (0, kO.useEffect)((() => {
-         (0, tO.q)()
-       }), []), (0, GO.jsxs)("div", {
-         className: zO()("Onboarding", {
-           OnboardingShort: pO
-         }),
-         children: [(0, GO.jsx)(hO.c, {
-           children: LO("homePage:onboardingTitle")
-         }), (0, GO.jsxs)("div", {
-           className: "OnboardingBody",
-           ref: mO,
-           children: [wO.field, (0, GO.jsx)(lO, {
-             moreOptions: ZO,
-             onToggleMoreOptions: sO,
-             moreOptionsBelowPresets: !jO
-           })]
- ... (16 more removed lines; see GitHub link above)
+       return (0, BD.jsx)(zD.d, {
+         className: "GiftOpeningScreen",
+         close: "done" === ED ? WD : pJ ? xJ : () => {},
+         togglePointerLock: !0,
+         forcePointerUnlock: !0,
+         globallyUniqueKey: "giftOpening",
+         closeOnPressBackground: !1,
+         children: (0, BD.jsxs)("div", {
+           className: UD()("GiftOpening", `GiftOpeningTier${cD}`, `GiftOpeningPhase_${ED}`, {
+             GiftOpeningDrawn: vD
+           }),
+           style: zJ,
+           ref: wD.shake,
+           children: [(0, BD.jsx)("div", {
+             className: "GiftOpeningBackdrop"
+           }), (0, BD.jsx)("div", {
+ ... (76 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L628` → after: `L1128-L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1128-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L1128-L1142) · [Before (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L628)

```diff
-               bO(!1)
+               var DD;
+               ("wait" !== ED || dJ) && (null === (DD = XD.current) || void 0 === DD || DD.tap())
+             }
+           }), pJ && (0, BD.jsxs)(jD.l, {
+             className: "GiftOpeningSkip",
+             onClick: xJ,
+             children: [FD("giftOpening:skip"), " ", (0, BD.jsx)(tD.e, {
+               name: "arrow-right"
+             })]
+           }), "done" === ED && (0, BD.jsx)(VD, {
+             gift: LD,
+             preview: nD,
+             analyticsValue: iD,
+             onReplay: () => {
+               gD(RD + 1)
```

#### 38. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L630` → after: `L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L1144) · [Before (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L630)

```diff
-             children: LO("homePage:onboardingDone")
+             onClose: WD
```

#### 39. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L632` → after: `L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L1146) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L632)

```diff
-         })]
+         })
```

#### 40. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L636` → after: `L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L1150) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L636)

```diff
-   38308: (OO, yO, EO) => {
+   38043: (DD, JD, FD) => {
```

#### 41. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L640-L672` → after: `L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L1154) · [Before (L640-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L640-L672)

```diff
-     var kO = EO(2436),
-       LO = EO(1812);
-     const zO = new class {
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
-       }
-       save(OO, yO) {
-         OO !== this.userContext && this.sendHeld(), this.userContext = OO;
-         for (const [kO, LO] of yO) this.pending.set(kO, LO);
-         if (null !== this.timer) return;
-         const EO = this.lastSentAt + 1100 - Date.now();
-         EO <= 0 ? this.send(OO) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), EO), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
- ... (17 more removed lines; see GitHub link above)
+     var kD = FD(3278);
```

#### 42. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L674-L681` → after: `L1156-L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1156-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L1156-L1157) · [Before (L674-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L674-L681)

```diff
-     function nO(OO, yO) {
-       for (const [EO, kO] of yO) OO.setPlayerCosmetics(EO, kO);
-       if (null === kO.gameBridge.latest("connectedGame").websocketUrl) zO.save(OO, yO);
-       else
-         for (const [EO, LO] of yO) kO.gameBridge.send("updateMyCosmetic", {
-           nk: EO,
-           dk: LO
-         })
+     function sD(DD) {
+       return DD === (0, kD.e)().XE ? (0, kD.e)().pY : DD
```

#### 43. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L684-L689` → after: `L1160-L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1160-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L1160-L1163) · [Before (L684-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L684-L689)

```diff
-   37762: (OO, yO, EO) => {
-     EO.d(yO, {
-       e: () => UO,
-       f: () => HO,
-       j: () => wO,
-       l: () => gO
+   38034: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       soundManager: () => ZD,
+       soundVolumes: () => ID
```

#### 44. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L691-L695` → after: `L1165-L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1165-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L1165-L1192) · [Before (L691-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L691-L695)

```diff
-     var kO = EO(685),
-       LO = EO(1418),
-       zO = EO(1363),
-       nO = EO(1286),
-       dO = EO(2149);
+     var kD = FD(12619),
+       sD = FD(870),
+       UD = FD(7616),
+       xD = FD(12612),
+       dD = FD(38040),
+       uD = FD(38095),
+       pD = FD(38043),
+       zD = FD(439),
+       jD = FD.n(zD),
+       tD = FD(3278),
+       eD = FD(38087),
+       yD = FD(22),
+       hD = FD(18),
+       rD = FD(38047),
+       GD = FD(38054),
+       BD = FD(38059),
+ ... (12 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L697-L700` → after: `L1194-L1205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1194-L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L1194-L1205) · [Before (L697-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L697-L700)

```diff
-       offline: "homePage:onboardingNameNoAccount",
-       outdated: "general:updatedReloading",
-       busy: "homePage:changeNameTooFast",
-       server: "homePage:changeNameFailed"
+       stop: () => cD,
+       fade: () => cD,
+       rate: () => cD,
+       stopsAtOnce: () => !1,
+       isAlive: () => !1,
+       getDurationMs: () => 0,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => cD,
+       setPannerAttr: () => cD,
+       setPosition: () => cD,
+       setMuffle: () => cD
```

#### 46. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L702-L727` → after: `L1207-L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1207-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L1207-L1324) · [Before (L702-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L702-L727)

```diff
- 
-     function HO(OO) {
-       return BO[OO]
-     }
- 
-     function QO(OO) {
-       return (0, dO.d)(OO) ? "outdated" : OO instanceof kO.b ? 429 === OO.httpCode ? "busy" : "server" : "offline"
-     }
- 
-     function hO(OO, yO, EO) {
-       return (0, nO.postJsonWithMetricsCookiesAndJsonResponse)(`${zO.clientSideServerUrls.indexUrl}${yO}`, EO, {
-         retries: 3
-       }, OO.getMetricsCookies()).catch((OO => (console.error("Bad response from the server when trying to change name:", yO, OO), {
-         outcome: "failed",
-         failure: QO(OO)
-       })))
- ... (10 more removed lines; see GitHub link above)
+     class CD {
+       constructor(DD, JD) {
+         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new uD.f, this._volumeMultiplier.setMultiplierType("globalVolume", JD), this._howl = (0, dD.countDecodesAs)(new UD.Howl({
+           src: [...(0, kD.z)(DD).src],
+           pool: 15
+         }), "sound"), this._howl.once("loaderror", (() => {
+           this._loadFailed = !0
+         }))
+       }
+       play() {
+         let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const JD = this._howl.play(xD.c);
+         DD && this._howl.loop(!0, JD);
+         let FD = 1;
+         (0, xD.e)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), JD);
+         const kD = {
+ ... (102 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L730-L762` → after: `L1327-L1332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1327-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L1327-L1332) · [Before (L730-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L730-L762)

```diff
-     async function gO(OO) {
-       const yO = await hO(OO, "/index/name/random", {});
-       return VO(yO) ? yO : "err" in yO ? tO(yO.err) : (OO.setPlayerName(yO.name), {
-         outcome: "changed",
-         name: yO.name
-       })
-     }
-     async function wO(OO, yO) {
-       const EO = await hO(OO, "/index/name/update", {
-         name: yO
-       });
-       return VO(EO) ? EO : "err" in EO ? tO(EO.err) : EO.nameExists ? {
-         outcome: "taken"
-       } : (OO.setPlayerName(yO), {
-         outcome: "changed",
-         name: yO
- ... (17 more removed lines; see GitHub link above)
+     const ZD = new class {
+       constructor() {
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new rD.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yD.h.subscribe("appManagerUpdated|soundVolume", (DD => {
+           const JD = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
+           for (const FD of JD) FD.setGlobalVolume(DD)
+         }))
```

#### 48. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L764-L765` → after: `L1334-L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L1334-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/269.js#L1334-L1423) · [Before (L764-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/269.js#L764-L765)

```diff
-       return {
-         outcome: "taken"
+       play(DD, JD) {
+         var FD;
+         let UD, xD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (FD = (0, tD.e)()) || void 0 === FD ? void 0 : FD.pY,
+           dD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eD.c,
+           uD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : eD.e,
+           zD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         var yD;
+         (0, tD.e)() ? UD = !!Array.isArray(xD) || (0, pD.b)(xD) !== (null === (yD = (0, tD.e)()) || void 0 === yD ? void 0 : yD.pY): UD = !1;
+         const hD = (0, kD.o)(DD),
+           GD = this.loadSound(UD ? this.spatialSounds : this.stereoSounds, DD);
+         if (!UD) {
+           const DD = GD.play(zD);
+           return DD.setRelativeVolume(JD), DD
+         }
+         const BD = (0, tD.e)(),
+           LD = Array.isArray(xD) ? xD : BD.wZ.PB(xD),
+ ... (74 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/270.js` (bgtm8b.a4ed267c → f5x29.8b65fa83)

- **File**: `bundles/bloxd.io/chunks/js/270.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3)

#### 1. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L2)

```diff
- export const ids = [270];
+ export const ids = [268, 270];
```

#### 2. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L4-L16` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L4-L7) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L4-L16)

```diff
-   37905: (OO, yO, EO) => {
-     EO.d(yO, {
-       b: () => Qy,
-       f: () => oy,
-       g: () => Ay,
-       j: () => Wy,
-       m: () => Sy,
-       n: () => Jy,
-       q: () => jy,
-       u: () => sy,
-       y: () => ly,
-       C: () => ey,
-       E: () => iy
+   41756: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       openTeamRace: () => LJ,
+       showTeamRaceResult: () => SJ
```

#### 3. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L18-L53` → after: `L9-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L9-L37) · [Before (L18-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L18-L53)

```diff
-     var kO = EO(849),
-       LO = EO(21),
-       zO = EO(92),
-       nO = EO(1962),
-       dO = EO(6444),
-       BO = EO(5498),
-       HO = EO(5504),
-       QO = EO(5611),
-       hO = EO(5605),
-       VO = EO(32);
-     const {
-       windows: tO,
-       target: gO,
-       stepDown: wO,
-       stepUp: bO,
-       noGain: DO,
- ... (20 more removed lines; see GitHub link above)
+     FD(4503), FD(38993), FD(39001);
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(66),
+       xD = FD(1447),
+       dD = FD(1748),
+       uD = FD(38034),
+       pD = FD(4054),
+       zD = FD(1788),
+       jD = FD(2342),
+       tD = FD(1862),
+       eD = (FD(5007), FD(2227)),
+       yD = FD(3881),
+       hD = FD(4664),
+       rD = FD(2983),
+       GD = FD(1984),
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L56-L61` → after: `L40-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L40-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L40-L46) · [Before (L56-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L56-L61)

```diff
-     function ZO(OO, yO, EO) {
-       const {
-         fast: kO,
-         masked: LO,
-         longFrame: zO,
-         paced: nO
+     function bD(DD) {
+       return `TeamRaceTeam-${DD}`
+     }
+ 
+     function TD(DD) {
+       let {
+         team: JD
```

#### 5. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L63-L333` → after: `L48-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L48-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L48-L56) · [Before (L63-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L63-L333)

```diff
-       return !zO && (kO && !nO || yO) ? LO && !EO ? "hold" : "rise" : LO ? OO.dropping ? "break" : "hold" : (zO ? kO || yO : kO && !EO) ? "hold" : "break"
-     }
-     const vO = tO.windowMs,
-       JO = tO.settleMs,
-       pO = tO.graceMs,
-       mO = tO.minIntervals,
-       jO = 1e3 * mO / vO,
-       sO = Math.floor(1e4 / vO),
-       oO = DO.backoffMs,
-       iO = DO.maxMs;
-     class lO {
-       constructor(OO, yO) {
-         let {
-           lowest: EO,
-           startStep: kO = 0,
-           noGain: LO = null,
- ... (255 more removed lines; see GitHub link above)
+       const {
+         t: FD
+       } = (0, xD.I)();
+       return (0, ZD.jsxs)("span", {
+         className: sD()("TeamRaceTeamName", bD(JD)),
+         children: [(0, ZD.jsx)(CD.b, {
+           team: JD
+         }), " ", VD(FD, JD)]
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L341-L344` → after: `L60-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L60-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L60-L65) · [Before (L341-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L341-L344)

```diff
-       var yO;
-       const EO = Math.floor(OO + 1e-6),
-         kO = null !== (yO = xO[EO]) && void 0 !== yO ? yO : "many";
-       return OO - EO < .001 ? kO : `${kO} plus`
+       const [JD, FD] = DD.teams, kD = JD.superGems + FD.superGems;
+       if (kD <= 0 || JD.superGems === FD.superGems) return [50, 50];
+       const sD = JD.superGems > FD.superGems,
+         [UD, xD] = sD ? [JD.superGems, FD.superGems] : [FD.superGems, JD.superGems],
+         dD = xD > 0 ? Math.min(Math.ceil(100 * UD / kD), 99) : 100;
+       return sD ? [dD, 100 - dD] : [100 - dD, dD]
```

#### 7. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L349-L350` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L70) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L349-L350)

```diff
-         fps: yO,
-         targetFps: EO
+         race: JD
```

#### 8. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L354-L357` → after: `L73-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L73-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L73-L140) · [Before (L354-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L354-L357)

```diff
-         cleanShare: kO,
-         dropShare: LO
-       } = HO.d.target;
-       return yO >= EO * kO ? "fps at target" : yO < EO * LO ? "fps dropping" : "fps near target"
+         t: FD
+       } = (0, xD.I)(), [kD, dD] = JD.teams, uD = iD(JD), pD = uD[0], [zD, jD] = (0, UD.useState)(50);
+       return (0, UD.useEffect)((() => {
+         const DD = requestAnimationFrame((() => {
+           jD(pD)
+         }));
+         return () => {
+           cancelAnimationFrame(DD)
+         }
+       }), [pD]), (0, ZD.jsxs)("div", {
+         className: "TeamRaceVersus",
+         children: [(0, ZD.jsx)("div", {
+           className: "TeamRaceVersusTeams",
+           children: JD.teams.map(((DD, kD) => {
+             let {
+               team: xD
+ ... (52 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L362-L363` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L145) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L362-L363)

```diff
-         dpr: yO,
-         displayScale: EO
+         race: JD
```

#### 10. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L365` → after: `L147-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L147-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L147-L171) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L365)

```diff
-       return null === EO ? "display scale none" : Math.abs(yO - EO) < .001 ? "display scale same" : "display scale zoomed"
+       const {
+         t: FD,
+         selectedLanguage: kD
+       } = (0, xD.I)();
+       if (Date.now() >= JD.endsAtMs) {
+         const DD = (0, xD.i)(kD.code, "teamRace:raceOver", JD.fixAtMs, {
+           day: "numeric",
+           month: "short"
+         });
+         return (0, ZD.jsx)("span", {
+           className: "TeamRaceOver SmallTextBold",
+           children: FD("teamRace:raceOver", {
+             date: DD
+           })
+         })
+       }
+ ... (9 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L368-L372` → after: `L176-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L176-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L176-L178) · [Before (L368-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L368-L372)

```diff
-     function XO() {
-       var OO, yO;
-       if ("undefined" === typeof document) return !1;
-       const EO = document;
-       return null !== (null !== (OO = null !== (yO = EO.fullscreenElement) && void 0 !== yO ? yO : EO.webkitFullscreenElement) && void 0 !== OO ? OO : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
+     function MD(DD) {
+       var JD;
+       return null !== (JD = DD.hyperPack) && void 0 !== JD ? JD : null
```

#### 12. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L392-L393` → after: `L181-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L181-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L181-L191) · [Before (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L392-L393)

```diff
-     function Oy() {
-       return (0, BO.I)(LO.e.get("clientEscMenuOptions").pixelScale) * (0, BO.D)()
+     function ND(DD, JD) {
+       return "gloves" === JD ? {
+         pack: MD(DD),
+         cut: !1
+       } : "boots" === JD && null !== DD.restPack ? {
+         pack: DD.restPack,
+         cut: !1
+       } : {
+         pack: DD.topPack,
+         cut: "boots" === JD
+       }
```

#### 13. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L396-L402` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L194-L195) · [Before (L396-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L396-L402)

```diff
-     function yy() {
-       const OO = Oy(),
-         yO = (0, BO.n)(OO);
-       return (0, hO.c)() ? function(OO, yO) {
-         const EO = Uy(OO, yO) + 1;
-         return OO.slice(EO < OO.length ? EO : 0)
-       }(yO, OO) : null === (0, hO.j)() ? yO : yO.slice(Uy(yO, OO))
+     function aD(DD, JD) {
+       return null === ND(DD, JD).pack
```

#### 14. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L406-L423` → after: `L198-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L198-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L198-L204) · [Before (L406-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L406-L423)

```diff
-     function ky() {
-       if (null === Ey) {
-         const OO = new URLSearchParams(window.location.search).get("stepProbe"),
-           {
-             keepShare: yO,
-             weakKeepShare: EO
-           } = HO.d.probe;
-         if (null === OO) Ey = {
-           share: (0, QO.f)() ? EO : 0,
-           byUrl: !1
-         };
-         else {
-           const kO = Number(OO),
-             LO = 1 === kO ? (0, PO.f)() ? EO : yO : kO > .5 && kO < 1 ? kO : 0;
-           0 !== kO && 0 === LO && console.warn(`?stepProbe=${OO} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Ey = {
-             share: LO,
- ... (2 more removed lines; see GitHub link above)
+     function RD(DD, JD) {
+       var FD, kD;
+       if ("gloves" === JD) {
+         var sD, UD;
+         const JD = MD(DD);
+         return null !== (sD = null === JD ? null : null === (UD = (0, LD.i)(JD)) || void 0 === UD ? void 0 : UD.cosmetics) && void 0 !== sD ? sD : {
+           hands: YD
```

#### 15. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L426` → after: `L207-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L207-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L207-L213) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L426)

```diff
-       return Ey
+       const {
+         pack: xD,
+         cut: dD
+       } = ND(DD, JD), uD = null !== (FD = null === xD ? null : null === (kD = (0, LD.i)(xD)) || void 0 === kD ? void 0 : kD.cosmetics) && void 0 !== FD ? FD : GD.d[ED].cosmetics;
+       return dD ? {
+         shoes: uD.shoes
+       } : uD
```

#### 16. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L429-L430` → after: `L216-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L216-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L216-L252) · [Before (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L429-L430)

```diff
-     function Ly() {
-       return ky().share
+     function HD(DD) {
+       var JD;
+       let {
+         prizes: FD,
+         piece: kD,
+         className: UD,
+         onOpen: dD
+       } = DD;
+       const {
+         t: uD
+       } = (0, xD.I)(), {
+         pack: pD,
+         cut: jD
+       } = ND(FD, kD), tD = "gloves" === kD ? function(DD) {
+         var JD, FD;
+         const kD = MD(DD);
+ ... (21 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L433-L434` → after: `L255-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L255-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L255-L267) · [Before (L433-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L433-L434)

```diff
-     function zy() {
-       return ky().byUrl ? eO : AO
+     function oD(DD, JD) {
+       const {
+         topPack: FD,
+         restPack: kD
+       } = DD, sD = MD(DD);
+       return (0, UD.useMemo)((() => ({
+         cosmetics: RD({
+           topPack: FD,
+           restPack: kD,
+           hyperPack: sD
+         }, JD),
+         emote: null
+       })), [FD, kD, sD, JD])
```

#### 18. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L437-L439` → after: `L270-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L270-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L270-L289) · [Before (L437-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L437-L439)

```diff
-     function ny() {
-       const OO = VO.i.getItem(zy());
-       return "object" !== typeof OO || null === OO || "string" !== typeof OO.gpu ? null : OO
+     function gD(DD) {
+       let {
+         prizes: JD,
+         piece: FD,
+         name: kD
+       } = DD;
+       const sD = oD(JD, FD);
+       return (0, ZD.jsx)("div", {
+         className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
+         role: "img",
+         "aria-label": kD,
+         children: (0, ZD.jsx)(nD.e, {
+           outfit: sD,
+           fallback: (0, ZD.jsx)(HD, {
+             prizes: JD,
+             piece: FD,
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L442-L447` → after: `L292-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L292-L293) · [Before (L442-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L442-L447)

```diff
-     function dy(OO) {
-       return {
-         untilEpochMs: Date.now() + (OO.untilMs - performance.now()),
-         backoffMs: OO.backoffMs,
-         fps: OO.fps
-       }
+     function vD(DD, JD) {
+       return "gloves" === JD || "boots" === JD && (null !== DD.restPack || null === DD.topPack)
```

#### 20. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L451-L455` → after: `L297-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L297-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L297-L329) · [Before (L451-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L451-L455)

```diff
-       return void 0 === OO || "number" !== typeof OO.fps ? null : {
-         untilMs: performance.now() + (OO.untilEpochMs - Date.now()),
-         backoffMs: OO.backoffMs,
-         fps: OO.fps
-       }
+       let {
+         prizes: JD,
+         piece: FD,
+         reveal: kD = !1,
+         onOpen: dD,
+         name: uD = "",
+         children: pD
+       } = DD;
+       const {
+         t: zD
+       } = (0, xD.I)(), jD = (0, UD.useRef)(null);
+       return (0, cD.b)(jD), (0, ZD.jsxs)("div", {
+         className: sD()("TeamRaceHero", {
+           TeamRaceHeroReveal: kD
+         }),
+         children: [(0, ZD.jsx)("div", {
+ ... (17 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L460-L464` → after: `L333-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L333-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L333-L343) · [Before (L460-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L460-L464)

```diff
-       if (null === Hy) {
-         const OO = new URLSearchParams(window.location.search).get("msaa");
-         Hy = LO.e.get("clientEscMenuOptions").antiAliasing && ("0" === OO || "1" !== OO && !(0, dO.e)("antiAliasing") && (0, PO.f)())
-       }
-       return Hy
+       return (0, ZD.jsx)("div", {
+         className: "TeamRaceBurst",
+         "aria-hidden": !0,
+         children: Array.from({
+           length: 8
+         }, ((DD, JD) => (0, ZD.jsx)("span", {
+           style: {
+             transform: `rotate(${45*JD}deg)`
+           }
+         }, JD)))
+       })
```

#### 22. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L468-L469` → after: `L347-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L347-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L347-L358) · [Before (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L468-L469)

```diff
-       const yO = "number" === typeof OO ? Date.now() - OO : -1;
-       return yO >= 0 && yO < SO
+       let {
+         team: JD
+       } = DD;
+       const {
+         t: FD
+       } = (0, xD.I)();
+       return (0, ZD.jsxs)("span", {
+         className: sD()("TeamRaceBadge", bD(JD)),
+         children: [(0, ZD.jsx)(zD.e, {
+           name: "award"
+         }), FD("teamRace:profileBadge")]
+       })
```

#### 23. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L473-L474` → after: `L361-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L361-L362) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L473-L474)

```diff
-     function ty() {
-       return Vy ??= (0, zO.getDeviceDefaultPixelScale)(), gy(Vy)
+     function QD(DD) {
+       return "rest" === DD ? "boots" : "skin"
```

#### 24. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L477-L479` → after: `L365-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L365-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L365-L372) · [Before (L477-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L477-L479)

```diff
-     function gy(OO) {
-       const yO = LO.e.get("clientEscMenuOptions");
-       return yO.pixelSmoothing && !(0, dO.e)("pixelScale") && yO.pixelScale === OO
+     function XD(DD, JD, FD) {
+       return "gloves" === FD ? function(DD, JD) {
+         return null === JD ? DD("teamRace:skinGloves") : (0, fD.j)(JD)
+       }(DD, MD(JD)) : "boots" === FD ? function(DD, JD) {
+         return null === JD ? DD("teamRace:skinBoots") : (0, fD.j)(JD)
+       }(DD, JD.restPack) : function(DD, JD) {
+         return null === JD ? DD("teamRace:fullSkin") : (0, fD.j)(JD)
+       }(DD, JD.topPack)
```

#### 25. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L481-L482` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L374) · [Before (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L481-L482)

```diff
-     let wy = null,
-       by = 0;
+     const wD = "\0";
```

#### 26. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L484-L498` → after: `L376-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L376-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L376-L392) · [Before (L484-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L484-L498)

```diff
-     function Dy() {
-       if (null === wy || by !== Oy()) {
-         var OO;
-         by = Oy();
-         const yO = Number(null !== (OO = new URLSearchParams(window.location.search).get(MO)) && void 0 !== OO ? OO : ""),
-           EO = yy();
-         if (yO > 0 && yO <= 1) wy = (0, BO.y)(EO, EO[0] / yO);
-         else {
-           const OO = ny(),
-             yO = Uy(EO, Oy()),
-             kO = !(0, PO.o)() && hy(null === OO || void 0 === OO ? void 0 : OO.heldAt) && (null === OO || void 0 === OO ? void 0 : OO.heldTarget) === Oy() ? null === OO || void 0 === OO ? void 0 : OO.heldN : void 0;
-           wy = "number" === typeof kO ? Math.min(yO, (0, BO.y)(EO, kO)) : yO
-         }
-       }
-       return wy
+     function WD(DD) {
+       let {
+         labelKey: JD,
+         gems: FD,
+         options: kD
+       } = DD;
+       const {
+         t: sD
+       } = (0, xD.I)(), [UD, dD = ""] = sD(JD, {
+         ...kD,
+         gems: wD
+       }).split(wD).map((DD => DD.replace(/^ | $/g, "\xa0")));
+       return (0, ZD.jsxs)(ZD.Fragment, {
+         children: [UD, void 0 === FD ? (0, ZD.jsx)(SD.f, {}) : (0, ZD.jsx)(SD.d, {
+           amount: FD
+         }), dD]
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L502` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L396) · [Before (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L502)

```diff
-       return (0, BO.y)(OO, (0, BO.B)(yO))
+       return null !== JD && JD <= DD.topPlaces ? "top" : null !== JD && JD <= DD.prizePlaces ? "skin" : "rest"
```

#### 28. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L505-L514` → after: `L399-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L399-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L399-L449) · [Before (L505-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L505-L514)

```diff
-     function Ry(OO, yO, EO) {
-       const kO = OO.length - 1,
-         LO = Uy(OO, yO);
-       if (!(0, zO.isMobile)()) {
-         const yO = OO[LO] * HO.d.pixels.desktopCeilingRatio - 1e-9;
-         let zO = LO;
-         for (; zO < kO && OO[zO + 1] < yO;) zO++;
-         return Math.max(EO, zO)
-       }
-       return Ly() > 0 && ((0, PO.f)() || (0, QO.f)()) ? kO : Math.min(kO, Math.max(EO, LO + HO.d.pixels.mobileRungsBelowStart))
+     function DJ(DD) {
+       let {
+         race: JD,
+         team: FD,
+         openPrize: kD
+       } = DD;
+       const {
+         t: sD
+       } = (0, xD.I)(), UD = JD.prizes[FD], dD = VD(sD, FD), uD = null === JD.result && JD.own.team === FD && JD.own.superGems > 0 ? QD(AD(JD, JD.own.place)) : null, pD = [{
+         piece: "skin",
+         title: sD("teamRace:topPlayers", {
+           places: JD.prizePlaces,
+           team: dD
+         })
+       }, {
+         piece: "boots",
+ ... (35 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L517` → after: `L452-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L452-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L452-L495) · [Before (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L517)

```diff
-     function Ky(OO, yO) {
+     function JJ(DD) {
+       let {
+         prizes: JD,
+         piece: FD,
+         title: kD,
+         own: UD = !1,
+         className: dD,
+         onOpen: uD
+       } = DD;
+       const {
+         t: pD
+       } = (0, xD.I)(), jD = XD(pD, JD, FD);
+       return (0, ZD.jsxs)("button", {
+         type: "button",
+         className: sD()("TeamRaceTier", `TeamRaceTier-${FD}`, dD, {
+           TeamRaceTierOwn: UD
+ ... (28 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L519-L523` → after: `L497-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L497-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L497-L521) · [Before (L519-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L519-L523)

```diff
-       const kO = yO.indexOf(null !== (EO = OO.failedUpN) && void 0 !== EO ? EO : -1);
-       return kO >= 0 && hy(OO.failedUpAt) ? {
-         step: kO,
-         untilMs: performance.now() + HO.d.stepUp.failWaitsMs[0]
-       } : null
+       let {
+         race: FD,
+         close: kD
+       } = DD;
+       (0, eD.usePurchasesAllowed)(), (0, hD.k)();
+       const sD = null !== (JD = FD.hyperBonus) && void 0 !== JD ? JD : null;
+       return null === sD || Date.now() >= FD.endsAtMs ? null : sD.subscribed ? (0, ZD.jsx)("div", {
+         className: "TeamRaceHyperLine",
+         children: (0, ZD.jsx)(WD, {
+           labelKey: "teamRace:hyperYours",
+           gems: sD.dailySuperGems
+         })
+       }) : (0, yD.o)() && (0, eD.subscriptionsSold)() ? (0, ZD.jsx)(rD.c, {
+         className: "HyperRankOneOff TeamRaceHyperLine",
+         analyticsClick: {
+           id: "team_race.hyper_rank_subscribe"
+ ... (9 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L530-L531` → after: `L524-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L524-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L524-L538) · [Before (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L530-L531)

```diff
-     function Zy() {
-       for (const OO of Gy) OO()
+     function kJ(DD) {
+       let {
+         prizes: JD,
+         openPrize: FD
+       } = DD;
+       const {
+         t: kD
+       } = (0, xD.I)();
+       return (0, ZD.jsx)(JJ, {
+         prizes: JD,
+         piece: "gloves",
+         title: kD("teamRace:hyperPiece"),
+         className: "TeamRaceHyperPiece",
+         onOpen: FD
+       })
```

#### 32. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L534-L535` → after: `L544-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L544-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L544-L595) · [Before (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L534-L535)

```diff
-     function vy() {
-       return Fy ? null : (xy(), null === cy ? (null !== Vy || null !== (0, zO.peekGpuVendor)() ? ty() : gy(1)) ? Dy() : null : ty() ? cy.currentStep() : null)
+     function dJ(DD) {
+       let {
+         race: JD,
+         team: FD,
+         piece: kD,
+         back: UD
+       } = DD;
+       const {
+         t: dD
+       } = (0, xD.I)(), uD = JD.prizes[FD], pD = VD(dD, FD), jD = oD(uD, kD);
+       return (0, ZD.jsxs)("div", {
+         className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
+         children: [(0, ZD.jsx)("div", {
+           className: "PremiumCurrencyPurchaseTitle SmallTextBold",
+           children: XD(dD, uD, kD)
+         }), (0, ZD.jsxs)("div", {
+ ... (36 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L538-L543` → after: `L598-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L598-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L598-L612) · [Before (L538-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L538-L543)

```diff
-     function Jy() {
-       const OO = vy();
-       if (null === OO) return null;
-       const yO = yy(),
-         EO = yO[Math.min(OO, yO.length - 1)];
-       return EO === py() ? null : EO
+     function uJ(DD, JD) {
+       const [FD, kD] = (0, UD.useState)(null);
+       return [null === FD ? null : (0, ZD.jsx)(dJ, {
+         race: DD,
+         team: FD.team,
+         piece: FD.piece,
+         back: () => {
+           kD(null)
+         }
+       }), function(DD) {
+         kD({
+           team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JD,
+           piece: DD
+         })
+       }]
```

#### 34. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L546-L547` → after: `L615-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L615-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L615-L640) · [Before (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L546-L547)

```diff
-     function py() {
-       return (0, BO.r)(LO.e.get("clientEscMenuOptions").pixelScale, (0, BO.D)())
+     function pJ(DD) {
+       let {
+         race: JD
+       } = DD;
+       const {
+         t: FD
+       } = (0, xD.I)(), {
+         team: kD,
+         place: sD,
+         prizeCutoff: UD,
+         superGems: dD
+       } = JD.own, uD = VD(FD, kD);
+       if (null !== JD.result) return null;
+       if (dD > 0 && "rest" !== AD(JD, sD) || null === UD) return null;
+       const pD = Math.max(UD - dD + 1, 1);
+       return (0, ZD.jsx)("span", {
+ ... (10 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L550-L553` → after: `L645-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L645-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L645-L745) · [Before (L550-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L550-L553)

```diff
-     function my() {
-       if (!(0, hO.c)()) return py();
-       const OO = yy();
-       return OO[Uy(OO, Oy())]
+     function tJ(DD) {
+       let {
+         race: JD,
+         team: FD,
+         row: kD,
+         rowKey: UD,
+         open: dD,
+         toggle: uD,
+         openPrize: pD,
+         rowRef: jD
+       } = DD;
+       const {
+         t: tD
+       } = (0, xD.I)(), {
+         place: eD,
+         superGems: yD,
+ ... (85 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L556-L558` → after: `L748-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/3d44ddb8dfdeb7b6832bd70c276e2a5689210788...build/bloxd.io/f5x29.8b65fa83#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L748-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f5x29.8b65fa83/bundles/bloxd.io/chunks/js/270.js#L748-L835) · [Before (L556-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/3d44ddb8dfdeb7b6832bd70c276e2a5689210788/bundles/bloxd.io/chunks/js/270.js#L556-L558)

```diff
-     function jy() {
-       const OO = null === cy ? null : Jy();
-       return null !== OO && OO !== my()
+     function eJ(DD) {
+       let {
+         race: JD,
+         teamState: FD,
+         share: kD,
+         lists: dD,
+         shown: uD,
+         openPrize: pD,
+         openKey: zD,
+         setOpenKey: jD,
+         scrollMemory: tD
+       } = DD;
+       const {
+         t: eD
+       } = (0, xD.I)(), {
+         team: yD,
+ ... (72 more added lines; see GitHub link above)
```
