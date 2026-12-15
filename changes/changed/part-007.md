# Changed — Bundle Modifications Report (Part 007 / 080)

- **Updated at**: `2026-12-16T01:15 JST`
- **Part**: `7 / 80` (**286** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 006](part-006.md) · [Part 008 →](part-008.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/169.js` (wzxp2c.0107583b → f5x29.8b65fa83 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/169.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6)

#### 25. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L237-L238` → after: `L802-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L802-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L802-L832) · [Before (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L237-L238)

```diff
-         }(op).then((op => {
-           To.current === pp && fp(op)
+         }(SJ, pF, !zF, YD),
+         rF = (0, TD.jsx)(tD.f, {
+           tooltipInner: (0, TD.jsx)("div", {
+             children: YD("homePage:quickPlayInfo")
+           }),
+           hoverOnly: !0,
+           children: (0, TD.jsx)(yF, {
+             className: "GameInformationButton",
+             padDefaultFocus: zF,
+             disabled: yJ.requested,
+             onClick: () => {
+               BF()
+             },
+             children: (0, TD.jsxs)("div", {
+               className: "GameInformationButtonInner",
+               children: [zF && !yJ.requested && (0, TD.jsxs)(TD.Fragment, {
+ ... (15 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L240-L245` → after: `L834-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L834-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L834-L893) · [Before (L240-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L240-L245)

```diff
-           To.current === pp && (console.error("Failed to get shader packs", op), fp(null), oo(!0))
-         })).finally((() => {
-           To.current === pp && Np(!1)
-         }))
-       }), [zo, sp, Lp, go]);
-       const [Io, bo] = (0, Zp.useState)(null), jo = null !== (gp = null === (zp = ("listing" === (null === ep || void 0 === ep ? void 0 : ep.kind) ? ep.page.results : (null !== (op = null === ep || void 0 === ep ? void 0 : ep.packs) && void 0 !== op ? op : []).flatMap((pp => pp.l … [truncated]
+           const FD = null !== (0, oD.h)(JD);
+           FD || console.error("Failed to get Custom Game information", JD), DD && (FD ? oJ({
+             ownGame: null
+           }) : (0, OD.navigateToHomePage)())
+         })), oD.b.getFavouriteGames(aD).then((FD => {
+           DD && vJ((DD => ({
+             ...DD,
+             isFavourite: FD.includes(JD)
+           })))
+         })).catch((JD => {
+           console.error("Failed to get favourite games", JD), DD && RJ(!0)
+         })), () => {
+           DD = !1
+         }
+       }), [EJ, gD, eJ.gameNameWithVariation, xF, aD]), (0, GD.useEffect)((() => {
+         null !== HJ && MJ(YD, HJ.ownGame)
+ ... (44 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L247` → after: `L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L895) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L247)

```diff
-         null !== jo && bo(jo)
+         nF && (0, WD.g)()
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L249-L285` → after: `L897-L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L897-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L897-L1221) · [Before (L249-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L249-L285)

```diff
-       const qo = "mine" === xp.section,
-         Co = (0, Ap.p)(sp),
-         io = pp => {
-           "explore" !== xp.section && (pp.stopPropagation(), pp.preventDefault(), ao({
-             section: "explore"
-           }))
-         };
-       return (0, Jp.jsxs)("div", {
-         className: "ShaderPackBrowse AnimFadeIn",
-         children: [(0, Jp.jsx)(bp.b, {
-           onClick: Do,
-           children: Rp(null === Oo ? "homePage:backToGames" : "shaderPackListing:backToSettings")
-         }), (0, Jp.jsxs)("div", {
-           className: "ShaderPackBrowseHeader",
-           children: [(0, Jp.jsxs)("div", {
-             className: "ShaderPackBrowseHeaderRow",
- ... (21 more removed lines; see GitHub link above)
+       const qF = (0, TD.jsx)("div", {
+         className: "GameInformationPageContentAnchor",
+         children: (0, TD.jsx)(ND, {
+           gameNameWithVariation: eJ.gameNameWithVariation
+         })
+       });
+       return (0, TD.jsx)(TD.Fragment, {
+         children: (0, TD.jsxs)("article", {
+           className: hD()("GameInformation", {
+             GameInformationFadeIn: lJ,
+             GameInformationReleaseCountdown: "releaseCountdown" === (null === (dD = PJ.countdownInformation) || void 0 === dD ? void 0 : dD.type)
+           }),
+           children: [fF && (0, TD.jsx)(fD.b, {
+             meta: fF
+           }), (0, TD.jsx)(BJ.c, {
+             inPage: !0
+ ... (309 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L287` → after: `L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L1223) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L287)

```diff
-                   }
+                   })
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L289-L293` → after: `L1225-L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1225-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L1225-L1234) · [Before (L289-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L289-L293)

```diff
-               }), Object.keys(Wp).map((pp => (0, Jp.jsx)(bp.Y, {
-                 active: xp.section === pp,
-                 onClick: () => {
-                   ao({
-                     section: pp
+               }), PJ.description && (0, TD.jsx)("p", {
+                 className: "GameInformationDescription GameInformationDescriptionBelow",
+                 children: PJ.description
+               }), KJ && null === eF && !EJ && (0, TD.jsx)(iD, {
+                 leaderboard: !1,
+                 children: (0, TD.jsx)(GD.Suspense, {
+                   fallback: null,
+                   children: (0, TD.jsx)(KJ, {
+                     gameNameWithVariation: eJ.gameNameWithVariation,
+                     inEventPanel: !1
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L319-L357` → after: `L1238-L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1238-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L1238-L1258) · [Before (L319-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L319-L357)

```diff
-             }), !qo && (0, Jp.jsxs)(bp.Y, {
-               className: Op()("ShaderPackBrowseFilterToggle", {
-                 Open: Gp
-               }),
-               pressed: Gp,
-               onClick: () => {
-                 wp(!Gp)
-               },
-               children: [Rp("shaderPackListing:filter"), " ", (0, Jp.jsx)(Bp.e, {
-                 name: Gp ? "angle-up" : "angle-down"
-               })]
-             }), (0, Jp.jsx)("div", {
-               className: "ShaderPackBrowseSpace"
-             }), vp.featureFlags.settings.canUseShaderPacks && (0, Jp.jsxs)(bp.m, {
-               onClick: () => {
-                 Fp(Ap.V)
- ... (23 more removed lines; see GitHub link above)
+             }), nF && (0, TD.jsx)("div", {
+               className: "GameInformationBottom",
+               children: (0, TD.jsxs)("section", {
+                 className: "LobbyCollection",
+                 children: [(0, TD.jsxs)("div", {
+                   className: hD()("LobbyCollectionHeader", {
+                     SandboxWorldsLobbyCollectionHeader: !0 === PJ.showWorldsInsteadOfCustomLobbies
+                   }),
+                   children: [!0 === PJ.showWorldsInsteadOfCustomLobbies && (0, TD.jsxs)("h2", {
+                     className: "LobbyCollectionTitle",
+                     children: [(0, TD.jsx)(RD.e, {
+                       name: "planet-ringed",
+                       kit: "duotone"
+                     }), (0, TD.jsxs)("div", {
+                       className: "LobbyCollectionTitleText",
+                       children: [(0, TD.jsx)("div", {
+ ... (5 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L359-L364` → after: `L1260-L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1260-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L1260-L1284) · [Before (L359-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L359-L364)

```diff
-                       name: "check"
-                     }), " ", gp]
-                   }), (0, Jp.jsxs)("span", {
-                     children: [null !== op && (0, Jp.jsx)(Bp.e, {
-                       name: "with" === op ? "check" : "xmark"
-                     }), " ", gp]
+                       name: "joystick"
+                     }), (0, TD.jsxs)("div", {
+                       className: "LobbyCollectionTitleText",
+                       children: [(0, TD.jsx)("div", {
+                         className: "LobbyCollectionTitleTextBackground"
+                       }), YD("homePage:customLobbies")]
+                     })]
+                   }), (0, TD.jsx)(eD.X, {
+                     onClick: () => {
+                       sF("explore")
+                     },
+                     active: "explore" === kF,
+                     children: YD("general:explore")
+                   }), (0, TD.jsx)(eD.X, {
+                     onClick: () => {
+                       sF("favourite")
+ ... (9 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L366-L394` → after: `L1286-L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1286-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L1286-L1302) · [Before (L366-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L366-L394)

```diff
-                 })
-               }, pp)
-             })), Co && (0, Jp.jsx)(bp.Y, {
-               className: Op()("ShaderPackBrowseFeature", {
-                 Without: "without" === xp.banned
-               }),
-               active: "with" === xp.banned,
-               pressed: null !== xp.banned,
-               onClick: () => {
-                 const pp = "without" === xp.banned && !Pp.current && (0, Ap.l)(xp);
-                 ao({
-                   banned: (0, Ap.B)(xp.banned),
-                   ...pp && {
-                     withFeatures: [],
-                     withoutFeatures: []
-                   }
- ... (13 more removed lines; see GitHub link above)
+                 }), (0, TD.jsxs)("div", {
+                   className: "CustomLobbyList",
+                   children: [(0, TD.jsxs)("div", {
+                     className: "CustomLobbyListInner",
+                     children: [(0, TD.jsx)(LJ.e, {
+                       label: "Create",
+                       gameNameWithVariation: eJ.gameNameWithVariation,
+                       onClick: () => {
+                         (0, WD.f)(eJ.gameNameWithVariation)
+                       }
+                     }), !0 === wJ && (0, TD.jsx)(LJ.g, {}), !1 === wJ && (0, TD.jsx)(qJ, {
+                       customLobbies: AJ,
+                       favouriteLobbies: JF,
+                       toggleLikeLobby: LF,
+                       showReport: HD.featureFlags.useSocialFeatures && "owned" !== kF
+                     })]
+ ... (1 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L398-L430` → after: `L1306-L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1306-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L1306-L1344) · [Before (L398-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L398-L430)

```diff
-           })]
-         }), (!qo || null !== Io) && (0, Jp.jsx)("div", {
-           className: "ShaderPackBrowseScenes",
-           children: (0, Jp.jsx)(Xp.e, {
-             selected: np,
-             onSelect: cp,
-             imageUrl: pp => null === Io ? null : (0, ap.q)(Vp.clientSideServerUrls.s3Url, Io, pp, "thumb")
-           })
-         }), (0, Jp.jsx)(Mp, {
-           results: ep,
-           loading: Kp,
-           failed: po,
-           onRetry: () => {
-             Zo((pp => pp + 1))
-           },
-           view: xp,
- ... (17 more removed lines; see GitHub link above)
+           }), !nF && qF]
+         })
+       })
+     }
+ 
+     function aJ(DD) {
+       let {
+         variation: JD,
+         isSelected: FD,
+         children: sD
+       } = DD;
+       const pD = pJ.b[JD],
+         jD = (0, xD.n)(JD, (0, xD.o)(pD)),
+         tD = (0, UD.e)(jD),
+         eD = (0, dD.c)([(0, xD.j)(JD, (0, xD.c)(pD))]);
+       return (0, TD.jsxs)(kD.e, {
+ ... (23 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L434` → after: `L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L1348) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L434)

```diff
-   9233: (pp, op, gp) => {
+   9334: (DD, JD, FD) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L436` → after: `L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L1350) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L436)

```diff
-       d: () => Dp
+       b: () => LD
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L438` → after: `L1352-L1360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1352-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L1352-L1360) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L438)

```diff
-     var Zp = gp(1396),
+     var kD = FD(66),
+       sD = FD(1862),
+       UD = FD(1927),
+       xD = FD(3016),
+       dD = FD(1385),
+       uD = FD(1875),
+       pD = FD(1761),
+       zD = FD(1788),
+       jD = FD(1319),
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L440-L441` → after: `L1362-L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1362-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L1362-L1363) · [Before (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L440-L441)

```diff
-       zp = gp(1521),
-       Op = gp(1620);
+       eD = FD(9325),
+       yD = FD(1349);
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L445` → after: `L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L1367) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L445)

```diff
-         item: op,
+         info: JD,
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L449-L456` → after: `L1371-L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1371-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L1371-L1421) · [Before (L449-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L449-L456)

```diff
-         t: Zp
-       } = (0, zp.D)();
-       return null === op.renderId || op.previewsOutdated ? (0, Op.jsx)("div", {
-         className: Tp()("ShaderPackPreviewsNotice", gp),
-         children: (0, Op.jsx)("span", {
-           children: Zp(null === op.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
-         })
-       }) : null
+         statusText: kD,
+         rowText: sD
+       } = (0, eD.g)();
+       return (0, yD.jsxs)("div", {
+         className: tD()("GameApprovalInfoDetails", FD),
+         children: [(0, yD.jsxs)("div", {
+           className: tD()("GameApprovalInfoSummary", JD.overallPassed ? "Passed" : "Failed"),
+           children: [(0, yD.jsx)(zD.e, {
+             name: JD.overallPassed ? "circle-check" : "circle-xmark"
+           }), (0, yD.jsx)("span", {
+             children: kD(JD.status)
+           })]
+         }), JD.rows.length > 0 && (0, yD.jsx)("div", {
+           className: "GameApprovalInfoRows",
+           children: JD.rows.map((DD => {
+             const {
+ ... (35 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L472-L474` → after: `L1426-L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1426-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L1426-L1428) · [Before (L472-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L472-L474)

```diff
-         selected: op,
-         onSelect: gp,
-         imageUrl: Zp
+         schematicId: JD,
+         canOverride: FD,
+         onApprovalChanged: jD
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L478-L501` → after: `L1432-L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L1432-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/169.js#L1432-L1438) · [Before (L478-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/169.js#L478-L501)

```diff
-       } = (0, Op.D)();
-       return (0, ap.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: zp.F.map((pp => {
-           const zp = Zp(pp);
-           return (0, ap.jsxs)("button", {
-             type: "button",
-             "aria-pressed": pp === op,
-             className: Tp()("ShaderPackViewOption", {
-               Selected: pp === op
-             }),
-             onClick: () => {
-               gp(pp)
-             },
-             children: [null !== zp && (0, ap.jsx)("img", {
-               src: zp,
- ... (8 more removed lines; see GitHub link above)
+       } = (0, rD.I)(), {
+         userContext: eD
+       } = (0, dD.b)(), GD = (0, xD.b)(), [LD, SD] = (0, kD.useState)(null), [fD, nD] = (0, kD.useState)(null), [qD, ID] = (0, kD.useState)(!1), cD = (0, kD.useCallback)((() => {
+         nD(null), UD.b.getGameApprovalInfo(eD, JD).then((DD => {
+           GD.current && SD(DD)
+         })).catch((DD => {
+           console.error("Failed to get game approval info", DD), GD.current && nD(tD("studio:approvalLoadFailed"))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/170.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/170.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L4` → after: `L4-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L4-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/170.js#L4-L618) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/170.js#L4)

```diff
-   9241: (pp, op, gp) => {
+   38193: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => uD,
+       e: () => tD,
+       i: () => zD,
+       l: () => dD,
+       o: () => jD,
+       r: () => xD
+     });
+     var kD = FD(2481);
+     let sD = !1;
+     const UD = [];
+ 
+     function xD(DD) {
+       if (DD !== sD) {
+         sD = DD;
+ ... (599 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L96-L135` → after: `L625-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L625-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/170.js#L625-L634) · [Before (L96-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/170.js#L96-L135)

```diff
-       p: () => jp,
-       r: () => Mp,
-       u: () => wp,
-       x: () => qp
-     });
-     var Zp = gp(9230),
-       Tp = gp(762),
-       zp = gp(6694);
-     const Op = "/shader-packs",
-       Dp = `${Op}/publish`;
- 
-     function ap(pp) {
-       return `${Op}/${encodeURIComponent(pp)}`
-     }
-     let Bp = null;
- 
- ... (24 more removed lines; see GitHub link above)
+       o: () => dD
+     });
+     const kD = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
+       sD = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
+       UD = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
+       xD = 3;
+ 
+     function dD(DD) {
+       return void 0 === DD ? -1 : sD.indexOf(DD)
+     }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L138-L303` → after: `L637-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L637-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/170.js#L637-L641) · [Before (L138-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/170.js#L138-L303)

```diff
-       return pp.withFeatures.includes(op) ? "with" : pp.withoutFeatures.includes(op) ? "without" : null
-     }
- 
-     function Up(pp) {
-       return null === pp ? "with" : "with" === pp ? "without" : null
-     }
- 
-     function rp(pp) {
-       return "with" === pp ? "only" : null === pp ? "include" : void 0
-     }
- 
-     function dp(pp, op) {
-       const gp = ip(pp, op),
-         Zp = pp => pp.filter((pp => pp !== op));
-       return {
-         withFeatures: null === gp ? [...pp.withFeatures, op] : Zp(pp.withFeatures),
- ... (150 more removed lines; see GitHub link above)
+       return dD(JD) > dD(DD) ? JD : DD
+     }
+   },
+   9349: (DD, JD, FD) => {
+     FD.d(JD, {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L307-L363` → after: `L645-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L645-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/170.js#L645-L654) · [Before (L307-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/170.js#L307-L363)

```diff
-       m: () => qp,
-       q: () => Rp,
-       r: () => ap,
-       t: () => Tp,
-       v: () => Sp,
-       w: () => zp
-     });
-     const Zp = ["forest", "desert", "water", "night", "cave"];
-     const Tp = {
-         full: {
-           width: 3840,
-           height: 2160
-         },
-         large: {
-           width: 1920,
-           height: 1080
- ... (41 more removed lines; see GitHub link above)
+       l: () => pD
+     });
+     const kD = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((DD => `Key${DD}`)), ...Array.from({
+         length: 10
+       }, ((DD, JD) => `Digit${JD}`)), ...Array.from({
+         length: 12
+       }, ((DD, JD) => `F${JD+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
+         length: 10
+       }, ((DD, JD) => `Numpad${JD}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
+       sD = new Map(kD.map(((DD, JD) => [DD, JD])));
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L367-L379` → after: `L658-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L658-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/170.js#L658-L668) · [Before (L367-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/170.js#L367-L379)

```diff
-       return pp === rp || null !== (op = null === pp || void 0 === pp ? void 0 : pp.startsWith(dp)) && void 0 !== op && op
-     }
- 
-     function vp(pp, op) {
-       return `shaderPacks/${pp}/${op}.json`
-     }
- 
-     function Sp(pp, op, gp, Zp) {
-       return null === op.renderId ? Rp(pp, op.baselineVersion, gp, Zp) : `${pp}/${function(pp,op,gp,Zp){return`shaderPacks/${pp}/${op}/${gp}-${Zp}.webp`}(op.packId,op.renderId,gp,Zp)}`
-     }
- 
-     function Rp(pp, op, gp, Zp) {
-       return `${pp}/${function(pp,op,gp){return`shaderPacks/baseline/${pp}/${op}-${gp}.webp`}(op,gp,Zp)}`
+       return null !== (JD = sD.get(DD)) && void 0 !== JD ? JD : 0
+     }
+     const xD = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);
+ 
+     function dD(DD) {
+       return /^Key[A-Z]$/.test(DD) ? "letter" : /^(Digit|Numpad)\d$/.test(DD) ? "digit" : xD.has(DD) ? "symbol" : null
+     }
+     const uD = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];
+ 
+     function pD(DD) {
+       return 1 << uD.indexOf(DD)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/171.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/171.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L4-L144` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/171.js#L4) · [Before (L4-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/171.js#L4-L144)

```diff
-   43462: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Bp
-     });
-     var Zp = gp(9309),
-       Tp = gp(4904),
-       zp = gp(7634),
-       Op = gp(43469),
-       Dp = gp(1620);
-     const ap = {
-       none: {
-         title: "shaderPack:choiceNone",
-         subtitle: "shaderPack:noneSubtitle"
-       },
-       low: {
-         title: "shaderPack:choiceLow",
- ... (125 more removed lines; see GitHub link above)
+   9375: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L147` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/171.js#L7) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/171.js#L147)

```diff
-       f: () => ip
+       e: () => uD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L149-L153` → after: `L9-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L9-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/171.js#L9-L81) · [Before (L149-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/171.js#L149-L153)

```diff
-     var Zp = gp(64),
-       Tp = gp(1396),
-       zp = gp.n(Tp),
-       Op = gp(7593),
-       Dp = gp(1962),
+     var kD = FD(4801),
+       sD = FD(3940),
+       UD = FD(4975),
+       xD = FD(1349);
+ 
+     function dD(DD) {
+       let {
+         item: JD
+       } = DD;
+       if ("giftVoucher" === JD.kind) {
+         const DD = (0, kD.e)(JD.pack);
+         return null === DD ? null : (0, xD.jsx)("img", {
+           className: "MetaInventoryItemArtPicture",
+           src: DD,
+           alt: "",
+           draggable: !1
+ ... (57 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L155-L160` → after: `L83-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L83-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/171.js#L83-L97) · [Before (L155-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/171.js#L155-L160)

```diff
-       Bp = gp(1521),
-       Ip = gp(9281),
-       lp = gp(5942),
-       bp = gp(7634),
-       jp = gp(7642),
-       qp = gp(1620);
+       tD = FD(1942),
+       eD = FD(1862),
+       yD = FD(6352),
+       hD = FD(6770),
+       rD = FD(1385),
+       GD = FD(6440),
+       BD = FD(1517),
+       LD = FD(2100),
+       SD = FD(1748),
+       fD = FD(3940),
+       nD = FD(5189),
+       qD = FD(2204),
+       ID = FD(9375),
+       cD = FD(5141),
+       CD = FD(1349);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L164-L166` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/171.js#L101-L102) · [Before (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/171.js#L164-L166)

```diff
-         busy: op,
-         disabled: gp,
-         onFiles: Zp
+         item: JD,
+         close: FD
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L170-L181` → after: `L106-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L106-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/171.js#L106-L122) · [Before (L170-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/171.js#L170-L181)

```diff
-       } = (0, Bp.D)(), {
-         getRootProps: Ip,
-         getInputProps: lp,
-         isDragActive: bp,
-         open: Cp
-       } = (0, Op.d)({
-         onDrop: Zp,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: gp
-       });
+       } = (0, uD.I)(), {
+         userContext: UD
+       } = (0, rD.b)(), {
+         friends: xD
+       } = (0, LD.j)(), dD = (0, kD.useMemo)((() => (0, LD.f)(xD).slice(0, 5)), [xD]), [jD, tD] = (0, kD.useState)(""), [yD, hD] = (0, kD.useState)(null), [GD, SD] = (0, kD.useState)(null), ZD = (0, kD.useRef)(null), VD = async DD => {
+         const kD = DD.trim();
+         if ("" === kD || null !== yD) return;
+         hD(kD), SD(null);
+         const xD = await (0, cD.f)(UD, JD.id, kD);
+         if (hD(null), "gifted" === xD) return pD.h.showMessage({
+           translationKey: "metaInventory:gifted",
+           params: {
+             name: kD
+           }
+         }), void FD();
+         SD(sD(`metaInventory:giftError_${xD}`))
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L183-L186` → after: `L124-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L124-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/171.js#L124-L154) · [Before (L183-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/171.js#L183-L186)

```diff
-         ...Ip({
-           className: zp()("ShaderPackDropZone", {
-             ActiveDrag: bp,
-             Disabled: gp
+         className: "PromptGenericPopup MetaInventoryGiftPopup",
+         children: [(0, CD.jsxs)("div", {
+           className: "MetaInventoryGiftPopupHead",
+           children: [(0, CD.jsx)("div", {
+             className: "MetaInventoryItemArt",
+             children: (0, CD.jsx)(ID.d, {
+               item: JD
+             })
+           }), (0, CD.jsxs)("div", {
+             children: [(0, CD.jsx)("div", {
+               className: "PromptGenericPopupTitle SmallTextBold",
+               children: sD("metaInventory:giftTitle", {
+                 name: (0, fD.j)(JD.pack)
+               })
+             }), (0, CD.jsx)("div", {
+               className: "MetaInventoryItemDetail",
+ ... (15 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L188-L191` → after: `L156-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L156-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/171.js#L156-L227) · [Before (L188-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/171.js#L188-L191)

```diff
-         }),
-         children: [(0, qp.jsx)("input", {
-           ...lp({
-             webkitdirectory: "true"
+         }, DD.name))), (0, CD.jsxs)("div", {
+           className: "MetaInventoryGiftPopupName",
+           children: [(0, CD.jsx)(qD.b, {
+             className: "MetaInventoryGiftPopupInput",
+             domRef: ZD,
+             placeholderText: sD("metaInventory:giftSearch"),
+             maxLength: BD.l,
+             ariaLabel: sD("metaInventory:giftSearch"),
+             stopPropagation: !0,
+             onValueChange: DD => {
+               tD(DD)
+             },
+             onEnter: () => {
+               VD(jD)
+             }
+           }), (0, CD.jsx)(eD.h, {
+ ... (56 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L193` → after: `L229-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L229-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/171.js#L229-L269) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/171.js#L193)

```diff
-         }), op && (0, qp.jsx)(Dp.d, {}), !op && (0, qp.jsxs)(qp.Fragment, {
+       }
+     }
+     const KD = new Set;
+ 
+     function ED(DD) {
+       let {
+         stack: JD,
+         busy: FD,
+         newIds: sD,
+         onAct: UD
+       } = DD;
+       const {
+         t: xD
+       } = (0, uD.I)(), [dD, pD] = (0, kD.useState)(!1), [zD] = JD.items, jD = JD.items.some((DD => sD.has(DD.id))), {
+         title: tD,
+         detail: yD
+ ... (25 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L195-L197` → after: `L271-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L271-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/171.js#L271-L381) · [Before (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/171.js#L195-L197)

```diff
-             className: "ShaderPackDropZoneIcon",
-             children: (0, qp.jsx)(ap.e, {
-               name: "up-from-bracket"
+             className: "MetaInventoryItemTitle",
+             children: tD
+           }), (0, CD.jsx)("div", {
+             className: "MetaInventoryItemDetail",
+             children: yD
+           }), dD && (0, CD.jsx)("div", {
+             className: "MetaInventoryItemDetail",
+             children: bD(zD, xD, Date.now())
+           })]
+         }), (0, CD.jsx)("div", {
+           className: "MetaInventoryItemActionSlot",
+           onClick: DD => {
+             DD.stopPropagation()
+           },
+           children: (0, CD.jsx)(mD, {
+             item: zD,
+ ... (95 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L199-L205` → after: `L383-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L383-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/171.js#L383-L480) · [Before (L199-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/171.js#L199-L205)

```diff
-           }), (0, qp.jsx)("div", {
-             className: "ShaderPackDropZoneInstructions",
-             children: Tp((0, jp.d)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
-           }), (0, qp.jsx)(jp.b, {
-             disabled: gp,
-             openFolderPicker: Cp,
-             onFiles: Zp
+           } else {
+             const JD = await (0, cD.b)(BD, DD.id);
+             pD.h.showMessage("claimed" === JD ? {
+               translationKey: `metaInventory:goldClaimed_${DD.currency}`,
+               params: {
+                 amount: String(DD.amount)
+               }
+             } : {
+               translationKey: `metaInventory:claimError_${JD}`
+             })
+           }
+           ID(!1)
+         } else ! function(DD) {
+           SD.NotificationProvider.showCustomPopup({
+             body: JD => (0, CD.jsx)(ZD, {
+               item: DD,
+ ... (82 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L234` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/171.js#L486) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/171.js#L234)

```diff
-   43477: (pp, op, gp) => {
+   9381: (DD, JD, FD) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L720-L739` → after: `L491-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L491-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/171.js#L491-L529) · [Before (L720-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/171.js#L720-L739)

```diff
-     var Zp = gp(5583),
-       Tp = gp(9309),
-       zp = gp(9314),
-       Op = gp(5635),
-       Dp = gp(834);
-     const ap = 100,
-       Bp = ["Not implemented as constant expression", "invalid `switch` case selector value"];
- 
-     function Ip(pp) {
-       var op;
-       const gp = null !== (op = pp.warnings) && void 0 !== op ? op : [],
-         Zp = pp.errors.length > 0 && 0 === pp.moreErrors && pp.errors.every((pp => null !== pp.file && Bp.some((op => pp.message.includes(op))) && gp.some((op => op.file === pp.file && op.line === pp.line))));
-       return Zp ? {
-         forWarnings: Zp,
-         errors: gp,
-         warnings: []
- ... (4 more removed lines; see GitHub link above)
+     var kD = FD(66),
+       sD = FD(414),
+       UD = FD(1324),
+       xD = FD(1334),
+       dD = FD(1748),
+       uD = FD(5141);
+ 
+     function pD() {
+       const DD = (0, UD.h)();
+       if (function() {
+           const [DD, JD] = (0, kD.useState)((() => dD.NotificationProvider.hasPopup()));
+           return (0, kD.useEffect)((() => {
+             const DD = () => {
+               JD(dD.NotificationProvider.hasPopup())
+             };
+             return DD(), dD.NotificationProvider.subscribePopupChanges(DD)
+ ... (23 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L743-L759` → after: `L533-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L533-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/171.js#L533-L547) · [Before (L743-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/171.js#L743-L759)

```diff
-     function lp(pp, op, gp) {
-       let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Dp.x)();
-       return bp(pp, pp.FW(op, (0, Op.shaderPackTextures)()), gp, Zp)
-     }
-     async function bp(pp, op, gp, Tp) {
-       if (op.errors.length > 0) return qp(pp, op.errors, op);
-       const zp = await
-       function(pp) {
-         return (0, Dp.c)(pp, "validate the shader pack")
-       }(Tp);
-       if (!zp) return null;
-       if (void 0 !== gp && (0, Zp.n)(gp)) return qp(pp, [], op);
-       const Op = await async function(pp) {
-         try {
-           return await pp.requestDevice()
-         } catch (op) {
- ... (1 more removed lines; see GitHub link above)
+     function sD(DD) {
+       const JD = new Map;
+       for (const sD of DD) {
+         var FD;
+         const DD = kD(sD);
+         JD.set(DD, [...null !== (FD = JD.get(DD)) && void 0 !== FD ? FD : [], sD])
+       }
+       return [...JD.entries()].map((DD => {
+         let [JD, FD] = DD;
+         return {
+           key: JD,
+           items: [...FD].sort(((DD, JD) => {
+             var FD, kD;
+             return (null !== (FD = DD.expiresAt) && void 0 !== FD ? FD : 1 / 0) - (null !== (kD = JD.expiresAt) && void 0 !== kD ? kD : 1 / 0) || DD.createdAt - JD.createdAt
+           }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L761-L820` → after: `L549-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L549-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/171.js#L549-L553) · [Before (L761-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/171.js#L761-L820)

```diff
-       }(zp);
-       if (!Op) return null;
-       let ap = !1;
-       Op.lost.then((() => {
-         ap = !0
-       }));
-       try {
-         const gp = await Promise.all(op.validationModules.map((op => async function(pp, op, gp) {
-           op.pushErrorScope("validation");
-           const Zp = op.createShaderModule({
-               code: gp.code
-             }),
-             Tp = op.popErrorScope(),
-             {
-               messages: zp
-             } = await Zp.getCompilationInfo(),
- ... (44 more removed lines; see GitHub link above)
+       }))
+     }
+     FD.d(JD, {
+       c: () => sD
+     })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L822-L910` → after: `L555-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L555-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/171.js#L555-L557) · [Before (L822-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/171.js#L822-L910)

```diff
-   9230: (pp, op, gp) => {
-     gp.d(op, {
-       A: () => Dp,
-       B: () => Op,
-       F: () => Zp,
-       I: () => bp,
-       L: () => Ip,
-       M: () => vp,
-       Q: () => lp,
-       T: () => Bp,
-       b: () => Cp,
-       d: () => Up,
-       e: () => ip,
-       i: () => jp,
-       j: () => Vp,
-       m: () => qp,
- ... (73 more removed lines; see GitHub link above)
+   9366: () => {},
+   9368: DD => {
+     DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/172.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/172.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049)

#### 1. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/172.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/172.js#L4)

```diff
-   37730: (pp, op, gp) => {
+   9375: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/172.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/172.js#L6)

```diff
-       startHarnessShaderPack: () => lp
+       d: () => dD,
+       e: () => uD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L8-L70` → after: `L9-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L9-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/172.js#L9-L38) · [Before (L8-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/172.js#L8-L70)

```diff
-     var Zp = gp(9230),
-       Tp = gp(5610),
-       zp = gp(5600),
-       Op = gp(9287),
-       Dp = gp(5607),
-       ap = gp(5574),
-       Bp = gp(5635),
-       Ip = gp(9303);
-     async function lp(pp, op) {
-       const {
-         stored: gp,
-         info: lp
-       } = await async function(pp, op) {
-         const gp = await async function(pp) {
-           const op = await fetch(pp);
-           if (!op.ok) throw new Error(`Couldn't fetch the shader pack at ${pp}: HTTP ${op.status}`);
- ... (47 more removed lines; see GitHub link above)
+     var kD = FD(4801),
+       sD = FD(3940),
+       UD = FD(4975),
+       xD = FD(1349);
+ 
+     function dD(DD) {
+       let {
+         item: JD
+       } = DD;
+       if ("giftVoucher" === JD.kind) {
+         const DD = (0, kD.e)(JD.pack);
+         return null === DD ? null : (0, xD.jsx)("img", {
+           className: "MetaInventoryItemArtPicture",
+           src: DD,
+           alt: "",
+           draggable: !1
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L72-L75` → after: `L40-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L40-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/172.js#L40-L89) · [Before (L72-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/172.js#L72-L75)

```diff
-       }(pp, op), [bp] = lp.errors;
-       if (bp) {
-         const pp = null === bp.file ? "" : `${bp.file}:${bp.line}: `,
-           op = lp.errors.length > 1 ? ` (${lp.errors.length-1} more)` : "";
+       }(JD);
+       return null === FD ? null : (0, xD.jsx)(UD.d, {
+         reward: FD
+       })
+     }
+ 
+     function uD(DD, JD) {
+       switch (DD.kind) {
+         case "giftVoucher":
+           return {
+             title: (0, sD.j)(DD.pack), detail: JD("metaInventory:voucherDetail")
+           };
+         case "xpBoost":
+           return {
+             title: JD("metaInventory:xpBoostTitle", {
+               multiplier: DD.multiplier
+ ... (34 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L77-L78` → after: `L91-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L91-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/172.js#L91-L95) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/172.js#L77-L78)

```diff
-           info: lp,
-           problem: `The shader pack doesn't compile: ${pp}${bp.message}${op}`
+           key: JD,
+           items: [...FD].sort(((DD, JD) => {
+             var FD, kD;
+             return (null !== (FD = DD.expiresAt) && void 0 !== FD ? FD : 1 / 0) - (null !== (kD = JD.expiresAt) && void 0 !== kD ? kD : 1 / 0) || DD.createdAt - JD.createdAt
+           }))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L81-L87` → after: `L136-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L136-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/172.js#L136-L195) · [Before (L81-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/172.js#L81-L87)

```diff
-       return lp.runsInMode ? ((0, ap.setHarnessUrlShaderPack)(gp, op), {
-         info: lp,
-         problem: null
-       }) : {
-         info: lp,
-         problem: `The shader pack runs nothing in ${op} mode`
-       }
+       return (0, kD.useEffect)((() => (cD.current = !0, () => {
+         cD.current = !1
+       })), []), (0, kD.useEffect)((() => {
+         var DD;
+         BD(null !== (DD = rD.getPlayerName()) && void 0 !== DD ? DD : "")
+       }), [rD]), (0, kD.useEffect)((() => {
+         var DD;
+         yD && (null === (DD = qD.current) || void 0 === DD || DD.focus())
+       }), []), (0, tD.jsxs)(tD.Fragment, {
+         children: [(0, tD.jsxs)("div", {
+           className: "EnterAccNameDivWrapper",
+           "data-pad-initial-area": !0,
+           children: [(0, tD.jsxs)("div", {
+             className: "EnterAccNameInputRow",
+             children: [xD.featureFlags.canChangeName && (0, tD.jsx)(zD.b, {
+               className: "EnterName",
+ ... (44 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L90` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/172.js#L198) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/172.js#L90)

```diff
-   9303: (pp, op, gp) => {
+   38335: (DD, JD, FD) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L96-L102` → after: `L203-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L203-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/172.js#L203-L328) · [Before (L96-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/172.js#L96-L102)

```diff
-     var Zp = gp(5583),
-       Tp = gp(9309),
-       zp = gp(9314),
-       Op = gp(5635),
-       Dp = gp(834);
-     const ap = 100,
-       Bp = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     var kD = FD(1447),
+       sD = FD(105),
+       UD = FD(6962),
+       xD = FD(1385),
+       dD = FD(1862),
+       uD = FD(1788),
+       pD = FD(1349);
+ 
+     function zD(DD) {
+       return sD.featureFlags.useLogin && (null !== DD.loggedInInfo || DD.isLoggedIn())
+     }
+ 
+     function jD(DD) {
+       let {
+         className: JD
+       } = DD;
+ ... (110 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L106-L115` → after: `L332-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L332-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/172.js#L332-L344) · [Before (L106-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/172.js#L106-L115)

```diff
-       const gp = null !== (op = pp.warnings) && void 0 !== op ? op : [],
-         Zp = pp.errors.length > 0 && 0 === pp.moreErrors && pp.errors.every((pp => null !== pp.file && Bp.some((op => pp.message.includes(op))) && gp.some((op => op.file === pp.file && op.line === pp.line))));
-       return Zp ? {
-         forWarnings: Zp,
-         errors: gp,
-         warnings: []
-       } : {
-         forWarnings: Zp,
-         errors: pp.errors,
-         warnings: gp
+       let {
+         profile: FD
+       } = DD;
+       const {
+         t: kD,
+         selectedLanguage: sD
+       } = (0, GD.I)();
+       let UD = kD("homePage:profileUnknown");
+       if (FD.lastOnline) {
+         const DD = (0, GD.s)(sD.code, "homePage:profileTimeAgo");
+         UD = kD("homePage:profileTimeAgo", {
+           time: (0, xD.hb)(DD, FD.lastOnline, Date.now())
+         })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L120-L167` → after: `L419-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L419-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/172.js#L419-L429) · [Before (L120-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/172.js#L120-L167)

```diff
-       let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Dp.x)();
-       return bp(pp, pp.FW(op, (0, Op.shaderPackTextures)()), gp, Zp)
-     }
-     async function bp(pp, op, gp, Tp) {
-       if (op.errors.length > 0) return qp(pp, op.errors, op);
-       const zp = await
-       function(pp) {
-         return (0, Dp.c)(pp, "validate the shader pack")
-       }(Tp);
-       if (!zp) return null;
-       if (void 0 !== gp && (0, Zp.n)(gp)) return qp(pp, [], op);
-       const Op = await async function(pp) {
-         try {
-           return await pp.requestDevice()
-         } catch (op) {
-           return console.error("Couldn't get a WebGPU device to validate the shader pack.", op), null
- ... (32 more removed lines; see GitHub link above)
+       const kD = [];
+       for (let sD = FD - (0, oD.u)(FD); sD + oD.d > JD; sD -= oD.d) {
+         const UD = [];
+         for (let kD = sD; kD < sD + oD.d; kD++) UD.push(kD < JD || kD > FD ? null : {
+           day: kD,
+           played: DD.has(kD)
+         });
+         kD.push({
+           start: sD,
+           days: UD
+         })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L170-L181` → after: `L433-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L433-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/172.js#L433-L494) · [Before (L170-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/172.js#L170-L181)

```diff
-     async function jp(pp, op) {
-       var gp, Zp;
-       let ap = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => op.FW((0, zp.storedShaderPackFiles)(pp), (0, Op.shaderPackTextures)());
-       if (!(0, zp.shaderPackNeedsCheck)(pp, op) || (0, zp.isOtherApiVersion)(pp) || null !== (gp = pp.validation) && void 0 !== gp && gp.failedInGame) return pp;
-       const Bp = await bp(op, ap(), (0, Tp.shippedPresetOf)(pp), (0, Dp.x)());
-       if (!Bp) return pp;
-       const Ip = !1 === (null === (Zp = pp.validation) || void 0 === Zp ? void 0 : Zp.ok) && !pp.validation.fromRecheck,
-         lp = {
-           ...pp,
-           validation: Ip ? Bp : {
-             ...Bp,
-             fromRecheck: !0
+     const XD = {
+       anyone: "homePage:profileVisibilityAnyone",
+       friends: "homePage:profileVisibilityFriends",
+       self: "homePage:profileVisibilitySelf"
+     };
+ 
+     function wD(DD) {
+       return DD instanceof HTMLElement && void 0 !== DD.dataset.day ? {
+         element: DD,
+         day: Number(DD.dataset.day)
+       } : null
+     }
+     const WD = (0, kD.memo)((function(DD) {
+         var JD, FD, sD, UD;
+         let {
+           playDays: dD,
+ ... (46 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L183-L184` → after: `L496-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L496-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/172.js#L496-L721) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/172.js#L183-L184)

```diff
-         };
-       return await (0, zp.replaceShaderPack)(pp, lp, op) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), lp
+         }), [HD, ND, rD]);
+         const WD = (0, kD.useCallback)(((DD, JD) => {
+             cD(null === DD ? null : {
+               refusal: DD,
+               day: JD
+             })
+           }), []),
+           [AD, DJ] = (0, kD.useState)(null),
+           JJ = null === ID || null === MD || ID.day !== MD && "dayChanged" !== ID.refusal || "inGame" === ID.refusal && null === HD ? null : ID.refusal,
+           FJ = (0, oD.w)(ZD),
+           {
+             weeks: kJ,
+             daysPlayed: sJ,
+             streak: UJ
+           } = (0, kD.useMemo)((() => {
+             const {
+ ... (210 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L187` → after: `L724-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L724-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/172.js#L724-L1068) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/172.js#L187)

```diff
-     function qp(pp, op, gp) {
+     function FJ(DD) {
+       return null !== JJ(DD)
+     }
+ 
+     function kJ(DD) {
+       return AD[JJ(DD).family]
+     }
+ 
+     function sJ(DD) {
+       const [JD, FD] = DD.split("-").map(Number);
+       return Date.UTC(JD, FD - 1, 1)
+     }
+     var UJ = FD(1748),
+       xJ = FD(4780);
+     const dJ = {
+       rare: "PlayerProfileTagRare",
+ ... (329 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L189-L194` → after: `L1070-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1070-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/172.js#L1070-L1079) · [Before (L189-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/172.js#L189-L194)

```diff
-         headerVersion: (0, zp.pageShaderPackValidationVersion)(pp),
-         ok: 0 === op.length,
-         errors: op.slice(0, ap),
-         moreErrors: Math.max(0, op.length - ap),
-         offInStrict: gp.offInStrict,
-         warnings: gp.warnings
+         privacy: (0, kD.useMemo)((() => {
+           if (null === FD) return null;
+           const JD = {
+               ...FD
+             },
+             kD = (null === UD || void 0 === UD ? void 0 : UD.userContext) === DD ? UD.bySection : {};
+           for (const [DD, FD] of Object.entries(kD)) void 0 !== FD && (JD[DD] = FD);
+           return JD
+         }), [FD, UD, DD]),
+         setVisibility: rD
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L198` → after: `L1574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/172.js#L1574) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/172.js#L198)

```diff
-   9230: (pp, op, gp) => {
+   38400: (DD, JD, FD) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L200-L218` → after: `L1576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/172.js#L1576) · [Before (L200-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/172.js#L200-L218)

```diff
-       A: () => Dp,
-       B: () => Op,
-       F: () => Zp,
-       I: () => bp,
-       L: () => Ip,
-       M: () => vp,
-       Q: () => lp,
-       T: () => Bp,
-       b: () => Cp,
-       d: () => Up,
-       e: () => ip,
-       i: () => jp,
-       j: () => Vp,
-       m: () => qp,
-       q: () => Rp,
-       r: () => ap,
- ... (3 more removed lines; see GitHub link above)
+       c: () => GD
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L220` → after: `L1578-L1588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1578-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/172.js#L1578-L1588) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/172.js#L220)

```diff
-     const Zp = ["forest", "desert", "water", "night", "cave"];
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(6841),
+       xD = FD(1447),
+       dD = FD(1788),
+       uD = FD(1862),
+       pD = FD(1927),
+       zD = FD(1748),
+       jD = FD(4292),
+       tD = FD(1530),
+       eD = FD(1349);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L222-L233` → after: `L1590-L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1590-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/172.js#L1590-L1598) · [Before (L222-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/172.js#L222-L233)

```diff
-         full: {
-           width: 3840,
-           height: 2160
-         },
-         large: {
-           width: 1920,
-           height: 1080
-         },
-         thumb: {
-           width: 640,
-           height: 360
-         }
+       youtube: {
+         icon: "youtube",
+         color: "#FF0033",
+         name: "YouTube"
+       },
+       tiktok: {
+         icon: "tiktok",
+         color: "#0F0F0F",
+         name: "TikTok"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L235-L238` → after: `L1600-L1615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1600-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/172.js#L1600-L1615) · [Before (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/172.js#L235-L238)

```diff
-       zp = ["popular", "updated", "newest"],
-       Op = 3,
-       Dp = 32,
-       ap = 300;
+       instagram: {
+         icon: "instagram",
+         color: "#E1306C",
+         name: "Instagram"
+       },
+       twitter: {
+         icon: "x-twitter",
+         color: "#0F0F0F",
+         name: "X"
+       },
+       twitch: {
+         icon: "twitch",
+         color: "#9146FF",
+         name: "Twitch"
+       }
+     };
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L240-L241` → after: `L1617-L1632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1617-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/172.js#L1617-L1632) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/172.js#L240-L241)

```diff
-     function Bp(pp, op) {
-       return pp.slice(0, op).replace(/[\uD800-\uDBFF]$/, "")
+     function hD(DD) {
+       let {
+         platform: JD
+       } = DD;
+       const FD = "youtube" === JD;
+       return (0, eD.jsxs)("span", {
+         className: sD()("PlayerProfileSocialLinkIcon", {
+           PlayerProfileSocialLinkIconYoutube: FD
+         }),
+         children: [FD && (0, eD.jsx)(jD.c, {
+           variant: "white"
+         }), !FD && (0, eD.jsx)(dD.e, {
+           name: yD[JD].icon,
+           kit: "brands"
+         })]
+       })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L248-L250` → after: `L1636-L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1636-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/172.js#L1636-L1834) · [Before (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/172.js#L248-L250)

```diff
-       const op = pp,
-         gp = null === op || void 0 === op ? void 0 : op.files;
-       return "number" === typeof(null === op || void 0 === op ? void 0 : op.apiVersion) && "string" === typeof op.name && (null === op.author || "string" === typeof op.author) && (void 0 === op.keepCircleShadows || "boolean" === typeof op.keepCircleShadows) && "object" === typeof … [truncated]
+       let {
+         platform: JD,
+         link: FD,
+         editable: kD,
+         userContext: sD,
+         onLinksUpdated: jD
+       } = DD;
+       const {
+         t: rD
+       } = (0, xD.I)(), GD = yD[JD];
+       if (!FD && !kD) return null;
+ 
+       function BD() {
+         var DD;
+         if (!sD || !jD) return;
+         zD.NotificationProvider.showInputPopup({
+ ... (183 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L254-L259` → after: `L1838-L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1838-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/172.js#L1838-L1874) · [Before (L254-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/172.js#L254-L259)

```diff
-       return {
-         apiVersion: op.apiVersion,
-         name: pp.name,
-         author: pp.ownerName,
-         description: pp.description || null,
-         keepCircleShadows: !0 === op.keepCircleShadows
+       for (const [FD, kD] of JD) DD.setPlayerCosmetics(FD, kD);
+       if (null === kD.gameBridge.latest("connectedGame").websocketUrl) UD.save(DD, JD);
+       else
+         for (const [FD, sD] of JD) kD.gameBridge.send("updateMyCosmetic", {
+           BD: FD,
+           LD: sD
+         })
+     }
+   },
+   41707: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => sD,
+       e: () => UD
+     });
+     var kD = FD(66);
+     class sD {
+ ... (21 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L266` → after: `L1879-L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1879-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/172.js#L1879-L1882) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/172.js#L266)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(pp)}`
+       const [JD, FD] = (0, kD.useState)((() => DD.get()));
+       return (0, kD.useEffect)((() => (FD(DD.get()), DD.subscribe((() => {
+         FD(DD.get())
+       })))), [DD]), JD
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L268-L269` → after: `L1884-L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1884-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/172.js#L1884-L1902) · [Before (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/172.js#L268-L269)

```diff
-     const rp = "Screenshot generation failed.",
-       dp = "Its screenshots couldn't be generated:";
+   },
+   38343: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => BD,
+       f: () => pD,
+       h: () => hD,
+       k: () => yD
+     });
+     var kD = FD(708),
+       sD = FD(1517),
+       UD = FD(1455),
+       xD = FD(1393),
+       dD = FD(2475);
+     const uD = {
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L272-L273` → after: `L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/172.js#L1905) · [Before (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/172.js#L272-L273)

```diff
-       var op;
-       return pp === rp || null !== (op = null === pp || void 0 === pp ? void 0 : pp.startsWith(dp)) && void 0 !== op && op
+       return uD[DD]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L276-L277` → after: `L1908-L1909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1908-L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/172.js#L1908-L1909) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/172.js#L276-L277)

```diff
-     function vp(pp, op) {
-       return `shaderPacks/${pp}/${op}.json`
+     function zD(DD) {
+       return (0, dD.b)(DD) ? "outdated" : DD instanceof kD.c ? 429 === DD.httpCode ? "busy" : "server" : "offline"
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L280-L281` → after: `L1912-L1918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1912-L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/172.js#L1912-L1918) · [Before (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/172.js#L280-L281)

```diff
-     function Sp(pp, op, gp, Zp) {
-       return null === op.renderId ? Rp(pp, op.baselineVersion, gp, Zp) : `${pp}/${function(pp,op,gp,Zp){return`shaderPacks/${pp}/${op}/${gp}-${Zp}.webp`}(op.packId,op.renderId,gp,Zp)}`
+     function jD(DD, JD, FD) {
+       return (0, xD.postJsonWithMetricsCookiesAndJsonResponse)(`${UD.clientSideServerUrls.indexUrl}${JD}`, FD, {
+         retries: 3
+       }, DD.getMetricsCookies()).catch((DD => (console.error("Bad response from the server when trying to change name:", JD, DD), {
+         outcome: "failed",
+         failure: zD(DD)
+       })))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L284-L285` → after: `L1921-L1922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1921-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/172.js#L1921-L1922) · [Before (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/172.js#L284-L285)

```diff
-     function Rp(pp, op, gp, Zp) {
-       return `${pp}/${function(pp,op,gp){return`shaderPacks/baseline/${pp}/${op}-${gp}.webp`}(op,gp,Zp)}`
+     function tD(DD) {
+       return "outcome" in DD && "failed" === DD.outcome
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/173.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/173.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/173.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/173.js#L2)

```diff
- export const ids = [173, 182];
+ export const ids = [173];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L4` → after: `L4-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L4-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/173.js#L4-L167) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/173.js#L4)

```diff
-   42828: (pp, op, gp) => {
+   38205: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       MetaInventoryTutorial: () => bD
+     });
+     FD(9366);
+     var kD = FD(66),
+       sD = FD(84),
+       UD = FD(1952),
+       xD = FD(18),
+       dD = FD(11939),
+       uD = FD(1447),
+       pD = FD(1862),
+       zD = FD(1761),
+       jD = FD(38212),
+       tD = FD(1385),
+       eD = FD(6440),
+ ... (148 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L190-L209` → after: `L172-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L172-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/173.js#L172-L543) · [Before (L190-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/173.js#L190-L209)

```diff
-     var Zp = gp(5583),
-       Tp = gp(9309),
-       zp = gp(9314),
-       Op = gp(5635),
-       Dp = gp(834);
-     const ap = 100,
-       Bp = ["Not implemented as constant expression", "invalid `switch` case selector value"];
- 
-     function Ip(pp) {
-       var op;
-       const gp = null !== (op = pp.warnings) && void 0 !== op ? op : [],
-         Zp = pp.errors.length > 0 && 0 === pp.moreErrors && pp.errors.every((pp => null !== pp.file && Bp.some((op => pp.message.includes(op))) && gp.some((op => op.file === pp.file && op.line === pp.line))));
-       return Zp ? {
-         forWarnings: Zp,
-         errors: gp,
-         warnings: []
- ... (4 more removed lines; see GitHub link above)
+     var kD = FD(66),
+       sD = FD(414),
+       UD = FD(1324),
+       xD = FD(1334),
+       dD = FD(1748),
+       uD = FD(5141);
+ 
+     function pD() {
+       const DD = (0, UD.h)();
+       if (function() {
+           const [DD, JD] = (0, kD.useState)((() => dD.NotificationProvider.hasPopup()));
+           return (0, kD.useEffect)((() => {
+             const DD = () => {
+               JD(dD.NotificationProvider.hasPopup())
+             };
+             return DD(), dD.NotificationProvider.subscribePopupChanges(DD)
+ ... (356 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L292` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/173.js#L546) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/173.js#L292)

```diff
-   9230: (pp, op, gp) => {
+   38221: (DD, JD, FD) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L295-L296` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/173.js#L549-L550) · [Before (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/173.js#L295-L296)

```diff
-       B: () => Op,
-       F: () => Zp,
+       C: () => ED,
+       G: () => YD,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L306-L308` → after: `L557-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/173.js#L557-L558) · [Before (L306-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/173.js#L306-L308)

```diff
-       j: () => Vp,
-       m: () => qp,
-       q: () => Rp,
+       l: () => mD,
+       o: () => CD,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L310-L311` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/173.js#L560) · [Before (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/173.js#L310-L311)

```diff
-       t: () => Tp,
-       v: () => Sp,
+       u: () => iD,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L314` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/173.js#L563) · [Before (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/173.js#L314)

```diff
-     const Zp = ["forest", "desert", "water", "night", "cave"];
+     var kD = FD(27);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L316-L326` → after: `L565-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L565-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/173.js#L565-L605) · [Before (L316-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/173.js#L316-L326)

```diff
-         full: {
-           width: 3840,
-           height: 2160
-         },
-         large: {
-           width: 1920,
-           height: 1080
-         },
-         thumb: {
-           width: 640,
-           height: 360
+         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
+         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
+       },
+       UD = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
+       xD = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
+       dD = UD.filter((DD => "docsButton" !== DD)),
+       uD = xD.filter((DD => "aiHelperButton" !== DD)),
+       pD = "codeEditorTutorials",
+       zD = {
+         codeBlockIntro: "codeBlockIntroShown",
+         worldCodeIntro: "worldCodeIntroShown"
+       },
+       jD = {
+         welcome: "welcomeComplete",
+         docsOverview: "docsOverviewComplete",
+         aiHelperOverview: "aiHelperOverviewComplete"
+ ... (25 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L328-L332` → after: `L607-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L607-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/173.js#L607-L630) · [Before (L328-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/173.js#L328-L332)

```diff
-       },
-       zp = ["popular", "updated", "newest"],
-       Op = 3,
-       Dp = 32,
-       ap = 300;
+       }
+       return tD
+     }
+ 
+     function fD(DD) {
+       const JD = SD();
+       JD[DD] || (tD = {
+         ...JD,
+         [DD]: !0
+       }, kD.h.setItem(pD, tD))
+     }
+ 
+     function nD(DD) {
+       return "docsOverview" === DD ? UD : "aiHelperOverview" === DD ? xD : eD ? sD[eD] : []
+     }
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L335-L344` → after: `L633-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L633-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/173.js#L633-L656) · [Before (L335-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/173.js#L335-L344)

```diff
-       return pp.slice(0, op).replace(/[\uD800-\uDBFF]$/, "")
-     }
-     const Ip = 64,
-       lp = 512,
-       bp = 18e5;
- 
-     function jp(pp) {
-       const op = pp,
-         gp = null === op || void 0 === op ? void 0 : op.files;
-       return "number" === typeof(null === op || void 0 === op ? void 0 : op.apiVersion) && "string" === typeof op.name && (null === op.author || "string" === typeof op.author) && (void 0 === op.keepCircleShadows || "boolean" === typeof op.keepCircleShadows) && "object" === typeof … [truncated]
+       if (! function(DD) {
+           return rD ? rD.name === DD : "welcome" === DD
+         }(DD) || !qD(JD) || ID(DD).has(JD)) return !1;
+       if (rD) return !0;
+       const FD = zD[JD];
+       return FD ? !SD()[FD] || hD.has(JD) : !SD()[jD[DD]]
+     }
+ 
+     function CD(DD) {
+       var JD;
+       return null !== (JD = nD(DD).find((JD => cD(DD, JD)))) && void 0 !== JD ? JD : null
+     }
+ 
+     function ZD(DD) {
+       var JD;
+       fD(jD[DD]), (null === (JD = rD) || void 0 === JD ? void 0 : JD.name) === DD && (rD = null)
+ ... (8 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L348-L353` → after: `L660-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L660-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/173.js#L660-L705) · [Before (L348-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/173.js#L348-L353)

```diff
-       return {
-         apiVersion: op.apiVersion,
-         name: pp.name,
-         author: pp.ownerName,
-         description: pp.description || null,
-         keepCircleShadows: !0 === op.keepCircleShadows
+       const FD = nD(DD),
+         kD = ID(DD);
+       for (let sD = FD.indexOf(JD) - 1; sD >= 0; sD--)
+         if (kD.has(FD[sD]) && qD(FD[sD])) return FD[sD];
+       return null
+     }
+ 
+     function TD(DD, JD) {
+       return null !== bD(DD, JD)
+     }
+ 
+     function iD(DD, JD) {
+       const FD = bD(DD, JD);
+       FD && (ID(DD).delete(FD), LD())
+     }
+ 
+ ... (30 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L356-L381` → after: `L708-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L708-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/173.js#L708-L709) · [Before (L356-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/173.js#L356-L381)

```diff
-     const Cp = "Bloxdhub",
-       ip = "https://bloxdhub.com/shaders";
- 
-     function Up(pp) {
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(pp)}`
-     }
-     const rp = "Screenshot generation failed.",
-       dp = "Its screenshots couldn't be generated:";
- 
-     function Vp(pp) {
-       var op;
-       return pp === rp || null !== (op = null === pp || void 0 === pp ? void 0 : pp.startsWith(dp)) && void 0 !== op && op
-     }
- 
-     function vp(pp, op) {
-       return `shaderPacks/${pp}/${op}.json`
- ... (10 more removed lines; see GitHub link above)
+   },
+   9366: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/174.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/174.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390)

#### 1. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L2)

```diff
- export const ids = [174];
+ export const ids = [174, 175];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L4)

```diff
-   9338: (pp, op, gp) => {
+   9403: (DD, JD, FD) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L6-L9)

```diff
-       d: () => Cp,
-       f: () => vp,
-       i: () => ip,
-       m: () => Vp
+       b: () => sD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L11-L22` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L8) · [Before (L11-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L11-L22)

```diff
-     var Zp = gp(64),
-       Tp = gp(9341),
-       zp = gp(6499),
-       Op = gp(1847),
-       Dp = gp(4904),
-       ap = gp(1396),
-       Bp = gp.n(ap),
-       Ip = gp(1840),
-       lp = gp(2348),
-       bp = gp(9330),
-       jp = gp(9364),
-       qp = gp(1620);
+     var kD = FD(1349);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L26-L32` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L12-L13) · [Before (L26-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L26-L32)

```diff
-         label: op,
-         onClick: gp,
-         checked: Zp,
-         circleInfoText: Tp,
-         className: Dp,
-         disabled: ap,
-         note: Ip
+         href: JD,
+         children: FD
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L34-L66` → after: `L15-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L15-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L15-L22) · [Before (L34-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L34-L66)

```diff
-       return (0, qp.jsxs)("div", {
-         "aria-disabled": ap || void 0,
-         "data-pad-focusable": !0,
-         className: Bp()("SettingBox CheckboxContainer", {
-           [Dp]: Dp,
-           SettingBoxDisabled: ap
-         }),
-         onClick: () => {
-           ap || gp(!Zp)
-         },
-         children: [(0, qp.jsxs)("div", {
-           className: "CheckboxInputAndText",
-           children: [(0, qp.jsx)("label", {
-             className: "CheckboxClickableLabel",
-             children: (0, qp.jsx)(zp.d, {
-               className: "SettingsCheckbox",
- ... (17 more removed lines; see GitHub link above)
+       return (0, kD.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: JD,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [FD, " ", (0, kD.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L71-L141` → after: `L47-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L47-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L47-L57) · [Before (L71-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L71-L141)

```diff
-     function ip(pp) {
-       let {
-         name: op,
-         onChange: gp,
-         min: Tp,
-         max: zp,
-         step: Dp,
-         initValue: ap,
-         circleInfoText: Ip,
-         format: lp,
-         formatLabel: bp = lp,
-         className: jp,
-         padStep: Cp,
-         disabled: ip = !1,
-         selectableMax: Up,
-         cappedNote: rp,
- ... (55 more removed lines; see GitHub link above)
+     function jD() {
+       const {
+         t: DD
+       } = (0, kD.I)();
+       return (0, UD.jsxs)(UD.Fragment, {
+         children: [DD("aiHelperSafetyCheck:notice"), " ", (0, UD.jsx)(sD.b, {
+           href: pD,
+           children: DD("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, UD.jsx)(sD.b, {
+           href: zD,
+           children: DD("aiHelperSafetyCheck:privacyPolicy")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L147-L149` → after: `L62-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L62-L71) · [Before (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L147-L149)

```diff
-     function rp(pp) {
-       var op;
-       return (null !== (op = String(pp).split(".")[1]) && void 0 !== op ? op : "").length
+     function tD() {
+       const {
+         t: DD
+       } = (0, kD.I)();
+       return (0, UD.jsxs)(UD.Fragment, {
+         children: [DD("superBotXd:deepSeekNotice"), " ", (0, UD.jsx)(sD.b, {
+           href: xD,
+           children: DD("superBotXd:deepSeekPrivacyPolicy")
+         })]
+       })
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L152-L271` → after: `L74-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L74-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L74-L85) · [Before (L152-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L152-L271)

```diff
-     function dp(pp) {
-       let {
-         value: op,
-         min: gp,
-         max: zp,
-         step: Op,
-         onChange: Dp,
-         orientation: ap,
-         reverse: Bp,
-         setIsChanging: Ip,
-         tooltip: lp,
-         labels: Cp,
-         handleLabel: ip,
-         format: dp,
-         onChangeStart: Vp,
-         onChangeComplete: vp,
- ... (104 more removed lines; see GitHub link above)
+     function eD() {
+       const {
+         t: DD
+       } = (0, kD.I)();
+       return (0, UD.jsxs)(UD.Fragment, {
+         children: [DD("aiHelperChatGpt:notice"), " ", (0, UD.jsx)(sD.b, {
+           href: dD,
+           children: DD("aiHelperChatGpt:terms")
+         }), " ", (0, UD.jsx)(sD.b, {
+           href: uD,
+           children: DD("aiHelperChatGpt:privacyPolicy")
+         })]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L274-L284` → after: `L88-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L88-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L88-L105) · [Before (L274-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L274-L284)

```diff
-     async function Vp() {
-       const pp = Ip.NotificationProvider.showPromptPopup({
-         title: "settingsMenu:reloadPagePopupTitle",
-         subtitle: "settingsMenu:reloadPagePopupSubtitle",
-         confirmText: "settingsMenu:reloadPagePopupConfirm",
-         confirmTooltip: "",
-         cancelText: "general:cancel",
-         cancelTooltip: ""
-       });
-       !0 === await pp.getResult() && (0, lp.reloadBloxd)()
-     }
+   },
+   9391: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       default: () => mD
+     });
+     const kD = 36;
+     var sD = FD(66),
+       UD = FD(1447),
+       xD = FD(791),
+       dD = FD(877),
+       uD = FD(1862),
+       pD = FD(1710),
+       zD = FD(18),
+       jD = FD(2235),
+       tD = FD(5484),
+       eD = FD(5488),
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L288-L292` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L109) · [Before (L288-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L288-L292)

```diff
-         label: op,
-         options: gp,
-         value: Zp,
-         onChange: Tp,
-         circleInfoText: zp
+         allowsPersonalizedAds: JD
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L294-L300` → after: `L111-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L111-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L111-L220) · [Before (L294-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L294-L300)

```diff
-       return (0, qp.jsxs)("div", {
-         className: "SettingBox SegmentedSettingRow",
-         children: [(0, qp.jsxs)("div", {
-           className: "SliderText",
-           children: [op, zp && (0, qp.jsx)(Op.c, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: zp
+       return (0, hD.jsxs)(hD.Fragment, {
+         children: [(0, hD.jsx)("h2", {
+           children: "4. Cookies and Tracking Technologies"
+         }), (0, hD.jsx)("h3", {
+           children: "4.1 What Are Cookies?"
+         }), (0, hD.jsx)("p", {
+           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
+         }), (0, hD.jsx)("h3", {
+           children: "4.2 Types of Cookies We Use"
+         }), (0, hD.jsx)("p", {
+           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
+         }), (0, hD.jsxs)("table", {
+           children: [(0, hD.jsxs)("tr", {
+             children: [(0, hD.jsx)("td", {
+               children: (0, hD.jsx)("p", {
+                 children: "Type of Cookie"
+ ... (94 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L346-L348` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L228) · [Before (L346-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L346-L348)

```diff
-         details: op,
-         owner: gp,
-         onChanged: Tp
+         allowsPersonalizedAds: JD
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L350-L373` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L230) · [Before (L350-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L350-L373)

```diff
-       const {
-         t: Op
-       } = (0, Vp.D)(), Dp = (0, Ip.useNavigatePreserveSearch)(), {
-         userContext: ap
-       } = (0, Up.d)(), [bp, jp] = (0, Zp.useState)(!1), [qp, Cp] = (0, Zp.useState)(null), [ip, dp] = (0, Zp.useState)(!1), {
-         packId: vp,
-         name: Sp,
-         description: Lp,
-         live: kp
-       } = op;
-       async function Mp(pp) {
-         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tp;
-         jp(!0), Cp(null);
-         try {
-           await pp(), op()
-         } catch (gp) {
- ... (8 more removed lines; see GitHub link above)
+       return (0, hD.jsxs)(hD.Fragment, {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L375-L386` → after: `L232-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L232-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L232-L308) · [Before (L375-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L375-L386)

```diff
-           className: "ShaderPackSectionTitle",
-           children: Op("general:manage")
-         }), (0, yp.S)(gp, !(null === kp || void 0 === kp || !kp.renderId), Date.now(), Op).map((pp => (0, sp.jsxs)("div", {
-           className: Rp()("ShaderPackOwnerNotice", {
-             Warning: "warning" === pp.tone
-           }),
-           children: [(0, sp.jsx)(Fp.e, {
-             name: "warning" === pp.tone ? "triangle-exclamation" : "circle-info"
-           }), (0, sp.jsxs)("div", {
-             children: [pp.text, pp.detail && (0, sp.jsx)("pre", {
-               className: "ShaderPackOwnerNoticeDetail",
-               children: pp.detail
+           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
+         }), (0, hD.jsx)("h3", {
+           children: "2.1 Visitors"
+         }), (0, hD.jsx)("h4", {
+           children: "2.1.1 Data Collection and Usage"
+         }), (0, hD.jsxs)("p", {
+           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
+         }), (0, hD.jsxs)("table", {
+           children: [(0, hD.jsxs)("tr", {
+             children: [(0, hD.jsx)("td", {
+               children: (0, hD.jsx)("p", {
+                 children: "Type of Information"
+               })
+             }), (0, hD.jsx)("td", {
+               children: (0, hD.jsx)("p", {
+                 children: "What We Collect"
+ ... (61 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L389-L394` → after: `L311-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L311-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L311-L327) · [Before (L389-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L389-L394)

```diff
-         }, pp.text))), op.ban && (0, sp.jsxs)("div", {
-           className: "ShaderPackOwnerNotice Warning",
-           children: [(0, sp.jsx)(Fp.e, {
-             name: "ban"
-           }), (0, sp.jsxs)("div", {
-             children: ["Banned by ", op.ban.byName, " on ", new Date(op.ban.at).toLocaleString()]
+         }), (0, hD.jsx)("p", {
+           children: "Visitors can also buy from the store without logging in; section 2.3.3 describes what is collected when they do."
+         }), (0, hD.jsx)("p", {
+           children: "On our mobile apps, your phone keeps your guest login in its own backup (the iPhone Keychain, or Google's Block Store on Android, end-to-end encrypted where your phone supports it), so reinstalling or moving to a new phone usually keeps your account. Deleting … [truncated]
+         }), (0, hD.jsxs)("p", {
+           children: ["Data Retention:\xa0Data related to visitors is retained as long as the account is active, or ", kD, " months after your last play session. If a user requests account deletion, the associated data will be deleted promptly, typically within 30 days after the r … [truncated]
+         }), (0, hD.jsx)("h3", {
+           children: "2.2 Chat Rooms"
+         }), (0, hD.jsx)("p", {
+           children: "Bloxd.io includes online social features, such as chat rooms, where players can interact. We implement several measures to ensure chat safety:"
+         }), (0, hD.jsxs)("ul", {
+           children: [(0, hD.jsx)("li", {
+             children: "Automated Moderation: Tools are used to automatically detect and filter inappropriate content."
+           }), (0, hD.jsx)("li", {
+             children: "Manual Moderation: Human moderators review flagged content to ensure compliance with our chat safety rules."
+           }), (0, hD.jsx)("li", {
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L396-L490` → after: `L329-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L329-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L329-L333) · [Before (L396-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L396-L490)

```diff
-         }), qp && (0, sp.jsx)("div", {
-           className: "ShaderPackOwnerError",
-           children: qp
-         }), (0, sp.jsxs)("div", {
-           className: "ShaderPackOwnerActions",
-           children: [(0, sp.jsxs)(lp.Y, {
-             disabled: bp,
-             onClick: () => {
-               !async function() {
-                 const pp = await Ap.NotificationProvider.showInputPopup({
-                   title: "shaderPackListing:renameTitle",
-                   initialValue: Sp,
-                   maxLength: zp.A,
-                   submitText: "general:save",
-                   validate: pp => pp.trim().length < zp.B ? Op("shaderPackListing:nameTooShort", {
-                     min: String(zp.B)
- ... (79 more removed lines; see GitHub link above)
+         }), eD.b && (0, hD.jsxs)(hD.Fragment, {
+           children: [(0, hD.jsx)("p", {
+             children: "We keep chat logs for moderation because it is in our legitimate interest, and our players', to keep chat safe."
+           }), (0, hD.jsx)("p", {
+             children: "Chat you send, including private messages, may appear in other players\u2019 session recordings, watched only by Bloxd staff, sometimes with the help of AI tools, to fix problems in the game, and staff watching one may read the chat sent in its games from t … [truncated]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L492-L503` → after: `L335-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L335-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L335-L583) · [Before (L492-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L492-L503)

```diff
-         }), ip && (0, sp.jsx)(Zp.Suspense, {
-           fallback: (0, sp.jsx)(Bp.d, {}),
-           children: (0, sp.jsx)(Jp, {
-             existing: {
-               packId: vp,
-               name: Sp,
-               description: Lp
-             },
-             onPublished: () => {
-               dp(!1), Tp()
-             }
-           })
+         }), (0, hD.jsx)("p", {
+           children: "Before participating in chat rooms, players and their guardians are encouraged to review our Community Conduct."
+         }), (0, hD.jsx)("h3", {
+           children: "2.3 Registered Players and Store Purchases"
+         }), (0, hD.jsx)("h4", {
+           children: "2.3.1 Age Requirements and Parental Consent"
+         }), (0, hD.jsxs)("p", {
+           children: ["Accounts on Bloxd.io can only be created by players aged 13 or older, or by younger players with parental consent. The same applies to store purchases, whether or not you are logged in. For those registering through Google, Google will verify the user\u2019s … [truncated]
+             href: "https://families.google.com/familylink/privacy/child-policy",
+             children: "Google\u2019s Child Privacy Policy"
+           }), "."]
+         }), (0, hD.jsx)("h4", {
+           children: "2.3.2 Data Collection for Registered Players"
+         }), (0, hD.jsx)("p", {
+           children: "When creating an account, the following data is collected to provide personalized services and enhance user experience:"
+         }), (0, hD.jsxs)("table", {
+ ... (233 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L507-L515` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L587) · [Before (L507-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L507-L515)

```diff
-     var kp = gp(79),
-       Mp = gp(2550),
-       np = gp(1631),
-       Xp = gp(9330),
-       mp = gp(1531),
-       Wp = gp(9241),
-       cp = gp(9233),
-       Gp = gp(9258),
-       wp = gp(1607);
+     var BD = FD(9399);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L519-L529` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L591) · [Before (L519-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L519-L529)

```diff
-         item: op
-       } = pp;
-       const {
-         t: gp
-       } = (0, Vp.D)(), [Tp] = (0, Wp.j)(), [Op, Dp] = (0, Zp.useState)(Tp), [ap, Bp] = (0, Zp.useState)(!1), [Ip, lp] = (0, Zp.useState)(!1), {
-         s3Url: bp
-       } = mp.clientSideServerUrls, {
-         width: jp,
-         height: qp
-       } = zp.t.large, Cp = (0, zp.v)(bp, op, Op, "large"), {
-         renderVersion: ip
+         allowsPersonalizedAds: JD
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L531-L559` → after: `L593-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L593-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L593-L1069) · [Before (L531-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L531-L559)

```diff
-       return (0, sp.jsxs)("div", {
-         className: "ShaderPackPreviews",
-         children: [(0, sp.jsx)(Gp.e, {
-           selected: Op,
-           onSelect: pp => {
-             Dp(pp), Bp(!1)
-           },
-           imageUrl: pp => (0, zp.v)(bp, op, pp, "thumb")
-         }), (0, sp.jsxs)("div", {
-           className: "ShaderPackPreviewStage",
-           children: [!ap && (0, sp.jsxs)(wp.b, {
-             as: "button",
-             level: 3,
-             surface: "raised",
-             type: "button",
-             className: "ShaderPackPreviewMain",
- ... (13 more removed lines; see GitHub link above)
+       return (0, hD.jsxs)(hD.Fragment, {
+         children: [(0, hD.jsx)("h3", {
+           children: "3.3 Service Providers"
+         }), (0, hD.jsx)("p", {
+           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
+         }), (0, hD.jsx)("h4", {
+           children: "Hosting and Data Storage"
+         }), (0, hD.jsxs)("table", {
+           children: [(0, hD.jsxs)("tr", {
+             children: [(0, hD.jsx)("td", {
+               children: (0, hD.jsx)("p", {
+                 children: "Service Provider"
+               })
+             }), (0, hD.jsx)("td", {
+               children: (0, hD.jsx)("p", {
+                 children: "What They Collect"
+ ... (461 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L596-L607` → after: `L1075-L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1075-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L1075-L1250) · [Before (L596-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L596-L607)

```diff
- 
-     function Hp(pp) {
-       let {
-         fullUrl: op,
-         largeUrl: gp,
-         alt: Tp,
-         onClose: zp
-       } = pp;
-       const Op = (0, Zp.useRef)(null);
-       return (0, np.p)("popup", Op, zp), (0, Zp.useEffect)((() => {
-         function pp(pp) {
-           "Escape" === pp.key && (pp.stopPropagation(), zp())
+     const SD = {
+         CA: {
+           name: "Canada",
+           status: "bySubdivision"
+         },
+         US: {
+           name: "the United States",
+           status: "bySubdivision"
+         },
+         AT: {
+           name: "Austria",
+           status: "off"
+         },
+         AX: {
+           name: "\xc5land",
+           status: "off"
+ ... (160 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L609-L610` → after: `L1252-L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1252-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L1252-L1508) · [Before (L609-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L609-L610)

```diff
-         return window.addEventListener("keydown", pp, !0), () => {
-           window.removeEventListener("keydown", pp, !0)
+       },
+       fD = {
+         "CA-QC": {
+           name: "Quebec",
+           status: "linked"
+         },
+         "CA-AB": {
+           name: "Alberta",
+           status: "linked"
+         },
+         "CA-BC": {
+           name: "British Columbia",
+           status: "linked"
+         },
+         "CA-MB": {
+           name: "Manitoba",
+ ... (241 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L612-L628` → after: `L1510-L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1510-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L1510-L1514) · [Before (L612-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L612-L628)

```diff
-       }), [zp]), (0, kp.createPortal)((0, sp.jsxs)("div", {
-         ref: Op,
-         className: "ShaderPackFullSize",
-         onClick: zp,
-         children: [(0, sp.jsx)("img", {
-           className: "ShaderPackFullSizeImage",
-           src: op,
-           alt: Tp,
-           draggable: !1,
-           style: {
-             backgroundImage: `url(${gp})`
-           }
-         }), (0, sp.jsx)(lp.i, {
-           className: "ShaderPackFullSizeClose",
-           onClick: zp
-         })]
- ... (1 more removed lines; see GitHub link above)
+       };
+     new Set;
+ 
+     function nD(DD, JD) {
+       return DD.replace(/^the /, "").localeCompare(JD.replace(/^the /, ""))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L630` → after: `L1516-L1518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1516-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L1516-L1518) · [Before (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L630)

```diff
-     const Yp = 5;
+     const qD = new Intl.ListFormat("en-GB", {
+       type: "conjunction"
+     });
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L632-L637` → after: `L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L1520) · [Before (L632-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L632-L637)

```diff
-     function xp(pp) {
-       let {
-         item: op,
-         packUrl: gp,
-         baselineUrl: Tp
-       } = pp;
+     function ID() {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L639-L715` → after: `L1522-L1565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1522-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L1522-L1565) · [Before (L639-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L639-L715)

```diff
-         t: Op
-       } = (0, Vp.D)(), [Dp, ap] = (0, Zp.useState)(50), Bp = (0, Zp.useRef)(!1), Ip = (0, Zp.useRef)(null), {
-         width: lp,
-         height: bp
-       } = zp.t.large;
- 
-       function jp(pp) {
-         ap((op => (0, Mp.c)(op + pp, 0, 100)))
-       }
- 
-       function qp(pp) {
-         const op = pp.currentTarget.getBoundingClientRect();
-         ap((0, Mp.c)((pp.clientX - op.left) / op.width * 100, 0, 100))
-       }
-       return (0, Xp.h)(Ip, {
-         adjust: pp => {
- ... (61 more removed lines; see GitHub link above)
+         countries: DD,
+         subdivisions: JD
+       } = function(DD) {
+         const JD = [],
+           FD = [];
+         for (const [kD, sD] of Object.entries(SD))
+           if ("bySubdivision" === sD.status) {
+             const JD = Object.entries(fD).filter((JD => {
+               let [FD, sD] = JD;
+               return FD.startsWith(`${kD}-`) && DD(sD)
+             })).map((DD => {
+               let [, JD] = DD;
+               return JD.name
+             }));
+             JD.length > 0 && FD.push({
+               country: sD.name,
+ ... (28 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L719-L732` → after: `L1569-L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1569-L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L1569-L1602) · [Before (L719-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L719-L732)

```diff
-     function Qp(pp) {
-       let {
-         side: op,
-         onClick: gp,
-         children: Zp
-       } = pp;
-       return (0, sp.jsx)("button", {
-         type: "button",
-         className: `ShaderPackStageButton ${op}`,
-         onClick: gp,
-         children: (0, sp.jsx)("span", {
-           className: "ShaderPackStageButtonFace SmallTextBold",
-           children: Zp
-         })
+     function cD() {
+       return (0, hD.jsxs)(hD.Fragment, {
+         children: [(0, hD.jsx)("h3", {
+           id: "session-recordings",
+           children: "2.5 Session Recordings"
+         }), (0, hD.jsx)("p", {
+           children: "To fix problems in the game, we pick some players at random when they join Bloxd, players of any age and guests too, and record every visit they make for the next 90 days, once they have agreed to Bloxd\u2019s privacy popup. We record on bloxd.io in a web bro … [truncated]
+         }), (0, hD.jsx)("p", {
+           children: "What we record: your screen in the game and on Bloxd\u2019s pages as you see them, including chat, usernames, other players\u2019 characters and builds; where you move, click, tap and scroll, and which keys and buttons you press; which pages, games and menus  … [truncated]
+         }), (0, hD.jsx)("p", {
+           children: "Each recording is linked to your player ID: your account\u2019s when you are logged in, else your guest ID, so our staff can watch a picked player\u2019s recordings together. It also keeps scrambled codes made from your internet (IP) address, never the addres … [truncated]
+         }), (0, hD.jsx)("p", {
+           children: "Why: to fix problems in the game, which is in our legitimate interest. Recording the same player for 90 days shows us bugs that only appear over time, such as lost progress, and whether our fixes work. Only Bloxd staff can watch recordings, sometimes with the … [truncated]
+         }), (0, hD.jsx)("p", {
+           children: "AI tools: our staff may use AI tools to view and analyse recordings, only to find and fix problems in the game, never to make decisions about individual players or to show adverts. A tool reads what it needs for the task staff give it, such as pictures or sho … [truncated]
+         }), (0, hD.jsx)("p", {
+ ... (18 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L796-L826` → after: `L1606-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1606-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L1606-L1613) · [Before (L796-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L796-L826)

```diff
-     function Np(pp) {
-       let {
-         packUse: op
-       } = pp;
-       const {
-         t: gp
-       } = (0, Vp.D)(), {
-         webGpuUsable: Zp,
-         inUse: Tp,
-         busy: zp,
-         errorKey: Op,
-         use: Dp
-       } = op, ap = (0, tp.c)(), Bp = Tp && !ap;
-       return (0, sp.jsxs)("div", {
-         className: "ShaderPackUse",
-         children: [(0, sp.jsxs)(lp.m, {
- ... (15 more removed lines; see GitHub link above)
+     function CD() {
+       return (0, hD.jsxs)(hD.Fragment, {
+         children: [(0, hD.jsx)("h3", {
+           children: "2.6 Our Staff Analytics Tool"
+         }), (0, hD.jsx)("p", {
+           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
+         }), (0, hD.jsx)("p", {
+           children: "Only Bloxd staff can use it; section 2.5 says when they use AI tools to look at recordings. We use each kind of data only for the reasons this policy gives for collecting it: for example, shared AI Helper conversations only to improve the AI Helper. Besides p … [truncated]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L832-L881` → after: `L1619-L1654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1619-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L1619-L1654) · [Before (L832-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L832-L881)

```diff
-       var pp;
-       const {
-         t: op
-       } = (0, Vp.D)(), gp = (0, Ip.useNavigatePreserveSearch)(), {
-         packId: zp
-       } = (0, Tp.x)(), {
-         userContext: Op,
-         isUserContextUpdating: Dp
-       } = (0, Up.d)(), [bp, qp] = (0, Zp.useState)(null), [Cp, dp] = (0, Zp.useState)(null), [vp, Sp] = (0, Zp.useState)(0), Rp = (0, Zp.useRef)(0);
- 
-       function Fp() {
-         var pp;
-         null !== (pp = (0, Ip.getPreviousLocation)()) && void 0 !== pp && pp.startsWith(yp.Q) ? gp(-1) : gp(yp.Q)
-       }(0, ip.e)(Fp), (0, Wp.d)(), (0, Zp.useEffect)((() => {
-         if (Dp || void 0 === zp) return;
-         const pp = ++Rp.current;
- ... (34 more removed lines; see GitHub link above)
+       return (0, hD.jsxs)(hD.Fragment, {
+         children: [(0, hD.jsx)("h2", {
+           children: "8. Your Rights"
+         }), (0, hD.jsx)("h3", {
+           children: "8.1 Your Choices and Control"
+         }), (0, hD.jsx)("p", {
+           children: "As a user of Bloxd.io, you have the right to:"
+         }), (0, hD.jsxs)("ul", {
+           children: [(0, hD.jsx)("li", {
+             children: "Access Your Data: Request a copy of the personal information we hold about you."
+           }), (0, hD.jsx)("li", {
+             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
+           }), (0, hD.jsx)("li", {
+             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
+           }), (0, hD.jsx)("li", {
+             children: "Limit Data Collection: Request that we limit the collection or use of your data."
+ ... (20 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L883-L901` → after: `L1656-L1674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1656-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L1656-L1674) · [Before (L883-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L883-L901)

```diff
-         }), null !== Jp && null === Cp && (0, sp.jsxs)("div", {
-           className: "ShaderPackInformationBody",
-           children: [(0, sp.jsxs)("header", {
-             className: "ShaderPackInformationHeader",
-             children: [(0, sp.jsx)("h1", {
-               className: "FullyFancyText",
-               children: Jp.name
-             }), np]
-           }), Jp.live && (0, sp.jsx)(Pp, {
-             item: Jp.live
-           }), Jp.live && (0, sp.jsx)(go, {
-             item: Jp.live,
-             ownerPreview: Jp.ownerPreview,
-             bloxdhubSlug: Jp.bloxdhubSlug,
-             actions: np
-           }), Jp.owner && (0, sp.jsx)(Lp, {
- ... (3 more removed lines; see GitHub link above)
+         }), eD.b && (0, hD.jsx)("p", {
+           children: "For session recordings, you can also object to your child being recorded, or ask to see or delete recordings of their play; section 2.5 says which copies a deletion request might not remove."
+         }), (0, hD.jsx)("h3", {
+           children: "8.3 How to Exercise Your Rights"
+         }), (0, hD.jsx)("p", {
+           children: "To exercise any of these rights, contact us using the information provided below. We may require proof of identity before proceeding with your request. Responses will typically be provided within 30 days."
+         }), (0, hD.jsx)("h3", {
+           children: "8.4 Your California Privacy Rights"
+         }), (0, hD.jsx)("p", {
+           children: "If you are a California resident, the California Consumer Privacy Act, as amended by the California Privacy Rights Act (together, the \u201cCCPA\u201d), gives you the rights below. This section supplements the rest of this Privacy Policy."
+         }), (0, hD.jsx)("p", {
+           children: "Personal Information We Collect: In the past 12 months we have collected the following categories of personal information, from you, from your device, and from the service providers listed in section 3.3, for the purposes described in sections 2 and 3:"
+         }), (0, hD.jsxs)("ul", {
+           children: [(0, hD.jsx)("li", {
+             children: "Identifiers, such as your username, email address, user ID, IP address and device advertising identifiers."
+           }), (0, hD.jsx)("li", {
+ ... (3 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L909-L911` → after: `L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L1703) · [Before (L909-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L909-L911)

```diff
-         item: op,
-         favourites: gp,
-         packUse: Zp
+         section: JD
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L913-L924` → after: `L1705-L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1705-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L1705-L1739) · [Before (L913-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L913-L924)

```diff
-       const Tp = gp.isFavourite(op.packId);
-       return (0, sp.jsxs)("div", {
-         className: "ShaderPackInformationActions",
-         children: [dp.featureFlags.settings.canUseShaderPacks && (0, sp.jsx)(Np, {
-           packUse: Zp
-         }), (0, sp.jsx)(lp.B, {
-           className: "ShaderPackInformationLike",
-           onClick: () => {
-             gp.toggle(op.packId)
-           },
-           isLiked: !0 === Tp,
-           isLoading: null === Tp
+       return (0, hD.jsxs)(hD.Fragment, {
+         children: [(0, hD.jsxs)("h3", {
+           children: [JD, " The AI Helper in the Code Editor"]
+         }), (0, hD.jsx)("p", {
+           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
+         }), (0, hD.jsxs)("ul", {
+           children: [(0, hD.jsxs)("li", {
+             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
+               href: BD.j,
+               children: "business privacy terms"
+             }), " say."]
+           }), (0, hD.jsx)("li", {
+             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
+           }), (0, hD.jsxs)("li", {
+             children: ["ChatGPT: on our website, when Bot.xd or Super Bot.xd can\u2019t answer you (it is busy or isn\u2019t working, you have no usage left or you can\u2019t use it yet), or you turned the safety check off, you can ask ChatGPT instead. We open it in a new tab tha … [truncated]
+               href: BD.o,
+ ... (19 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L931-L934` → after: `L1746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L1746) · [Before (L931-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L931-L934)

```diff
-         item: op,
-         ownerPreview: gp,
-         bloxdhubSlug: Zp,
-         actions: Tp
+         section: JD
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L936-L984` → after: `L1748-L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1748-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L1748-L1778) · [Before (L936-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L936-L984)

```diff
-       const {
-         t: Dp
-       } = (0, Vp.D)(), ap = (0, Cp.p)(), Bp = null === Zp ? null : (0, zp.d)(Zp);
-       return (0, sp.jsxs)("div", {
-         className: "ShaderPackFacts",
-         children: [op.description && (0, sp.jsx)("p", {
-           className: "ShaderPackDescription",
-           children: op.description
-         }), (0, sp.jsxs)("div", {
-           className: "ShaderPackFeatureList",
-           children: [(null !== gp || null !== Bp) && (0, sp.jsx)("div", {
-             className: "ShaderPackAuthor",
-             children: null !== gp ? (0, sp.jsxs)(sp.Fragment, {
-               children: [(0, sp.jsx)(qp.g, {
-                 playerSocialPreview: gp,
-                 showLocation: !1,
- ... (33 more removed lines; see GitHub link above)
+       return (0, hD.jsxs)(hD.Fragment, {
+         children: [(0, hD.jsx)("h4", {
+           children: "AI Helper"
+         }), (0, hD.jsxs)("table", {
+           children: [(0, hD.jsxs)("tr", {
+             children: [(0, hD.jsx)("td", {
+               children: (0, hD.jsx)("p", {
+                 children: "Service Provider"
+               })
+             }), (0, hD.jsx)("td", {
+               children: (0, hD.jsx)("p", {
+                 children: "What They Collect"
+               })
+             }), (0, hD.jsx)("td", {
+               children: (0, hD.jsx)("p", {
+                 children: "What They Do"
+ ... (15 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L986-L999` → after: `L1780-L1794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1780-L1794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L1780-L1794) · [Before (L986-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L986-L999)

```diff
-           }), (0, sp.jsx)(Zo, {
-             label: Dp("shaderPackListing:updated"),
-             time: op.listedUpdatedAt,
-             now: ap
-           }), (0, sp.jsx)(Zo, {
-             label: Dp("shaderPackListing:created"),
-             time: op.publishedAt,
-             now: ap
-           }), null !== op.gpuCost && (0, sp.jsxs)("div", {
-             children: [(0, sp.jsx)("dt", {
-               children: Dp("shaderPackListing:lag")
-             }), (0, sp.jsx)("dd", {
-               children: Dp("shaderPackListing:lagPercent", {
-                 percent: String((0, yp.N)(op.gpuCost))
+           }), (0, hD.jsxs)("tr", {
+             children: [(0, hD.jsx)("td", {
+               children: (0, hD.jsx)("p", {
+                 children: (0, hD.jsx)("a", {
+                   href: BD.j,
+                   children: "OpenAI"
+                 })
+               })
+             }), (0, hD.jsx)("td", {
+               children: (0, hD.jsxs)("p", {
+                 children: ["AI Helper questions, game code and chats, as section ", JD, " describes"]
+               })
+             }), (0, hD.jsx)("td", {
+               children: (0, hD.jsx)("p", {
+                 children: "Runs the AI model that answers Bot.xd and writes Studio\u2019s AI overviews."
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1002-L1007` → after: `L1797-L1811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1797-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L1797-L1811) · [Before (L1002-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L1002-L1007)

```diff
-           }), (0, sp.jsxs)("div", {
-             children: [(0, sp.jsx)("dt", {
-               children: Dp("shaderPackListing:size")
-             }), (0, sp.jsx)("dd", {
-               children: Dp("shaderPackListing:sizeValue", {
-                 kilobytes: String((0, yp.K)(op.sourceBytes))
+           }), (0, hD.jsxs)("tr", {
+             children: [(0, hD.jsx)("td", {
+               children: (0, hD.jsx)("p", {
+                 children: (0, hD.jsx)("a", {
+                   href: BD.h,
+                   children: "Mistral AI"
+                 })
+               })
+             }), (0, hD.jsx)("td", {
+               children: (0, hD.jsxs)("p", {
+                 children: ["AI Helper questions, game code and answers, as section ", JD, " describes"]
+               })
+             }), (0, hD.jsx)("td", {
+               children: (0, hD.jsx)("p", {
+                 children: "Runs the safety check, with your consent."
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1010-L1014` → after: `L1814-L1829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1814-L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L1814-L1829) · [Before (L1010-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L1010-L1014)

```diff
-           }), (0, sp.jsxs)("div", {
-             children: [(0, sp.jsx)("dt", {
-               children: Dp("shaderPackListing:files")
-             }), (0, sp.jsx)("dd", {
-               children: op.fileCount
+           }), (0, hD.jsxs)("tr", {
+             children: [(0, hD.jsx)("td", {
+               children: (0, hD.jsx)("p", {
+                 children: (0, hD.jsx)("a", {
+                   href: BD.d,
+                   children: "DeepSeek"
+                 })
+               })
+             }), (0, hD.jsx)("td", {
+               children: (0, hD.jsxs)("p", {
+                 children: ["AI Helper questions, game code and chats, as section ", JD, " describes"]
+               })
+             }), (0, hD.jsx)("td", {
+               children: (0, hD.jsx)("p", {
+                 children: "Runs the AI model that answers Super Bot.xd questions."
+               })
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1021-L1026` → after: `L1836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L1836) · [Before (L1021-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L1021-L1026)

```diff
-     function Zo(pp) {
-       let {
-         label: op,
-         time: gp,
-         now: Zp
-       } = pp;
+     function TD() {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1028-L1044` → after: `L1838-L1915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1838-L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L1838-L1915) · [Before (L1028-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L1028-L1044)

```diff
-         t: Tp,
-         selectedLanguage: zp
-       } = (0, Vp.D)(), Op = new Date(gp);
-       let ap = Op.toLocaleDateString();
-       if (Zp - gp <= 30 * Dp.l) {
-         const pp = (0, Vp.o)(zp.code, "shaderPackListing:timeAgo");
-         ap = Tp("shaderPackListing:timeAgo", {
-           time: (0, Dp.bb)(pp, gp, Zp)
-         })
-       }
-       return (0, sp.jsx)(bp.d, {
-         tooltipInner: Op.toLocaleString(),
-         children: (0, sp.jsxs)("div", {
-           children: [(0, sp.jsx)("dt", {
-             children: op
-           }), (0, sp.jsx)("dd", {
- ... (1 more removed lines; see GitHub link above)
+         t: DD
+       } = (0, UD.I)(), JD = !(0, dD.shouldUseUkPrivacyPolicy)(), FD = eD.b ? "2.7" : "2.5";
+       return (0, hD.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, hD.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: DD("homePage:privacyPolicy")
+         }), (0, hD.jsx)("p", {
+           children: (0, hD.jsxs)("em", {
+             children: ["Last updated: ", tD.h.toLocaleDateString()]
+           })
+         }), (0, hD.jsx)("p", {
+           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
+         }), (0, hD.jsx)("h2", {
+           children: "1. Who We Are"
+         }), (0, hD.jsx)("p", {
+ ... (62 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1046` → after: `L1917-L1994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1917-L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L1917-L1994) · [Before (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L1046)

```diff
-         })
+         }), (0, hD.jsx)("h3", {
+           children: "5.2 Staff Training and Compliance"
+         }), (0, hD.jsxs)("ul", {
+           children: [(0, hD.jsx)("li", {
+             children: "Our team is trained to manage your data securely and in accordance with data protection laws like GDPR\xa0and COPPA."
+           }), (0, hD.jsx)("li", {
+             children: "Internal procedures are in place to ensure that only authorized personnel can access sensitive data."
+           })]
+         }), (0, hD.jsx)("h3", {
+           children: "5.3 Data Breach Notification"
+         }), (0, hD.jsx)("p", {
+           children: "In the unlikely event of a data breach that affects your personal information:"
+         }), (0, hD.jsxs)("ul", {
+           children: [(0, hD.jsx)("li", {
+             children: "We will promptly notify\xa0affected users, as required by law."
+           }), (0, hD.jsx)("li", {
+ ... (62 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1086-L1091` → after: `L1998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L1998) · [Before (L1086-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L1086-L1091)

```diff
-     function Bp(pp) {
-       let {
-         selected: op,
-         onSelect: gp,
-         imageUrl: Zp
-       } = pp;
+     function iD() {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1093-L1118` → after: `L2000-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R2000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L2000-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L2000-L2014) · [Before (L1093-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L1093-L1118)

```diff
-         t: Bp
-       } = (0, Op.D)();
-       return (0, ap.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: zp.F.map((pp => {
-           const zp = Zp(pp);
-           return (0, ap.jsxs)("button", {
-             type: "button",
-             "aria-pressed": pp === op,
-             className: Tp()("ShaderPackViewOption", {
-               Selected: pp === op
-             }),
-             onClick: () => {
-               gp(pp)
-             },
-             children: [null !== zp && (0, ap.jsx)("img", {
- ... (10 more removed lines; see GitHub link above)
+         adMobPrivacyOptionsRequired: DD
+       } = (0, zD.p)(["adMobPrivacyOptionsRequired"]);
+       if (!DD) return null;
+       return (0, hD.jsx)(uD.h, {
+         className: "PrivacyChoicesButton",
+         onClick: () => {
+           (async () => {
+             try {
+               await jD.appBridge.request("ads.showPrivacyOptions", {})
+             } catch (DD) {
+               console.error("Failed to open AdMob privacy options:", DD)
+             }
+           })()
+         },
+         children: "Manage Privacy Choices"
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1138-L1190` → after: `L2018-L2020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R2018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L2018-L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L2018-L2020) · [Before (L1138-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L1138-L1190)

```diff
-     function lp(pp, op, gp) {
-       const Tp = (0, Zp.useRef)(gp);
-       Tp.current = gp, (0, Zp.useEffect)((() => {
-         const gp = pp.current;
-         if (!op || null === gp) return;
-         let Zp = null;
-         const zp = pp => {
-             Zp = null;
-             const op = pp.touches[0];
-             1 !== pp.touches.length || !(pp.target instanceof Element) || op.clientX < Bp || op.clientX > window.innerWidth - Bp || null !== pp.target.closest(Ip) || (Zp = {
-               x: op.clientX,
-               y: op.clientY,
-               time: pp.timeStamp,
-               target: pp.target
-             })
-           },
- ... (37 more removed lines; see GitHub link above)
+     function mD() {
+       return (0, sD.useEffect)((() => {
+         const DD = window.location.hash.slice(1);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1192-L1205` → after: `L2022-L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R2022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L2022-L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L2022-L2028) · [Before (L1192-L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L1192-L1205)

```diff
-         const gp = pp.closest("[data-pad-slider]");
-         return gp && null !== (op = Tp.get(gp)) && void 0 !== op ? op : null
-       },
-       Op = (pp, op) => {
-         const gp = (0, Zp.useRef)(op);
-         gp.current = op, (0, Zp.useEffect)((() => {
-           if (pp.current) return ((pp, op) => (Tp.set(pp, op), () => {
-             Tp.get(pp) === op && Tp.delete(pp)
-           }))(pp.current, {
-             adjust: pp => {
-               gp.current.adjust(pp)
-             },
-             setFraction: pp => {
-               gp.current.setFraction(pp)
+         "" !== DD && (null === (JD = document.getElementById(DD)) || void 0 === JD || JD.scrollIntoView())
+       }), []), (0, hD.jsxs)(hD.Fragment, {
+         children: [(0, xD.isDiscordClient)() && (0, hD.jsx)(hD.Fragment, {
+           children: (0, hD.jsx)(uD.h, {
+             className: "PrivacyChoicesButton",
+             onClick: () => {
+               (0, pD.m)()
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1207-L1209` → after: `L2030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R2030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L2030) · [Before (L1207-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L1207-L1209)

```diff
-             endDrag: () => {
-               gp.current.endDrag()
-             }
+             children: "Adjust Discord Privacy Choices"
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L1211-L1212` → after: `L2032-L2036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R2032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L2032-L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/174.js#L2032-L2036) · [Before (L1211-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/174.js#L1211-L1212)

```diff
-         }), [pp])
-       }
+         }), (0, hD.jsx)(iD, {}), (0, hD.jsx)(yD.c, {
+           className: "PrivacyPolicyLinks"
+         }), (0, hD.jsx)(TD, {})]
+       })
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/175.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/175.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/175.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/175.js#L2)

```diff
- export const ids = [175, 183];
+ export const ids = [175];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L4-L12` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/175.js#L4-L13) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/175.js#L4-L12)

```diff
-   9309: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       SHADER_PACK_PRESETS: () => ap,
-       isShaderPackPreset: () => Bp,
-       loadShaderPackPreset: () => lp,
-       shippedPresetOf: () => Ip,
-       toStoredPreset: () => bp,
-       turnOffFailedPreset: () => qp,
-       withCurrentPreset: () => jp
+   9399: (DD, JD, FD) => {
+     FD.d(JD, {
+       WorldCodeAiChatGptNotice: () => eD,
+       WorldCodeAiDeepSeekNotice: () => tD,
+       WorldCodeAiMistralNotice: () => jD,
+       d: () => xD,
+       h: () => zD,
+       j: () => pD,
+       k: () => uD,
+       o: () => dD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L14-L19` → after: `L15-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L15-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/175.js#L15-L22) · [Before (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/175.js#L14-L19)

```diff
-     var Zp = gp(9281),
-       Tp = gp(9314),
-       zp = gp(5617),
-       Op = gp(1281),
-       Dp = gp(5583);
-     const ap = ["low", "high", "ultra"];
+     var kD = FD(1447),
+       sD = FD(9403),
+       UD = FD(1349);
+     const xD = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       dD = "https://openai.com/policies/terms-of-use/",
+       uD = "https://openai.com/policies/privacy-policy/",
+       pD = "https://openai.com/enterprise-privacy/",
+       zD = "https://legal.mistral.ai/terms/privacy-policy";
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L21-L28` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/175.js#L24) · [Before (L21-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/175.js#L21-L28)

```diff
-     function Bp(pp) {
-       return ap.includes(pp)
-     }
- 
-     function Ip(pp) {
-       return Bp(pp.preset) ? pp.preset : void 0
-     }
-     async function lp(pp) {
+     function jD() {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L30-L297` → after: `L26-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L26-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/175.js#L26-L36) · [Before (L30-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/175.js#L30-L297)

```diff
-         PRESET_SOURCES: op
-       } = await gp.e(261).then((() => gp(37712)));
-       return (0, Zp.h)(op[pp])
-     }
- 
-     function bp(pp, op, gp) {
-       return {
-         ...(0, Tp.toStoredShaderPack)(pp, op),
-         preset: gp
-       }
-     }
-     async function jp(pp, op) {
-       if (!Bp(pp.preset)) return pp;
-       const gp = await Cp(pp.preset);
-       return null === gp || ip(pp, gp) && !(0, Dp.k)(pp.validation) ? pp : await (0, Tp.replaceShaderPack)(pp, gp, op) ? gp : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), pp)
-     }
- ... (252 more removed lines; see GitHub link above)
+         t: DD
+       } = (0, kD.I)();
+       return (0, UD.jsxs)(UD.Fragment, {
+         children: [DD("aiHelperSafetyCheck:notice"), " ", (0, UD.jsx)(sD.b, {
+           href: pD,
+           children: DD("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, UD.jsx)(sD.b, {
+           href: zD,
+           children: DD("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L301-L318` → after: `L40-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L40-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/175.js#L40-L48) · [Before (L301-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/175.js#L301-L318)

```diff
-       return ip((async () => {
-         await zp.h.removeItem(lp)
-       }))
-     }
- 
-     function Sp(pp, op) {
-       return ip((async () => null === await (0, Bp.c)(!0) && Fp(pp, op)))
-     }
- 
-     function Rp(pp, op, gp) {
-       return ip((async () => JSON.stringify(await (0, Bp.c)()) === JSON.stringify(pp) && (null === op ? (await Ap(), !0) : Fp(op, gp))))
-     }
-     async function Fp(pp, op) {
-       const gp = await zp.h.setItem(Bp.b, pp);
-       return gp && Wp(pp, op), gp
-     }
- ... (2 more removed lines; see GitHub link above)
+       const {
+         t: DD
+       } = (0, kD.I)();
+       return (0, UD.jsxs)(UD.Fragment, {
+         children: [DD("superBotXd:deepSeekNotice"), " ", (0, UD.jsx)(sD.b, {
+           href: xD,
+           children: DD("superBotXd:deepSeekPrivacyPolicy")
+         })]
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L322-L396` → after: `L52-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L52-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/175.js#L52-L63) · [Before (L322-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/175.js#L322-L396)

```diff
-       return ip(Ap)
-     }
- 
-     function sp(pp) {
-       return ip((async () => {
-         const op = await (0, Bp.c)(!0);
-         return !(null === op || !pp(op)) && (await Ap(), !0)
-       }))
-     }
- 
-     function Jp(pp, op) {
-       return "active" === Lp(pp, op).kind
-     }
- 
-     function Lp(pp, op) {
-       var gp;
- ... (59 more removed lines; see GitHub link above)
+       const {
+         t: DD
+       } = (0, kD.I)();
+       return (0, UD.jsxs)(UD.Fragment, {
+         children: [DD("aiHelperChatGpt:notice"), " ", (0, UD.jsx)(sD.b, {
+           href: dD,
+           children: DD("aiHelperChatGpt:terms")
+         }), " ", (0, UD.jsx)(sD.b, {
+           href: uD,
+           children: DD("aiHelperChatGpt:privacyPolicy")
+         })]
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/176.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/176.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/176.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/176.js#L2)

```diff
- export const ids = [176];
+ export const ids = [175, 176, 722];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/176.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/176.js#L4-L6)

```diff
-   9287: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       loadPageShaderPackCompiler: () => io
+   9403: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => sD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L8-L23` → after: `L8-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/176.js#L8-L36) · [Before (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/176.js#L8-L23)

```diff
-     var Zp = {};
-     gp.r(Zp), gp.d(Zp, {
-       oN: () => Tp,
-       FW: () => zp,
-       default: () => Ep,
-       zN: () => Op,
-       lN: () => Dp,
-       initSync: () => Qp,
-       Do: () => ap,
-       wW: () => Bp,
-       qN: () => Ip,
-       dN: () => lp,
-       dL: () => bp,
-       yN: () => jp,
-       eW: () => qp,
-       kN: () => Cp
+     var kD = FD(1349);
+ 
+     function sD(DD) {
+       let {
+         href: JD,
+         children: FD
+       } = DD;
+       return (0, kD.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: JD,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [FD, " ", (0, kD.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L25-L112` → after: `L38-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L38-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/176.js#L38-L45) · [Before (L25-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/176.js#L25-L112)

```diff
-     class Tp {
-       static __wrap(pp) {
-         const op = Object.create(Tp.prototype);
-         return op.__wbg_ptr = pp, Up.register(op, op.__wbg_ptr, op), op
-       }
-       __destroy_into_raw() {
-         const pp = this.__wbg_ptr;
-         return this.__wbg_ptr = 0, Up.unregister(this), pp
-       }
-       free() {
-         const pp = this.__destroy_into_raw();
-         Hp.lDo3(pp, 0)
-       }
-       get fN() {
-         let pp, op;
-         try {
- ... (72 more removed lines; see GitHub link above)
+     var kD = FD(1447),
+       sD = FD(9403),
+       UD = FD(1349);
+     const xD = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       dD = "https://openai.com/policies/terms-of-use/",
+       uD = "https://openai.com/policies/privacy-policy/",
+       pD = "https://openai.com/enterprise-privacy/",
+       zD = "https://legal.mistral.ai/terms/privacy-policy";
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L114-L131` → after: `L47-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L47-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/176.js#L47-L59) · [Before (L114-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/176.js#L114-L131)

```diff
-     function zp(pp, op, gp, Zp, zp, Op, Dp) {
-       const ap = np(pp, Hp.wzp2),
-         Bp = Yp,
-         Ip = np(op, Hp.wzp2),
-         lp = Yp,
-         bp = np(gp, Hp.wzp2),
-         jp = Yp,
-         qp = Mp(Zp, Hp.wzp2),
-         Cp = Yp,
-         ip = np(zp, Hp.wzp2),
-         Up = Yp,
-         rp = np(Op, Hp.wzp2),
-         dp = Yp,
-         Vp = np(Dp, Hp.wzp2),
-         vp = Yp,
-         Sp = Hp.cPBY(ap, Bp, Ip, lp, bp, jp, qp, Cp, ip, Up, rp, dp, Vp, vp);
- ... (2 more removed lines; see GitHub link above)
+     function jD() {
+       const {
+         t: DD
+       } = (0, kD.I)();
+       return (0, UD.jsxs)(UD.Fragment, {
+         children: [DD("aiHelperSafetyCheck:notice"), " ", (0, UD.jsx)(sD.b, {
+           href: pD,
+           children: DD("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, UD.jsx)(sD.b, {
+           href: zD,
+           children: DD("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L135-L137` → after: `L63-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L63-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/176.js#L63-L71) · [Before (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/176.js#L135-L137)

```diff
-       const pp = Hp.ZGC0();
-       var op = dp(pp[0], pp[1]);
-       return Hp.XwSw(pp[0], 4 * pp[1], 4), op
+       const {
+         t: DD
+       } = (0, kD.I)();
+       return (0, UD.jsxs)(UD.Fragment, {
+         children: [DD("superBotXd:deepSeekNotice"), " ", (0, UD.jsx)(sD.b, {
+           href: xD,
+           children: DD("superBotXd:deepSeekPrivacyPolicy")
+         })]
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L415-L766` → after: `L76-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L76-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/176.js#L76-L86) · [Before (L415-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/176.js#L415-L766)

```diff
-         instance: gp,
-         module: Zp
-       } = await async function(pp, op) {
-         if ("function" === typeof Response && pp instanceof Response) {
-           if (!pp.ok) throw new Error(`failed to fetch Wasm: ${pp.status} ${pp.statusText} fetching '${pp.url}'`);
-           if ("function" === typeof WebAssembly.instantiateStreaming) try {
-             return await WebAssembly.instantiateStreaming(pp, op)
-           } catch (gp) {
-             if (! function(pp) {
-                 switch (pp) {
-                   case "basic":
-                   case "cors":
-                   case "default":
-                     return !0
-                 }
-                 return !1
- ... (336 more removed lines; see GitHub link above)
+         t: DD
+       } = (0, kD.I)();
+       return (0, UD.jsxs)(UD.Fragment, {
+         children: [DD("aiHelperChatGpt:notice"), " ", (0, UD.jsx)(sD.b, {
+           href: dD,
+           children: DD("aiHelperChatGpt:terms")
+         }), " ", (0, UD.jsx)(sD.b, {
+           href: uD,
+           children: DD("aiHelperChatGpt:privacyPolicy")
+         })]
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/177.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/177.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/177.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/177.js#L2)

```diff
- export const ids = [177, 265];
+ export const ids = [177];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/177.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/177.js#L4)

```diff
-   37741: (pp, op, gp) => {
+   9406: (DD, JD, FD) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/177.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/177.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => zp,
-       reportCappedWasmFailure: () => ap,
-       reportUncappedWasmFailure: () => Dp,
-       reportWasmCrash: () => Tp,
-       reportWasmFailure: () => Op
+       default: () => UD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L12-L44` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/177.js#L8-L9) · [Before (L12-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/177.js#L12-L44)

```diff
-     var Zp = gp(2397);
- 
-     function Tp(pp) {
-       (0, Zp.reportClientError)("wasm_load", pp.message, pp.code)
-     }
-     const zp = Zp.MAX_ERRORS_PER_VISIT - 4;
- 
-     function Op(pp, op, gp, Tp) {
-       (0, Zp.reportClientError)(pp, op, gp, !1, Zp.MAX_ERRORS_PER_VISIT, {
-         context: Tp
-       })
-     }
- 
-     function Dp(pp, op, gp, Tp) {
-       (0, Zp.reportClientError)(pp, op, gp, !1, 1 / 0, {
-         context: Tp
- ... (17 more removed lines; see GitHub link above)
+     var kD = FD(1447),
+       sD = FD(1349);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L47-L58` → after: `L12-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L12-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/177.js#L12-L22) · [Before (L47-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/177.js#L47-L58)

```diff
-       return Op()('(()=>{var pp={d:(op,gp)=>{for(var Zp in gp)pp.o(gp,Zp)&&!pp.o(op,Zp)&&Object.defineProperty(op,Zp,{enumerable:!0,get:gp[Zp]})},o:(pp,op)=>Object.prototype.hasOwnProperty.call(pp,op),r:pp=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(p … [truncated]
-     }
-     var ap = gp(3341),
-       Bp = gp(40575),
-       Ip = gp(9293);
-     let lp = null;
- 
-     function bp() {
-       return lp ??= (async () => (0, Bp.e)((() => (0, ap.A)(new URL(new URL(new gp.U(gp(40582)).href, globalThis.location?.href).href), (0, Ip.b)("bloxd_wasm_textures", "optional")))))().catch((pp => {
-         throw function(pp, op) {
-           return new Error(`${pp}: ${op instanceof Error?`${op.name}: ${op.message}`:String(op)}`, {
-             cause: op
+       const {
+         t: DD
+       } = (0, kD.I)();
+       return (0, sD.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, sD.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: DD("homePage:termsOfService")
+         }), (0, sD.jsx)("p", {
+           children: (0, sD.jsx)("em", {
+             children: "Last updated: December 14, 2026"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L60-L538` → after: `L24-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L24-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/177.js#L24-L244) · [Before (L60-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/177.js#L60-L538)

```diff
-         }((0, ap.G)(pp), pp)
-       })), lp
-     }
-     var jp = gp(3339),
-       qp = (gp(37741), gp(5995), gp(5993));
-     gp(2397), gp(40561), gp(40569);
-     gp(1050);
- 
-     function Cp() {
-       return "undefined" === typeof WebAssembly
-     }
-     var ip = gp(6010),
-       Up = gp(6004),
-       rp = gp(5976);
- 
-     function dp(pp) {
- ... (463 more removed lines; see GitHub link above)
+         }), (0, sD.jsx)("p", {
+           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
+         }), (0, sD.jsx)("h3", {
+           children: "1. General Information"
+         }), (0, sD.jsx)("p", {
+           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
+         }), (0, sD.jsx)("h3", {
+           children: "2. Definitions"
+         }), (0, sD.jsx)("p", {
+           children: (0, sD.jsxs)("ul", {
+             children: [(0, sD.jsx)("li", {
+               children: '"Account" means the account you create to access the Services.'
+             }), (0, sD.jsx)("li", {
+               children: '"Company" refers to Bloxd LTD and its affiliates, subsidiaries, and associated entities.'
+             }), (0, sD.jsx)("li", {
+               children: '"Services" includes the Bloxd.io website, our iOS and Android apps, games, content, and related services provided by us.'
+ ... (205 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/178.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/178.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/178.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/178.js#L4-L7)

```diff
-   43e3: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => Dp,
-       e: () => ap
+   9415: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       default: () => tD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L9-L12` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/178.js#L8-L16) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/178.js#L9-L12)

```diff
-     var Zp = gp(40575),
-       Tp = gp(43008),
-       zp = gp(5785),
-       Op = gp(3084);
+     var kD = FD(1875),
+       sD = FD(66),
+       UD = FD(121),
+       xD = FD(1952),
+       dD = FD(412),
+       uD = FD(414),
+       pD = FD(2578);
+     const zD = new URL(dD.n[uD.e.PRODUCTION]).origin;
+     var jD = FD(1349);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L15-L36` → after: `L19-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L19-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/178.js#L19-L40) · [Before (L15-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/178.js#L15-L36)

```diff
-       (0, Op.i)() && (0, Zp.o)()
-     }
- 
-     function ap() {
-       (0, zp.e)() && (0, Tp.l)()
-     }
-   },
-   43022: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Bp,
-       e: () => Ip
-     });
-     var Zp = gp(43031),
-       Tp = gp(42983),
-       zp = gp(6558),
-       Op = gp(1050),
- ... (6 more removed lines; see GitHub link above)
+       const DD = (0, xD.u)();
+       return (0, sD.useEffect)((() => {
+         const JD = UD.currentUrl.getSearchParam("code");
+         UD.currentUrl.removeSearchParam("code"), null === JD && (console.error("No authorization code found in the URL"), window.close());
+         const FD = {
+           type: `oauth_authentication_${DD.providerName}`,
+           code: JD
+         };
+         for (const DD of (sD = window.location.origin) === zD ? [sD, `https://${pD.d}`] : [sD]) {
+           var kD;
+           null === (kD = window.opener) || void 0 === kD || kD.postMessage(FD, DD)
+         }
+         var sD;
+         setTimeout((() => {
+           window.close()
+         }), 1e3)
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/179.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/179.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L4-L3110` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/179.js#L4-L6) · [Before (L4-L3110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/179.js#L4-L3110)

```diff
-   37750: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Op,
-       e: () => zp
-     });
-     var Zp = gp(976),
-       Tp = gp(37755);
- 
-     function zp() {
-       var pp;
-       return null !== (pp = (0, Zp.y)()) && void 0 !== pp ? pp : "unknown"
-     }
- 
-     function Op(pp, op, gp, Zp, zp) {
-       const Op = null === op ? "untimed" : `${Math.round(op)} ms`;
-       return `frames stalled, ${gp}, gpu ${(0,Tp.e)(zp)}, blocking ${Op}, drawn ${Math.round(pp)} ms apart, timers ${Zp.timers}, timer gap ${Math.round(Zp.longestGapMs)} ms`
- ... (3091 more removed lines; see GitHub link above)
+   9422: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       default: () => ND
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3112-L3157` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/179.js#L8-L34) · [Before (L3112-L3157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/179.js#L3112-L3157)

```diff
-     var Zp = gp(5598),
-       Tp = gp(5600),
-       zp = gp(20),
-       Op = gp(6410),
-       Dp = gp(976),
-       ap = gp(33);
-     gp(5576);
-     const Bp = {
-         adreno_6: 1,
-         adreno_7: .1
-       },
-       Ip = "lowFullModelDraw";
- 
-     function lp() {
-       const pp = (0, Dp.w)(),
-         op = null === pp ? void 0 : Bp[pp];
- ... (30 more removed lines; see GitHub link above)
+     var kD = FD(66),
+       sD = FD(1952),
+       UD = FD(1319),
+       xD = FD.n(UD),
+       dD = FD(414),
+       uD = FD(7637),
+       pD = FD(1788),
+       zD = FD(1942),
+       jD = FD(6774),
+       tD = FD(1862),
+       eD = FD(6352),
+       yD = FD(5051),
+       hD = FD(6780),
+       rD = FD(2204),
+       GD = FD(6770),
+       BD = FD(1385),
+ ... (11 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3160-L3353` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/179.js#L37-L41) · [Before (L3160-L3353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/179.js#L3160-L3353)

```diff
-       var op;
-       return null !== (op = pp.harnessPolicy) && void 0 !== op ? op : Fp
-     }
-     class yp {
-       constructor(pp) {
-         this.deps = pp, this.pagePack = void 0, this.loaded = null, this.policy = Fp, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this. … [truncated]
-           status: "none"
-         }))).then((async pp => (this.loaded = pp, "active" === pp.status && (this.handOverToPreviews(pp.pack, Ap(pp)), this.policy = await this.homePolicy(pp), this.handOver()), pp)))
-       }
-       async join(pp) {
-         this.leave();
-         const op = this.game,
-           [gp, zp] = await Promise.all([this.pagePack, this.policyOf(pp)]);
-         if (op !== this.game || "none" === gp.status) return null;
-         const Op = "active" === gp.status ? (0, Zp.r)(gp.pack, zp) : (0, Tp.n)(gp.variants, zp);
-         if (Op && "active" === gp.status && null === this.deps.core) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
- ... (178 more removed lines; see GitHub link above)
+       let {
+         pack: JD,
+         view: FD,
+         favourite: kD,
+         notice: sD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3455-L3531` → after: `L46-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L46-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/179.js#L46-L101) · [Before (L3455-L3531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/179.js#L3455-L3531)

```diff
-       } = pp, Tp = Math.max(1, Math.min(gp, lp)), zp = (0, Zp.d)(op, Tp, {
-         willReadFrequently: !0
-       });
-       if (!zp) throw new Error("no 2D context to read the texture back");
-       zp.globalCompositeOperation = "copy";
-       const Op = new Uint8Array(op * gp * 4);
-       for (let Zp = 0; Zp < gp; Zp += Tp) {
-         const Dp = Math.min(Tp, gp - Zp);
-         zp.drawImage(pp, 0, Zp, op, Dp, 0, 0, op, Dp), Op.set(zp.getImageData(0, 0, op, Dp).data, Zp * op * 4)
-       }
-       return {
-         width: op,
-         height: gp,
-         pixels: Op
-       }
-     }
- ... (61 more removed lines; see GitHub link above)
+       } = uD.w.thumb, {
+         live: jD
+       } = JD;
+       return (0, bD.jsx)("div", {
+         className: "ShaderPackCard",
+         children: (0, bD.jsxs)(VD.e, {
+           level: 3,
+           size: "medium",
+           interactive: !0,
+           surface: "raised",
+           className: "ShaderPackCardTile",
+           children: [(0, bD.jsxs)(zD.LinkPreserveSearch, {
+             to: (0, CD.eb)(JD.packId),
+             className: "ShaderPackCardLink",
+             children: [jD && (0, bD.jsx)("img", {
+               className: "ShaderPackCardImage",
+ ... (40 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3533` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/179.js#L103) · [Before (L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/179.js#L3533)

```diff
-     const qp = [2e3, 1e4, 3e4, 6e4, 12e4];
+     var iD = FD(9436);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3535-L3588` → after: `L105-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L105-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/179.js#L105-L136) · [Before (L3535-L3588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/179.js#L3535-L3588)

```diff
-     function Cp() {}
-     class ip {
-       constructor(pp) {
-         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qp,
-           gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
-         this.core = pp, this.retryMs = op, this.keepBelow = gp, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
-       }
-       async swap(pp) {
-         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bp,
-           gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const Zp = ++this.started,
-           Tp = {
-             decode: gp.decode,
-             wholeAtlas: gp.wholeAtlas
-           };
-         return this.loadAndHandOver(op, Tp, pp, (() => {
- ... (38 more removed lines; see GitHub link above)
+     function mD(DD) {
+       let {
+         results: JD,
+         loading: FD,
+         failed: kD,
+         onRetry: sD,
+         view: UD,
+         previewView: dD
+       } = DD;
+       const {
+         t: uD
+       } = (0, qD.I)(), pD = (0, iD.j)(), zD = Date.now(), jD = null === JD ? 0 : "owned" === JD.kind ? JD.packs.length : JD.page.results.length;
+       return (0, bD.jsxs)("div", {
+         className: xD()("ShaderPackBrowseResults", {
+           Loading: FD && null !== JD
+         }),
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3590-L3638` → after: `L138-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L138-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/179.js#L138-L142) · [Before (L3590-L3638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/179.js#L3590-L3638)

```diff
-             Op = await this.loadAndHandOver(pp.sources, pp.load, Tp, gp, Zp);
-           if (!1 !== Op || void 0 === op || this.stopped()) return Op;
-           if (Tp = Cp, await new Promise((pp => {
-               setTimeout(pp, op)
-             })), gp()) return null
-         }
-       }
-       stopped() {
-         return !0 === this.core.isStopped
-       }
-       async loadAndHandOver(pp, op, gp, Zp) {
-         let Tp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-         if (this.stopped()) return null;
-         const zp = this.core.terrainTextureNames();
-         var Op;
-         if (0 === zp.length) return null === (Op = Tp.onTaken) || void 0 === Op || Op.call(Tp, null, new Set), !0;
- ... (33 more removed lines; see GitHub link above)
+             view: dD,
+             favourite: {
+               isFavourite: pD.isFavourite(DD.packId),
+               onToggle: () => {
+                 pD.toggle(DD.packId)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3645-L3761` → after: `L145-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L145-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/179.js#L145-L160) · [Before (L3645-L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/179.js#L3645-L3761)

```diff
-           }(lp.textures, Dp.heldUntil)
-         });
-         if (qp) {
-           var Cp;
-           const pp = new Set(Bp.failures.flatMap((pp => {
-             let {
-               name: op
-             } = pp;
-             return null === op ? [] : [op]
-           })));
-           null === (Cp = Tp.onTaken) || void 0 === Cp || Cp.call(Tp, bp ? lp : null, pp)
-         }
-         return qp
-       }
-     }
-   },
- ... (101 more removed lines; see GitHub link above)
+           }, DD.packId)))
+         }), "owned" === (null === JD || void 0 === JD ? void 0 : JD.kind) && jD > 0 && (0, bD.jsx)("div", {
+           className: "ShaderPackBrowseGrid",
+           children: JD.packs.map((DD => {
+             var JD;
+             return (0, bD.jsx)(TD, {
+               pack: DD,
+               view: dD,
+               notice: DD.owner ? (0, CD.db)(DD.owner, !(null === (JD = DD.live) || void 0 === JD || !JD.renderId), zD, uD)[0] : void 0
+             }, DD.packId)
+           }))
+         }), null !== JD && 0 === jD && (0, bD.jsx)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: uD(KD(UD))
+         })]
+       })
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3774` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/179.js#L164) · [Before (L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/179.js#L3774)

```diff
-       return pp.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
+       return "mine" === DD.section ? "shaderPackListing:noOwnPacks" : (0, CD.z)(DD) ? "general:noResults" : "favourites" === DD.section ? "shaderPackListing:noFavourites" : "general:noResults"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3776` → after: `L166-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L166-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/179.js#L166-L171) · [Before (L3776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/179.js#L3776)

```diff
-     let Dp = null;
+     var ED = FD(9449);
+     const YD = 24,
+       MD = {
+         favourites: "general:favourites",
+         mine: "shaderPackListing:mine"
+       };
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3785-L3828` → after: `L175-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L175-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/179.js#L175-L200) · [Before (L3785-L3828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/179.js#L3785-L3828)

```diff
-       return Dp
-     }
- 
-     function Bp() {
-       let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
-       const op = `WGPU-${ap()}`,
-         Zp = (pp, Zp) => {
-           const {
-             reason: Op,
-             message: Dp
-           } = Zp, ap = String(Dp);
-           if ((0, Tp.w)(Op, ap)) return;
-           const Bp = {
-             pipeline: null !== pp && void 0 !== pp ? pp : "",
-             reason: String(Op),
-             browserMessage: ap
- ... (28 more removed lines; see GitHub link above)
+       const {
+         t: ID
+       } = (0, qD.I)(), cD = (0, zD.useNavigatePreserveSearch)(), ZD = (0, sD.p)(), {
+         userContext: VD,
+         isUserContextUpdating: TD
+       } = (0, BD.b)(), [KD, ND] = (0, iD.i)(), [aD, RD] = (0, iD.e)(), HD = (0, kD.useRef)(!1), [oD, gD] = (0, jD.n)(), vD = (0, CD.H)(oD), [PD, lD] = (0, kD.useState)(null !== (DD = vD.searchQuery) && void 0 !== DD ? DD : ""), OD = (0, kD.useRef)(null), {
+         searchQuery: QD
+       } = vD;
+       (0, kD.useEffect)((() => {
+         lD(null !== QD && void 0 !== QD ? QD : ""), OD.current && (OD.current.value = null !== QD && void 0 !== QD ? QD : "")
+       }), [QD]);
+       const [XD, wD] = (0, kD.useState)(null), [WD, AD] = (0, kD.useState)(!1), [DJ, JJ] = (0, kD.useState)(!1), [FJ, kJ] = (0, kD.useState)(0), sJ = (0, kD.useRef)(0), UJ = JSON.stringify(vD), xJ = (0, CD.t)();
+ 
+       function dJ() {
+         null !== xJ ? (cD(xJ), LD.d.openPage(dD.n.SETTINGS, {
+           openSettingsCategory: "Ct"
+ ... (10 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3916-L3930` → after: `L204-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L204-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/179.js#L204-L412) · [Before (L3916-L3930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/179.js#L3916-L3930)

```diff
-     function Jp(pp) {
-       const {
-         hooks: op,
-         moduleCodes: gp,
-         reads: lp
-       } = pp;
-       return Array.from(pp.variantFlags, ((pp, bp) => {
-         const jp = bp * zp,
-           Vp = gp[Tp + bp];
-         return {
-           key: Rp(bp),
-           hooks: {
-             vertex: Sp(op[jp]),
-             surface: Sp(op[jp + 1]),
-             light: Sp(op[jp + 2])
+       function pJ() {
+         const DD = PD.trim() || null;
+         uJ({
+           searchQuery: DD,
+           ...null !== DD && !HD.current && (0, CD.v)(vD) && {
+             withFeatures: [],
+             withoutFeatures: []
+           }
+         })
+       }(0, GD.c)(dJ), (0, iD.b)(), (0, kD.useEffect)((() => {
+         if (TD) return;
+         const DD = ++sJ.current,
+           JD = JSON.parse(UJ);
+         AD(!0), JJ(!1), async function(DD) {
+           if ("mine" === DD.section) return {
+             kind: "owned",
+ ... (193 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3932-L3946` → after: `L414-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L414-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/179.js#L414-L423) · [Before (L3932-L3946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/179.js#L3932-L3946)

```diff
-           moduleCode: gp[bp],
-           sceneDepth: 0 !== (pp & Op),
-           sunShadow: 0 !== (pp & ap),
-           airShadow: 0 !== (pp & Bp),
-           movesVertices: 0 !== (pp & Dp),
-           discards: 0 !== (pp & Ip),
-           sky: 0 !== (pp & qp) ? Zp.h : 0 !== (pp & Cp) ? Zp.g : null,
-           noise: 0 !== (pp & ip),
-           stars: 0 !== (pp & Up),
-           texel: 0 !== (pp & rp),
-           skyCells: 0 !== (pp & dp),
-           skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(gp[bp]),
-           reads: {
-             vertex: Ap(lp[2 * bp]),
-             fragment: Ap(lp[2 * bp + 1])
+           view: vD,
+           previewView: KD
+         }), "listing" === (null === XD || void 0 === XD ? void 0 : XD.kind) && (0, bD.jsx)(hD.d, {
+           className: "ShaderPackBrowsePagination",
+           page: XD.page.pageNumber,
+           totalPages: XD.page.totalPages,
+           onSetPage: DD => {
+             gD((JD => {
+               (0, jD.l)(JD, DD)
+             }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3948-L3952` → after: `L425-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L425-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/179.js#L425-L432) · [Before (L3948-L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/179.js#L3948-L3952)

```diff
-           ...Vp ? {
-             retryModuleCode: Vp
-           } : {}
-         }
-       }))
+           getPageHref: function(DD) {
+             const JD = new URLSearchParams(oD);
+             (0, jD.l)(JD, DD);
+             const FD = JD.toString();
+             return FD ? `${ZD.pathname}?${FD}` : ZD.pathname
+           }
+         })]
+       })
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3955` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/179.js#L435) · [Before (L3955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/179.js#L3955)

```diff
-   40959: (pp, op, gp) => {
+   9431: (DD, JD, FD) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3957-L3972` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/179.js#L437) · [Before (L3957-L3972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/179.js#L3957-L3972)

```diff
-       C: () => dp,
-       F: () => ip,
-       H: () => Up,
-       J: () => rp,
-       d: () => Tp,
-       f: () => Zp,
-       h: () => Cp,
-       j: () => jp,
-       k: () => Vp,
-       m: () => Ip,
-       n: () => lp,
-       p: () => zp,
-       r: () => Bp,
-       u: () => Dp,
-       v: () => ap,
-       y: () => Op
+       d: () => dD
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3974-L4056` → after: `L439-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L439-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/179.js#L439-L442) · [Before (L3974-L4056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/179.js#L3974-L4056)

```diff
-     const Zp = 3,
-       Tp = 0,
-       zp = 1,
-       Op = 2,
-       Dp = {
-         uniform: 3,
-         Cb: 4,
-         special: 5,
-         volume: 6,
-         sampler: 7,
-         entities: 8,
-         entityGrids: 9
-       },
-       ap = 10,
-       Bp = {
-         uniform: 11,
- ... (67 more removed lines; see GitHub link above)
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(1447),
+       xD = FD(1349);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L4059-L4071` → after: `L445-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L445-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/179.js#L445-L457) · [Before (L4059-L4071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/179.js#L4059-L4071)

```diff
-       const op = new Uint32Array(Math.max(1, pp.length));
-       return pp.forEach(((pp, gp) => {
-         let {
-           id: Zp,
-           rotation: Tp
-         } = pp;
-         op[gp] = 65535 & Zp | (3 & Tp) << 16
-       })), op
-     }
-     const Vp = {
-       off: 0,
-       strict: 1,
-       allow: 2
+       let {
+         item: JD,
+         className: FD
+       } = DD;
+       const {
+         t: kD
+       } = (0, UD.I)();
+       return null === JD.renderId || JD.previewsOutdated ? (0, xD.jsx)("div", {
+         className: sD()("ShaderPackPreviewsNotice", FD),
+         children: (0, xD.jsx)("span", {
+           children: kD(null === JD.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L4074` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/179.js#L460) · [Before (L4074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/179.js#L4074)

```diff
-   41009: (pp, op, gp) => {
+   9449: (DD, JD, FD) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L4076-L4080` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/179.js#L462) · [Before (L4076-L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/179.js#L4076-L4080)

```diff
-       d: () => Zp,
-       e: () => zp,
-       i: () => ap,
-       k: () => Op,
-       m: () => Tp
+       c: () => pD
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L4082-L4109` → after: `L464-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L464-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/179.js#L464-L469) · [Before (L4082-L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/179.js#L4082-L4109)

```diff
-     const Zp = /^alloc_failed (\d+) bytes$/;
- 
-     function Tp(pp, op) {
-       return zp(pp, op) ? `trap=alloc_failed ${op} bytes` : `trap=${pp}`
-     }
- 
-     function zp(pp, op) {
-       return "unreachable" === pp && op > 0
-     }
- 
-     function Op(pp, op, gp) {
-       const Zp = function(pp) {
-         return pp instanceof WebAssembly.RuntimeError ? /unreachable/i.test(pp.message) ? "unreachable" : /out of bounds/i.test(pp.message) ? "out_of_bounds" : "runtime_error" : (pp instanceof RangeError || pp instanceof Error && "InternalError" === pp.name) && /call stack|recurs … [truncated]
-       }(pp);
-       if ("unreachable" !== Zp) return {
-         kind: Zp,
- ... (12 more removed lines; see GitHub link above)
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(7637),
+       xD = FD(1447),
+       dD = FD(7630),
+       uD = FD(1349);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L4112` → after: `L472-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L472-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/179.js#L472-L504) · [Before (L4112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/179.js#L4112)

```diff
-       return pp.replace(/\s*\n\s*/g, " / ").slice(0, Dp)
+       let {
+         selected: JD,
+         onSelect: FD,
+         imageUrl: kD
+       } = DD;
+       const {
+         t: pD
+       } = (0, xD.I)();
+       return (0, uD.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: UD.M.map((DD => {
+           const UD = kD(DD);
+           return (0, uD.jsxs)("button", {
+             type: "button",
+             "aria-pressed": DD === JD,
+             className: sD()("ShaderPackViewOption", {
+ ... (17 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/180.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/180.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/180.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/180.js#L4)

```diff
-   9301: (pp, op, gp) => {
+   9546: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/180.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/180.js#L6)

```diff
-       c: () => sp,
+       d: () => hD,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/180.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/180.js#L8-L9)

```diff
-       g: () => Fp,
-       i: () => Rp
+       f: () => rD,
+       g: () => SD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L11-L28` → after: `L11-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L11-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/180.js#L11-L22) · [Before (L11-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/180.js#L11-L28)

```diff
-     var Zp = gp(5600);
-     const Tp = 8,
-       zp = 3,
-       Op = 1,
-       Dp = 2,
-       ap = 4,
-       Bp = 8,
-       Ip = 16,
-       lp = 32,
-       bp = 64,
-       jp = 128,
-       qp = 256,
-       Cp = 512,
-       ip = 1024,
-       Up = 2048,
-       rp = 16384,
- ... (2 more removed lines; see GitHub link above)
+     var kD = FD(66),
+       sD = FD(9549),
+       UD = FD(6565),
+       xD = FD(1761),
+       dD = FD(4850),
+       uD = FD(1319),
+       pD = FD.n(uD),
+       zD = FD(1748),
+       jD = FD(2481),
+       tD = FD(9542),
+       eD = FD(9577),
+       yD = FD(1349);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L31-L34` → after: `L25-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L25-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/180.js#L25-L68) · [Before (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/180.js#L31-L34)

```diff
-       if (!pp) return 0;
-       const op = Vp.indexOf(pp);
-       if (op <= 0) throw new Error(`"${pp}" is not a shader pack hook function`);
-       return op
+       let {
+         label: JD,
+         onClick: FD,
+         checked: kD,
+         circleInfoText: sD,
+         className: dD,
+         disabled: uD,
+         note: zD
+       } = DD;
+       return (0, yD.jsxs)("div", {
+         "aria-disabled": uD || void 0,
+         "data-pad-focusable": !0,
+         className: pD()("SettingBox CheckboxContainer", {
+           [dD]: dD,
+           SettingBoxDisabled: uD
+         }),
+ ... (28 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L38-L41` → after: `L72-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L72-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/180.js#L72-L143) · [Before (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/180.js#L38-L41)

```diff
-       if (0 === pp) return null;
-       const op = Vp[pp];
-       if (void 0 === op) throw new Error(`${pp} is not a shader pack hook function id`);
-       return op
+       let {
+         name: JD,
+         onChange: FD,
+         min: sD,
+         max: UD,
+         step: dD,
+         initValue: uD,
+         circleInfoText: zD,
+         format: jD,
+         formatLabel: tD = jD,
+         className: eD,
+         padStep: hD,
+         disabled: rD = !1,
+         selectableMax: GD,
+         cappedNote: BD,
+         cappedNoteOnPush: SD = !1,
+ ... (56 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L45-L49` → after: `L148-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/180.js#L148-L149) · [Before (L45-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/180.js#L45-L49)

```diff
-       const op = Zp.c.length;
-       return {
-         strict: pp >= op,
-         program: Zp.c[pp % op]
-       }
+       var JD;
+       return (null !== (JD = String(DD).split(".")[1]) && void 0 !== JD ? JD : "").length
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L53` → after: `L153-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L153-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/180.js#L153-L283) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/180.js#L53)

```diff
-       return Number(pp.strict) * Zp.c.length + Zp.c.indexOf(pp.program)
+       let {
+         value: JD,
+         min: FD,
+         max: UD,
+         step: xD,
+         onChange: dD,
+         orientation: uD,
+         reverse: pD,
+         setIsChanging: zD,
+         tooltip: jD,
+         labels: hD,
+         handleLabel: rD,
+         format: LD,
+         onChangeStart: SD,
+         onChangeComplete: fD,
+         padStep: nD,
+ ... (115 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L57` → after: `L287-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L287-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/180.js#L287-L308) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/180.js#L57)

```diff
-       return "" === pp ? [] : pp.split(" ")
+       let {
+         label: JD,
+         options: FD,
+         value: kD,
+         onChange: sD,
+         circleInfoText: UD
+       } = DD;
+       return (0, yD.jsxs)("div", {
+         className: "SettingBox SegmentedSettingRow",
+         children: [(0, yD.jsxs)("div", {
+           className: "SliderText",
+           children: [JD, UD && (0, yD.jsx)(xD.c, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: UD
+           })]
+         }), (0, yD.jsx)(dD.c, {
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L61-L64` → after: `L346-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L346-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/180.js#L346-L506) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/180.js#L61-L64)

```diff
-       if (null === pp) return 0;
-       if (pp === Zp.h) return qp;
-       if (pp === Zp.g) return Cp;
-       throw new Error(`"${pp}" is not what bloxdSky calls`)
+       let {
+         details: JD,
+         owner: FD,
+         onChanged: sD
+       } = DD;
+       const {
+         t: xD
+       } = (0, fD.I)(), dD = (0, zD.useNavigatePreserveSearch)(), {
+         userContext: uD
+       } = (0, BD.b)(), [tD, eD] = (0, kD.useState)(!1), [yD, hD] = (0, kD.useState)(null), [rD, GD] = (0, kD.useState)(!1), {
+         packId: SD,
+         name: nD,
+         description: qD,
+         live: TD
+       } = JD;
+       async function iD(DD) {
+ ... (145 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L68-L77` → after: `L519-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L519-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/180.js#L519-L647) · [Before (L68-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/180.js#L68-L77)

```diff
-       const op = {
-         variantFlags: new Uint16Array(Tp),
-         hooks: new Uint8Array(Tp * zp),
-         moduleCodes: Array(Tp).fill(""),
-         reads: Array(2 * Tp).fill("")
-       };
-       for (const gp of pp) {
-         const pp = Fp(gp.key),
-           Zp = (pp, op) => null === gp.hooks.surface || gp.reads.fragment.includes(pp) ? 0 : op;
-         op.variantFlags[pp] = (gp.sceneDepth ? Op : 0) | (gp.movesVertices ? Dp : 0) | (gp.sunShadow ? ap : 0) | (gp.airShadow ? Bp : 0) | (gp.discards ? Ip : 0) | Zp("localPosition", lp) | Zp("enchantSpeed", bp) | Zp("enchantTier", jp) | yp(gp.sky) | (gp.noise ? ip : 0) | (gp.st … [truncated]
+       let {
+         item: JD
+       } = DD;
+       const {
+         t: FD
+       } = (0, fD.I)(), [sD] = (0, MD.i)(), [xD, dD] = (0, kD.useState)(sD), [uD, pD] = (0, kD.useState)(!1), [zD, jD] = (0, kD.useState)(!1), {
+         s3Url: tD
+       } = YD.clientSideServerUrls, {
+         width: eD,
+         height: yD
+       } = UD.w.large, hD = (0, UD.z)(tD, JD, xD, "large"), {
+         renderVersion: rD
+       } = JD;
+       return (0, VD.jsxs)("div", {
+         className: "ShaderPackPreviews",
+         children: [(0, VD.jsx)(aD.c, {
+ ... (113 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L79-L82` → after: `L649-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L649-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/180.js#L649-L652) · [Before (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/180.js#L79-L82)

```diff
-       if (pp.some((pp => void 0 !== pp.retryModuleCode))) {
-         const gp = Array(Tp).fill("");
-         for (const op of pp) gp[Fp(op.key)] = op.retryModuleCode ?? "";
-         op.moduleCodes.push(...gp)
+ 
+       function yD(DD) {
+         const JD = DD.currentTarget.getBoundingClientRect();
+         uD((0, mD.h)((DD.clientX - JD.left) / JD.width * 100, 0, 100))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L84` → after: `L654-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L654-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/180.js#L654-L717) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/180.js#L84)

```diff
-       return op
+       return (0, ED.h)(zD, {
+         adjust: DD => {
+           eD(DD * gD)
+         },
+         setFraction: DD => {
+           uD(100 * DD)
+         },
+         endDrag: () => {}
+       }), (0, VD.jsxs)(RD.e, {
+         level: 3,
+         surface: "raised",
+         ref: zD,
+         className: "ShaderPackCompare",
+         "data-pad-slider": "",
+         "data-pad-focusable": "",
+         role: "slider",
+ ... (48 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L88-L91` → after: `L721-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L721-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/180.js#L721-L724) · [Before (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/180.js#L88-L91)

```diff
-       const {
-         hooks: op,
-         moduleCodes: gp,
-         reads: lp
+       let {
+         side: JD,
+         onClick: FD,
+         children: kD
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L93-L121` → after: `L726-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L726-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/180.js#L726-L763) · [Before (L93-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/180.js#L93-L121)

```diff
-       return Array.from(pp.variantFlags, ((pp, bp) => {
-         const jp = bp * zp,
-           Vp = gp[Tp + bp];
-         return {
-           key: Rp(bp),
-           hooks: {
-             vertex: Sp(op[jp]),
-             surface: Sp(op[jp + 1]),
-             light: Sp(op[jp + 2])
-           },
-           moduleCode: gp[bp],
-           sceneDepth: 0 !== (pp & Op),
-           sunShadow: 0 !== (pp & ap),
-           airShadow: 0 !== (pp & Bp),
-           movesVertices: 0 !== (pp & Dp),
-           discards: 0 !== (pp & Ip),
- ... (13 more removed lines; see GitHub link above)
+       return (0, VD.jsx)("button", {
+         type: "button",
+         className: `ShaderPackStageButton ${JD}`,
+         onClick: FD,
+         children: (0, VD.jsx)("span", {
+           className: "ShaderPackStageButtonFace SmallTextBold",
+           children: kD
+         })
+       })
+     }
+     var lD = FD(9546),
+       OD = FD(987),
+       QD = FD(1060),
+       XD = FD(5597);
+     const wD = {
+       compiler: "shaderPack:compilerUnavailable",
+ ... (22 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L123` → after: `L765-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L765-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/180.js#L765-L794) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/180.js#L123)

```diff
-       }))
+       }), [tD, eD]), {
+         webGpuUsable: sD,
+         inUse: xD,
+         busy: uD,
+         errorKey: zD,
+         use: () => {
+           null !== DD && async function(DD) {
+             pD(!0), jD(null);
+             try {
+               const {
+                 installListedShaderPack: kD
+               } = await Promise.all([FD.e(107), FD.e(182), FD.e(181), FD.e(188)]).then((() => FD(43768))), sD = await kD({
+                 packId: DD.packId,
+                 sourceHash: DD.sourceHash,
+                 name: DD.name,
+                 ownerName: DD.ownerName,
+ ... (14 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L200-L210` → after: `L797-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L797-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/180.js#L797-L829) · [Before (L200-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/180.js#L200-L210)

```diff
-     function ip() {
-       const pp = qp.map((pp => {
-           let {
-             name: op,
-             type: gp
-           } = pp;
-           return `    ${op}: ${gp},\n`
-         })).join(""),
-         op = `@group(${Zp})`,
-         gp = Ip;
-       return `struct ${bp} {\n${pp}}\n${op} @binding(${Tp}) var<uniform> ${jp}: ${bp};\n${op} @binding(${gp.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${op} @binding(${gp.sampler}) var bloxdNoiseSampler: sampler;\n`
+     function AD(DD) {
+       let {
+         packUse: JD
+       } = DD;
+       const {
+         t: FD
+       } = (0, fD.I)(), {
+         webGpuUsable: kD,
+         inUse: sD,
+         busy: UD,
+         errorKey: xD,
+         use: dD
+       } = JD, uD = (0, QD.e)(), pD = sD && !uD;
+       return (0, VD.jsxs)("div", {
+         className: "ShaderPackUse",
+         children: [(0, VD.jsxs)(jD.q, {
+ ... (17 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L214-L217` → after: `L833-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L833-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/180.js#L833-L1037) · [Before (L214-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/180.js#L214-L217)

```diff
-       const pp = new Uint8Array(lp * lp * 4);
-       for (let op = 0; op < pp.length; op++) {
-         let gp = op ^ op >>> 16;
-         gp = Math.imul(gp, 2146121005), gp ^= gp >>> 15, gp = Math.imul(gp, 2221713035), pp[op] = (gp ^ gp >>> 16) >>> 24
+       var DD;
+       const {
+         t: JD
+       } = (0, fD.I)(), FD = (0, zD.useNavigatePreserveSearch)(), {
+         packId: UD
+       } = (0, sD.u)(), {
+         userContext: xD,
+         isUserContextUpdating: dD
+       } = (0, BD.b)(), [eD, hD] = (0, kD.useState)(null), [rD, SD] = (0, kD.useState)(null), [nD, qD] = (0, kD.useState)(0), ID = (0, kD.useRef)(0);
+ 
+       function cD() {
+         var DD;
+         null !== (DD = (0, zD.getPreviousLocation)()) && void 0 !== DD && DD.startsWith(ZD.$) ? FD(-1) : FD(ZD.$)
+       }(0, GD.c)(cD), (0, MD.b)(), (0, kD.useEffect)((() => {
+         if (dD || void 0 === UD) return;
+         const DD = ++ID.current;
+ ... (189 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L219` → after: `L1039-L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1039-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/180.js#L1039-L1048) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/180.js#L219)

```diff
-       return pp
+       return (0, VD.jsx)(eD.f, {
+         tooltipInner: xD.toLocaleString(),
+         children: (0, VD.jsxs)("div", {
+           children: [(0, VD.jsx)("dt", {
+             children: JD
+           }), (0, VD.jsx)("dd", {
+             children: uD
+           })]
+         })
+       })
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L222-L226` → after: `L1060-L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1060-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/180.js#L1060-L1073) · [Before (L222-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/180.js#L222-L226)

```diff
-     function rp(pp, op) {
-       const gp = new DataView(pp, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Cp),
-         [Zp, Tp, zp, Op, Dp, ap] = qp;
-       gp.setFloat32(Zp.offset, op.seconds, !0), gp.setUint32(Tp.offset, op.lit ? 1 : 0, !0);
-       for (let Bp = 0; Bp < 3; Bp++) gp.setInt32(zp.offset + 4 * Bp, op.renderOffset[Bp], !0), gp.setFloat32(Op.offset + 4 * Bp, op.sunDirection[Bp], !0), gp.setFloat32(Dp.offset + 4 * Bp, op.eyePosition[Bp], !0), gp.setFloat32(ap.offset + 4 * Bp, op.shadowDirection[Bp], !0)
+     function dD(DD) {
+       let {
+         item: JD,
+         className: FD
+       } = DD;
+       const {
+         t: kD
+       } = (0, UD.I)();
+       return null === JD.renderId || JD.previewsOutdated ? (0, xD.jsx)("div", {
+         className: sD()("ShaderPackPreviewsNotice", FD),
+         children: (0, xD.jsx)("span", {
+           children: kD(null === JD.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L230-L237` → after: `L1088-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1088-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/180.js#L1088-L1120) · [Before (L230-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/180.js#L230-L237)

```diff
-       const op = new Uint32Array(Math.max(1, pp.length));
-       return pp.forEach(((pp, gp) => {
-         let {
-           id: Zp,
-           rotation: Tp
-         } = pp;
-         op[gp] = 65535 & Zp | (3 & Tp) << 16
-       })), op
+       let {
+         selected: JD,
+         onSelect: FD,
+         imageUrl: kD
+       } = DD;
+       const {
+         t: pD
+       } = (0, xD.I)();
+       return (0, uD.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: UD.M.map((DD => {
+           const UD = kD(DD);
+           return (0, uD.jsxs)("button", {
+             type: "button",
+             "aria-pressed": DD === JD,
+             className: sD()("ShaderPackViewOption", {
+ ... (17 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L239-L242` → after: `L1122-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1122-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/180.js#L1122-L1181) · [Before (L239-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/180.js#L239-L242)

```diff
-     const Vp = {
-       off: 0,
-       strict: 1,
-       allow: 2
+   },
+   9577: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => UD,
+       h: () => jD
+     });
+     var kD = FD(66);
+     const sD = "data-tab-swipe-ignore",
+       UD = {
+         [sD]: ""
+       },
+       xD = 60,
+       dD = 2.5,
+       uD = 700,
+       pD = 24,
+       zD = `input, textarea, select, [contenteditable], [${sD}]`;
+ ... (44 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L245-L278` → after: `L1184-L1187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1184-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/180.js#L1184-L1187) · [Before (L245-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/180.js#L245-L278)

```diff
-   54557: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       SHADER_PACK_BUILT_IN_PRESETS: () => Tp.c,
-       SHADER_PACK_INPUTS_BINDING: () => Op.d,
-       SHADER_PACK_INPUTS_GROUP: () => Op.f,
-       SHADER_PACK_INPUTS_SIZE: () => Op.h,
-       SHADER_PACK_INPUTS_VAR: () => Op.j,
-       SHADER_PACK_MODES: () => Op.k,
-       SHADER_PACK_NOISE_BINDINGS: () => Op.m,
-       SHADER_PACK_NOISE_SIZE: () => Op.n,
-       SHADER_PACK_PROGRAMS: () => Zp.c,
-       SHADER_PACK_SCENE_DEPTH_BINDING: () => Op.p,
-       SHADER_PACK_SKY_BINDINGS: () => Op.r,
-       SHADER_PACK_SUN_SHADOW_BINDINGS: () => Op.u,
-       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => Op.v,
-       SHADER_PACK_TEXTURES_BINDING: () => Op.y,
- ... (18 more removed lines; see GitHub link above)
+   9542: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => UD,
+       h: () => xD
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L280-L283` → after: `L1189-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L1189-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/180.js#L1189-L1213) · [Before (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/180.js#L280-L283)

```diff
-     var Zp = gp(5600),
-       Tp = gp(5598),
-       zp = gp(9301),
-       Op = gp(40959)
+     var kD = FD(66);
+     const sD = new WeakMap,
+       UD = DD => {
+         var JD;
+         const FD = DD.closest("[data-pad-slider]");
+         return FD && null !== (JD = sD.get(FD)) && void 0 !== JD ? JD : null
+       },
+       xD = (DD, JD) => {
+         const FD = (0, kD.useRef)(JD);
+         FD.current = JD, (0, kD.useEffect)((() => {
+           if (DD.current) return ((DD, JD) => (sD.set(DD, JD), () => {
+             sD.get(DD) === JD && sD.delete(DD)
+           }))(DD.current, {
+             adjust: DD => {
+               FD.current.adjust(DD)
+             },
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/181.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/181.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/181.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/181.js#L2)

```diff
- export const ids = [181];
+ export const ids = [181, 189];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/181.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/181.js#L4)

```diff
-   37706: (pp, op, gp) => {
+   9509: (DD, JD, FD) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L6-L8` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/181.js#L6-L12) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/181.js#L6-L8)

```diff
-       compilePagePack: () => Ip,
-       prefetchCompiler: () => ap,
-       reconcileHint: () => Bp
+       SHADER_PACK_PRESETS: () => uD,
+       isShaderPackPreset: () => pD,
+       loadShaderPackPreset: () => jD,
+       shippedPresetOf: () => zD,
+       toStoredPreset: () => tD,
+       turnOffFailedPreset: () => yD,
+       withCurrentPreset: () => eD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L10-L45` → after: `L14-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L14-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/181.js#L14-L28) · [Before (L10-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/181.js#L10-L45)

```diff
-     var Zp = gp(9287),
-       Tp = gp(9314),
-       zp = gp(5635),
-       Op = gp(9303),
-       Dp = gp(9309);
- 
-     function ap() {
-       (0, Zp.loadPageShaderPackCompiler)()
-     }
-     async function Bp() {
-       const pp = await (0, Zp.loadPageShaderPackCompiler)();
-       await (pp ? (0, Tp.reconcileStoredShaderPackHint)(pp) : (0, Tp.forgetShaderPackActiveHint)())
-     }
-     async function Ip(pp) {
-       var op;
-       const gp = await (0, Zp.loadPageShaderPackCompiler)();
- ... (20 more removed lines; see GitHub link above)
+     var kD = FD(9476),
+       sD = FD(9517),
+       UD = FD(5597),
+       xD = FD(1200),
+       dD = FD(5564);
+     const uD = ["low", "high", "ultra"];
+ 
+     function pD(DD) {
+       return uD.includes(DD)
+     }
+ 
+     function zD(DD) {
+       return pD(DD.preset) ? DD.preset : void 0
+     }
+     async function jD(DD) {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L47-L49` → after: `L30-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L30-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/181.js#L30-L35) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/181.js#L47-L49)

```diff
-         name: qp,
-         keepCircleShadows: Cp
-       } = lp.manifest, ip = (0, Dp.shippedPresetOf)(lp);
+         PRESET_SOURCES: JD
+       } = await FD.e(274).then((() => FD(38112)));
+       return (0, kD.f)(JD[DD])
+     }
+ 
+     function tD(DD, JD, FD) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L51-L59` → after: `L37-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L37-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/181.js#L37-L63) · [Before (L51-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/181.js#L51-L59)

```diff
-         status: "active",
-         pack: {
-           name: qp,
-           variants: jp.variants,
-           keepCircleShadows: !0 === Cp,
-           ...ip && {
-             preset: ip,
-             presetCopy: lp
-           }
+         ...(0, sD.toStoredShaderPack)(DD, JD),
+         preset: FD
+       }
+     }
+     async function eD(DD, JD) {
+       if (!pD(DD.preset)) return DD;
+       const FD = await hD(DD.preset);
+       return null === FD || rD(DD, FD) && !(0, dD.n)(DD.validation) ? DD : await (0, sD.replaceShaderPack)(DD, FD, JD) ? FD : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), DD)
+     }
+     async function yD(DD) {
+       var JD, FD;
+       if (!pD(DD.preset)) return;
+       const kD = null !== (0, dD.i)(DD),
+         uD = kD ? await hD(DD.preset) : null,
+         zD = await (0, UD.i)(!0);
+       if ((null === zD || void 0 === zD ? void 0 : zD.preset) !== DD.preset) return;
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L61` → after: `L65-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L65-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/181.js#L65-L77) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/181.js#L61)

```diff
-       }
+       }, null)
+     }
+     async function hD(DD) {
+       try {
+         return tD(await jD(DD), null, DD)
+       } catch (JD) {
+         return console.error(`Failed to load shader pack preset ${DD}`, JD), null
+       }
+     }
+ 
+     function rD(DD, JD) {
+       const FD = Object.keys(DD.files);
+       return JSON.stringify(DD.manifest) === JSON.stringify(JD.manifest) && FD.length === Object.keys(JD.files).length && FD.every((FD => Object.hasOwn(JD.files, FD) && DD.files[FD] === JD.files[FD]))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L64` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/181.js#L80) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/181.js#L64)

```diff
-   9303: (pp, op, gp) => {
+   9476: (DD, JD, FD) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L70-L109` → after: `L85-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L85-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/181.js#L85-L116) · [Before (L70-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/181.js#L70-L109)

```diff
-     var Zp = gp(5583),
-       Tp = gp(9309),
-       zp = gp(9314),
-       Op = gp(5635),
-       Dp = gp(834);
-     const ap = 100,
-       Bp = ["Not implemented as constant expression", "invalid `switch` case selector value"];
- 
-     function Ip(pp) {
-       var op;
-       const gp = null !== (op = pp.warnings) && void 0 !== op ? op : [],
-         Zp = pp.errors.length > 0 && 0 === pp.moreErrors && pp.errors.every((pp => null !== pp.file && Bp.some((op => pp.message.includes(op))) && gp.some((op => op.file === pp.file && op.line === pp.line))));
-       return Zp ? {
-         forWarnings: Zp,
-         errors: gp,
-         warnings: []
- ... (24 more removed lines; see GitHub link above)
+     var kD = FD(5586),
+       sD = FD(5579),
+       UD = FD(5924);
+     const xD = 33554432,
+       dD = 1024,
+       uD = 65536;
+     async function pD(DD) {
+       const JD = (0, UD.q)(DD);
+       if (JD) {
+         if (JD.size > xD) throw new UD.d("shaderPack:loadZipTooBig", {
+           megabytes: String(xD / 1048576)
+         });
+         return async function(DD) {
+           return jD((0, UD.l)(DD, dD).map((JD => ({
+             path: JD.path,
+             read: FD => (0, UD.p)(DD, JD, FD)
+ ... (16 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L111-L116` → after: `L118-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L118-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/181.js#L118-L204) · [Before (L111-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/181.js#L111-L116)

```diff
-       }(zp);
-       if (!Op) return null;
-       let ap = !1;
-       Op.lost.then((() => {
-         ap = !0
-       }));
+       })))
+     }
+     async function jD(DD) {
+       const JD = function(DD) {
+           const JD = DD.length > 0 ? DD[0].path.indexOf("/") : -1;
+           if (-1 === JD) return DD;
+           const FD = DD[0].path.slice(0, JD + 1);
+           if (!DD.every((DD => DD.path.startsWith(FD)))) return DD;
+           return DD.map((DD => ({
+             ...DD,
+             path: DD.path.slice(FD.length)
+           })))
+         }(DD.filter((DD => !(0, UD.h)(DD.path)))),
+         FD = JD.filter((DD => "pack.json" === DD.path.toLowerCase()));
+       if (0 === FD.length) throw new UD.d("shaderPack:loadNoManifest");
+       if (FD.length > 1) throw new UD.d("shaderPack:loadDuplicateManifest");
+ ... (71 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L118-L137` → after: `L206-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/181.js#L206-L208) · [Before (L118-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/181.js#L118-L137)

```diff
-         const gp = await Promise.all(op.validationModules.map((op => async function(pp, op, gp) {
-           op.pushErrorScope("validation");
-           const Zp = op.createShaderModule({
-               code: gp.code
-             }),
-             Tp = op.popErrorScope(),
-             {
-               messages: zp
-             } = await Zp.getCompilationInfo(),
-             Op = zp.filter((pp => "error" === pp.type)).map((op => pp.mapValidationMessage(gp, op))),
-             Dp = await Tp;
-           Dp && 0 === Op.length && Op.push({
-             file: null,
-             line: 0,
-             message: Dp.message,
-             variants: [gp.key]
- ... (4 more removed lines; see GitHub link above)
+         return new TextDecoder("utf-8", {
+           fatal: !0
+         }).decode(DD)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L139-L159` → after: `L210-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L210-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/181.js#L210-L248) · [Before (L139-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/181.js#L139-L159)

```diff
-         return console.error("Couldn't validate the shader pack on WebGPU.", Bp), null
-       } finally {
-         Op.destroy()
-       }
-     }
-     async function jp(pp, op) {
-       var gp, Zp;
-       let ap = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => op.FW((0, zp.storedShaderPackFiles)(pp), (0, Op.shaderPackTextures)());
-       if (!(0, zp.shaderPackNeedsCheck)(pp, op) || (0, zp.isOtherApiVersion)(pp) || null !== (gp = pp.validation) && void 0 !== gp && gp.failedInGame) return pp;
-       const Bp = await bp(op, ap(), (0, Tp.shippedPresetOf)(pp), (0, Dp.x)());
-       if (!Bp) return pp;
-       const Ip = !1 === (null === (Zp = pp.validation) || void 0 === Zp ? void 0 : Zp.ok) && !pp.validation.fromRecheck,
-         lp = {
-           ...pp,
-           validation: Ip ? Bp : {
-             ...Bp,
- ... (5 more removed lines; see GitHub link above)
+         throw new UD.d("shaderPack:loadNotUtf8", {
+           path: JD
+         }, {
+           cause: FD
+         })
+       }
+     }
+   },
+   9517: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       forgetOwnShaderPack: () => fD,
+       forgetShaderPackActiveHint: () => ED,
+       isOtherApiVersion: () => TD,
+       isShaderPackActive: () => VD,
+       loadOwnShaderPack: () => SD,
+       pageShaderPackValidationVersion: () => iD,
+ ... (23 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L163-L169` → after: `L252-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L252-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/181.js#L252-L396) · [Before (L163-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/181.js#L163-L169)

```diff
-         headerVersion: (0, zp.pageShaderPackValidationVersion)(pp),
-         ok: 0 === op.length,
-         errors: op.slice(0, ap),
-         moreErrors: Math.max(0, op.length - ap),
-         offInStrict: gp.offInStrict,
-         warnings: gp.warnings
-       }
+         manifest: DD.manifest,
+         files: (0, kD.B)(DD.files),
+         validation: JD,
+         ...FD && {
+           listing: FD
+         }
+       }
+     }
+ 
+     function yD(DD) {
+       return Object.keys(DD.files).map((JD => ({
+         path: JD,
+         source: DD.files[JD]
+       })))
+     }
+     let hD = Promise.resolve();
+ ... (129 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/182.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/182.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914)

#### 1. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L4` → after: `L4-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L4-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/182.js#L4-L612) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/182.js#L4)

```diff
-   42828: (pp, op, gp) => {
+   9478: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       loadPageShaderPackCompiler: () => yJ
+     });
+     var kD = {};
+     FD.r(kD), FD.d(kD, {
+       i9: () => sD,
+       rY: () => UD,
+       default: () => PD,
+       N7: () => xD,
+       R7: () => dD,
+       initSync: () => vD,
+       HD: () => uD,
+       fY: () => pD,
+       Z2: () => zD,
+       I5: () => jD,
+ ... (593 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L6-L7` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/182.js#L614) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/182.js#L6-L7)

```diff
-       e: () => bp,
-       installListedShaderPack: () => lp
+       c: () => xD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L9-L21` → after: `L616-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L616-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/182.js#L616-L642) · [Before (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/182.js#L9-L21)

```diff
-     var Zp = gp(9230),
-       Tp = gp(5610),
-       zp = gp(1531),
-       Op = gp(9287),
-       Dp = gp(5607),
-       ap = gp(5604),
-       Bp = gp(9314),
-       Ip = gp(9303);
-     async function lp(pp) {
-       const op = await (0, Op.loadPageShaderPackCompiler)();
-       if (null === op) return {
-         kind: "failed",
-         reason: "compiler"
+     var kD = FD(3297);
+     const sD = {
+       bloxd_wasm: () => "6256d55c279961d58dba74f0b325e636d586c3325f23eb6077bc32b8fbdb25db",
+       bloxd_wasm_client: () => "1ce5822f2aca3f25f57df9456f15527596774ef786b0dca6143f840ab4557002",
+       bloxd_wasm_workers: () => "59f4f914ac9b81934e8e472cbc20a57457ee12ec8104aaff53855b8bc9a96df2",
+       bloxd_wasm_models: () => "59746aa40359cea33783217b83cd7bc25d9217a0935b9e417be037dda947196e",
+       bloxd_wasm_webgpu: () => "60768b75b0fcfc3ec806c2983080f70e5abed296c6dede7ec4ba69285552eb97",
+       bloxd_wasm_webgl: () => "c3a6f0b9a1f5820a70998d050bac7baa00ed60e223cd881e044868a6f2346803",
+       bloxd_wasm_webgl1: () => "45b7c654747c6d4b336c54bafc422efaddcf32ca40599b9aeb6cf3178516aa28",
+       bloxd_wasm_replay: () => "a40837462e34d08a9f0d144f78d34a769d8c47ee8d238f96bcbda74e9e92652e",
+       bloxd_wasm_recorder: () => "a1d1ccf0f229ba28dd99873d60757c722cdeecd393d7e270ac46257def05a048",
+       bloxd_wasm_anim: () => "667cc7d43000d99190898a3040d777e92126e26f0772a962997dac8357e8ba33",
+       bloxd_wasm_textures: () => "7e79a38e1c1e0b747c6d30a15252988c6304c95caae6323d9e905694e7610123",
+       bloxd_wasm_shader_pack: () => "761f0c090609ced0ea44a7b149bae02e943c4cfab2caf5d6522b26299eca5472"
+     };
+     var UD = FD(7353);
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L23-L50` → after: `L644-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L644-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/182.js#L644-L715) · [Before (L23-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/182.js#L23-L50)

```diff
-       const gp = await bp(pp, op);
-       return "failed" === gp.kind ? gp : await (0, Bp.saveShaderPack)(gp.stored, op) ? ((0, ap.g)(), gp) : {
-         kind: "failed",
-         reason: "save"
-       }
-     }
-     async function bp(pp, op) {
-       const gp = await async function(pp) {
-         let {
-           packId: op,
-           sourceHash: gp
-         } = pp;
-         try {
-           const pp = await fetch(`${zp.clientSideServerUrls.s3Url}/${(0,Zp.M)(op,gp)}`, {
-             headers: {
-               Accept: "application/json"
- ... (12 more removed lines; see GitHub link above)
+       throw new kD.f(`${DD} has no release digest, so this build refuses it`)
+     }
+   },
+   9494: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => ZD,
+       d: () => VD,
+       f: () => ID,
+       j: () => qD
+     });
+     var kD = FD(5573);
+     const sD = 8,
+       UD = 3,
+       xD = 1,
+       dD = 2,
+       uD = 4,
+ ... (56 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L53-L54` → after: `L732-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L732-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/182.js#L732-L734) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/182.js#L53-L54)

```diff
-         apiVersion: Op,
-         keepCircleShadows: ap
+         hooks: JD,
+         moduleCodes: FD,
+         reads: jD
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/182.js` (Changed code · before: `L56-L191` → after: `L736-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-bb597f32fb88eddd6694f15c7b4cebf2ee44d9c07dcdddcb3ec8dad5fb42d914) · [After (L736-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/182.js#L736-L766) · [Before (L56-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/182.js#L56-L191)

```diff
-       if (!(0, Dp.e)(Op)) return {
-         kind: "failed",
-         reason: "apiVersion"
-       };
-       const lp = (0, Tp.A)(gp.files);
-       if ("string" === typeof lp) return console.error(`A listed shader pack breaks the pack rules: ${lp}`), {
-         kind: "failed",
-         reason: "invalid"
-       };
-       const bp = await (0, Ip.f)(op, lp);
-       if (!1 === (null === bp || void 0 === bp ? void 0 : bp.ok)) return {
-         kind: "failed",
-         reason: "errors"
-       };
-       const jp = {
-         manifest: (0, Zp.m)(pp, {
- ... (120 more removed lines; see GitHub link above)
+       return Array.from(DD.variantFlags, ((DD, tD) => {
+         const eD = tD * UD,
+           SD = FD[sD + tD];
+         return {
+           key: qD(tD),
+           hooks: {
+             vertex: nD(JD[eD]),
+             surface: nD(JD[eD + 1]),
+             light: nD(JD[eD + 2])
+           },
+           moduleCode: FD[tD],
+           sceneDepth: 0 !== (DD & xD),
+           sunShadow: 0 !== (DD & uD),
+           airShadow: 0 !== (DD & pD),
+           movesVertices: 0 !== (DD & dD),
+           discards: 0 !== (DD & zD),
+ ... (15 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/183.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/183.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95)

#### 1. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/183.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/183.js#L2)

```diff
- export const ids = [183];
+ export const ids = [183, 278];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/183.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/183.js#L4)

```diff
-   9314: (pp, op, gp) => {
+   38157: (DD, JD, FD) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L6-L23` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/183.js#L6-L10) · [Before (L6-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/183.js#L6-L23)

```diff
-       forgetOwnShaderPack: () => vp,
-       forgetShaderPackActiveHint: () => mp,
-       isOtherApiVersion: () => kp,
-       isShaderPackActive: () => Jp,
-       loadOwnShaderPack: () => Vp,
-       pageShaderPackValidationVersion: () => Mp,
-       reconcileStoredShaderPackHint: () => Xp,
-       removeShaderPack: () => yp,
-       removeShaderPackIf: () => sp,
-       replaceShaderPack: () => Rp,
-       restoreOwnShaderPack: () => dp,
-       saveShaderPack: () => Up,
-       saveShaderPackIfNone: () => Sp,
-       shaderPackNeedsCheck: () => np,
-       storedPackOutcome: () => Lp,
-       storedShaderPackFiles: () => qp,
- ... (2 more removed lines; see GitHub link above)
+       CAPPED_COUNTS_VISIT_CAP: () => UD,
+       reportCappedWasmFailure: () => uD,
+       reportUncappedWasmFailure: () => dD,
+       reportWasmCrash: () => sD,
+       reportWasmFailure: () => xD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L25-L33` → after: `L12-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L12-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/183.js#L12-L51) · [Before (L25-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/183.js#L25-L33)

```diff
-     var Zp = gp(5610),
-       Tp = gp(5607),
-       zp = gp(33),
-       Op = gp(5583),
-       Dp = gp(1150),
-       ap = gp(5626),
-       Bp = gp(5617),
-       Ip = gp(5635);
-     const lp = "shaderPackOwn";
+     var kD = FD(2522);
+ 
+     function sD(DD) {
+       (0, kD.reportClientError)("wasm_load", DD.message, DD.code)
+     }
+     const UD = kD.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function xD(DD, JD, FD, sD) {
+       (0, kD.reportClientError)(DD, JD, FD, !1, kD.MAX_ERRORS_PER_VISIT, {
+         context: sD
+       })
+     }
+ 
+     function dD(DD, JD, FD, sD) {
+       (0, kD.reportClientError)(DD, JD, FD, !1, 1 / 0, {
+         context: sD
+ ... (24 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L36` → after: `L54-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L54-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/183.js#L54-L378) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/183.js#L36)

```diff
-     function jp(pp, op, gp) {
+     function tD() {
+       return jD ??= (async () => (0, pD.d)((() => (0, uD.v)(new URL(new URL(new FD.U(FD(41174)).href, globalThis.location?.href).href), (0, zD.c)("bloxd_wasm_textures", "optional")))))().catch((DD => {
+         throw function(DD, JD) {
+           return new Error(`${DD}: ${JD instanceof Error?`${JD.name}: ${JD.message}`:String(JD)}`, {
+             cause: JD
+           })
+         }((0, uD.C)(DD), DD)
+       })), jD
+     }
+     var eD = FD(3289),
+       yD = (FD(38157), FD(5986), FD(5982));
+     FD(2522), FD(41153), FD(41158);
+     FD(977);
+ 
+     function hD() {
+       return "undefined" === typeof WebAssembly
+ ... (309 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L38-L57` → after: `L380-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L380-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/183.js#L380-L454) · [Before (L38-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/183.js#L38-L57)

```diff
-         manifest: pp.manifest,
-         files: (0, Zp.C)(pp.files),
-         validation: op,
-         ...gp && {
-           listing: gp
-         }
-       }
-     }
- 
-     function qp(pp) {
-       return Object.keys(pp.files).map((op => ({
-         path: op,
-         source: pp.files[op]
-       })))
-     }
-     let Cp = Promise.resolve();
- ... (4 more removed lines; see GitHub link above)
+         arrayBufferDetached: (0, kD.T)(null === (JD = (0, kD.M)(FD, "detached")) || void 0 === JD ? void 0 : JD.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       }
+     }
+     const uD = 500;
+ 
+     function pD(DD) {
+       let JD = "[object Object]";
+       try {
+         JD = String(DD)
+       } catch {}
+       if ("[object Object]" !== JD) return JD;
+       try {
+         var FD, kD;
+         return null !== (FD = null === (kD = JSON.stringify(DD)) || void 0 === kD ? void 0 : kD.slice(0, uD)) && void 0 !== FD ? FD : JD
+       } catch {
+         return JD
+ ... (59 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L61-L63` → after: `L458-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L458-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/183.js#L458-L467) · [Before (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/183.js#L61-L63)

```diff
-       return ip((async () => {
-         const gp = await Fp(pp, op);
-         return gp && void 0 === pp.preset && await zp.h.removeItem(lp), gp
+       return (0, kD.i)(((FD, sD) => {
+         const UD = () => {
+           let DD;
+           try {
+             DD = JD()
+           } catch (UD) {
+             return void sD(UD)
+           }(0, kD.w)(DD, FD, sD)
+         };
+         (0, kD.w)(DD, UD, UD)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L68-L126` → after: `L528-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L528-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/183.js#L528-L536) · [Before (L68-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/183.js#L68-L126)

```diff
-       return ip((async () => {
-         const gp = await (0, Bp.c)(!0);
-         return !(null !== gp && void 0 === gp.preset && !await zp.h.setItem(lp, gp)) && (null === pp ? (await Ap(), !0) : Fp(pp, op))
-       }))
-     }
- 
-     function dp(pp) {
-       return ip((async () => {
-         var op;
-         const gp = null !== (op = await zp.h.getItem(lp)) && void 0 !== op ? op : null;
-         return null !== gp && await Fp(gp, pp) ? (await zp.h.removeItem(lp), gp) : null
-       }))
-     }
-     async function Vp() {
-       var pp;
-       return null !== (pp = await zp.h.getItem(lp)) && void 0 !== pp ? pp : null
- ... (43 more removed lines; see GitHub link above)
+       const FD = Object.prototype.hasOwnProperty.call(sD, DD) ? sD[DD]() : void 0;
+       if (void 0 !== FD) return {
+         sha256: FD,
+         onMismatch: () => {
+           (0, UD.n)(DD, JD)
+         },
+         onReloaded: () => {
+           (0, UD.n)(DD, "reload")
+         }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/183.js` (Changed code · before: `L128-L182` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-534ca4b6e676b693aed86761f5a9e283464ffe3a1ae4af59c94390658ed5bc95) · [After (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/183.js#L538) · [Before (L128-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/183.js#L128-L182)

```diff
-       if ((0, Op.c)(pp)) return {
-         kind: "active"
-       };
-       if (kp(pp)) return {
-         kind: "none",
-         reason: "otherApiVersion"
-       };
-       if (!1 === (null === (gp = pp.validation) || void 0 === gp ? void 0 : gp.ok) && (pp.validation.failedInGame || !pp.validation.fromRecheck)) return {
-         kind: "none",
-         reason: "failedWhenLoaded"
-       };
-       if (null === op) return {
-         kind: "none",
-         reason: "noCompiler"
-       };
-       const Zp = np(pp, op);
- ... (39 more removed lines; see GitHub link above)
+       throw new kD.f(`${DD} has no release digest, so this build refuses it`)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/184.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/184.js` (88 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533)

#### 1. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L4)

```diff
-   11849: (pp, op, gp) => {
+   43926: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L6)

```diff
-       c: () => Dp
+       d: () => dD,
+       g: () => uD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L8-L11` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L9-L12) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L8-L11)

```diff
-     var Zp = gp(18),
-       Tp = gp(1521),
-       zp = gp(9338),
-       Op = gp(1620);
+     var kD = FD(41165),
+       sD = FD(43931),
+       UD = FD(5763),
+       xD = FD(3138);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L13-L31` → after: `L14-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L14-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L14-L36) · [Before (L13-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L13-L31)

```diff
-     function Dp(pp) {
-       let {
-         note: op
-       } = pp;
-       const {
-         t: gp
-       } = (0, Tp.D)(), {
-         clientEscMenuOptions: Dp
-       } = (0, Zp.m)(["clientEscMenuOptions"]);
-       return (0, Op.jsx)(zp.d, {
-         label: gp("touchSettings:actionButtons"),
-         checked: Dp.touchActionButtons,
-         onClick: pp => {
-           Zp.b.setClientEscMenuOptions({
-             touchActionButtons: pp
-           })
- ... (3 more removed lines; see GitHub link above)
+     function dD() {
+       (0, xD.k)() && (0, kD.o)()
+     }
+ 
+     function uD() {
+       (0, UD.h)() && (0, sD.l)()
+     }
+   },
+   43946: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => pD,
+       h: () => zD
+     });
+     var kD = FD(43951),
+       sD = FD(43912),
+       UD = FD(6623),
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L35` → after: `L43-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L43-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L43-L49) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L35)

```diff
-   11833: (pp, op, gp) => {
+   43924: (DD, JD, FD) => {
+     DD.exports = FD.p + "static/media/bloxd_wasm_models_bg.e540c3045f88cc8879f4.wasm"
+   },
+   43917: (DD, JD, FD) => {
+     DD.exports = FD.p + "static/media/bloxd_wasm_workers_bg.54a57e68329665644cd7.wasm"
+   },
+   43951: (DD, JD, FD) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L38` → after: `L52-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L52-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L52-L58) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L38)

```diff
-       g: () => Lp
+       f: () => fD,
+       g: () => cD,
+       k: () => hD,
+       o: () => qD,
+       p: () => rD,
+       q: () => BD,
+       t: () => SD
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L40-L63` → after: `L60-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L60-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L60-L76) · [Before (L40-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L40-L63)

```diff
-     gp(11842);
-     var Zp = gp(1521),
-       Tp = gp(64),
-       zp = gp(2573),
-       Op = gp(2581),
-       Dp = gp(1396),
-       ap = gp.n(Dp),
-       Bp = gp(1607),
-       Ip = gp(1954),
-       lp = gp(18),
-       bp = gp(106),
-       jp = gp(828),
-       qp = gp(9338),
-       Cp = gp(4239),
-       ip = gp(988),
-       Up = gp(2586),
- ... (8 more removed lines; see GitHub link above)
+     var kD = FD(3289),
+       sD = FD(3313),
+       UD = FD(41165),
+       xD = FD(9484),
+       dD = FD(7353),
+       uD = FD(43931);
+     let pD = null,
+       zD = !1;
+     const jD = new Map,
+       tD = new Map;
+     let eD = null;
+ 
+     function yD(DD) {
+       const JD = JD => DD.filter((DD => jD.get(DD)?.state === JD)).length,
+         FD = JD("compiled");
+       return FD > 0 && FD === DD.length ? "compiled" : FD + JD("compiling") > 0 ? "compiling" : "none"
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L66-L71` → after: `L79-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L79-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L79-L87) · [Before (L66-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L66-L71)

```diff
-       return (0, Ap.jsxs)(Ap.Fragment, {
-         children: [(0, Ap.jsx)(Fp.e, {}), (0, Ap.jsxs)("div", {
-           className: "SettingBoxGroup",
-           children: [(0, Ap.jsx)(Sp.e, {}), (0, Ap.jsx)(vp.e, {}), (0, Ap.jsx)(Vp.c, {}), (0, Ap.jsx)(Rp.b, {})]
-         })]
-       })
+       return eD ?? yD([...jD.keys()])
+     }
+ 
+     function rD(DD, JD, FD) {
+       if (null === pD) pD = nD(DD, JD, FD?.memoryMaximumBytes);
+       else if (function(DD, JD, FD) {
+           JD !== DD.build ? console.warn(`Bloxd wasm: ${JD.name} was asked for after ${DD.build.name} started loading, which this thread keeps`) : FD.name !== DD.workers.name && console.warn(`Bloxd wasm: ${FD.name} was asked for workers after ${DD.workers.name}, which this thread … [truncated]
+         }(pD, DD, JD), pD.recycled && null !== pD.ej.compiled) return pD = LD(pD.build, pD.workers, pD.ej.compiled, FD?.memoryMaximumBytes ?? pD.memoryMaximumBytes), pD.loaded;
+       return FD?.reloadFailedDownload && !zD && (0, kD.T)() && (zD = !0, pD = nD(pD.build, pD.workers, pD.memoryMaximumBytes)), pD.loaded
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L77-L195` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L91) · [Before (L77-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L77-L195)

```diff
-       const {
-         t: pp
-       } = (0, Zp.D)(), {
-         isTouchScreen: op,
-         clientEscMenuOptions: gp,
-         gameState: Op
-       } = (0, lp.m)(["isTouchScreen", "clientEscMenuOptions", "gameState"]), Dp = (0, Cp.h)("ezBridging"), ap = (0, Cp.h)("ezTowering"), Bp = "inGame" !== Op || !0 === Dp, Up = (0, ip.e)(), rp = null !== Up && ("inGame" !== Op || !0 === ap), [, Vp] = (0, Tp.useReducer)((pp => pp  … [truncated]
-       return (0, Ap.jsxs)("div", {
-         className: "SettingsMenuRightInner",
-         children: [vp && (0, Ap.jsxs)("div", {
-           className: "SettingBox SettingBoxWithButton",
-           children: [(0, Ap.jsx)("div", {
-             children: pp("controller:settingsControlsNote")
-           }), (0, Ap.jsx)(Ip.Y, {
-             onClick: () => {
-               lp.b.set({
- ... (103 more removed lines; see GitHub link above)
+       return null !== pD && !pD.recycled && null !== pD.ej.compiled && "ready" === (0, kD.x)() && (0, kD.k)() === pD.build && "function" === typeof pD.build.bindings.Zt
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L198-L226` → after: `L94-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L94-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L94-L121) · [Before (L198-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L198-L226)

```diff
-     function kp(pp) {
-       let {
-         title: op,
-         defaultOpen: gp,
-         children: Zp
-       } = pp;
-       const [zp, Op] = (0, Tp.useState)(gp);
-       return (0, Ap.jsxs)("div", {
-         className: ap()("ControlsSection", {
-           Collapsed: !zp
-         }),
-         children: [(0, Ap.jsxs)("div", {
-           className: "ControlsSectionHeader",
-           "data-pad-focusable": !0,
-           onClick: () => {
-             Op(!zp)
- ... (13 more removed lines; see GitHub link above)
+     function BD() {
+       return !(null === pD || !GD()) && (pD.build.bindings.Zt(), (0, kD.V)(), tD.clear(), pD = {
+         ...pD,
+         loaded: (0, sD.i)((DD => {
+           DD(!1)
+         })),
+         recycled: !0
+       }, !0)
+     }
+ 
+     function LD(DD, JD, FD, sD) {
+       const UD = (0, kD.C)((() => ((0, dD.p)(), tD.clear(), tD.set(DD.name, {
+         path: "ej",
+         ms: 0
+       }), tD.set(JD.name, {
+         path: "ej",
+ ... (12 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L230-L252` → after: `L125-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L125-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L125-L134) · [Before (L230-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L230-L252)

```diff
-       let {
-         noaAction: op,
-         forceUpdate: gp,
-         clashesWith: Dp,
-         showPadGlyph: lp
-       } = pp;
-       const {
-         t: bp
-       } = (0, Zp.D)(), jp = (0, rp.c)(op), [qp, Cp] = (0, Tp.useState)(!1), [ip, dp] = (0, Tp.useState)("controls:clickToEnterNewBinding"), [Vp, vp] = (0, Tp.useState)(null), [Sp, Rp] = (0, Tp.useState)(null), Fp = (0, Tp.useRef)(null);
-       (0, Tp.useEffect)((() => {
-         qp && Fp.current && Fp.current.focus()
-       }), [qp]);
-       const yp = zp.x[op].filter((pp => Op.g[pp]));
-       let sp = null;
-       const Jp = [],
-         Lp = Dp.flatMap((pp => {
- ... (7 more removed lines; see GitHub link above)
+       if (null === pD) return (0, sD.i)((DD => {
+         DD(!1)
+       }));
+       if (!pD.recycled && (0, kD.R)()) {
+         const {
+           build: JD,
+           workers: FD,
+           ej: kD
+         } = pD, sD = DD ?? pD.memoryMaximumBytes;
+         pD = null === kD.compiled ? nD(JD, FD, sD) : LD(JD, FD, kD.compiled, sD)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L254-L354` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L136) · [Before (L254-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L254-L354)

```diff
-       Jp.length > 0 && (sp = bp("controls:sharedBindingsWarning") + " ", sp += Jp.join(", "));
-       const kp = () => {
-           Cp(!1), vp(null), dp("controls:clickToEnterNewBinding"), Rp(null)
-         },
-         Mp = () => "BindingInput_" + op;
-       return (0, Ap.jsxs)(Bp.b, {
-         level: 3,
-         surface: "panel",
-         className: ap()("ControlRow", {
-           WarningBorder: null !== sp
-         }),
-         children: [(0, Ap.jsxs)("div", {
-           className: "ControlRowInner",
-           children: [(0, Ap.jsxs)("div", {
-             className: "ControlName",
-             children: [bp(zp.A[op].translationKey, zp.A[op].params), lp && jp && (0, Ap.jsx)(Up.b, {
- ... (85 more removed lines; see GitHub link above)
+       return pD.loaded
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L412-L469` → after: `L139-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L139-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L139-L144) · [Before (L412-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L412-L469)

```diff
-     function Bp() {
-       const {
-         t: pp
-       } = (0, zp.D)(), {
-         joystickMode: op,
-         touchSpeedCurve: gp,
-         autorun: Bp,
-         jumpLock: Ip,
-         touchEdgeGuard: lp
-       } = (0, Tp.m)(["clientEscMenuOptions"]).clientEscMenuOptions;
-       return (0, Dp.jsxs)(Dp.Fragment, {
-         children: [(0, Dp.jsx)(Op.f, {
-           label: pp("settingsMenu:joystick"),
-           options: Zp.yb.map((op => ({
-             value: op,
-             label: pp(ap[op])
- ... (42 more removed lines; see GitHub link above)
+     function fD(DD, JD) {
+       if (null !== pD) return (0, sD.g)([]);
+       const FD = DD.filter((DD => !jD.has(DD.name))).map((DD => {
+         const FD = new AbortController,
+           kD = () => {
+             dD.downloaded = !1, null !== pD && FD.abort()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L471-L473` → after: `L146-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L146-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L146-L170) · [Before (L471-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L471-L473)

```diff
-           circleInfoText: pp("touchSettings:stopAtEdgesInfo")
-         })]
-       })
+           dD = {
+             compiled: (0, UD.d)((() => (0, uD.c)(DD, (0, xD.c)(DD.name, "ahead"), {
+               priority: JD,
+               yD: FD.signal,
+               onDownloaded: () => {
+                 dD.downloaded = !0
+               },
+               onRefetch: kD,
+               retries: {
+                 onRetry: kD
+               }
+             }))),
+             cancel: FD,
+             downloaded: !1,
+             state: "compiling"
+           };
+ ... (9 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L492-L511` → after: `L173-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L173-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L173-L201) · [Before (L492-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L492-L511)

```diff
-     function qp() {
-       const {
-         t: pp
-       } = (0, Dp.D)(), op = (0, zp.n)(), gp = Op.f.filter((pp => void 0 !== op[pp])).length;
-       return (0, jp.jsx)("div", {
-         className: "ControlsContainer QuickChatPhrasesSection",
-         children: (0, jp.jsxs)(bp.c, {
-           title: pp("quickChat:settingsTitle"),
-           defaultOpen: !1,
-           children: [Op.f.map(((pp, gp) => (0, jp.jsx)(Cp, {
-             phraseKey: pp,
-             number: gp + 1,
-             custom: op[pp]
-           }, pp))), gp > 1 && (0, jp.jsx)(Ip.T, {
-             className: "QuickChatPhrasesResetAll",
-             onClick: zp.f,
- ... (4 more removed lines; see GitHub link above)
+     function nD(DD, JD, FD) {
+       eD ??= yD(JD.name === DD.name ? [DD.name] : [DD.name, JD.name]);
+       const UD = {
+           compiled: null
+         },
+         xD = (0, kD.C)((async () => {
+           (0, dD.p)(), tD.clear();
+           const FD = ID(DD),
+             kD = JD.name === DD.name ? FD : ID(JD);
+           for (const {
+               cancel: DD
+             }
+             of jD.values()) DD.abort();
+           jD.clear(), await (0, sD.g)([FD, kD]);
+           const xD = await FD,
+             uD = await kD;
+ ... (13 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L515-L557` → after: `L205-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L205-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L205-L218) · [Before (L515-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L515-L557)

```diff
-       let {
-         phraseKey: op,
-         number: gp,
-         custom: Op
-       } = pp;
-       const {
-         t: bp
-       } = (0, Dp.D)(), qp = bp(op), Cp = null !== Op && void 0 !== Op ? Op : qp, ip = (0, Tp.useRef)(null);
-       return (0, Tp.useEffect)((() => {
-         const pp = ip.current;
-         return () => {
-           var gp;
-           pp && (null !== (gp = (0, zp.e)()[op]) && void 0 !== gp ? gp : qp) === Cp && (0, zp.j)(op, pp.value, qp)
-         }
-       }), [op, qp, Cp]), (0, jp.jsxs)(Bp.b, {
-         level: 3,
- ... (27 more removed lines; see GitHub link above)
+       return tD.get(DD)
+     }
+ 
+     function ID(DD) {
+       let JD = performance.now();
+       const FD = jD.get(DD.name);
+       jD.delete(DD.name);
+       const kD = !0 === FD?.downloaded ? FD : void 0;
+       return void 0 !== FD && void 0 === kD && FD.cancel.abort(), (0, sD.i)(((FD, xD) => {
+         const dD = (kD, sD) => {
+             tD.set(DD.name, {
+               path: sD,
+               ms: performance.now() - JD
+             }), FD(kD)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L559-L563` → after: `L220-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L220-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L220-L248) · [Before (L559-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L559-L563)

```diff
-           children: (0, jp.jsx)(ap.e, {
-             name: "rotate-left"
-           })
-         })]
-       })
+           uD = () => {
+             (0, sD.w)(CD(DD, "load", {}, (() => {
+               (0, UD.k)() && (JD = performance.now())
+             })), (DD => {
+               let {
+                 module: JD,
+                 path: FD
+               } = DD;
+               dD(JD, FD)
+             }), xD)
+           };
+         void 0 === kD ? uD() : (0, sD.w)(kD.compiled, (DD => {
+           dD(DD, "ahead")
+         }), uD)
+       }))
+     }
+ ... (13 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L566` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L251) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L566)

```diff
-   11957: (pp, op, gp) => {
+   43912: (DD, JD, FD) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L568` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L253-L254) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L568)

```diff
-       e: () => Op
+       d: () => sD,
+       g: () => kD
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L570-L626` → after: `L256-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L256-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L256-L266) · [Before (L570-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L570-L626)

```diff
-     var Zp = gp(1396),
-       Tp = gp.n(Zp),
-       zp = gp(1620);
- 
-     function Op(pp) {
-       let {
-         label: op,
-         value: gp,
-         swatches: Zp,
-         customLabel: Op,
-         onChange: Dp
-       } = pp;
-       const ap = !Zp.some((pp => pp.colour === gp));
-       return (0, zp.jsxs)("div", {
-         className: "SettingBox SettingsColourRow",
-         children: [(0, zp.jsx)("div", {
- ... (41 more removed lines; see GitHub link above)
+     const kD = {
+       name: "bloxd_wasm_workers",
+       url: function() {
+         return new FD.U(FD(43917))
+       }
+     };
+     const sD = {
+       name: "bloxd_wasm_models",
+       url: function() {
+         return new FD.U(FD(43924))
+       }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L629` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L269) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L629)

```diff
-   9338: (pp, op, gp) => {
+   41165: (DD, JD, FD) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L632-L634` → after: `L272-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L272-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L272-L274) · [Before (L632-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L632-L634)

```diff
-       f: () => vp,
-       i: () => ip,
-       m: () => Vp
+       h: () => pD,
+       k: () => zD,
+       o: () => UD
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L636-L647` → after: `L276-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L276-L277) · [Before (L636-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L636-L647)

```diff
-     var Zp = gp(64),
-       Tp = gp(9341),
-       zp = gp(6499),
-       Op = gp(1847),
-       Dp = gp(4904),
-       ap = gp(1396),
-       Bp = gp.n(ap),
-       Ip = gp(1840),
-       lp = gp(2348),
-       bp = gp(9330),
-       jp = gp(9364),
-       qp = gp(1620);
+     var kD = FD(3313);
+     let sD = null;
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L649-L693` → after: `L279-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L279-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L279-L288) · [Before (L649-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L649-L693)

```diff
-     function Cp(pp) {
-       let {
-         label: op,
-         onClick: gp,
-         checked: Zp,
-         circleInfoText: Tp,
-         className: Dp,
-         disabled: ap,
-         note: Ip
-       } = pp;
-       return (0, qp.jsxs)("div", {
-         "aria-disabled": ap || void 0,
-         "data-pad-focusable": !0,
-         className: Bp()("SettingBox CheckboxContainer", {
-           [Dp]: Dp,
-           SettingBoxDisabled: ap
- ... (29 more removed lines; see GitHub link above)
+     function UD() {
+       if (null === sD) {
+         const DD = (0, kD.i)((DD => {
+           DD()
+         }));
+         sD = {
+           core: DD,
+           optional: DD
+         }
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L697-L768` → after: `L292-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L292-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L292-L297) · [Before (L697-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L697-L768)

```diff
-       let {
-         name: op,
-         onChange: gp,
-         min: Tp,
-         max: zp,
-         step: Dp,
-         initValue: ap,
-         circleInfoText: Ip,
-         format: lp,
-         formatLabel: bp = lp,
-         className: jp,
-         padStep: Cp,
-         disabled: ip = !1,
-         selectableMax: Up,
-         cappedNote: rp,
-         cappedNoteOnPush: Vp = !1,
- ... (56 more removed lines; see GitHub link above)
+       return (0, kD.i)((JD => {
+         const FD = () => {
+           JD()
+         };
+         (0, kD.w)(DD, FD, FD)
+       }))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L772-L774` → after: `L300-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L300-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L300-L311) · [Before (L772-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L772-L774)

```diff
-     function rp(pp) {
-       var op;
-       return (null !== (op = String(pp).split(".")[1]) && void 0 !== op ? op : "").length
+     function dD(DD, JD) {
+       return (0, kD.i)(((FD, sD) => {
+         const UD = () => {
+           let DD;
+           try {
+             DD = JD()
+           } catch (UD) {
+             return void sD(UD)
+           }(0, kD.w)(DD, FD, sD)
+         };
+         (0, kD.w)(DD, UD, UD)
+       }))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L778-L908` → after: `L315-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L315-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L315-L317) · [Before (L778-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L778-L908)

```diff
-       let {
-         value: op,
-         min: gp,
-         max: zp,
-         step: Op,
-         onChange: Dp,
-         orientation: ap,
-         reverse: Bp,
-         setIsChanging: Ip,
-         tooltip: lp,
-         labels: Cp,
-         handleLabel: ip,
-         format: dp,
-         onChangeStart: Vp,
-         onChangeComplete: vp,
-         padStep: Sp,
- ... (115 more removed lines; see GitHub link above)
+       if (null === sD) return DD();
+       const JD = dD(sD.core, DD);
+       return sD.core = xD(JD), JD
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L912-L933` → after: `L321-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L321-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L321-L342) · [Before (L912-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L912-L933)

```diff
-       let {
-         label: op,
-         options: gp,
-         value: Zp,
-         onChange: Tp,
-         circleInfoText: zp
-       } = pp;
-       return (0, qp.jsxs)("div", {
-         className: "SettingBox SegmentedSettingRow",
-         children: [(0, qp.jsxs)("div", {
-           className: "SliderText",
-           children: [op, zp && (0, qp.jsx)(Op.c, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: zp
-           })]
-         }), (0, qp.jsx)(Dp.d, {
- ... (6 more removed lines; see GitHub link above)
+       if (null === sD) return DD();
+       const JD = sD.optional,
+         FD = dD((0, kD.i)((DD => {
+           const FD = () => {
+               DD()
+             },
+             UD = () => {
+               (0, kD.w)((0, kD.i)((DD => {
+                 const JD = () => {
+                   const FD = sD?.core;
+                   if (void 0 === FD) return void DD();
+                   const UD = () => {
+                     sD?.core === FD ? DD() : JD()
+                   };
+                   (0, kD.w)(FD, UD, UD)
+                 };
+ ... (6 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L951-L966` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L346) · [Before (L951-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L951-L966)

```diff
-       const {
-         t: pp
-       } = (0, zp.D)(), {
-         gameState: op
-       } = (0, Tp.m)(["gameState"]), gp = (0, Op.n)((0, Bp.h)("runningSpeed"), (0, Bp.h)("walkingSpeed")), bp = !(0, Dp.q)((0, ap.d)().hudElements, "sprint");
-       return "inGame" !== op || gp ? (0, lp.jsx)(Ip.d, {
-         label: pp("touchSettings:sprintKey"),
-         checked: bp,
-         onClick: pp => {
-           (0, Dp.Q)("sprint", !pp), (0, Zp.reportAnalyticsClick)({
-             id: "touch_settings.sprint_key",
-             value: pp ? "show" : "hide"
-           })
-         },
-         circleInfoText: pp("touchSettings:sprintKeyInfo")
-       }) : null
+       return null !== sD
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L969` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L349) · [Before (L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L969)

```diff
-   11873: (pp, op, gp) => {
+   9484: (DD, JD, FD) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L971` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L351) · [Before (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L971)

```diff
-       b: () => ap
+       c: () => xD
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L973-L977` → after: `L353-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L353-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L353-L368) · [Before (L973-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L973-L977)

```diff
-     var Zp = gp(18),
-       Tp = gp(11882),
-       zp = gp(1521),
-       Op = gp(9338),
-       Dp = gp(1620);
+     var kD = FD(3297);
+     const sD = {
+       bloxd_wasm: () => "6256d55c279961d58dba74f0b325e636d586c3325f23eb6077bc32b8fbdb25db",
+       bloxd_wasm_client: () => "1ce5822f2aca3f25f57df9456f15527596774ef786b0dca6143f840ab4557002",
+       bloxd_wasm_workers: () => "59f4f914ac9b81934e8e472cbc20a57457ee12ec8104aaff53855b8bc9a96df2",
+       bloxd_wasm_models: () => "59746aa40359cea33783217b83cd7bc25d9217a0935b9e417be037dda947196e",
+       bloxd_wasm_webgpu: () => "60768b75b0fcfc3ec806c2983080f70e5abed296c6dede7ec4ba69285552eb97",
+       bloxd_wasm_webgl: () => "c3a6f0b9a1f5820a70998d050bac7baa00ed60e223cd881e044868a6f2346803",
+       bloxd_wasm_webgl1: () => "45b7c654747c6d4b336c54bafc422efaddcf32ca40599b9aeb6cf3178516aa28",
+       bloxd_wasm_replay: () => "a40837462e34d08a9f0d144f78d34a769d8c47ee8d238f96bcbda74e9e92652e",
+       bloxd_wasm_recorder: () => "a1d1ccf0f229ba28dd99873d60757c722cdeecd393d7e270ac46257def05a048",
+       bloxd_wasm_anim: () => "667cc7d43000d99190898a3040d777e92126e26f0772a962997dac8357e8ba33",
+       bloxd_wasm_textures: () => "7e79a38e1c1e0b747c6d30a15252988c6304c95caae6323d9e905694e7610123",
+       bloxd_wasm_shader_pack: () => "761f0c090609ced0ea44a7b149bae02e943c4cfab2caf5d6522b26299eca5472"
+     };
+     var UD = FD(7353);
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L979-L994` → after: `L370-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L370-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L370-L381) · [Before (L979-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L979-L994)

```diff
-     function ap() {
-       const {
-         t: pp
-       } = (0, zp.D)(), {
-         clientEscMenuOptions: op
-       } = (0, Zp.m)(["clientEscMenuOptions"]);
-       return (0, Tp.b)() ? (0, Dp.jsx)(Op.d, {
-         label: pp("settingsMenu:vibration"),
-         checked: op.vibration,
-         onClick: pp => {
-           Zp.b.setClientEscMenuOptions({
-             vibration: pp
-           })
-         },
-         circleInfoText: pp("settingsMenu:vibrationInfo")
-       }) : null
+     function xD(DD, JD) {
+       const FD = Object.prototype.hasOwnProperty.call(sD, DD) ? sD[DD]() : void 0;
+       if (void 0 !== FD) return {
+         sha256: FD,
+         onMismatch: () => {
+           (0, UD.n)(DD, JD)
+         },
+         onReloaded: () => {
+           (0, UD.n)(DD, "reload")
+         }
+       };
+       throw new kD.f(`${DD} has no release digest, so this build refuses it`)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L997` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L384) · [Before (L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L997)

```diff
-   11888: (pp, op, gp) => {
+   43938: (DD, JD, FD) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L999-L1000` → after: `L386-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L386-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L386-L389) · [Before (L999-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L999-L1000)

```diff
-       i: () => Qg,
-       e: () => hg
+       d: () => zD,
+       g: () => jD,
+       h: () => pD,
+       i: () => uD
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1002-L1016` → after: `L391-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L391-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L391-L395) · [Before (L1002-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L1002-L1016)

```diff
-     var Zp = gp(64),
-       Tp = gp(1981),
-       zp = gp(18),
-       Op = gp(1521),
-       Dp = gp(1840),
-       ap = gp(9338),
-       Bp = gp(11896),
-       Ip = gp(1954),
-       lp = gp(1396),
-       bp = gp.n(lp),
-       jp = gp(1912),
-       qp = gp(1875),
-       Cp = gp(11905),
-       ip = gp(4291),
-       Up = gp(1620);
+     var kD = FD(3304),
+       sD = FD(3297),
+       UD = FD(43944);
+     const xD = new Map;
+     let dD = null;
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1019-L1057` → after: `L398-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L398-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L398-L401) · [Before (L1019-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L1019-L1057)

```diff
-       let {
-         className: op,
-         keepPlace: gp
-       } = pp;
-       return gp ? (0, Up.jsx)("div", {
-         className: bp()(op, "Placeholder")
-       }) : null
-     }
- 
-     function dp(pp) {
-       let {
-         id: op,
-         elements: gp,
-         actionButtons: Zp,
-         keyNames: Tp,
-         className: zp,
- ... (23 more removed lines; see GitHub link above)
+       const JD = DD.url();
+       xD.set(JD.href, {
+         url: JD,
+         replace: !0 === xD.get(JD.href)?.replace
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1062-L1094` → after: `L406-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L406-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L406-L409) · [Before (L1062-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L1062-L1094)

```diff
-       let {
-         id: op,
-         elements: gp,
-         actionButtons: Zp,
-         keyNames: Tp,
-         className: zp,
-         keepPlace: Dp,
-         onlyWhenMoved: ap,
-         locked: Bp,
-         onReset: lp
-       } = pp;
-       const {
-         t: bp
-       } = (0, Op.D)(), jp = (0, ip.K)(gp[op]);
-       return ap && jp ? (0, Up.jsx)(rp, {
-         className: zp,
- ... (17 more removed lines; see GitHub link above)
+       const JD = DD.url();
+       (0, UD.k)(JD), xD.set(JD.href, {
+         url: JD,
+         replace: !0
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1098-L1132` → after: `L413-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L413-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L413-L423) · [Before (L1098-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L1098-L1132)

```diff
-     function vp(pp) {
-       let {
-         id: op,
-         actionButtons: gp,
-         keyNames: Zp,
-         className: Tp,
-         keepPlace: zp,
-         locked: Dp,
-         lockable: ap,
-         onLocked: Bp
-       } = pp;
-       const {
-         t: lp
-       } = (0, Op.D)();
-       return ap || Dp ? (0, Up.jsx)(Ip.Y, {
-         className: Tp,
- ... (19 more removed lines; see GitHub link above)
+     function zD() {
+       let DD = 0;
+       for (const {
+           url: JD,
+           replace: FD
+         }
+         of xD.values())(0, UD.i)(JD, FD) && DD++;
+       return {
+         due: xD.size - DD,
+         filledBefore: DD
+       }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1135-L1161` → after: `L426-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L426-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L426-L452) · [Before (L1135-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L1135-L1161)

```diff
-     function Sp(pp) {
-       let {
-         className: op,
-         open: gp,
-         name: Zp,
-         onToggle: Tp
-       } = pp;
-       const {
-         t: zp
-       } = (0, Op.D)();
-       return (0, Up.jsx)(Ip.Y, {
-         className: op,
-         ariaLabel: zp(gp ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
-           name: Zp
-         }),
-         pressed: gp,
- ... (11 more removed lines; see GitHub link above)
+     function jD() {
+       return dD ??= async function() {
+         const DD = {
+           downloaded: 0,
+           failed: 0
+         };
+         for (const [FD, {
+             url: dD,
+             replace: uD
+           }] of [...xD])
+           if ((0, UD.i)(dD, uD)) xD.delete(FD);
+           else {
+             try {
+               await (0, sD.y)(dD, {
+                 priority: "low",
+                 cache: uD ? "reload" : "default",
+ ... (11 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1164-L1168` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L467-L468) · [Before (L1164-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L1164-L1168)

```diff
-     function Rp(pp, op) {
-       var gp;
-       pp.contains(document.activeElement) && op.focus({
-         preventScroll: !0
-       }), null === (gp = (0, jp.f)()) || void 0 === gp || gp.handOverPadFocus(pp, op)
+     function xD(DD) {
+       return DD.pathname.slice(DD.pathname.lastIndexOf("/") + 1)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1172-L1174` → after: `L472-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L472-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L472-L478) · [Before (L1172-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L1172-L1174)

```diff
-       const op = pp.closest("[data-hud-row]"),
-         gp = null === op || void 0 === op ? void 0 : op.querySelector(".HudElementRowName");
-       return !(!op || !gp) && (Rp(op, gp), !0)
+       try {
+         if ("undefined" === typeof localStorage) return null;
+         const JD = JSON.parse(localStorage.getItem(DD) ?? "[]");
+         return Array.isArray(JD) ? JD.filter((DD => "string" === typeof DD)) : []
+       } catch (JD) {
+         return console.warn(`Bloxd wasm: the record ${DD} could not be read: taking it as empty`, JD), null
+       }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1178-L1260` → after: `L481-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L481-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L481-L486) · [Before (L1178-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L1178-L1260)

```diff
-     function yp(pp, op) {
-       return "joystick" === pp && !op
-     }
- 
-     function sp() {
-       const {
-         t: pp
-       } = (0, Op.D)();
-       return (0, Up.jsx)(Ip.Y, {
-         className: "HudFixJoystickButton",
-         analyticsClick: {
-           id: "hud_layout.fix_joystick"
-         },
-         onClick: pp => {
-           const op = pp.currentTarget;
-           if (!Fp(op)) {
- ... (67 more removed lines; see GitHub link above)
+     function uD(DD, JD, FD) {
+       try {
+         localStorage.setItem(DD, JSON.stringify(JD.slice(-UD)))
+       } catch (kD) {
+         console.warn(`Bloxd wasm: ${FD}`, kD)
+       }
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1263-L1276` → after: `L489-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L489-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L489-L490) · [Before (L1263-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L1263-L1276)

```diff
-     function Ep(pp) {
-       let {
-         item: op,
-         selected: gp
-       } = pp;
-       const Tp = (0, Zp.useRef)(null);
-       return (0, Zp.useLayoutEffect)((() => {
-         Tp.current && (0, Yp.m)(Tp.current, op)
-       }), [op]), (0, Up.jsx)("div", {
-         ref: Tp,
-         className: bp()("InvenItem", {
-           Selected: gp
-         })
-       })
+     function pD(DD, JD) {
+       return DD.filter((DD => DD !== JD))
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1288-L1314` → after: `L493-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L493-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L493-L495) · [Before (L1288-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L1288-L1314)

```diff
-     function tp(pp) {
-       let {
-         id: op,
-         hidden: gp,
-         parked: Zp,
-         unslotted: Tp
-       } = pp;
-       return (0, Up.jsx)("div", {
-         className: bp()("TopRightIcon", Gp.o[op], {
-           HudPreviewGhost: gp.has(op),
-           [cp.c]: void 0 !== Zp,
-           [cp.g]: Tp
-         }),
-         style: void 0 === Zp ? void 0 : {
-           "--parked": Zp
-         },
- ... (11 more removed lines; see GitHub link above)
+     function zD(DD, JD, FD) {
+       const kD = dD(DD);
+       null !== kD && uD(DD, [...pD(kD, JD), JD], FD)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1318-L1338` → after: `L499-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L499-L501) · [Before (L1318-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L1318-L1338)

```diff
-       let {
-         portraitPhone: op,
-         hidden: gp,
-         moved: Zp
-       } = pp;
-       const Tp = [...ip.E].reverse(),
-         zp = Tp.filter((pp => gp.has(pp) && !Zp.has(pp)));
-       return (0, Up.jsx)("div", {
-         className: bp()("TopRightIcons TouchInGame", {
-           Column: op
-         }),
-         children: Tp.map((pp => {
-           const op = zp.indexOf(pp);
-           return (0, Up.jsx)(tp, {
-             id: pp,
-             hidden: gp,
- ... (5 more removed lines; see GitHub link above)
+       return function(DD, JD) {
+         return dD(DD)?.includes(xD(JD)) ?? !1
+       }(kD, DD)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1342-L1393` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L505) · [Before (L1342-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L1342-L1393)

```diff
-       let {
-         portraitPhone: op,
-         row: gp,
-         hidden: Tp,
-         moved: zp
-       } = pp;
-       const {
-         rowIcons: Op,
-         pinnedIcons: Dp,
-         trayState: ap
-       } = gp, Bp = op ? (0, cp.N)(Op) : [], Ip = Op.filter((pp => "settings" === pp)), lp = Op.filter((pp => "settings" !== pp && !Bp.includes(pp))).reverse(), jp = Bp.length > 0 && "gone" === ap, Cp = [...Ip, ...jp ? ["tray"] : [], ...lp].filter((pp => "tray" === pp || Tp.has(pp … [truncated]
-         const op = Cp.indexOf(pp);
-         return op < 0 ? void 0 : op
-       }, rp = (pp, op) => (0, Up.jsx)(tp, {
-         id: pp,
-         hidden: Tp,
- ... (36 more removed lines; see GitHub link above)
+       zD(kD, xD(DD), `${xD(DD)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1397-L1411` → after: `L509-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L509-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L509-L511) · [Before (L1397-L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L1397-L1411)

```diff
-       let {
-         icon: op
-       } = pp;
-       return (0, Up.jsx)("div", {
-         className: "TopRightIcon",
-         children: (0, Up.jsx)("div", {
-           className: "UiItemIcon SmallTextBold",
-           children: (0, Up.jsx)("div", {
-             className: "ScaleOnHover",
-             children: (0, Up.jsx)(qp.e, {
-               name: op
-             })
-           })
-         })
-       })
+       const JD = dD(kD),
+         FD = xD(DD);
+       !0 === JD?.includes(FD) && uD(kD, pD(JD, FD), `${FD} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1414-L1460` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L514-L515) · [Before (L1414-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L1414-L1460)

```diff
-     function Np() {
-       return (0, Up.jsx)("div", {
-         className: "SocialBarContainer",
-         children: (0, Up.jsx)("div", {
-           className: "SocialBarOuter",
-           children: (0, Up.jsx)("div", {
-             className: "SocialBar",
-             children: (0, Up.jsx)("div", {
-               className: "CondensedSocialBarInner",
-               children: (0, Up.jsx)("div", {
-                 className: "CondensedSectionsContainer",
-                 children: (0, Up.jsxs)("div", {
-                   className: "CondensedSections",
-                   children: [(0, Up.jsxs)("div", {
-                     className: "CondensedSection CondensedSectionFriendRequests",
-                     children: [(0, Up.jsx)("div", {
- ... (31 more removed lines; see GitHub link above)
+     function yD(DD, JD) {
+       return JD ? `${xD(DD)}#replace` : xD(DD)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1479-L1525` → after: `L518-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L518-L519) · [Before (L1479-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L1479-L1525)

```diff
-     function oo(pp) {
-       let {
-         ghost: op
-       } = pp;
-       const {
-         t: gp
-       } = (0, Op.D)();
-       return (0, Up.jsx)("div", {
-         className: bp()("EffectInfosWrapper", {
-           HudPreviewGhost: op
-         }),
-         ...xp("effects"),
-         children: po.map((pp => {
-           let {
-             icon: op,
-             labelKey: Zp,
- ... (31 more removed lines; see GitHub link above)
+     function hD(DD, JD) {
+       return dD(sD)?.includes(yD(DD, JD)) ?? !1
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1529-L1532` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L523) · [Before (L1529-L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L1529-L1532)

```diff
-       return pp && {
-         ...pp,
-         trayState: (0, cp.P)(op, (0, cp.N)(pp.rowIcons)).state
-       }
+       zD(sD, yD(DD, JD), `${xD(DD)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), tD(DD)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1534-L1545` → after: `L525-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L525-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L525-L550) · [Before (L1534-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L1534-L1545)

```diff
-     const Zo = {
-         J: "JumpKey",
-         C: "CrouchKey"
-       },
-       To = {
-         P: {
-           icon: "crosshairs",
-           labelKey: "touchKeys:scope"
-         },
-         X: {
-           icon: "feather-pointed",
-           labelKey: "touchKeys:fly"
+   },
+   43931: (DD, JD, FD) => {
+     FD.d(JD, {
+       g: () => MD,
+       c: () => HD,
+       i: () => ND,
+       l: () => KD
+     });
+     var kD = FD(3304),
+       sD = FD(3297),
+       UD = FD(3313),
+       xD = FD(43938),
+       dD = FD(43944),
+       uD = FD(7353);
+     const pD = Reflect.apply,
+       zD = "undefined" === typeof Worker ? void 0 : Worker,
+ ... (10 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1547-L1909` → after: `L552-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L552-L553) · [Before (L1547-L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L1547-L1909)

```diff
-       },
-       zo = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
-       Oo = {
-         0: "swords",
-         1: "hammer",
-         2: "cube",
-         3: "cubes",
-         5: "cookie"
-       };
- 
-     function Do(pp) {
-       let {
-         presence: op,
-         portraitPhone: gp,
-         hidden: Zp,
-         actionButtons: Tp,
- ... (347 more removed lines; see GitHub link above)
+       }();
+     let GD = !1;
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L1912-L2077` → after: `L556-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L556-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L556-L568) · [Before (L1912-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L1912-L2077)

```diff
-       const [pp, op] = (0, Zp.useState)({}), gp = (0, Zp.useCallback)((pp => {
-         op((op => [...new Set([...Object.keys(op), ...Object.keys(pp)])].every((gp => op[gp] === pp[gp])) ? op : pp))
-       }), []);
-       return [pp, gp]
-     }
-     const Bo = .05,
-       Io = 2 * Bo;
- 
-     function bo(pp) {
-       var op;
-       let {
-         selected: gp,
-         layout: Zp,
-         actionButtons: Tp,
-         keyNames: zp,
-         overlaps: Dp,
- ... (150 more removed lines; see GitHub link above)
+       return rD && !GD
+     }
+     class LD {
+       worker = null;
+       failed = !1;
+       constructor() {
+         if (BD()) try {
+           this.worker = fD(), pD(eD, this.worker, ["error", () => {
+             this.failed = !0
+           }])
+         } catch {
+           this.stop()
+         }
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2079-L2129` → after: `L570-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L570-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L570-L573) · [Before (L2079-L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L2079-L2129)

```diff
-     }
- 
-     function Fo(pp, op, gp) {
-       let {
-         keysAbove: Zp
-       } = gp;
-       const Tp = [...pp.documentElement.classList].filter((pp => !ro.has(pp) && !vo.has(pp))),
-         zp = [...op.documentElement.classList].filter((pp => vo.has(pp))),
-         Op = [io, Uo.hotbar, Uo.hasShop, Uo.hasBag, ...Object.values(Co.b)];
-       Zp && Op.push(Uo.keysAbove), op.documentElement.className = [...Tp, ...Op, ...zp].join(" ")
-     }
-     const Ao = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
-       yo = ["--in-game-zoom", "--ui-size"];
- 
-     function so(pp, op, gp, Zp, Tp) {
-       const zp = (0, ip.y)(gp, Zp, "joystick"),
- ... (35 more removed lines; see GitHub link above)
+       take() {
+         const DD = this.worker;
+         if (this.worker = null, null !== DD && this.failed) throw pD(tD, DD, []), new Error("it did not run");
+         return DD
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2131-L2209` → after: `L575-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L575-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L575-L577) · [Before (L2131-L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L2131-L2209)

```diff
-     }
- 
-     function Mo(pp, op) {
-       const [gp, Zp] = ko(pp, "hotbar", (op => {
-         const gp = gp => {
-           var Zp, Tp;
-           return op((0, Gp.C)(gp, (0, Gp.U)())), null !== (Zp = null === (Tp = pp.querySelector(".HotBarGameItemsContainer")) || void 0 === Tp ? void 0 : Tp.getBoundingClientRect().width) && void 0 !== Zp ? Zp : 0
-         };
-         return [gp(1), gp(ip.h)]
-       }));
-       return gp <= 0 ? ip.h : Math.min(ip.h, Math.max(1, Math.floor(Zp / gp / op + 1e-6) * op))
-     }
-     const no = 3,
-       Xo = .5,
-       mo = pp => pp.right - pp.left;
-     const Wo = (pp, op) => Math.abs((0, mp.e)(pp).x - (0, mp.e)(op).x) + Math.abs((0, mp.e)(pp).y - (0, mp.e)(op).y) + Math.abs(mo(pp) - mo(op));
- ... (63 more removed lines; see GitHub link above)
+       stop() {
+         const DD = this.worker;
+         this.worker = null, null !== DD && pD(tD, DD, [])
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2213-L2393` → after: `L580-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L580-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L580-L603) · [Before (L2213-L2393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L2213-L2393)

```diff
- 
-     function Go(pp, op, gp, Zp) {
-       let [Tp, zp, Op] = pp;
-       const Dp = {};
-       mo(gp) > 0 && Math.abs(mo(op) - mo(gp)) > Xo && (Dp.scale = Math.max(ip.j, Math.min(ip.h, Op * mo(op) / mo(gp))));
-       const ap = (0, mp.e)(op).x - (0, mp.e)(gp).x,
-         Bp = (0, mp.e)(op).y - (0, mp.e)(gp).y;
-       return (Math.abs(ap) > Xo || Math.abs(Bp) > Xo) && (Dp.dx = Tp + ap / Zp.width, Dp.dy = zp + Bp / Zp.height), void 0 === Dp.scale && void 0 === Dp.dx ? null : Dp
-     }
-     const wo = 40,
-       Po = 5,
-       Ho = 6,
-       uo = wo / 2,
-       Yo = 8;
-     let xo = 0;
- 
- ... (165 more removed lines; see GitHub link above)
+     class SD {
+       decoded;
+       worker;
+       reject;
+       constructor(DD, JD, FD, xD, dD) {
+         try {
+           this.worker = dD?.take() ?? fD()
+         } catch (zD) {
+           throw GD = !0, new Error(`The zstd decoder's worker did not start: ${(0,kD.d)(zD)}`)
+         }
+         const uD = this.worker;
+         this.decoded = (0, UD.i)(((JD, UD) => {
+           this.reject = UD;
+           const dD = (DD, JD) => {
+             pD(eD, uD, [DD, JD])
+           };
+ ... (8 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2396-L2440` → after: `L608-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L608-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L608-L615) · [Before (L2396-L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L2396-L2440)

```diff
-             const rp = gp.home;
-             let dp = !1;
-             const Vp = pp => {
-                 dp = !1;
-                 let Tp = (0, mp.w)(pp.box, Zp / Bp, Dp / Bp, Cp);
-                 const zp = Ip.width / 2;
-                 if (Op && Math.abs((0, mp.e)(gp.origin).x + Tp.x - zp) <= Yo / Bp) {
-                   const op = zp - (0, mp.e)(gp.origin).x,
-                     Zp = (0, mp.w)(pp.box, op, Tp.y, Cp);
-                   dp = Math.abs(Zp.x - op) < .01, dp && (Tp = Zp)
-                 }
-                 const ap = (0, mp.F)(gp.from, Tp.x - pp.skew.x, Tp.y - pp.skew.y, Ip.width, Ip.height);
-                 gp.to = to(ap), gp.anchor = pp, op(gp.id, gp.to)
-               },
-               Sp = (0, mp.w)(rp.anchor.box, Zp / Bp, Dp / Bp, Cp),
-               Fp = zp.current,
- ... (29 more removed lines; see GitHub link above)
+           })), dD("error", (() => {
+             GD = !0, UD(new Error("The zstd decoder's worker did not run"))
+           })), dD("messageerror", (() => {
+             UD(new Error(`${DD}'s decoder sent a piece that could not be read`))
+           }))
+         })), (0, sD.M)(this.decoded), pD(jD, uD, [
+           [DD, JD]
+         ])
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2442-L2473` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L617-L618) · [Before (L2442-L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L2442-L2473)

```diff
-     }
-     var fo = gp(9364),
-       Ko = gp(11927),
-       No = gp(11941),
-       pg = gp(11949);
-     const og = "<!DOCTYPE html><html><head></head><body></body></html>";
- 
-     function gg(pp, op) {
-       return Object.keys(pp).filter((pp => pp !== op)).map((op => pp[op]))
-     }
- 
-     function Zg(pp) {
-       return pp.map((pp => {
-         let {
-           id: op,
-           box: gp
- ... (16 more removed lines; see GitHub link above)
+       push(DD) {
+         pD(jD, this.worker, [DD, [pD(hD, DD, [])]])
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2475-L2490` → after: `L620-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L620-L621) · [Before (L2475-L2490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L2475-L2490)

```diff
-       const Zp = pp => (0, mp.N)(op.filter((op => {
-           let {
-             id: gp
-           } = op;
-           return pp(gp)
-         })).map((pp => {
-           let {
-             box: op
-           } = pp;
-           return op
-         }))),
-         Tp = {};
-       for (const Dp of new Set(op.map((pp => pp.id)))) Tp[Dp] = Zp((pp => pp === Dp));
-       for (const [Dp, ap] of Cp.n) {
-         const pp = Zp((pp => ap.has(pp)));
-         pp && (Tp[Dp] = pp)
+       end() {
+         pD(jD, this.worker, [null])
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2492-L2497` → after: `L623-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L623-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L623-L630) · [Before (L2492-L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L2492-L2497)

```diff
-       const zp = pp.querySelector(".TouchInventoryKeys"),
-         Op = zp ? (0, mp.l)(zp.getBoundingClientRect()) : null;
-       return {
-         boxes: Tp,
-         pieces: op,
-         pairHome: Op
+       markWorkerFailed() {
+         GD = !0
+       }
+       fail(DD) {
+         this.reject(DD), this.terminate()
+       }
+       terminate() {
+         pD(tD, this.worker, [])
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/184.js` (Changed code · before: `L2501-L2540` → after: `L634-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-705428707a2ef72d7178f6ef61913c9edc38167b632b4e179c5c0af6d35dd533) · [After (L634-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/184.js#L634-L639) · [Before (L2501-L2540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/184.js#L2501-L2540)

```diff
-     function zg(pp, op, gp) {
-       const Zp = op.right - op.left,
-         Tp = op.bottom - op.top;
-       return ko(pp, "cluster", (op => {
-         const zp = gp => {
-             op(gp);
-             const Zp = [...pp.querySelectorAll(`[${Cp.e}]:not(.HudPreviewGhost)`)].filter((pp => Cp.b.has(pp.getAttribute(Cp.e)))).map((pp => (0, mp.l)(pp.getBoundingClientRect()))),
-               Tp = (0, mp.N)(Zp);
-             return Tp ? {
-               w: Tp.right - Tp.left,
-               h: Tp.bottom - Tp.top
-             } : null
-           },
-           Op = pp => !pp || pp.w <= Zp && pp.h <= Tp,
-           Dp = zp(1),
-           ap = zp(ip.h);
- ... (24 more removed lines; see GitHub link above)
+     function fD() {
+       if (globalThis.Worker !== zD) throw new Error("Worker is not the one the page loaded with");
+       return new Worker(new URL(FD.p + FD.u(95), FD.b), {
+         name: "wasmZstdDecoder",
+         type: "module"
+       })
```
