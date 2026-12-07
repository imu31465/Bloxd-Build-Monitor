# Changed — Bundle Modifications Report (Part 005 / 084)

- **Updated at**: `2026-12-08T00:10 JST`
- **Part**: `5 / 84` (**307** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 004](part-004.md) · [Part 006 →](part-006.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/112.js` (tjvbl.ddc90569 → c6caxy.bad429cd · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/112.js` (428 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295)

#### 341. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L19939-L19942` → after: `L8418-L8434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8418-L8434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8418-L8434) · [Before (L19939-L19942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L19939-L19942)

```diff
-               return ""
-             }
-             const pF = Object.keys(FF).filter((cF => !0 !== FF[cF].hidden)).map((cF => {
-               var IF;
+             }))), [fL, mL, Fb]),
+             XL = "loaded" === LL.status ? LL.data : null,
+             GL = tS(XL, eb),
+             TL = CV({
+               events: XL,
+               picks: zb,
+               onPicksChange: Pb,
+               keepMissingPick: !1,
+               addLabel: Fb("Add line"),
+               canAdd: bb => CS(GL, bb),
+               pE: bb => {
+                 Kb(qS(GL, bb))
+               }
+             }),
+             kL = (0, Yb.useMemo)((() => GL.map((bb => {
+               var Lb, Qb, Yb;
+ ... (1 more added lines; see GitHub link above)
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L19944-L19950` → after: `L8436-L8441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8436-L8441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8436-L8441) · [Before (L19944-L19950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L19944-L19950)

```diff
-                 key: cF,
-                 header: (0, MF.jsx)("div", {
-                   className: "LobbyLeaderboardHeaderText",
-                   children: (0, MF.jsx)(AF.d, {
-                     text: null !== (IF = FF[cF].displayName) && void 0 !== IF ? IF : ""
-                   })
-                 })
+                 label: hS(bb, Fb),
+                 colour: BS(bb.colourIndex, QL.dropoff),
+                 curve: null === Vb ? null : (0, VL.Q)(Vb.eventCounts, Vb.maxBucketMinute),
+                 uZ: () => {
+                   Kb(uS(GL, bb))
+                 }
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L19952-L19969` → after: `L8443-L8547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8443-L8547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8443-L8547) · [Before (L19952-L19969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L19952-L19969)

```diff
-             }));
-             return (0, MF.jsx)("div", {
-               ref: bF,
-               className: "LobbyLeaderboard",
-               children: (0, MF.jsx)(RF.c, {
-                 columns: pF,
-                 rows: KF,
-                 getRowKey: FF => FF,
-                 renderRow: IF => {
-                   const KF = IF !== cF.localId;
-                   return (0, MF.jsx)(DF, {
-                     playerId: IF,
-                     playerName: cF.byId[IF].name,
-                     isOtherPlayer: KF,
-                     opensProfileCard: (0, kF.i)(KF, cF.byId[IF].name, iF),
-                     lobbyLeaderboardInfo: FF,
- ... (2 more removed lines; see GitHub link above)
+             }))), [XL, GL, Fb]);
+           return (0, pb.jsx)("div", {
+             className: "StudioMetricsTab AnimFadeIn",
+             children: (0, pb.jsxs)("div", {
+               className: "StudioMetricsTabBody",
+               children: [(0, pb.jsx)(QY, {
+                 gameAnalyticsId: Sb.gameAnalyticsId
+               }), ib && (0, pb.jsxs)(pb.Fragment, {
+                 children: [(0, pb.jsxs)(tQ, {
+                   title: Fb("Event Count"),
+                   id: NQ.eventCount,
+                   children: [(0, pb.jsx)("p", {
+                     className: "StudioMetricsSectionNote",
+                     children: Fb("Events are refreshed every few hours.")
+                   }), (0, pb.jsx)("div", {
+                     className: "StudioMetricsCharts",
+ ... (89 more added lines; see GitHub link above)
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L19971-L20001` → after: `L8549-L8561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8549-L8561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8549-L8561) · [Before (L19971-L20001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L19971-L20001)

```diff
-                 }
-               })
-             })
-           }()
-         })
-       })
-     }));
- 
-     function DF(FF) {
-       let {
-         playerId: cF,
-         playerName: IF,
-         isOtherPlayer: sF,
-         opensProfileCard: AF,
-         lobbyLeaderboardInfo: uF,
-         getPlayerValue: bF,
- ... (15 more removed lines; see GitHub link above)
+                 }), (0, pb.jsx)(tQ, {
+                   title: Fb("Heatmaps"),
+                   id: NQ.heatmaps,
+                   children: (0, pb.jsx)("div", {
+                     className: "StudioMetricsCharts",
+                     children: (0, pb.jsx)(Vf, {
+                       game: Sb,
+                       statRequest: rb,
+                       onStatRequestApplied: mb
+                     })
+                   })
+                 })]
+               })]
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L20161-L20245` → after: `L8565-L8595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8565-L8595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8565-L8595) · [Before (L20161-L20245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L20161-L20245)

```diff
-       }), IF
-     }
- 
-     function GF(FF) {
-       var cF;
-       return rF(null !== (cF = KF.b.get("lobbyManage")) && void 0 !== cF ? cF : null, FF)
-     }
-   },
-   39587: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => rF,
-       g: () => bF
-     });
-     var KF = IF(1745),
-       sF = IF(2331),
-       AF = IF(2300);
- ... (69 more removed lines; see GitHub link above)
+         var Xf = Qb(1497);
+         const Gf = [{
+             key: "goingWell",
+             heading: "Going well",
+             gentleHeading: "Going well",
+             icon: "star",
+             matches: /(?:^[\s\S]{0,3}|(?!\bnot |n't )[\s\S]{4})\b(going|doing|went|working) ?well\b|\bgood news\b|\bstrengths?\b|\bwhat.?s working\b|^wins?$/
+           }, {
+             key: "fixFirst",
+             heading: "Fix first",
+             gentleHeading: "Make it even better",
+             icon: "wrench",
+             matches: /\bfix|problem|issue|blocker|needs? work|uh.?oh|improve first|even better/
+           }, {
+             key: "tryNext",
+             heading: "Try next",
+ ... (15 more added lines; see GitHub link above)
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L20247-L20253` → after: `L8597-L8600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8597-L8600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8597-L8600) · [Before (L20247-L20253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L20247-L20253)

```diff
-         return FF
-       }
-       statusOf(FF, cF) {
-         const IF = this.statuses.get(FF);
-         return !IF || IF.until <= cF ? null : {
-           ok: IF.ok,
-           text: IF.text
+ 
+         function af(bb, Lb) {
+           const Qb = Gf.find((Lb => Lb.key === bb));
+           return Lb ? Qb.gentleHeading : Qb.heading
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L20305-L20662` → after: `L8603-L8610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8603-L8610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8603-L8610) · [Before (L20305-L20662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L20305-L20662)

```diff
-     function iF(FF, cF) {
-       const IF = FF.here.find((FF => FF.name === cF));
-       if (IF) return {
-         section: "here",
-         player: IF
-       };
-       const KF = FF.banned.find((FF => FF.name === cF));
-       if (KF) return {
-         section: "banned",
-         bannedAt: KF.at
-       };
-       const sF = FF.away.find((FF => FF.name === cF));
-       return sF ? {
-         section: "away",
-         player: sF
-       } : {
- ... (342 more removed lines; see GitHub link above)
+         function lf(bb, Lb) {
+           const Qb = bb.sections.filter((bb => "trackNext" !== bb.key)),
+             {
+               texts: Yb,
+               isChanged: Vb
+             } = Lb([bb.summary, ...Qb.map((bb => bb.markdown))]);
+           if (!Vb) return bb;
+           const [Hb, ...Sb] = Yb;
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L20664-L20685` → after: `L8612-L8619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8612-L8619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8612-L8619) · [Before (L20664-L20685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L20664-L20685)

```diff
-             ...IF,
-             index: uF,
-             isLocal: null !== cF && IF.id === cF,
-             won: sF.has(uF),
-             isMvp: FF.mvpIndex === uF,
-             isSvp: AF.has(uF),
-             colour: FF.teams && null !== IF.team && null !== (iF = (0, KF.Ab)(IF.team)) && void 0 !== iF ? iF : null
-           }
-         })),
-         iF = null !== (IF = uF.find((FF => FF.isLocal))) && void 0 !== IF ? IF : null,
-         oF = FF.teams ? function(FF) {
-           const cF = new Map;
-           for (const KF of FF) {
-             var IF;
-             const FF = null !== (IF = KF.team) && void 0 !== IF ? IF : "";
-             let sF = cF.get(FF);
- ... (6 more removed lines; see GitHub link above)
+             summary: Hb,
+             sections: bb.sections.map((bb => {
+               const Lb = Qb.indexOf(bb);
+               return -1 === Lb ? bb : {
+                 ...bb,
+                 markdown: Sb[Lb]
+               }
+             }))
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L20687-L20743` → after: `L8621-L8626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8621-L8626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8621-L8626) · [Before (L20687-L20743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L20687-L20743)

```diff
-           return [...cF.values()]
-         }(uF) : [{
-           team: "",
-           colour: null,
-           won: !1,
-           rows: uF
-         }];
-       return {
-         MG: FF,
-         result: bF(FF, iF),
-         rows: uF,
-         local: iF,
-         groups: oF,
-         winners: uF.filter((FF => FF.won)),
-         winningGroup: FF.teams ? oF.find((FF => FF.won)) : void 0,
-         advanced: QF(FF, uF)
- ... (41 more removed lines; see GitHub link above)
+         }
+         const Nf = 3;
+ 
+         function sf(bb) {
+           const Lb = bb.trimEnd(),
+             Qb = /^ {0,3}(#{1,6})(?:\s+(.*))?$/.exec(Lb);
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L20745-L20799` → after: `L8628-L8696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8628-L8696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8628-L8696) · [Before (L20745-L20799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L20745-L20799)

```diff
-           return 0 !== (null !== (IF = cF.stats[FF.key]) && void 0 !== IF ? IF : 0)
-         }))))
-       }))).filter((FF => FF.columns.length > 0))
-     }
-   },
-   6473: (FF, cF, IF) => {
-     IF.d(cF, {
-       f: () => SF,
-       c: () => JF
-     });
-     var KF = IF(83),
-       sF = IF(1710),
-       AF = IF(2249),
-       uF = IF(6482),
-       iF = IF(1490);
-     const bF = (0, KF.memo)((function(FF) {
- ... (39 more removed lines; see GitHub link above)
+           if (null !== Qb) return {
+             text: xf(null !== (Yb = Qb[2]) && void 0 !== Yb ? Yb : ""),
+             isBold: !1,
+             style: Qb[1]
+           };
+           const Vb = /^\s*(\*\*|__)(.+?)\1(?:\s*:)?$/.exec(Lb);
+           return null !== Vb && (Vb[2].trim().split(/\s+/).length <= Nf || Jf.has(gf(Vb[2]))) ? {
+             text: Vb[2],
+             isBold: !0,
+             style: "bold"
+           } : null
+         }
+ 
+         function xf(bb) {
+           let Lb = bb.length;
+           for (; Lb > 0 && "#" === bb[Lb - 1];) Lb--;
+ ... (53 more added lines; see GitHub link above)
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L20857-L20866` → after: `L8699-L8704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8699-L8704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8699-L8704) · [Before (L20857-L20866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L20857-L20866)

```diff
-         }), [JF, QF]), (0, iF.jsxs)("div", {
-           className: "QTETimedClick",
-           ref: IF,
-           style: {
-             ...null !== YF && {
-               "--scale": YF
-             },
-             ...null !== zF && {
-               "--rotation": `${zF}deg`
-             }
+           const Hb = (1 === Qb ? bb.slice(Lb, Vb) : bb.slice(Vb + 1, Lb + 1)).trim();
+           return "" === Hb || Hb.includes("\u2026") || 0 !== Yb ? null : Hb
+         }
+         const qf = {
+             bigger: "bigger = lasts longer",
+             smaller: "smaller = ends sooner"
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L20868-L21006` → after: `L8706-L8708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8706-L8708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8706-L8708) · [Before (L20868-L21006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L20868-L21006)

```diff
-           children: [(0, iF.jsxs)("div", {
-             className: "QTETimedClickCircleContainer",
-             children: [(0, iF.jsxs)("svg", {
-               className: "QTETimedClickCircularProgress",
-               viewBox: "0 0 200 200",
-               children: [(0, iF.jsx)("circle", {
-                 className: "QTETimedClickProgressTrack",
-                 cx: "100",
-                 cy: "100",
-                 r: 90,
-                 fill: "none",
-                 strokeWidth: "12"
-               }), (0, iF.jsx)("circle", {
-                 className: "QTETimedClickProgressArc",
-                 cx: "100",
-                 cy: "100",
- ... (123 more removed lines; see GitHub link above)
+           uf = {
+             bigger: "bigger = waits longer",
+             smaller: "smaller = waits less"
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L21008-L21019` → after: `L8710-L8755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8710-L8755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8710-L8755) · [Before (L21008-L21019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L21008-L21019)

```diff
-           children: [oF && (0, iF.jsx)(AF.d, {
-             text: [{
-               icon: oF
-             }],
-             className: "QTEPrecisionBarIcon"
-           }), (0, iF.jsxs)("div", {
-             className: "QTEPrecisionBarTrack",
-             children: [(0, iF.jsx)("div", {
-               className: "QTEPrecisionBarSuccessZone",
-               style: {
-                 left: `${kF}%`,
-                 width: `${QF}%`
+           yf = {
+             bigger: "bigger = happens more often",
+             smaller: "smaller = happens less often"
+           },
+           Wf = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;
+ 
+         function Df(bb) {
+           return bb.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
+         }
+ 
+         function Uf(bb) {
+           const Lb = Df(bb);
+           return /^(?:cost|price)$/.test(Lb.at(-1)) ? {
+             bigger: "bigger = costs more",
+             smaller: "smaller = costs less"
+           } : /^(?:need|needed|required)$/.test(Lb[0]) || /^(?:needed|required)$/.test(Lb.at(-1)) ? {
+ ... (30 more added lines; see GitHub link above)
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L21021-L21070` → after: `L8757-L8766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8757-L8766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8757-L8766) · [Before (L21021-L21070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L21021-L21070)

```diff
-             }), (0, iF.jsx)("div", {
-               className: "QTEPrecisionBarMarker",
-               ref: IF
-             })]
-           }), (0, iF.jsx)("div", {
-             className: "QTEPrecisionBarLabel",
-             children: (0, iF.jsx)(AF.d, {
-               text: sF
-             })
-           })]
-         })
-       })),
-       BF = (0, KF.memo)((function(FF) {
-         let {
-           initialParameters: cF
-         } = FF;
- ... (34 more removed lines; see GitHub link above)
+             }(bb, Vb, Hb, Qb !== Sb);
+           var mb;
+           return null === fb ? Qb && null !== Vb && Wf.test(Vb) ? {
+             hint: rb,
+             ...yf
+           } : {
+             hint: rb,
+             ...null !== (mb = Uf(bb)) && void 0 !== mb ? mb : {
+               bigger: null,
+               smaller: null
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L21072-L21286` → after: `L8768-L8771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8768-L8771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8768-L8771) · [Before (L21072-L21286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L21072-L21286)

```diff
-             cF.successes === QF.current && cF.misses === zF.current || (QF.current = cF.successes, zF.current = cF.misses, bF((FF => {
-               const IF = [...FF];
-               for (let KF = 0; KF < cF.TI; KF++) IF[KF] = KF < cF.successes ? "success" : "pending";
-               return IF
-             })), rF((FF => {
-               if (0 === FF.length) return FF;
-               const IF = [...FF];
-               for (let KF = 0; KF < IF.length; KF++) IF[KF] = KF < cF.misses ? "miss" : "pending";
-               return IF
-             })))
-           }));
-           return () => {
-             FF();
-             for (const FF of BF.current) clearTimeout(FF);
-             BF.current = []
-           }
- ... (199 more removed lines; see GitHub link above)
+           } : {
+             hint: `${rb}: ${fb.bigger}${fb.example}`,
+             bigger: fb.bigger,
+             smaller: fb.smaller
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L21288-L21337` → after: `L8773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8773) · [Before (L21288-L21337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L21288-L21337)

```diff
-         })]
-       })
-     }
- 
-     function kF(FF) {
-       let {
-         ownedSchematics: cF,
-         currentWorldSchematicId: IF,
-         onClose: KF
-       } = FF;
-       sF.NotificationProvider.showCustomPopup({
-         body: FF => (0, oF.jsx)(GF, {
-           ownedSchematics: cF,
-           currentWorldSchematicId: IF,
-           onClose: FF
-         }),
- ... (34 more removed lines; see GitHub link above)
+         }
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L21339-L21342` → after: `L8775-L8807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8775-L8807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8775-L8807) · [Before (L21339-L21342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L21339-L21342)

```diff
-       function dF() {
-         const FF = null !== YF && void 0 !== YF ? YF : "Rested Speed";
-         oF.gameBridge.send("wakeUp", LF ? FF : null), TF.current = null, IF(!1), RF(null), MF(1), DF(!1), CF(!1)
-       }
+         function df(bb, Lb) {
+           const Qb = uH(bb);
+           if (function(bb, Lb) {
+               const Qb = new RegExp(`^\\s*${uH(bb)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
+               return [...Lb.matchAll(/\bsetTimeout\s*\(/g)].some((bb => {
+                 const Yb = function(bb, Lb) {
+                   let Qb = 0,
+                     Yb = null,
+                     Vb = -1;
+                   for (let Hb = Lb; Hb < bb.length; Hb++) {
+                     const Lb = bb[Hb];
+                     if (null !== Yb) "\\" === Lb ? Hb++ : Lb === Yb && (Yb = null);
+                     else if ('"' === Lb || "'" === Lb || "`" === Lb) Yb = Lb;
+                     else if ("([{".includes(Lb)) Qb++;
+                     else if (")]}".includes(Lb)) {
+                       if (0 === Qb) return -1 === Vb ? null : bb.slice(Vb + 1, Hb);
+ ... (17 more added lines; see GitHub link above)
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L21344-L21370` → after: `L8809-L8866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8809-L8866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8809-L8866) · [Before (L21344-L21370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L21344-L21370)

```diff
-       function XF() {
-         return !eF && (dF(), !0)
-       }
-       return (0, sF.e)("PlayerPhysicsTypeUpdate", (FF => {
-         FF !== TF.current && (TF.current = FF, FF === uF.n.SLEEPING ? (qF.current || (xF.current = oF.gameBridge.lookup("cameraZoom", null), qF.current = !0), aF.current = !0, oF.gameBridge.send("setCameraZoom", 3), IF(!0), MF(function() {
-           for (const FF of oF.gameBridge.lookup("blocksStandingOn", null)) {
-             if (QF.b.leafBeds.includes(FF)) return console.log(`Found leaf bed: ${FF}`), 1;
-             if (QF.b.woolBeds.includes(FF)) return console.log(`Found woold bed: ${FF}`), 2;
-             if (QF.b.strongBeds.includes(FF)) return console.log(`Found strong bed ${FF}`), 3
-           }
-           return 1
-         }())) : (qF.current = !1, IF(!1), RF(null), MF(1)))
-       })), (0, AF.useEffect)((() => () => {
-         (0, bF.r)(tF)
-       }), []), (0, AF.useEffect)((() => {
-         cF ? (0, bF.s)(tF) : ((0, bF.r)(tF), aF.current && (oF.gameBridge.send("setCameraZoom", xF.current), aF.current = !1))
- ... (11 more removed lines; see GitHub link above)
+         function bm(bb, Lb) {
+           var Qb;
+           return null !== (Qb = function(bb, Lb, Qb) {
+             const Yb = `${uH(bb)}(?![\\w$])`,
+               Vb = bb => (0, tH.i)(bb, new RegExp(Yb), tH.p).length > 0;
+             for (const Hb of (0, tH.i)(Lb, new RegExp(Yb, "g"), tH.p)) {
+               const Yb = Lb.slice(0, Hb.index),
+                 Sb = Lb.slice(Hb.index + bb.length),
+                 rb = (0, tH.i)(Yb, jf, (0, tH.m)("<>=!"))[0];
+               if (void 0 !== rb && Ef.test(Sb)) {
+                 const Hb = rb[1],
+                   fb = Cf(Lb, Yb.length - rb[0].length - 1, -1);
+                 if (null !== fb && !Vb(fb)) {
+                   const Lb = Hb.startsWith(">") && tf(bb) && hf.test(fb);
+                   return Rf(bb, `${fb} ${Hb} ${bb}`, Hb.startsWith("<"), Lb, fb, Qb, Zf.test(Sb))
+                 }
+ ... (42 more added lines; see GitHub link above)
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L21372-L21729` → after: `L8868-L8871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8868-L8871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8868-L8871) · [Before (L21372-L21729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L21372-L21729)

```diff
-           children: (0, VF.jsxs)("div", {
-             className: "SleepingOverlayBody",
-             children: [(0, VF.jsx)("div", {
-               className: "SleepingOverlayPerkList",
-               children: iF.i.map((cF => (0, VF.jsxs)(pF, {
-                 restedEffect: cF,
-                 Kb: YF,
-                 setChosenRestedEffect: RF,
-                 children: [(0, VF.jsxs)("div", {
-                   className: "SleepingOverlayPerkTitle",
-                   children: [(0, VF.jsx)(rF.d, {
-                     text: [{
-                       icon: cF
-                     }]
-                   }), iF.f[cF].shortName]
-                 }), (0, VF.jsx)("div", {
- ... (342 more removed lines; see GitHub link above)
+           fm = new Set(["giveItem", "applyEffect"]);
+ 
+         function mm(bb) {
+           return bb.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L21731-L21958` → after: `L8873-L8875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8873-L8875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8873-L8875) · [Before (L21731-L21958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L21731-L21958)

```diff
-       }
-     }
- 
-     function VF(FF, cF) {
-       return FF.filter((FF => null !== FF)).slice(0, cF.length).map(((FF, IF) => {
-         const sF = cF[IF];
-         return (0, kF.jsx)(KF.Fragment, {
-           children: FF.render(sF)
-         }, `${FF.id}:${sF}`)
-       }))
-     }
-   },
-   6609: (FF, cF, IF) => {
-     IF.d(cF, {
-       c: () => iF
-     });
- ... (212 more removed lines; see GitHub link above)
+ 
+         function Am(bb, Lb) {
+           const Qb = [];
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L21960-L21966` → after: `L8877-L8887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8877-L8887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8877-L8887) · [Before (L21960-L21966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L21960-L21966)

```diff
-             sF = null;
-           const AF = () => {
-             const cF = FF.getBoundingClientRect();
-             sF && cF.left === sF.left && cF.top === sF.top && cF.width === sF.width && cF.height === sF.height || (sF = cF, KF(cF)), IF = requestAnimationFrame(AF)
-           };
-           return AF(), () => {
-             cancelAnimationFrame(IF)
+             Vb = null,
+             Hb = Lb;
+           for (let Sb = Lb; Sb < bb.length; Sb++) {
+             const Lb = bb[Sb];
+             if (null !== Vb) "\\" === Lb ? Sb++ : Lb === Vb && (Vb = null);
+             else if ('"' === Lb || "'" === Lb || "`" === Lb) Vb = Lb;
+             else if ("([{".includes(Lb)) Yb++;
+             else if (")]}".includes(Lb)) {
+               if (0 === Yb) return Qb.push(bb.slice(Hb, Sb).trim()), Qb;
+               Yb--
+             } else "," === Lb && 0 === Yb && (Qb.push(bb.slice(Hb, Sb).trim()), Hb = Sb + 1)
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L21968-L22095` → after: `L8889-L8890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8889-L8890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8889-L8890) · [Before (L21968-L22095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L21968-L22095)

```diff
-         }), [FF, cF]), IF
-       }(cF, rF);
-       (0, AF.useEffect)((() => {
-         null === SF || void 0 === SF || SF()
-       }), [VF, SF]), (0, AF.useEffect)((() => {
-         if (rF || !cF || !SF) return;
-         const FF = new ResizeObserver((() => {
-           SF()
-         }));
-         return FF.observe(cF), cF.parentElement && FF.observe(cF.parentElement), () => {
-           FF.disconnect()
-         }
-       }), [cF, rF, SF]), (0, AF.useEffect)((() => {
-         rF && (null === cF || void 0 === cF || cF.scrollIntoView({
-           block: "nearest",
-           inline: "nearest"
- ... (112 more removed lines; see GitHub link above)
+           return null
+         }
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22097-L22127` → after: `L8892-L8896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8892-L8896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8892-L8896) · [Before (L22097-L22127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L22097-L22127)

```diff
-     function oF(FF) {
-       return AF.add(FF), () => {
-         AF.delete(FF)
-       }
-     }
-   },
-   39732: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => AF
-     });
-     var KF = IF(2361),
-       sF = IF(1710);
- 
-     function AF(FF) {
-       (0, KF.c)("shotDamageToShow", FF), (0, sF.e)("yourAttackHit", FF), (0, sF.e)("localGunHitmarker", FF), (0, sF.e)("damagedByOtherPlayer", FF)
-     }
- ... (15 more removed lines; see GitHub link above)
+         function Fm(bb, Lb) {
+           var Qb, Yb, Vb, Hb;
+           const Sb = null !== (Qb = null !== (Yb = null === (Vb = /^\[\s*(.*?)\s*\]$/.exec(null !== bb && void 0 !== bb ? bb : "")) || void 0 === Vb ? void 0 : Vb[1]) && void 0 !== Yb ? Yb : bb) && void 0 !== Qb ? Qb : "",
+             rb = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(Sb);
+           return null !== rb ? rb[2] : null !== (Hb = Lb.get(Sb)) && void 0 !== Hb ? Hb : null
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22137-L22148` → after: `L8899-L8901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8899-L8901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8899-L8901) · [Before (L22137-L22148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L22137-L22148)

```diff
-     function uF(FF) {
-       let {
-         pressesOnPointerDown: cF = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const IF = (0, KF.useRef)(FF);
-       IF.current = FF;
-       const AF = (0, KF.useRef)({
-         ids: new Set,
-         element: null,
-         pressesOnPointerDown: cF,
-         release: () => {
-           IF.current()
+         function wm(bb) {
+           const Lb = /\bapi\.\w+\s*\(/.exec(bb);
+           return null === Lb ? null : Am(bb, Lb.index + Lb[0].length)
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22150-L22477` → after: `L8903-L8944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8903-L8944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8903-L8944) · [Before (L22150-L22477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L22150-L22477)

```diff
-       });
-       (0, KF.useEffect)((() => {
-         const FF = AF.current;
-         return () => {
-           sF.delete(FF), FF.ids.clear()
-         }
-       }), []);
-       const uF = FF => {
-         const cF = AF.current;
-         for (const IF of Array.from(FF.changedTouches)) cF.ids.delete(IF.identifier);
-         0 === cF.ids.size && sF.delete(cF)
-       };
-       return {
-         onTouchStart: FF => {
-           const cF = AF.current;
-           cF.element = FF.currentTarget;
- ... (312 more removed lines; see GitHub link above)
+ 
+         function Xm(bb, Lb, Qb, Yb) {
+           var Vb, Hb;
+           const Sb = null === (Vb = wm(Lb)) || void 0 === Vb ? void 0 : Vb[0];
+           if (void 0 === bb || void 0 === Sb) return !1;
+           if (bb.replace(/\s+/g, "") === Sb.replace(/\s+/g, "")) return !0;
+           const rb = null === (Hb = Yb.callbacks.find((bb => {
+               let {
+                 name: Lb
+               } = bb;
+               return Lb === Qb
+             }))) || void 0 === Hb ? void 0 : Hb.params,
+             fb = (null !== rb && void 0 !== rb ? rb : []).filter((bb => null !== bb && /player|id$|^p$/i.test(bb)));
+           return void 0 !== rb && 1 === fb.length
+         }
+ 
+ ... (26 more added lines; see GitHub link above)
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22479-L22523` → after: `L8946-L8970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8946-L8970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8946-L8970) · [Before (L22479-L22523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L22479-L22523)

```diff
-                   null === (cF = pF.current) || void 0 === cF || cF.focus(), AF.j.showMessage({
-                     translationKey: "partyBar:copyFailed"
-                   })
-                 }
-               }
-             })
-           },
-           children: [(0, YF.jsx)(QF.b, {
-             name: tF ? "check" : MF ? "up-from-bracket" : "copy"
-           }), " ", BF(tF ? "general:copied" : MF ? "worldSocial:share" : "general:copy")]
-         }), zF && (0, YF.jsxs)(kF.e, {
-           className: "WorldSocialCopy",
-           onClick: rF.openDiscordInvite,
-           children: [(0, YF.jsx)(QF.b, {
-             name: "user-plus"
-           }), " ", BF("general:invite")]
- ... (29 more removed lines; see GitHub link above)
+                   const Vb = void 0 === Qb.line || null === (Yb = /\bapi\.(\w+)/.exec(Qb.line)) || void 0 === Yb ? void 0 : Yb[1];
+                   return Vm(Qb.where) === Sb && !Qb.text.includes("\u2026") && mm(Qb.text) === mm(bb) && (void 0 === Vb || Vb === Lb)
+                 }));
+               var Ab;
+               if (void 0 !== Yb) return {
+                 where: Yb.where,
+                 line: null !== (Ab = Yb.line) && void 0 !== Ab ? Ab : null,
+                 text: Yb.text
+               };
+               continue
+             }
+             if (!fm.has(Lb)) continue;
+             const Xb = Vb.flatMap((bb => {
+                 const Lb = Fm(bb, rb);
+                 return null === Lb ? [] : [Lb]
+               })),
+ ... (9 more added lines; see GitHub link above)
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22525-L22668` → after: `L8972-L8976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8972-L8976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8972-L8976) · [Before (L22525-L22668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L22525-L22668)

```diff
-       }
-     }
- 
-     function kF(FF) {
-       let {
-         player: cF,
-         isFriend: IF = !1,
-         status: KF,
-         showLocation: bF = void 0 === KF,
-         mG: GF,
-         onSendFriendRequest: kF,
-         actions: QF,
-         zIndex: YF
-       } = FF;
-       const {
-         t: zF
- ... (128 more removed lines; see GitHub link above)
+         const Tm = /^\s*api\.\w+\s*\(/,
+           km = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
+ 
+         function im(bb) {
+           const Lb = Tm.exec(bb);
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22670-L22764` → after: `L8978-L8979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8978-L8979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8978-L8979) · [Before (L22670-L22764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L22670-L22764)

```diff
-           tF(IF(iF)), YF.current > 0 && (zF.current = !0), YF.current++;
-           const bF = await sF.e.setSocialSettings(FF, cF);
-           YF.current--;
-           const oF = !("error" in bF);
-           if (!BF.current) return oF;
-           if (null === uF || void 0 === uF || uF(bF), KF);
-           else if ("error" in bF) AF.j.showMessage({
-             translationKey: bF.error
-           });
-           else
-             for (const FF of bF.notFound) AF.j.showMessage({
-               translationKey: "worldSocial:notFound",
-               params: {
-                 playerName: FF
-               }
-             });
- ... (79 more removed lines; see GitHub link above)
+           const Qb = am(bb, Lb[0].length);
+           return null !== Qb && /^\s*;?\s*(?:\/\/.*)?$/.test(bb.slice(Qb + 1))
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22766-L23117` → after: `L8981-L8993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8981-L8993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8981-L8993) · [Before (L22766-L23117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L22766-L23117)

```diff
-       }
-       return {
-         ...FF,
-         whitelist: FF.whitelist.filter((FF => !KF(cF, FF)))
-       }
-     }
- 
-     function oF(FF, cF) {
-       const IF = [];
-       for (let KF = 0; KF < FF.length; KF += cF) IF.push(FF.slice(KF, KF + cF));
-       return IF
-     }
-     IF.d(cF, {
-       d: () => iF,
-       f: () => AF,
-       h: () => sF,
- ... (336 more removed lines; see GitHub link above)
+ 
+         function am(bb, Lb) {
+           let Qb = 0,
+             Yb = null;
+           for (let Vb = Lb; Vb < bb.length; Vb++) {
+             const Lb = bb[Vb];
+             if (null !== Yb) "\\" === Lb ? Vb++ : Lb === Yb && (Yb = null);
+             else if ('"' === Lb || "'" === Lb || "`" === Lb) Yb = Lb;
+             else if ("([{".includes(Lb)) Qb++;
+             else if (")]}".includes(Lb)) {
+               if (0 === Qb) return Vb;
+               Qb--
+             }
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L23119` → after: `L8995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8995) · [Before (L23119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L23119)

```diff
-           xF += KF * YF + (zF.test(JF.text) ? uF : SF.test(JF.text) ? AF : 0)
+           return null
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L23121-L23398` → after: `L8997-L9000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8997-L9000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L8997-L9000) · [Before (L23121-L23398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L23121-L23398)

```diff
-       }
-       return {
-         pieces: VF.map((FF => "space" === FF.kind ? FF : "icon" === FF.kind ? {
-           kind: "icon",
-           icon: FF.text,
-           delayMs: FF.delayMs
-         } : {
-           kind: "word",
-           text: FF.text,
-           delayMs: FF.delayMs
-         })),
-         blips: CF
-       }
-     }
-     var CF = IF(1393),
-       xF = IF(1442),
- ... (262 more removed lines; see GitHub link above)
+ 
+         function lm(bb) {
+           const Lb = bb.replace(/\/\/.*$/, "").trim();
+           return km.test(Lb) && !/[{;]$/.test(Lb)
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L23400-L23415` → after: `L9002-L9008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9002-L9008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9002-L9008) · [Before (L23400-L23415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L23400-L23415)

```diff
-         return cF
-       },
-       AF = FF => FF.length >= 2,
-       uF = FF => "specialAction" !== FF.kind,
-       iF = (FF, cF) => {
-         if (null === FF || null === cF) return FF === cF;
-         if (FF.kind !== cF.kind) return !1;
-         switch (FF.kind) {
-           case "reload":
-             return !0;
-           case "specialAction":
-             return FF.action === cF.action;
-           case "customButton":
-             return FF.id === cF.id && FF.icon === cF.icon;
-           case "touchButton":
-             return FF.label === cF.label
+ 
+         function Nm(bb, Lb, Qb) {
+           var Yb, Vb;
+           if (!fm.has(null !== (Yb = Em(bb)) && void 0 !== Yb ? Yb : "") || null === Lb.line) return !0;
+           const Hb = wm(bb),
+             Sb = tm(null !== (Vb = null === Qb || void 0 === Qb ? void 0 : Qb.constants) && void 0 !== Vb ? Vb : []);
+           return null !== Hb && sm(Hb, Lb.line, Sb)
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L23417-L23592` → after: `L9010-L9028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9010-L9028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9010-L9028) · [Before (L23417-L23592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L23417-L23592)

```diff
-       }
-   },
-   10720: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => rF,
-       h: () => QF,
-       j: () => GF,
-       n: () => YF
-     });
-     var KF = IF(83),
-       sF = IF(34),
-       AF = IF(1710),
-       uF = IF(10728),
-       iF = IF(10739);
-     let bF = null;
-     const oF = () => bF,
- ... (160 more removed lines; see GitHub link above)
+ 
+         function sm(bb, Lb, Qb) {
+           var Yb, Vb;
+           let Hb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+           const Sb = wm(Lb);
+           if (null === Sb) return !1;
+           const rb = null !== (Yb = xm[null !== (Vb = Em(Lb)) && void 0 !== Vb ? Vb : ""]) && void 0 !== Yb ? Yb : [],
+             fb = bb => {
+               var Lb;
+               return null !== (Lb = Fm(bb, Qb)) && void 0 !== Lb ? Lb : bb.replace(/\s+/g, "").replace(/'/g, '"')
+             };
+           for (let Fb = 1; Fb < Math.max(bb.length, Sb.length); Fb++) {
+             var mb, Ab;
+             const Lb = null !== (mb = bb[Fb]) && void 0 !== mb ? mb : rb[Fb],
+               Yb = null !== (Ab = Sb[Fb]) && void 0 !== Ab ? Ab : rb[Fb];
+             if (void 0 === Lb || void 0 === Yb) return !1;
+ ... (3 more added lines; see GitHub link above)
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L23594-L23694` → after: `L9030-L9042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9030-L9042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9030-L9042) · [Before (L23594-L23694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L23594-L23694)

```diff
-       }
-   },
-   10810: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => sF,
-       f: () => uF,
-       g: () => AF,
-       k: () => KF,
-       n: () => iF,
-       o: () => oF,
-       r: () => rF
-     });
-     const KF = "controllerActionWheelOpen",
-       sF = "controllerActionWheelAim",
-       AF = "controllerActionWheelCommit",
-       uF = "controllerActionWheelClose",
- ... (85 more removed lines; see GitHub link above)
+         const xm = {
+             giveItem: [void 0, void 0, "1"]
+           },
+           zm = {
+             giveItem: 1,
+             applyEffect: 1
+           },
+           Pm = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
+           gm = /`([^`\n]+)`/g,
+           Jm = 1e3;
+         const em = 4,
+           Km = 2,
+           pm = 50;
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L23696-L23698` → after: `L9044-L9048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9044-L9048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9044-L9048) · [Before (L23696-L23698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L23696-L23698)

```diff
-     function kF() {
-       return (0, sF.f)() ? null : GF
-     }
+         function Mm(bb) {
+           var Lb;
+           return bb.length <= 1 ? null !== (Lb = bb[0]) && void 0 !== Lb ? Lb : "" : `${bb.slice(0,-1).join(", ")} and ${bb[bb.length-1]}`
+         }
+         const om = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L23700-L23831` → after: `L9050-L9051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9050-L9051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9050-L9051) · [Before (L23700-L23831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L23700-L23831)

```diff
-     function QF(FF) {
-       return GF = FF, KF.k.YG(rF), () => {
-         GF === FF && (GF = null, KF.k.YG(rF))
-       }
-     }
-   },
-   39950: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => uI,
-       g: () => AI
-     });
-     var KF = IF(3339),
-       sF = IF(741),
-       AF = IF(2782),
-       uF = IF(2820),
-       iF = IF.n(uF);
- ... (116 more removed lines; see GitHub link above)
+         function jm(bb) {
+           return new Set(bb.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((bb => "" === bb || om.has(bb) ? [] : /^(?:minutes?|mins?)$/.test(bb) ? ["min"] : /^(?:seconds?|secs?)$/.test(bb) ? ["sec"] : [bb.length > 3 &&  … [truncated]
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L23839-L23863` → after: `L9054-L9058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9054-L9058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9054-L9058) · [Before (L23839-L23863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L23839-L23863)

```diff
-     function UF(FF, cF) {
-       return {
-         type: "record",
-         name: FF,
-         fields: [{
-           name: "x",
-           type: cF
-         }]
-       }
-     }
-     const hF = {
-         type: "array",
-         items: {
-           type: "record",
-           name: "OtherEntityDeltaEntry",
-           fields: [{
- ... (9 more removed lines; see GitHub link above)
+         function Im(bb, Lb) {
+           let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+           const Yb = jm(bb),
+             Vb = jm(Lb);
+           return Yb.size >= 2 && Yb.size >= Qb * Vb.size && [...Yb].every((bb => Vb.has(bb)))
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L23865-L23951` → after: `L9060-L9063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9060-L9063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9060-L9063) · [Before (L23865-L23951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L23865-L23951)

```diff
-       },
-       mF = {
-         type: "array",
-         items: {
-           type: "record",
-           name: "EntityDeltaEntry",
-           fields: [{
-             name: "i",
-             type: "int"
-           }, {
-             name: "v",
-             type: ["null", UF(oF, "boolean"), UF(rF, "double"), UF(GF, "string"), UF(kF, yF), UF(QF, HF), UF(YF, hF), UF(zF, {
-               type: "map",
-               values: "string"
-             })]
-           }]
- ... (71 more removed lines; see GitHub link above)
+ 
+         function Em(bb) {
+           var Lb, Qb;
+           return void 0 === bb ? null : null !== (Lb = null === (Qb = /\bapi\.(\w+)/.exec(bb)) || void 0 === Qb ? void 0 : Qb[1]) && void 0 !== Lb ? Lb : null
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L23953-L23965` → after: `L9065-L9080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9065-L9080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9065-L9080) · [Before (L23953-L23965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L23953-L23965)

```diff
-       },
-       EF = {
-         type: "array",
-         items: {
-           type: "record",
-           name: "EnvironmentDeltaEntry",
-           fields: [{
-             name: "i",
-             type: "int"
-           }, {
-             name: "v",
-             type: ["null", UF(CF, "string"), UF(xF, "double"), UF(aF, yF), UF(qF, "boolean")]
-           }]
+         const Om = .7,
+           Bm = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
+           hm = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
+ 
+         function tm(bb) {
+           return new Map(bb.flatMap((bb => {
+             var Lb;
+             let {
+               name: Qb,
+               value: Yb
+             } = bb;
+             const Vb = null === (Lb = /^(["'`])(.*)\1$/.exec(Yb)) || void 0 === Lb ? void 0 : Lb[2];
+             return void 0 === Vb ? [] : [
+               [Qb, Vb]
+             ]
+           })))
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L23967-L24365` → after: `L9082-L9084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9082-L9084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9082-L9084) · [Before (L23967-L24365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L23967-L24365)

```diff
-       },
-       gF = [{
-         name: "IJ",
-         type: "record",
-         fields: [{
-           name: "pos",
-           type: lF
-         }, {
-           name: "fromBlockId",
-           type: "int"
-         }, {
-           name: "toBlockId",
-           type: "int"
-         }, {
-           name: "fromBlockData",
-           type: ["null", "string"],
- ... (383 more removed lines; see GitHub link above)
+         const Cm = [{
+             call: 'api.sendMessage(playerId, "Text", { color: "gold" })',
+             does: "chat to one player"
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24367-L24368` → after: `L9086-L9087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9086-L9087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9086-L9087) · [Before (L24367-L24368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24367-L24368)

```diff
-             name: "KJ",
-             type: "int"
+             call: 'api.broadcastMessage("Text", { color: "gold" })',
+             does: "chat to all"
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24370-L24371` → after: `L9089-L9090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9089-L9090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9089-L9090) · [Before (L24370-L24371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24370-L24371)

```diff
-             name: "keyframeIntervalTicks",
-             type: "int"
+             call: 'api.sendFlyingMiddleMessage(playerId, ["Text"], 100)',
+             does: "big text on screen"
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24373-L24374` → after: `L9092-L9093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9092-L9093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9092-L9093) · [Before (L24373-L24374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24373-L24374)

```diff
-             name: "gameNameWithVariation",
-             type: "string"
+             call: 'api.giveItem(playerId, "Item Name", 1)',
+             does: "an item my code or data names, by its Bloxd name"
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24376-L24377` → after: `L9095-L9096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9095-L9096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9095-L9096) · [Before (L24376-L24377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24376-L24377)

```diff
-             name: "lobbyName",
-             type: "string"
+             call: "api.setPosition(playerId, x, y, z)",
+             does: "teleport"
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24379-L24380` → after: `L9098-L9099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9098-L9099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9098-L9099) · [Before (L24379-L24380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24379-L24380)

```diff
-             name: "gameName",
-             type: "string"
+             call: 'api.applyEffect(playerId, "Speed", 10000, { inbuiltLevel: 1 })',
+             does: '10 s of "Speed", "Jump Boost" or "Health Regen"'
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24382-L24384` → after: `L9101-L9102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9101-L9102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9101-L9102) · [Before (L24382-L24384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24382-L24384)

```diff
-             name: "variation",
-             type: ["null", "string"],
-             default: null
+             call: "api.setHealth(playerId, 100)",
+             does: "health"
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24386-L24387` → after: `L9104-L9105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9104-L9105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9104-L9105) · [Before (L24386-L24387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24386-L24387)

```diff
-             name: "lobbyType",
-             type: "int"
+             call: 'api.setClientOption(playerId, "speedMultiplier", 1.5)',
+             does: "walk speed"
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24389-L24412` → after: `L9107-L9122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9107-L9122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9107-L9122) · [Before (L24389-L24412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24389-L24412)

```diff
-             name: "localPlayerEntityId",
-             type: "string"
-           }, {
-             name: "serverPlayerEntityId",
-             type: "string"
-           }]
-         }
-       }, {
-         name: "initialChunks",
-         type: {
-           type: "array",
-           items: {
-             type: "record",
-             name: "InitialChunk",
-             fields: [{
-               name: "chunkPos",
- ... (8 more removed lines; see GitHub link above)
+             call: "api.getPlayerIds()",
+             does: "all players, for tick"
+           }],
+           qm = new Set(Cm.map((bb => {
+             let {
+               call: Lb
+             } = bb;
+             return /^api\.(\w+)/.exec(Lb)[1]
+           }))),
+           um = "Game API calls";
+ 
+         function cm(bb) {
+           const Lb = bb.lastIndexOf(".");
+           return -1 === Lb ? null : {
+             object: bb.slice(0, Lb),
+             key: bb.slice(Lb + 1)
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24415-L24422` → after: `L9125-L9134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9125-L9134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9125-L9134) · [Before (L24415-L24422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24415-L24422)

```diff
-       }, {
-         name: "ticks",
-         type: {
-           type: "array",
-           items: {
-             type: "record",
-             name: "RecordingTick",
-             fields: Fc()
+ 
+         function ym(bb) {
+           const Lb = new Map;
+           for (const {
+               name: Hb
+             }
+             of bb) {
+             var Qb, Yb, Vb;
+             const bb = null !== (Qb = null === (Yb = cm(Hb)) || void 0 === Yb ? void 0 : Yb.key) && void 0 !== Qb ? Qb : Hb;
+             Lb.set(bb, (null !== (Vb = Lb.get(bb)) && void 0 !== Vb ? Vb : 0) + 1)
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24425-L24453` → after: `L9138-L9142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9138-L9142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9138-L9142) · [Before (L24425-L24453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24425-L24453)

```diff
-       }, cc], iF().Type.forSchema({
-         type: "record",
-         name: "RecordingState",
-         fields: cF
-       }, {
-         DG: Object.create(null)
-       })), Ic;
-       var cF
-     }
-     var sc = IF(4507);
-     let Ac, uc, ic, bc;
-     const oc = 12;
-     var rc, Gc;
-     const kc = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", !1, 91, 8191, 88, 13, 14, 3, 4, null, 16, 127, 128, !0, 129, 130, 15, 2, 10, 5, 11, 9];
- 
-     function Qc(FF) {
- ... (13 more removed lines; see GitHub link above)
+ 
+         function Wm(bb, Lb) {
+           var Qb;
+           const Yb = null === (Qb = cm(bb)) || void 0 === Qb ? void 0 : Qb.key;
+           return void 0 !== Yb && 1 === Lb.get(Yb) ? Yb : null
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24455-L24496` → after: `L9144-L9147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9144-L9147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9144-L9147) · [Before (L24455-L24496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24455-L24496)

```diff
-         return uF > -kc[1] && KF.push((sF | uF << AF) & kc[3]), Yc(KF)
-       }(Gc[FF]) : rc[FF]
-     }
- 
-     function Yc(FF) {
-       return typeof rI !== kc[5] && rI ? (new rI).decode(new GI(FF)) : typeof kI !== kc[5] && kI ? kI.from(FF).toString("utf-8") : zI(FF)
-     }
- 
-     function zc() {}
- 
-     function Bc() {
-       Bc = function() {}
-     }
-     var Jc, Sc;
-     Bc(rc = {}, Gc = ["$=0Pk/3e`>q:OGx_)XG1irI9>;OHc3>Wo!&y{b{IRf", "vggPM1p]kl0OMJ:z.[eFIQco>tzCBJf^XYLNi69y|D/djLa", "{n~8H/_&N", "EVg}2J0Ls&jj<BboyhOw~8iZ}?V]e", "~_7Ne+jR", "Yn$gC+ScEGu[yvF", "YneFp4<i~piVfhSwg&9.lzCip&v:Fhh0Ie", "+n]1E1[GC2WOSBZhQcZ_s.VO|=gk~=Yce8]yo;kyS;Q2] … [truncated]
-       var FF, cF, IF, KF = [function() {
- ... (26 more removed lines; see GitHub link above)
+ 
+         function Dm(bb) {
+           const Lb = bb.trim();
+           return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(Lb) ? Number(Lb.replace(/_/g, "")) : null
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24498-L24508` → after: `L9149-L9159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9149-L9159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9149-L9159) · [Before (L24498-L24508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24498-L24508)

```diff
-     }()), Qc(103) in zc && function() {
-       var FF, cF, IF, KF = function(cF) {
-         var IF = [];
-         return (cF === kc[1] || cF >= kc[19]) && FF(IF, [], cF, kc[0]), IF
-       };
-       Bc(FF = function(KF, sF, AF, uF) {
-         var iF;
-         for (iF = uF; iF < AF; iF++) {
-           var bF;
-           if (sF.length !== iF) return;
-           for (bF = kc[0]; bF < AF; bF++) IF(sF, [iF, bF]) && (Bc(sF.push([iF, bF]), FF(KF, sF, AF, iF + kc[1])), sF.length === AF && KF.push(cF(sF)), sF.pop())
+ 
+         function Um(bb) {
+           const {
+             name: Lb,
+             value: Qb,
+             declaredWith: Yb,
+             isOwnLine: Vb
+           } = bb;
+           if (void 0 === Yb || !0 !== Vb || Qb.includes("\u2026") || /^["'`]/.test(Qb)) return null;
+           const Hb = cm(Lb);
+           return null === Hb ? `${Yb} ${Lb} = ${Qb}` : `${Hb.key}: ${Qb},`
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24510-L24575` → after: `L9161-L9175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9161-L9175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9161-L9175) · [Before (L24510-L24575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24510-L24575)

```diff
-       }, cF = function(FF) {
-         var cF, IF, KF = [];
-         for (cF = FF.length, IF = kc[0]; IF < cF; IF++) {
-           var sF;
-           for (KF[IF] = "", sF = kc[0]; sF < cF; sF++) KF[IF] += FF[IF][kc[1]] === sF ? "Q" : "."
-         }
-         return KF
-       }, IF = function(FF, cF) {
-         var IF, KF = FF.length;
-         for (IF = kc[0]; IF < KF; IF++) {
-           if (FF[IF][kc[0]] === cF[kc[0]] || FF[IF][kc[1]] === cF[kc[1]]) return kc[12];
-           if (Math.abs((FF[IF][kc[0]] - cF[kc[0]]) / (FF[IF][kc[1]] - cF[kc[1]])) === kc[1]) return kc[12]
-         }
-         return kc[24]
-       }, console.log(KF))
-     }(), (() => {
- ... (50 more removed lines; see GitHub link above)
+ 
+         function Zm(bb) {
+           const Lb = Um(bb);
+           if (null === Lb) return null;
+           const Qb = cm(bb.name);
+           return `current line \`${Lb}\`${null===Qb?"":` inside \`${Qb.object}\``}`
+         }
+         const nm = /^(?:(const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-+\d.\s*/()_]*\d[-+\d.\s*/()_]*?)\s*[;,]?\s*(?:\/\/.*)?$/,
+           Rm = 200;
+ 
+         function dm(bb) {
+           const Lb = bb.length > Rm ? null : nm.exec(bb.trim());
+           return null === Lb ? null : {
+             path: Lb[2],
+             value: Lb[3].trim()
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24577-L24593` → after: `L9177-L9188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9177-L9188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9177-L9188) · [Before (L24577-L24593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24577-L24593)

```diff
-           cF(108) in zc && function() {
-             function FF(FF) {
-               var cF, IF, KF, sF, AF, uF, iF, bF = '|LUmtXABENSpZVOjiaH$TI(:qKuGsl;9Y?#h]M~".=y4Dgc7>{*8nf+o2!dzCv}^6)W/&@e3,15PFxJ%b`R<r_wQ[k0';
-               for (Bc(cF = "" + (FF || ""), IF = cF.length, KF = [], sF = kc[0], AF = kc[0], uF = -kc[1]), iF = kc[0]; iF < IF; iF++) {
-                 var oF = bF.indexOf(cF[iF]);
-                 if (oF !== -kc[1])
-                   if (uF < kc[0]) uF = oF;
-                   else {
-                     Bc(uF += oF * kc[13], sF |= uF << AF, AF += (uF & kc[14]) > kc[15] ? kc[16] : kc[17]);
-                     do {
-                       Bc(KF.push(sF & kc[3]), sF >>= kc[2], AF -= kc[2])
-                     } while (AF > kc[9]);
-                     uF = -kc[1]
-                   }
-               }
-               return uF > -kc[1] && KF.push((sF | uF << AF) & kc[3]), Yc(KF)
- ... (1 more removed lines; see GitHub link above)
+         }
+         const bA = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
+           LA = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
+           QA = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
+           YA = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
+           VA = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;
+ 
+         function HA(bb, Lb) {
+           return bb === Lb || Lb.startsWith(`${bb}.`)
+         }
+         const SA = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
+           rA = /[\u0000-\u001f\u007f-\u009f]/g;
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24595-L24630` → after: `L9190-L9205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9190-L9205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9190-L9205) · [Before (L24595-L24630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24595-L24630)

```diff
-             function IF(cF) {
-               return typeof rc[cF] === kc[5] ? rc[cF] = FF(Gc[cF]) : rc[cF]
-             }
-             const KF = require("path"),
-               {
-                 version: sF
-               } = require("../../package"),
-               {
-                 version: AF
-               } = require("@redacted/enterprise-plugin/package"),
-               {
-                 version: uF
-               } = require("@redacted/components/package"),
-               {
-                 sdkVersion: iF
-               } = require("@redacted/enterprise-plugin");
- ... (20 more removed lines; see GitHub link above)
+         function fA(bb, Lb) {
+           const Qb = bb.replace(SA, "").replace(rA, " ").replace(/\s+/g, " ").trim();
+           return Qb.length > Lb ? `${mA(Qb,Lb-1).trimEnd()}\u2026` : Qb
+         }
+ 
+         function mA(bb, Lb) {
+           const Qb = bb.charCodeAt(Lb - 1);
+           return bb.slice(0, Qb >= 55296 && Qb <= 56319 ? Lb - 1 : Lb)
+         }
+ 
+         function AA(bb, Lb) {
+           return bb.length <= Lb ? bb : `${mA(bb,Math.max(0,Lb-1))}\u2026`
+         }
+         const FA = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
+           wA = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
+           XA = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24691-L24730` → after: `L9208-L9214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9208-L9214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9208-L9214) · [Before (L24691-L24730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24691-L24730)

```diff
-           return typeof rc[FF] === kc[5] ? rc[FF] = function(FF) {
-             var cF, IF, KF, sF, AF, uF, iF;
-             for (Bc(cF = "" + (FF || ""), IF = cF.length, KF = [], sF = kc[0], AF = kc[0], uF = -kc[1]), iF = kc[0]; iF < IF; iF++) {
-               var bF = '<glNAoJDROiampBz]LFS;y(q0E"4f2xbe/hkw7#Q3TH5~+.YV>K1}C{=jc^I!@*`dv&MPnXr|Zu$%6U9)?_8W,:sGt['.indexOf(cF[iF]);
-               if (bF !== -kc[1])
-                 if (uF < kc[0]) uF = bF;
-                 else {
-                   Bc(uF += bF * kc[13], sF |= uF << AF, AF += (uF & kc[14]) > kc[15] ? kc[16] : kc[17]);
-                   do {
-                     Bc(KF.push(sF & kc[3]), sF >>= kc[2], AF -= kc[2])
-                   } while (AF > kc[9]);
-                   uF = -kc[1]
-                 }
-             }
-             return uF > -kc[1] && KF.push((sF | uF << AF) & kc[3]), Yc(KF)
-           }(Gc[FF]) : rc[FF]
- ... (24 more removed lines; see GitHub link above)
+           var Lb, Qb, Yb, Vb;
+           const Hb = fA(bb, 1 / 0);
+           if ("" === Hb) return "empty";
+           const Sb = null !== (Lb = null === (Qb = Hb.match(FA)) || void 0 === Qb ? void 0 : Qb.length) && void 0 !== Lb ? Lb : 0,
+             rb = null !== (Yb = null === (Vb = Hb.match(XA)) || void 0 === Vb ? void 0 : Vb.length) && void 0 !== Yb ? Yb : 0;
+           return Sb > 0 && (wA.test(Hb) ? Sb >= rb : Sb >= 2 && Sb > rb) ? "updateNotes" : "description"
+         }
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24732-L24763` → after: `L9216-L9217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9216-L9217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9216-L9217) · [Before (L24732-L24763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24732-L24763)

```diff
-           function BF(FF) {
-             return typeof rc[FF] === kc[5] ? rc[FF] = zF(Gc[FF]) : rc[FF]
-           }
-           Bc(rF[kc[10]] = YF, GF[BF(133)](rF));
-           for (let SF = kc[0]; SF < kc[29]; SF++) {
-             function VF() {
-               console.log((function(FF) {
-                 var cF, IF, KF, sF, AF = FF.length;
-                 for (Bc(cF = [], IF = kc[0]), KF = kc[0]; KF < AF; KF++) cF.push(KF !== kc[0] && FF[KF] > FF[KF - kc[1]] ? cF[KF - kc[1]] + kc[1] : kc[1]);
-                 for (sF = AF - kc[1]; sF >= kc[0]; sF--) sF !== AF - kc[1] && FF[sF] > FF[sF + kc[1]] && (cF[sF] = Math.max(cF[sF], cF[sF + kc[1]] + kc[1])), IF += cF[sF];
-                 return IF
-               }))
-             }
-             BF(134) in zc && VF(), Bc(AF(GF, kc[0], kc[19], kc[2], kc[10]), AF(GF, kc[1], kc[30], kc[32], kc[16]), AF(GF, kc[28], kc[7], kc[29], kc[17]), AF(GF, kc[18], kc[9], kc[31], kc[27]), AF(GF, kc[0], kc[30], kc[29], kc[27]), AF(GF, kc[1], kc[7], kc[31], kc[10]), AF(GF, kc[ … [truncated]
-           }
-           for (let tF = kc[0]; tF < cF; tF++) {
- ... (16 more removed lines; see GitHub link above)
+         function TA(bb) {
+           return `game-text-${bb}`
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24765-L24834` → after: `L9219-L9223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9219-L9223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9219-L9223) · [Before (L24765-L24834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24765-L24834)

```diff
-       }
-     })();
-     const Vc = [1, 2, 0, 64, "c", "i", "g", 77, 85, "d", 8, 255, "length", "undefined", void 0, "e", 4, 52, 236, 63, 6, "fromCodePoint", 7, 12, "push", 150, 3, 136, 145, 91, "f", 8191, 88, 13, 14, 33554432, 67108864, 55, 156, 202, 9, "b", "h", 95, 249, 168, "a", 100, 110, 237, 54 … [truncated]
- 
-     function tc(FF) {
-       return typeof rI !== Vc[13] && rI ? (new rI).decode(new GI(FF)) : typeof kI !== Vc[13] && kI ? kI.from(FF).toString("utf-8") : zI(FF)
-     }
- 
-     function Rc() {}
- 
-     function pc() {
-       pc = function() {}
-     }
-     pc(Jc = {}, Sc = ["hm$eO15[a`s", "63eyC+:R_%TLYd*C7IU0eo^N(xkf/[wz8(>a*#]q", "/PFus7tgnc94uB<S", "]J1$qy`y;IRr5x&OEeGTdpE#m!:o5a>CB$$MbTbS1?z4gjiL", "[#nf;yNsLh*9_v,iELnuC,4Zsi", "3,nfH<29{bcqvVFd~xgu`xY]8.;h9>Y7GI{^jrmIky/,KlZ7%0X`", 'kb^9`I&b|YDR!d[ibWq9}pP+Ghj"f!quBO=_H~WH … [truncated]
-       var FF, cF, IF, KF = [function() {
-         return globalThis
- ... (54 more removed lines; see GitHub link above)
+ 
+         function kA() {
+           return Array.from({
+             length: 6
+           }, (() => String.fromCharCode(97 + Math.floor(26 * Math.random())))).join("")
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24836-L24858` → after: `L9225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9225) · [Before (L24836-L24858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24836-L24858)

```diff
-         FF[Vc[12]] = Vc[2], pc(FF[Vc[4]] = cF([Vc[1], Vc[16]]), FF[Vc[9]] = cF([Vc[0], Vc[1]]), FF[Vc[37]] = FF[Vc[4]] + FF[Vc[9]], FF[Vc[26]] = FF[Vc[37]] - FF[Vc[9]], FF[Vc[38]] = FF[Vc[26]] * Vc[1], FF[Vc[39]] = FF[Vc[38]] / Vc[1], console.log(IF(FF[Vc[37]])), console.log(IF(F … [truncated]
-       }();
-       const cF = Vc[40],
-         IF = FF(86) + FF(87) + FF(Vc[32]) + FF(89) + FF(90) + FF(Vc[29]),
-         KF = {
-           [Vc[40]]: FF(92) + FF(93) + FF(94) + "1"
-         },
-         sF = (...cF) => {
-           cF[Vc[12]] = Vc[0];
-           const IF = KF[cF[Vc[2]]];
-           if (!IF) {
-             function sF(...FF) {
-               for (pc(FF[Vc[12]] = Vc[0], FF[Vc[0]] = '5DeNmCSU6ylb~{o$AO[!wME=.s8%Q&Rzc2IL|*(:`vuHBhT1"nXGa#Vd]px?g;9}JF_4,t+rPZi0q<^>W)@k3fj7K/Y', FF[Vc[41]] = "" + (FF[Vc[2]] || ""), FF[Vc[4]] = FF[Vc[41]].length, FF[Vc[16]] = [], FF[Vc[15]] = Vc[2], FF[Vc[43]] = Vc[2], FF[Vc[ … [truncated]
-                 if (FF[Vc[40]] = FF[Vc[0]].indexOf(FF[Vc[41]][FF[Vc[42]]]), FF[Vc[40]] !== -Vc[0])
-                   if (FF[Vc[6]] < Vc[2]) FF[Vc[6]] = FF[Vc[40]];
-                   else {
- ... (7 more removed lines; see GitHub link above)
+         const iA = /<\s*\/?\s*game-text[^>]*>|game-text-[a-z0-9]*/gi;
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24860-L24862` → after: `L9227-L9243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9227-L9243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9227-L9243) · [Before (L24860-L24862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24860-L24862)

```diff
-             function AF(...FF) {
-               return FF[Vc[12]] = Vc[0], typeof Jc[FF[Vc[2]]] === Vc[13] ? Jc[FF[Vc[2]]] = sF(Sc[FF[Vc[2]]]) : Jc[FF[Vc[2]]]
-             }
+         function aA(bb, Lb) {
+           let Qb = Lb;
+           for (let Yb = ""; Qb !== Yb;) Yb = Qb, Qb = Qb.replace(iA, "");
+           return `<${bb}>\n${Qb}\n</${bb}>`
+         }
+         const lA = {
+             sources: .08,
+             events: .38,
+             codeOnlyEvents: .08,
+             callbacks: .15,
+             playerText: .17,
+             constants: .1,
+             notes: .04
+           },
+           NA = .15,
+           sA = 100,
+ ... (1 more added lines; see GitHub link above)
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24864-L24889` → after: `L9245-L9252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9245-L9252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9245-L9252) · [Before (L24864-L24889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24864-L24889)

```diff
-             function uF(...FF) {
-               FF[Vc[12]] = Vc[2];
-               const cF = require("big-integer");
-               pc(FF[Vc[46]] = class {
-                 static randomPrime(...FF) {
-                   FF[Vc[12]] = Vc[0];
-                   const IF = cF.one.shiftLeft(FF[Vc[2]] - Vc[0]),
-                     KF = cF.one.shiftLeft(FF[Vc[2]]).prev();
-                   for (; Vc[52];) {
-                     let FF = cF.randBetween(IF, KF);
-                     if (FF.isProbablePrime(256)) return FF
-                   }
-                 }
-                 static generate(...FF) {
-                   FF[Vc[12]] = Vc[0];
-                   const IF = cF(65537);
- ... (10 more removed lines; see GitHub link above)
+         function zA(bb) {
+           return bb.map((bb => {
+                   let {
+                     text: Lb,
+                     where: Qb,
+                     line: Yb
+                   } = bb;
+                   return void 0 === Yb ? `- ${Qb}: ${JSON.stringify(AA(Lb,sA))}` : `- ${Qb}, current line ${Vb=Yb,Vb.includes("`")?`\`\` ${Vb} \`\``: `\`${Vb}\``
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24891-L24892` → after: `L9254-L9256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9254-L9256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9254-L9256) · [Before (L24891-L24892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24891-L24892)

```diff
-                 static encrypt(...FF) {
-                   return FF[Vc[12]] = Vc[26], cF(FF[Vc[2]]).modPow(FF[Vc[1]], FF[Vc[0]])
+                 `;var Vb}))}const PA=/[<>*/%+]|-\s*[\w(]|[!=]==?/,gA=.2;function JA(bb){return bb>=1e3?Math.round(bb/100)/10+"k":String(bb)}function eA(bb,Lb){return bb.length>Lb?`
+                 $ {
+                   mA(bb, Lb - 2)
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24894-L24895` → after: `L9258-L9265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9258-L9265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9258-L9265) · [Before (L24894-L24895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24894-L24895)

```diff
-                 static decrypt(...FF) {
-                   return FF[Vc[12]] = Vc[26], cF(FF[Vc[2]]).modPow(FF[Vc[0]], FF[Vc[1]])
+                 \u2026.
+                 `:bb}function KA(bb,Lb,Qb){const Yb=[];let Vb=0;for(const[Hb,Sb]of bb.entries()){const rb=bb.length-Hb-1,fb=rb>0?Qb(rb).length+1:0;if(Vb+Sb.length+1+fb>Lb){const Vb=bb.length-Hb;return 0===Yb.length&&Qb(Vb).length>Lb?[]:[...Yb,Qb(Vb)]}Yb.push(Sb),Vb+=Sb.length+1}r … [truncated]
+                 $ {
+                   bb
+                 }($ {
+                   Qb.join(", ")
+                 })`}function EA(bb,Lb){let Qb=arguments.length>2&&void 0!==arguments[2]&&arguments[2];const Yb=new Map(bb.callbacks.map((bb=>{let{name:Lb,params:Qb}=bb;return[Lb,Qb]}))),Vb=[...Lb,...Yb.keys()].join(" "),Hb=MA.filter((bb=>{let{callback:Lb,pattern:Hb,isOnlyDefined: … [truncated]
+                   1 === Vb.length ? "" : "s"
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24897-L24900` → after: `L9267-L9268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9267-L9268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9267-L9268) · [Before (L24897-L24900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24897-L24900)

```diff
-                 static encode(...FF) {
-                   FF[Vc[12]] = Vc[0];
-                   const IF = FF[Vc[2]].split("").map((FF => FF.charCodeAt())).join("");
-                   return cF(IF)
+                 $ {
+                   Vb.join(", ")
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24902-L24908` → after: `L9270-L9277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9270-L9277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9270-L9277) · [Before (L24902-L24908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24902-L24908)

```diff
-                 static decode(...FF) {
-                   FF[Vc[12]] = Vc[0];
-                   const cF = FF[Vc[2]].toString();
-                   FF[Vc[45]] = "";
-                   for (let IF = Vc[2]; IF < cF.length; IF += Vc[1]) {
-                     let KF = Number(cF.substr(IF, Vc[1]));
-                     KF <= 30 ? (FF[Vc[45]] += String.fromCharCode(Number(cF.substr(IF, Vc[26]))), IF++) : FF[Vc[45]] += String.fromCharCode(KF)
+                 `:"";return`
+                 $ {
+                   fb
+                 }($ {
+                     Qb
+                   }
+                   $ {
+                     Hb || Sb ? "" : ", not in my code yet"
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24910` → after: `L9279-L9286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9279-L9286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9279-L9286) · [Before (L24910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24910)

```diff
-                   return FF[Vc[45]]
+                   $ {
+                     mb
+                   })`})),fb=Qb?"Never put code in tick: it runs many times a second.":"Code in tick runs many times a second, with no player: prefer an event's callback, or loop over api.getPlayerIds() with a check.";return`
+                 Code goes in the callback
+                 for what it does, naming its parameters as here: $ {
+                   rb.join(", ")
+                 }.$ {
+                   fb
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24912-L24933` → after: `L9288-L9292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9288-L9292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9288-L9292) · [Before (L24912-L24933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24912-L24933)

```diff
-               }, module.exports = FF[Vc[46]])
-             }
-             throw AF(Vc[43]) in Rc && uF(), new Error(AF(96) + AF(97) + AF(98) + AF(99) + cF[Vc[2]])
-           }
-           return [Vc[2], Vc[0], Vc[1], Vc[26], Vc[16], 5, Vc[20], Vc[22]].map(((...cF) => (cF[Vc[12]] = Vc[0], FF(Vc[47]) in Rc && function(...FF) {
-             FF[Vc[12]] = Vc[2]
-           }(), parseInt(IF[FF(101)](cF[Vc[2]] * Vc[10], cF[Vc[2]] * Vc[10] + Vc[10]), 16))))
-         };
-       pc(Ac = (...FF) => (FF[Vc[12]] = Vc[0], FF[Vc[2]] >= cF), uc = (...FF) => {
-         function cF(FF) {
-           return typeof Jc[FF] === Vc[13] ? Jc[FF] = function(FF) {
-             var cF, IF, KF, sF, AF, uF, iF;
-             for (pc(cF = "" + (FF || ""), IF = cF.length, KF = [], sF = Vc[2], AF = Vc[2], uF = -Vc[0]), iF = Vc[2]; iF < IF; iF++) {
-               var bF = 'EZjhJkQrcaqmDOPbRCTpMBXNYtAnfHFeGisKUgdVSIloWL16z7^}?/;]!|w.5&x+<,38u"9%:2@)y#`>$_4v*0{=[~('.indexOf(cF[iF]);
-               if (bF !== -Vc[0])
-                 if (uF < Vc[2]) uF = bF;
- ... (6 more removed lines; see GitHub link above)
+                 Prefer changing what my game already has: a callback, a message, a constant.World Code has no setTimeout: for an idea after some minutes, write no timer code; use a sign, a message on an event my game has, or a constant.Keep each player 's state keyed by player id … [truncated]
+                 t parse / ;
+ 
+                 function BA(bb) {
+                   return bb.omitted.some((bb => OA.test(bb)))
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24935-L24942` → after: `L9294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9294) · [Before (L24935-L24942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24935-L24942)

```diff
-             }
-             return uF > -Vc[0] && KF.push((sF | uF << AF) & Vc[11]), tc(KF)
-           }(Sc[FF]) : Jc[FF]
-         }
-         FF[Vc[12]] = Vc[1], cF(102) in Rc && function() {
-           function FF(...FF) {
-             return FF[Vc[12]] = Vc[0], FF[Vc[2]][Vc[0]] * Vc[36] + (FF[Vc[2]][Vc[2]] < Vc[2] ? Vc[35] | FF[Vc[2]][Vc[2]] : FF[Vc[2]][Vc[2]])
-           }
+                 const hA = new Set(["onPlayerJoin", "onPlayerLeave", "doPeriodicSave", "onClose"]), tA = /%|interval|Date\.now|elapsed|timer|every|lastLog|lastSave/i, CA = /snapshot|balance|heartbeat|periodic|autosave/i;
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L24944-L25081` → after: `L9296-L9307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9296-L9307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9296-L9307) · [Before (L24944-L25081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L24944-L25081)

```diff
-           function cF(...FF) {
-             switch (FF[Vc[12]] = Vc[0], ((FF[Vc[2]] & Vc[35]) !== Vc[2]) * Vc[0] + (FF[Vc[2]] < Vc[2]) * Vc[1]) {
-               case Vc[2]:
-                 return [FF[Vc[2]] % Vc[35], Math.trunc(FF[Vc[2]] / Vc[36])];
-               case Vc[0]:
-                 return [FF[Vc[2]] % Vc[35] - Vc[35], Math.trunc(FF[Vc[2]] / Vc[36]) + Vc[0]];
-               case Vc[1]:
-                 return [((FF[Vc[2]] + Vc[35]) % Vc[35] + Vc[35]) % Vc[35], Math.round(FF[Vc[2]] / Vc[36])];
-               case Vc[26]:
-                 return [FF[Vc[2]] % Vc[35], Math.trunc(FF[Vc[2]] / Vc[36])]
-             }
-           }
-           let IF = FF([Vc[1], Vc[16]]),
-             KF = FF([Vc[0], Vc[1]]),
-             sF = IF + KF,
-             AF = sF - KF,
- ... (122 more removed lines; see GitHub link above)
+                 function qA(bb, Lb, Qb) {
+                   var Yb;
+                   const Vb = (null !== (Yb = null === Qb || void 0 === Qb ? void 0 : Qb.events) && void 0 !== Yb ? Yb : []).filter((Lb => Lb.isLiteralType && Lb.eventType.toLowerCase() === bb.toLowerCase()));
+                   return Vb.length > 0 && Vb.every((bb => {
+                     let {
+                       where: Lb,
+                       guard: Qb
+                     } = bb;
+                     const Yb = Lb.split(" > ")[0];
+                     return hA.has(Yb) || "tick" === Lb && (null === Qb || tA.test(Qb))
+                   })) ? "timed" : CA.test(bb) || CA.test(Lb) ? "named" : null
+                 }
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L25083-L25101` → after: `L9309-L9311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9309-L9311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9309-L9311) · [Before (L25083-L25101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L25083-L25101)

```diff
-           function oF(...FF) {
-             return FF[Lc[13]] = Lc[2], typeof ec[FF[Lc[1]]] === Lc[16] ? ec[FF[Lc[1]]] = bF(Dc[FF[Lc[1]]]) : ec[FF[Lc[1]]]
-           }
-           return {
-             [oF(Lc[3]) + oF(107)]: !1,
-             [Lc[59]]: KF
-           }
-         }
-         const sF = IF[cF(108)](Lc[10]),
-           uF = Ac(KF) ? ic(KF, sF) : sF,
-           iF = AF[Lc[47]][cF(Lc[55])](uF[cF(Lc[56])], uF[cF(Lc[57]) + cF(Lc[58])], uF[cF(Lc[48]) + cF(Lc[49])]);
-         return {
-           [cF(109) + cF(110)]: !0,
-           [Lc[59]]: KF,
-           [cF(111) + cF(112)]: iF
-         }
- ... (3 more removed lines; see GitHub link above)
+                 function uA(bb) {
+                   return `fires when: ${bb.where}${null===bb.guard?"":` if ${bb.guard}`}`
+                 }
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L25103-L25105` → after: `L9313-L9494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9313-L9494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9313-L9494) · [Before (L25103-L25105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L25103-L25105)

```diff
-     function Tc(FF) {
-       return AF.zG.from(Uint8Array.from(FF))
-     }
+                 function cA(bb, Lb, Qb) {
+                   var Yb;
+                   let Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Lb.length;
+                   const Hb = bb => Math.floor(Qb * lA[bb]),
+                     Sb = [],
+                     rb = bb.sources.map((bb => `${bb.name} (${JA(bb.chars)} characters)`)),
+                     fb = `Code: ${JA(bb.totalChars)} characters, ${bb.codeBlockCount} code block${1===bb.codeBlockCount?"":"s"}, ${bb.style}. Largest: ${rb.join(", ")}.`;
+                   Sb.push(eA(fb, Hb("sources")));
+                   const mb = new Map;
+                   for (const Pb of bb.events) {
+                     var Ab;
+                     const bb = Pb.isLiteralType ? Pb.eventType : `(${Pb.eventType})`;
+                     mb.set(bb, [...null !== (Ab = mb.get(bb)) && void 0 !== Ab ? Ab : [], Pb])
+                   }
+                   const Fb = new Map([...mb].map((bb => {
+                       let [Lb, Qb] = bb;
+ ... (166 more added lines; see GitHub link above)
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L25107-L25109` → after: `L9496-L9498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9496-L9498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9496-L9498) · [Before (L25107-L25109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L25107-L25109)

```diff
-     function dc(FF) {
-       return Array.from(FF)
-     }
+                 function RA(bb) {
+                   return bb.split(" / ").pop()
+                 }
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L25111-L25341` → after: `L9500-L9502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9500-L9502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9500-L9502) · [Before (L25111-L25341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L25111-L25341)

```diff
-     function Xc(FF, cF) {
-       return {
-         [FF]: {
-           x: cF
-         }
-       }
-     }
- 
-     function yc(FF) {
-       if (null === FF || "object" !== typeof FF || Array.isArray(FF)) return FF;
-       const cF = Object.keys(FF);
-       if (1 !== cF.length) return FF;
-       const IF = FF[cF[0]];
-       return null !== IF && "object" === typeof IF && !Array.isArray(IF) && "x" in IF ? IF.x : FF
-     }
- 
- ... (215 more removed lines; see GitHub link above)
+                 function dA(bb, Lb) {
+                   return /^-?\d+$/.test(Lb) ? `${bb} ${Lb}` : Lb
+                 }
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L25343-L25453` → after: `L9504-L9508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9504-L9508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9504-L9508) · [Before (L25343-L25453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L25343-L25453)

```diff
-     function sI(FF) {
-       var cF;
-       const IF = {
-           entities: Zc(FF.entities, (FF => {
-             const cF = Nc(FF, Pc.h, Ec),
-               IF = cF.type ? (0, KF.r)(cF.type) : null;
-             return IF && (cF.type = "Mesh", cF.meshKind = IF.meshKind, cF.meshOpts = IF.meshOpts), cF
-           })),
-           items: Zc(FF.items, (FF => Nc(FF, Pc.n, Uc))),
-           camera: {
-             ...FF.camera,
-             charging: null !== (cF = FF.camera.charging) && void 0 !== cF && cF
-           },
-           uiElements: Nc(FF.uiElements, Pc.y, ((FF, cF) => "string" === typeof cF ? JSON.parse(cF) : cF)),
-           environment: Nc(FF.environment, Pc.u, Uc),
-           structuralEvents: FF.structuralEvents.map((FF => {
- ... (95 more removed lines; see GitHub link above)
+                 function bF(bb, Lb) {
+                   for (const [Qb, Yb] of Object.entries(bb))
+                     if (Qb !== YY)
+                       for (const [bb, Vb] of Object.entries(Yb)) Lb(Qb, bb, Vb)
+                 }
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L25455-L25468` → after: `L9510-L9515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9510-L9515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9510-L9515) · [Before (L25455-L25468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L25455-L25468)

```diff
-           function IF(FF) {
-             switch (((FF & SI[58]) !== SI[1]) * SI[2] + (FF < SI[1]) * SI[20]) {
-               case SI[1]:
-                 return [FF % SI[58], Math.trunc(FF / SI[59])];
-               case SI[2]:
-                 return [FF % SI[58] - SI[58], Math.trunc(FF / SI[59]) + SI[2]];
-               case SI[20]:
-                 return [((FF + SI[58]) % SI[58] + SI[58]) % SI[58], Math.round(FF / SI[59])];
-               case SI[4]:
-                 return [FF % SI[58], Math.trunc(FF / SI[59])]
-             }
-           }
-           FF[SI[13]] = SI[1], fI(FF[SI[5]] = cF([SI[20], SI[16]]), FF[SI[0]] = cF([SI[2], SI[20]]), FF[SI[20]] = FF[SI[5]] + FF[SI[0]], FF[SI[10]] = FF[SI[20]] - FF[SI[0]], FF[SI[16]] = FF[SI[10]] * SI[20], FF[SI[48]] = FF[SI[16]] / SI[20], console.log(IF(FF[SI[20]])), console.lo … [truncated]
-         }
+                 function LF(bb, Lb) {
+                   bF(bb, ((bb, Qb, Yb) => {
+                     for (const [Vb, Hb] of Object.entries(Yb)) Lb(bb, Qb, Vb, Hb)
+                   }))
+                 }
+                 const QF = DV, YF = 864e5, VF = 7, HF = 6e4, SF = "-", rF = .05, fF = 1.95;
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L25470-L25493` → after: `L9517-L9520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9517-L9520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9517-L9520) · [Before (L25470-L25493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L25470-L25493)

```diff
-         function GF(...cF) {
-           var IF;
-           if (fI(cF[SI[13]] = SI[1], IF = function(...cF) {
-               return oF(93) in RI && function() {
-                 var FF = function(...FF) {
-                   for (fI(FF[SI[13]] = SI[2], FF[SI[60]] = FF[SI[1]].length, FF[-SI[61]] = [], FF[SI[14]] = SI[1]), FF[SI[16]] = SI[1]; FF[SI[16]] < FF[SI[60]]; FF[SI[16]]++) FF[-SI[61]].push(FF[SI[16]] !== SI[1] && FF[SI[1]][FF[SI[16]]] > FF[SI[1]][FF[SI[16]] - SI[2]] ? FF[-SI[6 … [truncated]
-                   for (FF[-SI[2]] = FF[SI[60]] - SI[2]; FF[-SI[2]] >= SI[1]; FF[-SI[2]]--) FF[-SI[2]] !== FF[SI[60]] - SI[2] && FF[SI[1]][FF[-SI[2]]] > FF[SI[1]][FF[-SI[2]] + SI[2]] && (FF[-SI[61]][FF[-SI[2]]] = Math.max(FF[-SI[61]][FF[-SI[2]]], FF[-SI[61]][FF[-SI[2]] + SI[2]] +  … [truncated]
-                   return FF[SI[14]]
-                 };
-                 console.log(FF)
-               }(), JI = cF, iF[FF].apply(this)
-             }, cF[-SI[62]] = KF[FF]), cF[-SI[62]]) {
-             function sF(...FF) {
-               for (fI(FF[SI[13]] = SI[2], FF[SI[2]] = '?aKPJIBbHd[D=2hSRUpzl~Vs>/)e`EA5w|L:;O@Yj0*74.<o$38t"vWCqQi1#m^%g!kyc{]uGn6+9Mf,N_&F(TrXZ}x', FF[SI[63]] = "" + (FF[SI[1]] || ""), FF[SI[14]] = FF[SI[63]].length, FF[SI[16]] = [], FF[SI[64]] = SI[1], FF[SI[48]] = SI[1], FF[SI … [truncated]
-                 if (FF[SI[33]] = FF[SI[2]].indexOf(FF[SI[63]][FF[SI[65]]]), FF[SI[33]] !== -SI[2])
-                   if (FF[SI[24]] < SI[1]) FF[SI[24]] = FF[SI[33]];
- ... (8 more removed lines; see GitHub link above)
+                 function mF(bb) {
+                   let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+                   return Math.abs(bb - 1) < rF ? "same" : (Lb ? bb > 1 : bb < 1) ? "better" : "worse"
+                 }
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L25495-L25497` → after: `L9522-L9527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9522-L9527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9522-L9527) · [Before (L25495-L25497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L25495-L25497)

```diff
-             function AF(...FF) {
-               return FF[SI[13]] = SI[2], typeof iI[FF[SI[1]]] === SI[17] ? iI[FF[SI[1]]] = sF(bI[FF[SI[1]]]) : iI[FF[SI[1]]]
-             }
+                 function AF(bb) {
+                   let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+                   return null !== bb && void 0 !== bb && Number.isFinite(bb) ? Number(bb.toFixed(Lb)).toLocaleString("en-US", {
+                     maximumFractionDigits: Lb
+                   }) : SF
+                 }
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L25499-L25537` → after: `L9529-L9530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9529-L9530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9529-L9530) · [Before (L25499-L25537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L25499-L25537)

```diff
-             function uF(...FF) {
-               FF[SI[13]] = SI[1]
-             }
-             AF(94) in RI && uF(),
-               function(...FF) {
-                 function cF(...FF) {
-                   for (fI(FF[SI[13]] = SI[2], FF[SI[2]] = 'GpoOYQVfqHZBDjNlRILsmakMhcnFrbUtuz~A<{3ET=Je%CKSW[9^gidX|*:862@v4];&+_.)}`!(#5?1/$>70"wx,yP', FF[SI[0]] = "" + (FF[SI[1]] || ""), FF[SI[4]] = FF[SI[0]].length, FF[SI[10]] = [], FF[SI[69]] = SI[1], FF[-SI[71]] = SI[1], FF[ … [truncated]
-                     if (FF[SI[33]] = FF[SI[2]].indexOf(FF[SI[0]][FF[SI[11]]]), FF[SI[33]] !== -SI[2])
-                       if (FF[SI[24]] < SI[1]) FF[SI[24]] = FF[SI[33]];
-                       else {
-                         fI(FF[SI[24]] += FF[SI[33]] * SI[35], FF[SI[69]] |= FF[SI[24]] << FF[-SI[71]], FF[-SI[71]] += (FF[SI[24]] & SI[36]) > SI[37] ? SI[38] : SI[39]);
-                         do {
-                           fI(FF[SI[10]].push(FF[SI[69]] & SI[12]), FF[SI[69]] >>= SI[11], FF[-SI[71]] -= SI[11])
-                         } while (FF[-SI[71]] > SI[24]);
-                         FF[SI[24]] = -SI[2]
-                       } return FF[SI[24]] > -SI[2] && FF[SI[10]].push((FF[SI[69]] | FF[SI[24]] << FF[-SI[71]]) & SI[12]), tI(FF[SI[10]])
- ... (23 more removed lines; see GitHub link above)
+                 function FF(bb) {
+                   return null === bb || void 0 === bb ? SF : AF(bb / HF, 1)
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L25771-L25817` → after: `L9533-L9535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9533-L9535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9533-L9535) · [Before (L25771-L25817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L25771-L25817)

```diff
-           function KF(...FF) {
-             if (FF[SI[13]] = SI[2], !FF[SI[1]]) return -SI[2];
-             const cF = KF(FF[SI[1]].left),
-               IF = KF(FF[SI[1]].right),
-               sF = Math.abs(cF - IF);
-             return cF === 1 / 0 || IF === 1 / 0 || sF > SI[2] ? 1 / 0 : Math.max(cF, IF) + SI[2]
-           }
-           FF[SI[13]] = SI[1], window[cF(SI[73]) + IF(123) + IF(124) + "_"] = {
-             buildCharacterMap: function(...FF) {
-               FF[SI[13]] = SI[2];
-               const cF = {};
-               for (let IF of FF[SI[1]].replace(/[^w]/g, "").toLowerCase()) cF[IF] = cF[IF] + SI[2] || SI[2];
-               return cF
-             },
-             isAnagrams: function(...FF) {
-               FF[SI[13]] = SI[20];
- ... (31 more removed lines; see GitHub link above)
+                 function wF(bb) {
+                   let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+                   return null !== bb && void 0 !== bb && Number.isFinite(bb) ? `${AF(bb,Lb)}%` : SF
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L27073-L27076` → after: `L9538-L9566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9538-L9566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9538-L9566) · [Before (L27073-L27076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L27073-L27076)

```diff
-     function CF(FF) {
-       var cF;
-       return "string" === typeof FF && eF && null !== (cF = MF.get(FF.toLowerCase())) && void 0 !== cF ? cF : null
-     }
+                 function XF(bb, Lb) {
+                   if (null === bb || null === Lb || 0 === Lb) return SF;
+                   const Qb = Math.round((bb - Lb) / Lb * 100);
+                   return `${Qb>0?"+":""}${Qb}%`
+                 }
+                 const GF = {
+                   plain: {
+                     more: "above the median",
+                     less: "below the median"
+                   },
+                   sessionTime: {
+                     more: "longer than the median",
+                     less: "shorter than the median",
+                     note: "time, not players"
+                   },
+                   playsPerPlayer: {
+ ... (13 more added lines; see GitHub link above)
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L27078-L27301` → after: `L9568-L9577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9568-L9577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9568-L9577) · [Before (L27078-L27301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L27078-L27301)

```diff
-     function xF(FF) {
-       return DF.add(FF), () => {
-         DF.delete(FF)
-       }
-     }
-   },
-   39611: (FF, cF, IF) => {
-     function KF(FF, cF) {
-       for (let IF = 0; IF < FF.length; IF++)
-         if (FF[IF].identifier === cF) return FF[IF];
-       return null
-     }
- 
-     function sF(FF, cF) {
-       return null !== KF(FF, cF)
-     }
- ... (208 more removed lines; see GitHub link above)
+                 function TF(bb, Lb) {
+                   let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GF.plain;
+                   if (null === bb || void 0 === bb || null === Lb || void 0 === Lb || 0 === Lb) return SF;
+                   const Yb = bb / Lb;
+                   if ("same" === mF(Yb)) return "about the same";
+                   const Vb = void 0 === Qb.note ? "" : ` (${Qb.note})`;
+                   if (Yb >= fF) return `better, ${AF(Yb,Yb<10?1:0)} times the median${Vb}`;
+                   const Hb = Math.round(100 * Math.abs(Yb - 1));
+                   return Yb > 1 ? `better, ${Hb}% ${Qb.more}${Vb}` : `worse, ${Hb}% ${Qb.less}${Vb}`
+                 }
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L27303-L27305` → after: `L9579-L9582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9579-L9582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9579-L9582) · [Before (L27303-L27305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L27303-L27305)

```diff
-     function QF() {
-       return document.documentElement.classList.contains(iF.k)
-     }
+                 function kF(bb) {
+                   const Lb = Math.round(bb);
+                   return 50 === Lb ? ", half" : Lb >= 33 && Lb < 50 ? ", under half" : ""
+                 }
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L27307-L27434` → after: `L9584-L9588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9584-L9588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9584-L9588) · [Before (L27307-L27434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L27307-L27434)

```diff
-     function YF(FF) {
-       return !(FF instanceof HTMLElement) || FF.offsetWidth <= 0 || FF.offsetHeight <= 0 ? null : {
-         width: FF.offsetWidth,
-         height: FF.offsetHeight
-       }
-     }
- 
-     function zF(FF, cF) {
-       const IF = FF => Math.min(65535, Math.round(4 * FF));
-       return (IF(FF) | IF(cF) << 16) >>> 0
-     }
- 
-     function BF(FF) {
-       return {
-         x: FF.left + FF.width / 2,
-         y: FF.top + FF.height / 2,
- ... (112 more removed lines; see GitHub link above)
+                 function iF(bb, Lb) {
+                   if (null === bb || void 0 === bb || null === Lb || void 0 === Lb || 100 === Lb) return SF;
+                   const Qb = mF((100 - bb) / (100 - Lb), !1);
+                   return "same" === Qb ? "about the same" : Qb
+                 }
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L27436-L27633` → after: `L9590-L9592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9590-L9592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9590-L9592) · [Before (L27436-L27633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L27436-L27633)

```diff
-     function uF(FF, cF) {
-       return {
-         ...AF(FF, cF),
-         help: cF ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${FF}StillHelp`
-       }
-     }
- 
-     function iF(FF) {
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${FF}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
- ... (182 more removed lines; see GitHub link above)
+                 function aF(bb, Lb) {
+                   return Lb === SF ? `median custom game: ${bb}` : `median custom game: ${bb}; this game is ${Lb}`
+                 }
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L27635-L27880` → after: `L9594-L9598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9594-L9598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9594-L9598) · [Before (L27635-L27880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L27635-L27880)

```diff
-     function bF(FF) {
-       const cF = [],
-         IF = new Set,
-         KF = FF => {
-           if (IF.has(FF)) return;
-           const sF = iF[FF];
-           if (sF) {
-             IF.add(FF);
-             for (const FF of sF.dependencies) KF(FF);
-             cF.push(FF)
-           }
-         };
-       for (const sF of FF) KF(sF);
-       return cF
-     }
-   },
- ... (230 more removed lines; see GitHub link above)
+                 function lF(bb) {
+                   var Lb;
+                   let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "or";
+                   return bb.length <= 1 ? null !== (Lb = bb[0]) && void 0 !== Lb ? Lb : "" : `${bb.slice(0,-1).join(", ")} ${Qb} ${bb[bb.length-1]}`
+                 }
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L27882-L27884` → after: `L9600-L9602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9600-L9602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9600-L9602) · [Before (L27882-L27884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L27882-L27884)

```diff
-     function uF(FF) {
-       return "string" !== typeof FF ? FF : Object.hasOwn(AF, FF) ? AF[FF] : null
-     }
+                 function NF(bb, Lb) {
+                   return Lb ? `(${bb})` : `[[${bb}]]`
+                 }
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L27886-L27888` → after: `L9604-L9606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9604-L9606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9604-L9606) · [Before (L27886-L27888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L27886-L27888)

```diff
-     function iF(FF, cF, IF) {
-       return Math.min(IF, Math.max(cF, FF))
-     }
+                 function sF(bb) {
+                   return 1 === bb ? "day" : `${bb} days`
+                 }
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L27890-L27939` → after: `L9608-L32736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9608-L32736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/112.js#L9608-L32736) · [Before (L27890-L27939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/112.js#L27890-L27939)

```diff
-     function bF(FF) {
-       const cF = iF(FF.durationMs, 10, 500),
-         IF = iF(FF.attackMs, 0, cF),
-         {
-           intonation: sF
-         } = FF;
-       return {
-         waveform: KF.includes(FF.waveform) ? FF.waveform : "sine",
-         pitchHz: iF(FF.pitchHz, 20, 4e3),
-         glideSemitones: iF(FF.glideSemitones, -24, 24),
-         durationMs: cF,
-         attackMs: IF,
-         releaseMs: iF(FF.releaseMs, 0, cF - IF),
-         lowpassHz: null === FF.lowpassHz ? null : iF(FF.lowpassHz, 20, 2e4),
-         volume: iF(FF.volume, 0, 2),
-         intonation: {
- ... (34 more removed lines; see GitHub link above)
+                 function xF(bb) {
+                   return new Date(bb).toISOString().slice(0, 10)
+                 }
+ 
+                 function zF(bb) {
+                   return "" === bb ? "(none)" : bb
+                 }
+ 
+                 function PF(bb, Lb) {
+                   return "" === Lb ? bb : `${bb}: ${Lb}`
+                 }
+ 
+                 function gF(bb, Lb) {
+                   const Qb = bb => `| ${bb.map((bb=>bb.replace(/\|/g,"\\|").replace(/[\r\n]+/g," "))).join(" | ")} |`;
+                   return [Qb(bb), Qb(bb.map((() => "---"))), ...Lb.map(Qb)].join("\n")
+                 }
+ ... (23113 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/113.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/113.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/113.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/113.js#L4-L7)

```diff
-   6491: (FF, cF, IF) => {
-     IF.d(cF, {
-       c: () => tF,
-       g: () => JF
+   6786: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => Yb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L9-L871` → after: `L8-L4572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L8-L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/113.js#L8-L4572) · [Before (L9-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/113.js#L9-L871)

```diff
-     var KF = IF(1569),
-       sF = IF(34);
-     var AF = IF(450);
-     var uF = IF(741);
-     var iF = IF(3736),
-       bF = IF(6495),
-       oF = IF(6519),
-       rF = IF(6526);
-     class GF {
-       constructor(FF, cF, IF, KF, sF, AF) {
-         this.id = FF, this.type = cF, this.parameters = IF, this.tearDownNotification = KF, this.onDonePromise = sF, this.resolveRequest = AF
-       }
-     }
-     const kF = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
-     class QF {
-       constructor(FF, cF, IF, KF, sF, AF) {
- ... (847 more removed lines; see GitHub link above)
+     const Yb = String.raw`export interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (4549 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/114.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/114.js` (110 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L4` → after: `L4-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L4-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L4-L1044) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L4)

```diff
-   44159: (FF, cF, IF) => {
+   40007: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => kL
+     });
+     var Yb = Qb(73),
+       Vb = Qb(2415),
+       Hb = Qb(40009),
+       Sb = Qb.n(Hb),
+       rb = Qb(6116),
+       fb = Qb(2367),
+       mb = Qb(1804),
+       Ab = Qb(111),
+       Fb = Qb(787),
+       wb = Qb(445),
+       Xb = Qb(1385),
+       Gb = Qb.n(Xb),
+ ... (1025 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L8-L14` → after: `L1048-L26942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L1048-L26942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L1048-L26942) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L8-L14)

```diff
-       G: () => yF,
-       K: () => aF,
-       O: () => XF,
-       R: () => xF,
-       T: () => nF,
-       U: () => mF,
-       W: () => PF,
+       I: () => gb,
+       J: () => ob,
+       b: () => Gb,
+       c: () => fb,
+       f: () => Tb,
+       g: () => eb,
+       h: () => rb,
+       j: () => Ab,
+       n: () => Xb,
+       q: () => kb,
+       t: () => Nb,
+       w: () => Kb,
+       y: () => Jb,
+       z: () => wb
+     });
+     var Yb = Qb(3808),
+ ... (25879 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L19-L23` → after: `L27069-L27070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27069-L27070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27069-L27070) · [Before (L19-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L19-L23)

```diff
-       p: () => CF,
-       s: () => DF,
-       v: () => lF,
-       w: () => qF,
-       z: () => dF
+       n: () => Sb,
+       r: () => fb
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L25-L40` → after: `L27072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27072) · [Before (L25-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L25-L40)

```diff
-     var KF = IF(1649),
-       sF = IF(34),
-       AF = IF(1496),
-       uF = IF(3736),
-       iF = IF(6526),
-       bF = IF(6495),
-       oF = IF(5227);
-     let rF, GF = !1,
-       kF = !1,
-       QF = !1,
-       YF = !1;
-     const zF = 1300,
-       BF = 3e3;
-     let JF = 0,
-       SF = !1,
-       VF = !1,
+     let Yb = null,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L48-L49` → after: `L27075-L27080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27075-L27080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27075-L27080) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L48-L49)

```diff
-     function DF() {
-       return GF
+     function Hb(bb, Lb) {
+       return `${Lb}\n${null!==bb&&void 0!==bb?bb:""}`
+     }
+ 
+     function Sb(bb) {
+       null === bb && Vb++, Yb = bb
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L57` → after: `L27162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27162) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L57)

```diff
-       return fF
+       return Vb(navigator.connection)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L61` → after: `L27166-L27394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27166-L27394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27166-L27394) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L61)

```diff
-       return (0, AF.v)() && !fF
+       return bb = navigator.connection, Lb = navigator.hardwareConcurrency, void 0 !== bb && Vb(bb) && "cellular" !== bb.type && void 0 !== Lb && Lb > 0 && Lb <= Yb;
+       var bb, Lb
+     }
+   },
+   8479: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Fb,
+       d: () => Gb
+     });
+     var Yb = Qb(8489),
+       Vb = Qb(40),
+       Hb = Qb(810),
+       Sb = Qb(1497),
+       rb = Qb(2288),
+       fb = Qb(8486),
+       mb = Qb(2250);
+ ... (213 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L65-L70` → after: `L27398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27398) · [Before (L65-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L65-L70)

```diff
-       let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (FF !== fF) {
-         fF = FF;
-         for (const FF of [...eF]) FF(fF);
-         cF && mF()
-       }
+       return [parseInt(bb.slice(1, 3), 16), parseInt(bb.slice(3, 5), 16), parseInt(bb.slice(5, 7), 16)]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L74-L75` → after: `L27418-L27435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27418-L27435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27418-L27435) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L74-L75)

```diff
-       return eF.add(FF), () => {
-         eF.delete(FF)
+       return !0 !== bb.Hb && !(0, rb.d)(bb.error)
+     }
+ 
+     function Ab(bb) {
+       const Lb = bb.asError(),
+         {
+           debugResult: Qb
+         } = Lb;
+       if (fb.has(Qb) || !mb(Qb)) return;
+       fb.add(Qb), console.log("Failed to join lobby:", Lb.message);
+       const rb = "timedOut" === Qb.gameServerUnreachable;
+       (0, Vb.reportClientError)("matchmake_failed", Lb.message, rb ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : Yb.m[Lb.code]);
+       const {
+         error: Ab
+       } = Qb;
+       if (Ab instanceof Hb.m && "default" !== Ab.packSource) {
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L79-L80` → after: `L27498-L27511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27498-L27511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27498-L27511) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L79-L80)

```diff
-     function PF() {
-       (0, iF.i)(uF.x.Menu, (0, AF.v)() ? 0 : uF.x.Menu)
+     function Ob(bb, Lb) {
+       if (!bb.isError() || Lb.direct || Lb.review) return null;
+       const {
+         code: Qb,
+         debugResult: Yb
+       } = bb.asError(), {
+         Hb: Vb,
+         gameRefused: Sb,
+         rematch: rb,
+         gameServerUnreachable: fb,
+         joinFailure: mb,
+         error: Ab
+       } = Yb;
+       return !0 === Vb || !0 === Sb || !0 === rb ? null : Qb === Hb.m.REQUEST_TO_MATCHMAKING ? (0, jb.h)(Ab) && !Lb.updateRejoin && !0 !== Yb.serverWaitEnded ? "matchmake" : null : Qb !== Hb.m.CONNECT_TO_GAME_SERVER || void 0 === mb ? null : "refused" === mb.at ? mb.code === Kb.d … [truncated]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L82-L84` → after: `L27513-L27553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27513-L27553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27513-L27553) · [Before (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L82-L84)

```diff
- 
-     function TF() {
-       VF = !1, tF = 0, PF(), mF()
+     const Bb = {
+       readFlag: () => (0, ob.g)(pb.e, {
+         timeoutMs: 2e3,
+         maxAgeMs: 3e4
+       }),
+       pageHidden: () => "hidden" === document.visibilityState,
+       route: sb.d,
+       reportFailure: Mb.f,
+       reportOutcome: wb.u,
+       now: () => performance.now()
+     };
+     async function hb(bb, Lb, Qb) {
+       var Yb;
+       let Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Bb;
+       const Hb = await bb(!1),
+         Sb = Ob(Hb, Lb);
+ ... (25 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L88-L89` → after: `L27557-L27718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27557-L27718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27557-L27718) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L88-L89)

```diff
-       return MF.add(FF), () => {
-         MF.delete(FF)
+       const Lb = function(bb) {
+         return async function(Lb, Qb, fb, mb, Xb, ab, lb) {
+           let {
+             retrying: Nb,
+             state: Jb
+           } = Lb;
+           const Kb = Nb ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
+           let pb, Mb = performance.now();
+           ab.addEventListener("abort", (() => {
+             (0, Pb.c)()
+           }), {
+             once: !0
+           });
+           const {
+             serverWait: ob
+           } = Jb, jb = function() {
+ ... (146 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L94-L98` → after: `L27723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27723) · [Before (L94-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L94-L98)

```diff
-       kF = !1, FF !== GF && (GF = FF, YF = !1, clearTimeout(rF), QF = !GF && pF, GF ? (SF = !1, VF = !1, tF = 0) : xF() && !pF && (VF = !0), pF = !1, GF && !xF() && wF(), gF(), QF && mF())
-     }
- 
-     function yF(FF) {
-       FF !== SF && (SF = FF, FF || mF())
+       null !== bb && sb.d.afterAliasJoinLeft(performance.now() - bb)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L102` → after: `L27727-L27730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27727-L27730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27727-L27730) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L102)

```diff
-       kF = !1, YF || !0 !== (0, oF.h)() || (YF = !0, clearTimeout(rF), rF = setTimeout(OF, zF))
+       return rb.d.errorWithCode("Left the game while it loaded", Hb.m.REQUEST_TO_MATCHMAKING, {
+         severity: "low",
+         Hb: !0
+       })
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L105-L110` → after: `L27733-L27739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27733-L27739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27733-L27739) · [Before (L105-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L105-L110)

```diff
-     function HF() {
-       return (!kF || performance.now() - JF > BF) && (kF = (0, bF.L)().lockPointer(), JF = performance.now()), kF
-     }
- 
-     function OF() {
-       UF() && hF() && HF()
+     function ub(bb, Lb, Qb, Vb, Hb) {
+       const Sb = cb(bb);
+       !(0, Yb.I)(Sb) && (0, Pb.h)() && ab.c.getLobbyKnownPlayers(Qb, Lb, Sb).then((bb => {
+         !0 !== (null === Vb || void 0 === Vb ? void 0 : Vb.aborted) && (0, Pb.i)(bb.knownPlayers, Hb)
+       })).catch((bb => {
+         console.warn("Couldn't read the lobby's friends and network players", bb), !0 !== (null === Vb || void 0 === Vb ? void 0 : Vb.aborted) && (0, Pb.i)([], Hb)
+       }))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L113-L114` → after: `L27742-L27743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27742-L27743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27742-L27743) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L113-L114)

```diff
-     function UF() {
-       return xF() && !GF && !SF && !(0, KF.h)()
+     function cb(bb) {
+       return bb instanceof Vb.h ? bb.getLobbyName() : bb
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L117-L118` → after: `L27750-L27794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27750-L27794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27750-L27794) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L117-L118)

```diff
-     function hF() {
-       return QF && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, oF.c)()
+     function Wb(bb, Lb, Qb, Sb) {
+       let Ab = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         Fb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Ab,
+         wb = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+         Gb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+       (0, Xb.l)();
+       const Tb = performance.now();
+       return (0, Jb.b)(async function(bb, Lb, Qb, Sb) {
+         let Ab = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           Fb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           wb = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+           Xb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+         if (!(0, Yb.I)(bb) && !(bb instanceof Vb.h) && bb.length > fb.J) return console.error("Invalid lobby ID:", bb), rb.d.errorWithCode("This lobby link's name is too long. Ask for a new link.", Hb.m.REQUEST_TO_MATCHMAKING, {
+           severity: "low"
+         });
+         let Gb = (0, Pb.c)(Ab);
+ ... (29 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L121-L122` → after: `L27797-L27801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27797-L27801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27797-L27801) · [Before (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L121-L122)

```diff
-     function mF() {
-       xF() ? UF() && !VF && hF() && HF() : GF && !pF && wF()
+     function Db(bb) {
+       const Lb = lb.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(bb);
+       return Lb.isError() ? rb.d.errorWithCode(Lb.asError().message, Hb.m.CONNECT_TO_GAME_SERVER, {
+         severity: "medium"
+       }) : rb.d.value(Lb.getValue())
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L124-L126` → after: `L27803-L27804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27803-L27804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27803-L27804) · [Before (L124-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L124-L126)

```diff
- 
-     function nF() {
-       VF ? (0, oF.f)() ? NF() : tF = RF : mF()
+     window.leaveGame = () => {
+       (0, ib.m)("/")
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L129-L130` → after: `L27820-L27821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27820-L27821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27820-L27821) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L129-L130)

```diff
-     function ZF() {
-       tF > 0 && 0 === --tF && NF()
+     function rb(bb) {
+       return bb.code !== Yb.m.REQUEST_TO_MATCHMAKING || !0 === bb.debugResult.Hb ? null : void 0 !== bb.debugResult.error ? (0, Hb.h)(bb.debugResult.error) ? "unreachable" : null : bb.message === Yb.n || bb.message === Yb.l ? "noServer" : null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L133-L134` → after: `L27824-L27830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27824-L27830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27824-L27830) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L133-L134)

```diff
-     function jF() {
-       tF = 0
+     function fb(bb, Lb) {
+       return Vb.d.errorWithCode(bb, Yb.m.REQUEST_TO_MATCHMAKING, {
+         severity: "low",
+         ...void 0 !== Lb && Number.isFinite(Lb) ? {
+           retryAfterMs: Lb
+         } : {}
+       })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L137-L138` → after: `L27833-L27837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27833-L27837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27833-L27837) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L137-L138)

```diff
-     function NF() {
-       UF() && !0 === (0, oF.h)() && HF()
+     function mb(bb) {
+       return Vb.d.errorWithCode(String(bb), Yb.m.REQUEST_TO_MATCHMAKING, {
+         error: bb,
+         severity: "medium"
+       })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L141-L142` → after: `L27841-L27842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27841-L27842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27841-L27842) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L141-L142)

```diff
-     function wF() {
-       pF = !0, (0, bF.L)().unlockPointer()
+     function Fb(bb) {
+       Ab.add(bb)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L144-L148` → after: `L27844-L27876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27844-L27876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27844-L27876) · [Before (L144-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L144-L148)

```diff
- 
-     function EF() {
-       kF = !1, QF = !1, YF = !1, clearTimeout(rF), SF = !1, VF = !1, tF = 0, pF = !1;
-       const FF = GF;
-       GF = !1, FF && gF()
+     class wb {
+       constructor(bb, Lb) {
+         this.joinSignal = bb, this.onWaiting = Lb, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Ab.has(bb) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
+       }
+       async waitToAskAgain(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         if (this.joinSignal.aborted) return "left";
+         const Qb = function(bb, Lb) {
+             let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+             const Yb = Math.min(Math.max(bb * 2 ** Lb, 2e3), 15e3);
+             return Math.round(Yb * (.75 + .5 * Qb()))
+           }(bb, null === Lb ? this.restartWaits : this.transientWaits),
+           Yb = performance.now();
+         let Vb;
+         return null === Lb ? (this.deadline ??= Yb + 18e4, Vb = this.deadline) : (this.transientDeadline ??= Lb + 6e4, Vb = this.transientDeadline), Yb + Qb > Vb ? "over" : (null === Lb ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, a … [truncated]
+           function(bb, Lb) {
+ ... (17 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L150-L153` → after: `L27878-L27905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27878-L27905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27878-L27905) · [Before (L150-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L150-L153)

```diff
- 
-     function gF() {
-       for (const FF of [...MF]) FF(GF);
-       sF.k.YG("pointerLockUpdate", GF)
+     async function Xb(bb, Lb, Qb) {
+       let Yb = bb,
+         Hb = !1;
+       for (;;) {
+         var fb;
+         if (!Yb.result.isError()) return Qb.placed(), Yb;
+         const bb = Yb.result.asError(),
+           {
+             retryAfterMs: mb,
+             ...Ab
+           } = bb.debugResult,
+           Fb = void 0 === mb ? rb(bb) : null;
+         if (void 0 === mb && null === Fb) return Yb;
+         const wb = await Qb.waitToAskAgain(null !== mb && void 0 !== mb ? mb : Sb, null === Fb ? null : null !== (fb = Yb.askedAt) && void 0 !== fb ? fb : Yb.at);
+         if ("left" === wb) return null;
+         if ("over" === wb) {
+ ... (12 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L156` → after: `L27908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27908) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L156)

```diff
-   44194: (FF, cF, IF) => {
+   10951: (bb, Lb, Qb) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L158-L159` → after: `L27910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27910) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L158-L159)

```diff
-       b: () => sF,
-       f: () => AF
+       c: () => Sb
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L161-L165` → after: `L27912-L27914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27912-L27914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27912-L27914) · [Before (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L161-L165)

```diff
-     let KF = Number.NEGATIVE_INFINITY;
- 
-     function sF() {
-       KF = performance.now()
-     }
+     var Yb = Qb(10957),
+       Vb = Qb(745),
+       Hb = Qb(810);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L167-L168` → after: `L27916-L27926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27916-L27926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27916-L27926) · [Before (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L167-L168)

```diff
-     function AF(FF, cF) {
-       return cF - KF <= FF
+     function Sb(bb) {
+       var Lb, Qb;
+       if ((0, Vb.I)(bb)) return !0;
+       const Sb = null !== (Lb = null === (Qb = Hb.siteUsedData[Hb.siteUsed]) || void 0 === Qb ? void 0 : Qb.adConfig.showRewardedAds) && void 0 !== Lb && Lb;
+       for (const Vb in bb) {
+         const Lb = bb[Vb];
+         if (null !== Lb && void 0 !== Lb && Lb.items)
+           for (const bb in Lb.items)
+             if ((0, Yb.j)(Lb.items[bb], Sb)) return !1
+       }
+       return !0
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L171` → after: `L27929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27929) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L171)

```diff
-   44143: (FF, cF, IF) => {
+   39218: (bb, Lb, Qb) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L175-L179` → after: `L27933-L27934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27933-L27934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27933-L27934) · [Before (L175-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L175-L179)

```diff
-       j: () => GF,
-       k: () => oF,
-       n: () => uF,
-       r: () => rF,
-       s: () => bF
+       g: () => Kb,
+       i: () => pb
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L181-L183` → after: `L27936-L27973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27936-L27973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27936-L27973) · [Before (L181-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L181-L183)

```diff
-     let KF = null,
-       sF = null,
-       AF = null;
+     var Yb = Qb(39226),
+       Vb = Qb(8962),
+       Hb = Qb(9065),
+       Sb = Qb(39231),
+       rb = Qb(39238),
+       fb = Qb(39242),
+       mb = Qb(9416),
+       Ab = Qb(9551),
+       Fb = Qb(39251),
+       wb = Qb(9768),
+       Xb = Qb(8813),
+       Gb = Qb(9975),
+       Tb = Qb(39253),
+       kb = Qb(39255),
+       ib = Qb(10004),
+       ab = Qb(39261),
+ ... (22 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L186` → after: `L27976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27976) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L186)

```diff
-       KF = FF
+       return `team-${bb.iconName}`
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L188-L190` → after: `L27978-L27991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27978-L27991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27978-L27991) · [Before (L188-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L188-L190)

```diff
- 
-     function iF() {
-       return KF
+     const Pb = new Map;
+     for (const [Mb, ob] of Object.entries(sb)) {
+       const bb = zb(ob),
+         Lb = Nb.G[Mb];
+       Lb && Pb.set(Lb.toLowerCase(), {
+         icon: bb,
+         mainRGB: "transparent",
+         chatTag: [],
+         nameTag: {
+           iconRGB: "white",
+           iconShadowRGB: "black"
+         },
+         visible: !0
+       })
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L194` → after: `L27997-L28000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R27997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L27997-L28000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L27997-L28000) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L194)

```diff
-       sF = FF
+       if (bb !== gb) {
+         gb = bb;
+         for (const bb of Jb) bb()
+       }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L197-L198` → after: `L28003-L28005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28003-L28005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28003-L28005) · [Before (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L197-L198)

```diff
-     function oF() {
-       return sF
+     function Kb(bb) {
+       var Lb;
+       return "string" === typeof bb && gb && null !== (Lb = Pb.get(bb.toLowerCase())) && void 0 !== Lb ? Lb : null
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L202` → after: `L28009-L28011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28009-L28011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28009-L28011) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L202)

```diff
-       AF = FF
+       return Jb.add(bb), () => {
+         Jb.delete(bb)
+       }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L204-L206` → after: `L28013-L28018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28013-L28018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28013-L28018) · [Before (L204-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L204-L206)

```diff
- 
-     function GF() {
-       return AF
+   },
+   40035: (bb, Lb, Qb) => {
+     function Yb(bb, Lb) {
+       for (let Qb = 0; Qb < bb.length; Qb++)
+         if (bb[Qb].identifier === Lb) return bb[Qb];
+       return null
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L209-L211` → after: `L28021-L28022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28021-L28022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28021-L28022) · [Before (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L209-L211)

```diff
-     function kF() {
-       var FF, cF;
-       return !0 === (null === (FF = sF) || void 0 === FF || null === (cF = FF.currentViewer) || void 0 === cF ? void 0 : cF.inPlayback)
+     function Vb(bb, Lb) {
+       return null !== Yb(bb, Lb)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L214` → after: `L28029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28029) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L214)

```diff
-   6495: (FF, cF, IF) => {
+   40417: (bb, Lb, Qb) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L218-L223` → after: `L28032-L28036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28032-L28036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28032-L28036) · [Before (L218-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L218-L223)

```diff
-       F: () => SF,
-       H: () => uF,
-       L: () => iF,
-       P: () => eF,
-       b: () => MF,
-       d: () => tF,
+       G: () => Ob,
+       K: () => Bb,
+       N: () => Ib,
+       R: () => hb,
+       e: () => fb,
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L225-L226` → after: `L28038-L28039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28038-L28039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28038-L28039) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L225-L226)

```diff
-       i: () => xF,
-       m: () => JF,
+       l: () => rb,
+       n: () => jb,
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L228-L230` → after: `L28041-L28044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28041-L28044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28041-L28044) · [Before (L228-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L228-L230)

```diff
-       r: () => VF,
-       t: () => RF,
-       x: () => DF
+       q: () => xb,
+       u: () => ob,
+       w: () => Mb,
+       z: () => gb
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L232` → after: `L28046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28046) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L232)

```diff
-     var KF = IF(6499);
+     var Yb = Qb(40);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L234-L249` → after: `L28048-L28066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28048-L28066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28048-L28066) · [Before (L234-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L234-L249)

```diff
-       lockPointer: () => !1,
-       unlockPointer: () => {},
-       leaveGame: () => {}
-     };
-     let AF = sF;
- 
-     function uF(FF) {
-       AF = null !== FF && void 0 !== FF ? FF : sF
-     }
- 
-     function iF() {
-       return AF
-     }
-     const bF = new Set,
-       oF = new Set;
-     let rF = -1;
+         codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
+         worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
+       },
+       Hb = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
+       Sb = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
+       rb = Hb.filter((bb => "docsButton" !== bb)),
+       fb = Sb.filter((bb => "aiHelperButton" !== bb)),
+       mb = "codeEditorTutorials",
+       Ab = {
+         codeBlockIntro: "codeBlockIntroShown",
+         worldCodeIntro: "worldCodeIntroShown"
+       },
+       Fb = {
+         welcome: "welcomeComplete",
+         docsOverview: "docsOverviewComplete",
+         aiHelperOverview: "aiHelperOverviewComplete"
+ ... (3 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L252-L253` → after: `L28069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28069) · [Before (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L252-L253)

```diff
-     let QF = 0,
-       YF = 0;
+     let kb = null;
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L257-L260` → after: `L28073-L28076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28073-L28076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28073-L28076) · [Before (L257-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L257-L260)

```diff
-     function JF(FF) {
-       return bF.add(FF), () => {
-         bF.delete(FF)
-       }
+     function lb() {
+       ab.forEach((bb => {
+         bb()
+       }))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L263-L267` → after: `L28079-L28089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28079-L28089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28079-L28089) · [Before (L263-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L263-L267)

```diff
-     function SF(FF, cF) {
-       for (const KF of bF) try {
-         KF(FF)
-       } catch (IF) {
-         cF(IF)
+     function Nb() {
+       if (!wb) {
+         const bb = Yb.j.getItem(mb);
+         wb = {
+           codeBlockIntroShown: !1,
+           worldCodeIntroShown: !1,
+           welcomeComplete: !1,
+           docsOverviewComplete: !1,
+           aiHelperOverviewComplete: !1,
+           ..."object" === typeof bb && null !== bb ? bb : {}
+         }
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L272-L284` → after: `L28095-L28099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28095-L28099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28095-L28099) · [Before (L272-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L272-L284)

```diff
-       return oF.add(FF), () => {
-         oF.delete(FF)
-       }
-     }
- 
-     function tF(FF, cF) {
-       const IF = rF < 0 ? 0 : FF - rF;
-       rF = FF;
-       for (const sF of oF) try {
-         sF(IF)
-       } catch (KF) {
-         cF(KF)
-       }
+       const Lb = Nb();
+       Lb[bb] || (wb = {
+         ...Lb,
+         [bb]: !0
+       }, Yb.j.setItem(mb, wb))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L288-L290` → after: `L28103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28103) · [Before (L288-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L288-L290)

```diff
-       return GF.add(FF), () => {
-         GF.delete(FF)
-       }
+       return "docsOverview" === bb ? Hb : "aiHelperOverview" === bb ? Sb : Xb ? Vb[Xb] : []
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L294-L296` → after: `L28107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28107) · [Before (L294-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L294-L296)

```diff
-       return kF.add(FF), () => {
-         kF.delete(FF)
-       }
+       return ("worldCodeButton" !== bb || !Nb().worldCodeIntroShown) && !ib.has(bb)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L301` → after: `L28111-L28112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28111-L28112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28111-L28112) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L301)

```diff
-       fF += FF
+       var Lb;
+       return (null === (Lb = kb) || void 0 === Lb ? void 0 : Lb.name) === bb ? kb.stepsDone : Gb
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L304-L306` → after: `L28115-L28121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28115-L28121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28115-L28121) · [Before (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L304-L306)

```diff
-     function eF() {
-       const FF = fF;
-       return fF = 0, FF
+     function gb(bb, Lb) {
+       if (! function(bb) {
+           return kb ? kb.name === bb : "welcome" === bb
+         }(bb) || !zb(Lb) || Pb(bb).has(Lb)) return !1;
+       if (kb) return !0;
+       const Qb = Ab[Lb];
+       return Qb ? !Nb()[Qb] || Tb.has(Lb) : !Nb()[Fb[bb]]
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L310-L312` → after: `L28125-L28126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28125-L28126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28125-L28126) · [Before (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L310-L312)

```diff
-       return zF.add(FF), () => {
-         zF.delete(FF)
-       }
+       var Lb;
+       return null !== (Lb = xb(bb).find((Lb => gb(bb, Lb)))) && void 0 !== Lb ? Lb : null
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L316-L318` → after: `L28130-L28131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28130-L28131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28130-L28131) · [Before (L316-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L316-L318)

```diff
-       return BF.add(FF), () => {
-         BF.delete(FF)
-       }
+       var Lb;
+       sb(Fb[bb]), (null === (Lb = kb) || void 0 === Lb ? void 0 : Lb.name) === bb && (kb = null)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L321-L322` → after: `L28134-L28139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28134-L28139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28134-L28139) · [Before (L321-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L321-L322)

```diff
-     function CF() {
-       QF = 0, YF = 0, rF = -1
+     function Kb(bb) {
+       const Lb = (kb ? [kb.name] : ["welcome", "docsOverview"]).find((Lb => Jb(Lb) === bb));
+       if (!Lb) return;
+       Pb(Lb).add(bb);
+       const Qb = Ab[bb];
+       Qb && (sb(Qb), kb || Tb.add(bb)), null === Jb(Lb) && eb(Lb), lb()
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L326-L329` → after: `L28143-L28147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28143-L28147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28143-L28147) · [Before (L326-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L326-L329)

```diff
-       if ("paced" === FF) return YF += cF, null;
-       if ("drawn" !== FF && "skipped" !== FF) return null;
-       const IF = cF + YF;
-       return YF = 0, IF
+       const Qb = xb(bb),
+         Yb = Pb(bb);
+       for (let Vb = Qb.indexOf(Lb) - 1; Vb >= 0; Vb--)
+         if (Yb.has(Qb[Vb]) && zb(Qb[Vb])) return Qb[Vb];
+       return null
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L332-L378` → after: `L28150-L28151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28150-L28151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28150-L28151) · [Before (L332-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L332-L378)

```diff
-     function aF(FF, cF, IF, sF) {
-       const AF = (0, KF.g)(cF),
-         uF = FF > 0 ? performance.now() : 0;
-       for (let KF = 0; KF < FF; KF++)
-         for (const FF of zF) try {
-           FF()
-         } catch (iF) {
-           sF(iF)
-         }
-       if (FF > 0 && MF(performance.now() - uF), null !== IF) {
-         for (const FF of GF) try {
-           FF(IF)
-         } catch (iF) {
-           sF(iF)
-         }
-         QF += IF
- ... (31 more removed lines; see GitHub link above)
+     function Mb(bb, Lb) {
+       return null !== pb(bb, Lb)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L390-L395` → after: `L28154-L28156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28154-L28156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28154-L28156) · [Before (L390-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L390-L395)

```diff
-     function AF(FF) {
-       let {
-         action: cF,
-         flags: IF
-       } = FF;
-       return "mid-fire" === cF && 0 !== (IF & KF.b.AltLeftClick)
+     function ob(bb, Lb) {
+       const Qb = pb(bb, Lb);
+       Qb && (Pb(bb).delete(Qb), lb())
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L400-L402` → after: `L28160-L28163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28160-L28163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28160-L28163) · [Before (L400-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L400-L402)

```diff
-       return uF.add(FF), () => {
-         uF.delete(FF)
-       }
+       eb(bb), "welcome" === bb && xb("welcome").forEach((bb => {
+         const Lb = Ab[bb];
+         Lb && sb(Lb)
+       })), lb()
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L689-L708` → after: `L28168-L28175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28168-L28175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28168-L28175) · [Before (L689-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L689-L708)

```diff
-         jump: [188],
-         crouch: [189],
-         SwapCameraZoom: [190],
-         Zoom: [191],
-         "primary-fire": [195],
-         "alt-fire": [196]
-       },
-       iF = [16]
-   },
-   44196: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => rF,
-       f: () => oF,
-       h: () => bF
-     });
-     var KF = IF(6512),
- ... (4 more removed lines; see GitHub link above)
+         name: bb,
+         stepsDone: new Set
+       }, lb()
+     }
+ 
+     function Eb() {
+       (kb || 0 !== Gb.size || 0 !== Tb.size) && (kb = null, Gb.clear(), Tb.clear(), lb())
+     }
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L710-L716` → after: `L28177-L28179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28177-L28179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28177-L28179) · [Before (L710-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L710-L716)

```diff
-     function bF(FF) {
-       uF = !0;
-       try {
-         FF()
-       } finally {
-         uF = !1
-       }
+     function Ob(bb, Lb) {
+       const Qb = Lb ? bb : Xb === bb ? null : Xb;
+       Qb !== Xb && (Xb = Qb, lb())
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L720-L734` → after: `L28183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28183) · [Before (L720-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L720-L734)

```diff
-       if (uF) return !1;
-       switch (FF) {
-         case KF.P.MouseDown:
-         case KF.P.MouseUp:
-         case KF.P.TouchStart:
-         case KF.P.TouchEnd:
-         case KF.P.TouchCancel:
-         case KF.P.TouchButton:
-           return !0;
-         case KF.P.KeyDown:
-         case KF.P.KeyUp:
-           return 0 === (cF & sF.e.Repeat) && !(0, AF.e)(document.activeElement);
-         default:
-           return !1
-       }
+       ib.has(bb) === Lb && (Lb ? ib.delete(bb) : ib.add(bb), lb())
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L738-L740` → after: `L28187-L28189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28187-L28189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28187-L28189) · [Before (L738-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L738-L740)

```diff
-       iF || (iF = !0, queueMicrotask((() => {
-         iF = !1, FF()
-       })))
+       return ab.add(bb), () => {
+         ab.delete(bb)
+       }
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L743` → after: `L28192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28192) · [Before (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L743)

```diff
-   6526: (FF, cF, IF) => {
+   40156: (bb, Lb, Qb) => {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L746-L747` → after: `L28195-L28197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28195-L28197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28195-L28197) · [Before (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L746-L747)

```diff
-       e: () => uF,
-       i: () => oF
+       f: () => wb,
+       g: () => ib,
+       k: () => mb
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L749-L751` → after: `L28199-L28217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28199-L28217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28199-L28217) · [Before (L749-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L749-L751)

```diff
-     var KF = IF(3736),
-       sF = IF(3740);
-     const AF = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
+     var Yb = Qb(23),
+       Vb = Qb(3789),
+       Hb = Qb(3796),
+       Sb = Qb(3798),
+       rb = Qb(3961),
+       fb = Qb(30);
+ 
+     function mb(bb, Lb) {
+       return (!(0, Sb.e)() || 0 === bb && 0 === Lb) && (0, Hb.s)(Vb.f.Joystick, 0, bb, Lb, 0)
+     }
+     const Ab = {
+       Action1: 1,
+       Action2: 2,
+       Action3: 3,
+       Attack: 4,
+       Use: 5,
+ ... (3 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L754` → after: `L28220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28220) · [Before (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L754)

```diff
-       return FF instanceof HTMLElement && (!!(FF.isContentEditable || FF instanceof HTMLTextAreaElement || FF instanceof HTMLSelectElement) || FF instanceof HTMLInputElement && !AF.has(FF.type))
+       return bb.classList.contains("TouchKeyHit") && Xb() ? null : bb.firstElementChild
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L758-L777` → after: `L28224-L28240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28224-L28240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28224-L28240) · [Before (L758-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L758-L777)

```diff
-       let cF = null;
-       const IF = IF => {
-           const sF = uF(IF);
-           sF !== cF && (cF = sF, FF(KF.h.UiCapture, KF.x.Keyboard, 0, 0, sF ? KF.x.Keyboard : 0))
-         },
-         sF = FF => {
-           IF(FF.target)
-         },
-         AF = FF => {
-           IF(FF.relatedTarget)
-         },
-         iF = () => {
-           IF(document.activeElement)
-         },
-         bF = {
-           capture: !0,
- ... (4 more removed lines; see GitHub link above)
+       return bb.classList.contains("TouchKeyHit") && !bb.classList.contains("CanvasZone") ? {
+         whole: !Xb(),
+         keyBox: null
+       } : {
+         whole: !1,
+         keyBox: Gb(Fb(bb))
+       }
+     }
+ 
+     function Xb() {
+       return document.documentElement.classList.contains(rb.h)
+     }
+ 
+     function Gb(bb) {
+       return !(bb instanceof HTMLElement) || bb.offsetWidth <= 0 || bb.offsetHeight <= 0 ? null : {
+         width: bb.offsetWidth,
+ ... (1 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L783-L788` → after: `L28245-L28246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28245-L28246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28245-L28246) · [Before (L783-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L783-L788)

```diff
-       var IF;
-       let KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
-       bF.set(KF, (null !== (IF = bF.get(KF)) && void 0 !== IF ? IF : 0) & ~FF | cF & FF);
-       let AF = 0;
-       for (const sF of bF.values()) AF |= sF;
-       return (0, sF.I)(FF, AF & FF)
+       const Qb = bb => Math.min(65535, Math.round(4 * bb));
+       return (Qb(bb) | Qb(Lb) << 16) >>> 0
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L791-L797` → after: `L28322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28322) · [Before (L791-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L791-L797)

```diff
-   44241: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => KF
-     });
-     const KF = 2e3
-   },
-   44036: (FF, cF, IF) => {
+   39147: (bb, Lb, Qb) => {
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L799-L808` → after: `L28324-L28325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28324-L28325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28324-L28325) · [Before (L799-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L799-L808)

```diff
-       C: () => LF,
-       D: () => eF,
-       G: () => fF,
-       I: () => xF,
-       M: () => tF,
-       Q: () => RF,
-       T: () => BF,
-       U: () => DF,
-       Y: () => qF,
-       ab: () => YF,
+       b: () => ab,
+       d: () => Fb,
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L810-L815` → after: `L28327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28327) · [Before (L810-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L810-L815)

```diff
-       eb: () => XF,
-       f: () => TF,
-       fb: () => SF,
-       g: () => PF,
-       hb: () => JF,
-       ib: () => VF,
+       h: () => Xb,
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L820-L822` → after: `L28331-L28332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28331-L28332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28331-L28332) · [Before (L820-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L820-L822)

```diff
-       s: () => CF,
-       w: () => MF,
-       z: () => dF
+       q: () => ib,
+       s: () => Gb
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L824-L854` → after: `L28334-L28341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28334-L28341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28334-L28341) · [Before (L824-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L824-L854)

```diff
-     var KF = IF(3302);
-     const sF = {
-       Chat: 49,
-       UiRequestResponded: 91,
-       CodeCollab: 89,
-       SetCustomLobbyBlock: 60,
-       UpdateBook: 56,
-       UpdateBoard: 33,
-       UpdateMyCosmetic: 45,
-       PlayEmote: 90,
-       ReqDiscordReportKey: 9,
-       UserReport: 11,
-       LobbyReport: 12,
-       CustomGameReport: 13,
-       IgnoreUser: 34,
-       ShopMenuChanged: 26,
- ... (15 more removed lines; see GitHub link above)
+     const Yb = 30,
+       Vb = 4;
+     let Hb = 0,
+       Sb = [],
+       rb = !1,
+       fb = !1,
+       mb = Number.NEGATIVE_INFINITY,
+       Ab = [];
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L856-L857` → after: `L28343-L28348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28343-L28348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28343-L28348) · [Before (L856-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L856-L857)

```diff
-     function AF(FF, cF) {
-       return !ArrayBuffer.isView(FF) || FF instanceof DataView ? Array.isArray(FF) ? FF.map((FF => cF(FF))) : FF : Array.from(FF, (FF => cF(FF)))
+     function Fb() {
+       0 === Hb && (rb = !1, fb = !1), Hb++;
+       let bb = !1;
+       return () => {
+         bb || (bb = !0, Hb--)
+       }
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L860-L864` → after: `L28351-L28359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28351-L28359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28351-L28359) · [Before (L860-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L860-L864)

```diff
-     function uF(FF) {
-       if ("string" !== typeof FF) return FF;
-       for (let cF = 0; cF < FF.length; cF++) {
-         const IF = FF.charCodeAt(cF);
-         if (IF >= 55296 && IF <= 57343) return bF.decode(iF.encode(FF))
+     function wb() {
+       let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yb;
+       Hb + Sb.length === 0 && (rb = !1);
+       const Lb = {
+         fps: bb
+       };
+       return Sb.push(Lb), () => {
+         const bb = Sb.indexOf(Lb);
+         bb >= 0 && Sb.splice(bb, 1)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L877` → after: `L28372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28372) · [Before (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L877)

```diff
-       return null === FF || "object" !== typeof FF ? FF : [uF(FF.policy), uF(FF.kb)]
+       rb = bb
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L880-L881` → after: `L28375-L28376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28375-L28376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28375-L28376) · [Before (L880-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L880-L881)

```diff
-     function kF(FF) {
-       return null === FF || "object" !== typeof FF ? FF : [AF(FF.Cc, oF), AF(FF.Su, oF)]
+     function kb() {
+       return Hb > 0
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L885-L886` → after: `L28380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28380) · [Before (L885-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L885-L886)

```diff
-       return null === (cF = FF) || "object" !== typeof cF ? cF : [uF(cF.FG), uF(cF.cG)];
-       var cF
+       return !(Hb + Sb.length > 0 && (rb || bb - mb < 1e3 / Math.min(Hb > 0 ? Yb : 1 / 0, ...Sb.map((bb => bb.fps))) - Vb)) && (mb = bb, !0)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L890-L891` → after: `L28384-L28386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28384-L28386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28384-L28386) · [Before (L890-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L890-L891)

```diff
-       return null === (cF = FF) || "object" !== typeof cF ? cF : [cF.id, cF.Ib];
-       var cF
+       return Ab.push(bb), () => {
+         Ab = Ab.filter((Lb => Lb !== bb))
+       }
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L895-L896` → after: `L28402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28402) · [Before (L895-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L895-L896)

```diff
-       return null === (cF = FF) || "object" !== typeof cF ? cF : [cF.rA, uF(cF.GA), cF.kA, uF(cF.zA), cF.VA, cF.tA, cF.Xr, uF(cF.yr), uF(cF.lr)];
-       var cF
+       return "fetch" === bb || "timeout" === bb || "integrity" === bb ? "download" : "browser"
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L899-L901` → after: `L28416-L28441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28416-L28441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28416-L28441) · [Before (L899-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L899-L901)

```diff
-     function BF(FF) {
-       return null === (cF = FF) || "object" !== typeof cF ? cF : [AF(cF.Hr, oF), cF.Ur];
-       var cF
+     function Hb(bb, Lb) {
+       return "download" === bb ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === bb || "noContext" === bb || "graphicsLost" === bb ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${bb}Title`,
+         help: `wasmUnsupported:${bb}Help${Lb?"App":""}`,
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+ ... (10 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L904-L906` → after: `L28444-L28448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28444-L28448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28444-L28448) · [Before (L904-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L904-L906)

```diff
-     function JF(FF) {
-       return null === (cF = FF) || "object" !== typeof cF ? cF : [AF(cF.Ai, (FF => uF(FF))), uF(cF.ui), cF.ii];
-       var cF
+     function Sb(bb, Lb) {
+       return {
+         ...Hb(bb, Lb),
+         help: Lb ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${bb}StillHelp`
+       }
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L910-L911` → after: `L28452-L28460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28452-L28460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28452-L28460) · [Before (L910-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L910-L911)

```diff
-       return null === (cF = FF) || "object" !== typeof cF ? cF : [AF(cF.Zi, oF), uF(cF.ji), uF(cF.Ni), cF.wi];
-       var cF
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${bb}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       }
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L914-L916` → after: `L28463-L28505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28463-L28505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28463-L28505) · [Before (L914-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L914-L916)

```diff
-     function VF(FF) {
-       return null === (cF = FF) || "object" !== typeof cF ? cF : [uF(cF.HI), uF(cF.OI)];
-       var cF
+     function fb(bb, Lb) {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: Lb ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: bb.code
+         },
+         discordLink: Lb,
+         confirm: "general:reload",
+         cancel: "general:back"
+       }
+     }
+ 
+     function mb() {
+       return {
+ ... (27 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L920-L921` → after: `L28509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28509) · [Before (L920-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L920-L921)

```diff
-       return null === (cF = FF) || "object" !== typeof cF ? cF : [uF(cF.Mi)];
-       var cF
+       return [bb[0] + .5, bb[1] + .5, bb[2] + .5]
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L925` → after: `L28527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28527) · [Before (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L925)

```diff
-       return uF(FF)
+       return `${Yb}${bb}`
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L929-L930` → after: `L28531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28531) · [Before (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L929-L930)

```diff
-       return null === (cF = FF) || "object" !== typeof cF ? cF : [uF(cF.GG), uF(cF.kG), uF(cF.policy), uF(cF.kb), AF(cF.QG, (FF => uF(FF)))];
-       var cF
+       return bb.slice(Yb.length)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L934` → after: `L28535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28535) · [Before (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L934)

```diff
-       return GF(FF)
+       return bb.startsWith(Vb("game-server-"))
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L938` → after: `L28539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28539) · [Before (L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L938)

```diff
-       return GF(FF)
+       return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(bb)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L942-L943` → after: `L28550-L28551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28550-L28551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28550-L28551) · [Before (L942-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L942-L943)

```diff
-       return null === (cF = FF) || "object" !== typeof cF ? cF : [uF(cF.cb)];
-       var cF
+       var Lb, Qb;
+       return null !== (Lb = null === (Qb = (0, Yb.n)(bb)) || void 0 === Qb ? void 0 : Qb.defaultListedVariation) && void 0 !== Lb ? Lb : bb
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L951-L952` → after: `L28675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28675) · [Before (L951-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L951-L952)

```diff
-       return null === (cF = FF) || "object" !== typeof cF ? cF : [uF(cF.iG), uF(cF.bG)];
-       var cF
+       return Vb.includes(bb)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L956` → after: `L28679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28679) · [Before (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L956)

```diff
-       return uF(FF)
+       return bb === Yb.g || bb === Yb.j
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L959-L960` → after: `L28682-L28683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28682-L28683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28682-L28683) · [Before (L959-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L959-L960)

```diff
-     function xF(FF) {
-       return kF(FF)
+     function rb(bb, Lb) {
+       return bb === Yb.g && Lb === Yb.j || bb === Yb.j && Lb === Yb.g
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L964` → after: `L28687-L28689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28687-L28689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28687-L28689) · [Before (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L964)

```diff
-       return kF(FF)
+       const Lb = Yb.j in bb,
+         Qb = Yb.g in bb;
+       return Lb && Qb ? null : Lb ? Yb.j : Qb ? Yb.g : null
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L967-L969` → after: `L28692-L28694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28692-L28694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28692-L28694) · [Before (L967-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L967-L969)

```diff
-     function qF(FF) {
-       return null === (cF = FF) || "object" !== typeof cF ? cF : [uF(cF.Kb)];
-       var cF
+     function mb(bb, Lb, Qb) {
+       const Yb = `${Lb}/`;
+       return bb.filter((bb => bb.startsWith(Yb))).map((bb => [bb, `${Qb}/${bb.slice(Yb.length)}`]))
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L972-L976` → after: `L28697-L28700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28697-L28700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28697-L28700) · [Before (L972-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L972-L976)

```diff
-     function PF(FF) {
-       return (rF ??= (0, KF.e)().map((FF => FF.name)), rF).map((cF => {
-         return "string" === typeof(IF = FF[cF]) ? uF(IF) : AF(IF, oF);
-         var IF
-       }))
+     function Ab(bb, Lb) {
+       let Qb = 0;
+       for (const [Yb, Vb] of Object.entries(bb)) Yb !== Lb && (Qb += Vb.length);
+       return Qb
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L980` → after: `L28705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28705) · [Before (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L980)

```diff
-       return uF(FF)
+       return `${Fb}${bb}`
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L983-L985` → after: `L28708-L28709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28708-L28709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28708-L28709) · [Before (L983-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L983-L985)

```diff
-     function dF(FF) {
-       return null === (cF = FF) || "object" !== typeof cF ? cF : [uF(cF.Sb), uF(cF.Vb)];
-       var cF
+     function Xb(bb, Lb) {
+       return `/node_modules/@plugins/${bb}/${Lb}`
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L989-L990` → after: `L28713-L28717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28713-L28717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28713-L28717) · [Before (L989-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L989-L990)

```diff
-       return null === (cF = FF) || "object" !== typeof cF ? cF : [cF.ub, cF.ib, cF.bb];
-       var cF
+       if (!bb.startsWith(Fb)) return null;
+       const Lb = bb.slice(Fb.length);
+       return function(bb) {
+         return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(bb)
+       }(Lb) ? Lb : null
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L993` → after: `L28720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28720) · [Before (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L993)

```diff
-   44243: (FF, cF, IF) => {
+   40371: (bb, Lb, Qb) => {
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L996-L997` → after: `L28723-L28726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28723-L28726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28723-L28726) · [Before (L996-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L996-L997)

```diff
-       e: () => AF,
-       h: () => sF
+       f: () => Vb,
+       g: () => Sb,
+       j: () => fb,
+       k: () => Hb
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L999` → after: `L28728-L28731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28728-L28731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28728-L28731) · [Before (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L999)

```diff
-     let KF = null;
+     var Yb = Qb(3808);
+     const Vb = 5,
+       Hb = "[SCHEMATIC]",
+       Sb = 1024e4;
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L1002` → after: `L28734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28734) · [Before (L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L1002)

```diff
-       KF = FF
+       return bb.endsWith(".bloxdschem") && (0, Yb.p)(bb.slice(0, -11) + ".ts") && bb.length <= 64
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L1006-L1017` → after: `L28738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28738) · [Before (L1006-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L1006-L1017)

```diff
-       KF === FF && (KF = null)
-     }
- 
-     function uF() {
-       var FF;
-       null === (FF = KF) || void 0 === FF || FF()
-     }
-   },
-   44173: (FF, cF, IF) => {
-     function KF(FF, cF) {
-       if (!Object.prototype.hasOwnProperty.call(FF, cF)) throw new TypeError("attempted to use private field on non-instance");
-       return FF
+       return Object.fromEntries(Object.keys(bb).map((bb => [bb, Hb])))
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L1023` → after: `L28741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28741) · [Before (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L1023)

```diff
-   44182: (FF, cF, IF) => {
+   6878: (bb, Lb, Qb) => {
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L1025` → after: `L28743-L28747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28743-L28747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28743-L28747) · [Before (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L1025)

```diff
-       e: () => sF
+       e: () => Vb,
+       g: () => Yb,
+       k: () => Hb,
+       l: () => fb,
+       o: () => Sb
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L1027` → after: `L28749-L28896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28749-L28896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28749-L28896) · [Before (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L1027)

```diff
-     var KF = 0;
+     const Yb = ["sine", "triangle", "square", "sawtooth"],
+       Vb = 55,
+       Hb = {
+         soft: {
+           waveform: "sine",
+           pitchHz: 300,
+           glideSemitones: -.5,
+           durationMs: 80,
+           attackMs: 6,
+           releaseMs: 18,
+           lowpassHz: null,
+           volume: .6,
+           intonation: {
+             variationSemitones: 1.2,
+             declineSemitones: 1.5,
+             questionRiseSemitones: 3.5,
+ ... (132 more added lines; see GitHub link above)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L1030` → after: `L28899-L28920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R28899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L28899-L28920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/114.js#L28899-L28920) · [Before (L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/114.js#L1030)

```diff
-       return "__private_" + KF++ + "_" + FF
+       const Lb = rb(bb.durationMs, 10, 500),
+         Qb = rb(bb.attackMs, 0, Lb),
+         {
+           intonation: Vb
+         } = bb;
+       return {
+         waveform: Yb.includes(bb.waveform) ? bb.waveform : "sine",
+         pitchHz: rb(bb.pitchHz, 20, 4e3),
+         glideSemitones: rb(bb.glideSemitones, -24, 24),
+         durationMs: Lb,
+         attackMs: Qb,
+         releaseMs: rb(bb.releaseMs, 0, Lb - Qb),
+         lowpassHz: null === bb.lowpassHz ? null : rb(bb.lowpassHz, 20, 2e4),
+         volume: rb(bb.volume, 0, 2),
+         intonation: {
+           variationSemitones: rb(Vb.variationSemitones, 0, 6),
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/115.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/115.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/115.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/115.js#L4-L6)

```diff
-   44e3: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       startWasmPadGameplay: () => HF
+   6799: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Nb,
+       e: () => ib
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L8-L51` → after: `L9-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L9-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/115.js#L9-L98) · [Before (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/115.js#L8-L51)

```diff
-     IF(44002);
-     var KF = IF(44006),
-       sF = IF(44022),
-       AF = IF(2331),
-       uF = IF(44027),
-       iF = IF(6512),
-       bF = IF(6495),
-       oF = IF(44031),
-       rF = IF(39086),
-       GF = IF(6523),
-       kF = IF(44096),
-       QF = IF(3740),
-       YF = IF(10844),
-       zF = IF(44010),
-       BF = IF(10826),
-       JF = IF(42118);
- ... (28 more removed lines; see GitHub link above)
+     var Yb = Qb(1660),
+       Vb = Qb(30);
+     var Hb = Qb(445);
+     var Sb = Qb(745);
+     var rb = Qb(3789),
+       fb = Qb(6805),
+       mb = Qb(6824),
+       Ab = Qb(6832);
+     class Fb {
+       constructor(bb, Lb, Qb, Yb, Vb, Hb) {
+         this.id = bb, this.type = Lb, this.parameters = Qb, this.tearDownNotification = Yb, this.onDonePromise = Vb, this.resolveRequest = Hb
+       }
+     }
+     const wb = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
+     class Xb {
+       constructor(bb, Lb, Qb, Yb, Vb, Hb) {
+ ... (74 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L53-L55` → after: `L100-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L100-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/115.js#L100-L131) · [Before (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/115.js#L53-L55)

```diff
-       PF = () => {
-         const FF = (0, rF.k)();
-         return null !== FF && void 0 !== FF && FF.isCoreRunning ? FF : null
+       timedClick: class {
+         constructor(bb, Lb, Qb) {
+           var Yb;
+           this.resolveRequest = Lb, this.tearDownNotification = Qb, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = bb, this.timeWindowMs = null !== (Yb = this.parameters.AQ) && void … [truncated]
+         }
+         handleMouseInput(bb) {
+           if (!bb || this.isCompleted) return;
+           Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
+         }
+         handleTick() {
+           if (this.isCompleted) return;
+           Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
+         }
+         complete(bb) {
+           this.isCompleted = !0, this.resolveRequest(bb)
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L57-L78` → after: `L133-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L133-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/115.js#L133-L193) · [Before (L57-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/115.js#L57-L78)

```diff
-       TF = FF => uF.C.playerFlags(FF.api.apiView, 0),
-       dF = FF => null !== FF && uF.C.targetBlockId(FF.api.apiView, 0) !== uF.gd,
-       XF = () => {
-         const FF = (0, YF.b)(),
-           cF = new zF.e;
-         let IF = !1;
-         const KF = (FF, cF) => {
-             (0, QF.x)(iF.P.PadLook, uF.Cd.Rate, FF, cF, 0)
-           },
-           sF = () => {
-             IF = !1, cF.reset(), KF(0, 0)
-           };
-         return {
-           update: (sF, AF, bF) => {
-             IF || (FF.discardPending(), IF = !0);
-             const oF = (0, zF.o)(cF, sF, AF, bF, performance.now());
- ... (6 more removed lines; see GitHub link above)
+       gravityBar: class {
+         constructor(bb, Lb, Qb) {
+           var Yb;
+           this.resolveRequest = Lb, this.tearDownNotification = Qb, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirect … [truncated]
+           const Vb = bb;
+           this.parameters = {
+             ...Vb,
+             TQ: Hb.b.clamp(Vb.TQ, .05, 1)
+           }, this.progress = null !== (Yb = Vb.YQ) && void 0 !== Yb ? Yb : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
+         }
+         handleMouseInput(bb) {
+           this.isMouseDown = bb
+         }
+         handleTick(bb) {
+           this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(bb))
+         }
+ ... (45 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L81-L83` → after: `L196-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L196-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/115.js#L196-L242) · [Before (L81-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/115.js#L81-L83)

```diff
-       yF = () => {
-         const FF = PF();
-         return null !== FF && 0 !== (TF(FF) & uF.Jd.PadSneakToggled)
+       precisionBar: class {
+         constructor(bb, Lb, Qb) {
+           var Yb, Vb, Sb, rb, fb;
+           this.resolveRequest = Lb, this.tearDownNotification = Qb, this.startTime = void 0, this.speed = void 0, this.xQ = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
+           const mb = bb;
+           this.parameters = {
+             ...mb,
+             speed: null !== (Yb = mb.speed) && void 0 !== Yb ? Yb : .5,
+             xQ: Hb.b.clamp(mb.xQ, .05, 1),
+             label: null !== (Vb = mb.label) && void 0 !== Vb ? Vb : [{
+               str: "Click when the marker is within the green zone."
+             }],
+             icon: null !== (Sb = mb.icon) && void 0 !== Sb ? Sb : null,
+             scale: null !== (rb = mb.scale) && void 0 !== rb ? rb : 1,
+             rotation: null !== (fb = mb.rotation) && void 0 !== fb ? fb : 0
+           }, this.speed = this.parameters.speed, this.xQ = this.parameters.xQ, this.startTime = Date.now()
+ ... (31 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L85-L89` → after: `L244-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L244-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/115.js#L244-L269) · [Before (L85-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/115.js#L85-L89)

```diff
-       lF = () => {
-         const FF = (FF => {
-           const cF = FF => function() {
-             return (0, kF.c)(), FF(...arguments)
-           };
+       rhythmClick: class {
+         constructor(bb, Lb, Qb) {
+           this.resolveRequest = Lb, this.tearDownNotification = Qb, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = bb, this.shrinkStartT … [truncated]
+         }
+         handleMouseInput(bb) {
+           if (!bb || this.isCompleted) return;
+           const Lb = this.getOuterCircleProgress();
+           if (Lb <= this.parameters.eQ && Lb >= -this.parameters.eQ) {
+             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.gQ) return void this.complete(!0)
+           } else this.handleMiss();
+           this.shrinkStartTime = Date.now()
+         }
+         handleMiss() {
+           this.misses++, this.lastClickResult = !1, !(0, Sb.I)(this.parameters.KQ) && this.misses > this.parameters.KQ ? this.complete(!1) : this.shrinkStartTime = Date.now()
+         }
+         handleTick() {
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L91-L120` → after: `L271-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L271-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/115.js#L271-L280) · [Before (L91-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/115.js#L91-L120)

```diff
-             primaryFireDown: cF((FF => (CF(VF, uF.yd.Down | (FF ? uF.yd.Repeat : 0)), 0))),
-             primaryFireUp: cF((() => {
-               aF(VF)
-             })),
-             altFireDown: cF((() => (xF(tF), 0))),
-             altFireUp: cF((() => {
-               aF(tF)
-             })),
-             jumpDown: cF((() => {
-               qF(pF)
-             })),
-             specialActionDown: cF((FF => {
-               xF(LF[FF])
-             })),
-             specialActionUp: cF((FF => {
-               aF(LF[FF])
- ... (14 more removed lines; see GitHub link above)
+             type: this.type,
+             parameters: this.parameters,
+             state: {
+               outerCircleProgress: this.getOuterCircleProgress(),
+               successes: this.successes,
+               gQ: this.parameters.gQ,
+               misses: this.misses,
+               lastClickResult: this.lastClickResult
+             },
+             isActive: !0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L122-L199` → after: `L282-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L282-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/115.js#L282-L316) · [Before (L122-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/115.js#L122-L199)

```diff
-         })(PF);
-         let cF = !1,
-           IF = null;
-         const KF = () => {
-           var FF;
-           null === (FF = IF) || void 0 === FF || FF(), IF = null
-         };
-         return {
-           bodies: () => FF,
-           look: XF(),
-           move: (FF, IF) => {
-             var sF;
-             KF();
-             const {
-               bits: AF,
-               flips: iF
- ... (62 more removed lines; see GitHub link above)
+         }
+         tearDown() {
+           this.tearDownNotification()
+         }
+       }
+     };
+ 
+     function ab() {
+       (0, Ab.i)(rb.t.Qte, kb ? rb.t.Qte : 0), kb ? Vb.i.YF("qteStateUpdated", kb.getState()) : Vb.i.YF("qteStateUpdated", {
+         type: null,
+         typeSpecificParameters: null,
+         isActive: !1
+       })
+     }
+     class lb {
+       constructor(bb, Lb) {
+ ... (19 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L201-L204` → after: `L318-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L318-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/115.js#L318-L333) · [Before (L201-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/115.js#L201-L204)

```diff
-           },
-           pressTouchButton: FF => {
-             FF ? xF(DF) : aF(DF)
-           }
+           })),
+           rb = Promise.race([Hb, Sb]).then((() => {})),
+           fb = new Fb(bb, Lb, Qb, Vb, rb, Yb);
+         return Tb.set(bb, fb), Gb.enqueue(fb), kb || this.processNextQTE(), lb.create(Hb, Sb, Vb)
+       }
+       static async processNextQTE() {
+         if (kb || Gb.sF()) return void(Gb.sF() && kb && (kb = null, ab()));
+         const bb = await Gb.dequeue();
+         if (!Tb.has(bb.id)) return void await this.processNextQTE();
+         Tb.delete(bb.id);
+         const Lb = new Xb(bb.id, bb.type, bb.parameters, bb.resolveRequest, bb.onDonePromise, bb.tearDownNotification);
+         kb = Lb, ab();
+         try {
+           await Lb.waitUntilDone()
+         } catch (Qb) {
+           console.error("Error while waiting for QTE to resolve:", Qb.stack)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L206-L212` → after: `L335-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L335-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/115.js#L335-L347) · [Before (L206-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/115.js#L206-L212)

```diff
-       },
-       HF = () => {
-         const FF = (0, sF.e)(lF()),
-           cF = (0, KF.c)(),
-           IF = null;
-         return () => {
-           FF(), cF(), null === IF || void 0 === IF || IF()
+         kb === Lb && (kb.cleanup(), kb = null, ab()), await this.processNextQTE()
+       }
+       static cancelQTE(bb) {
+         if (kb && kb.id === bb) return kb.tearDown(), kb = null, ab(), void this.processNextQTE();
+         const Lb = Tb.get(bb);
+         Lb && (Tb.delete(bb), Lb.tearDownNotification())
+       }
+       static getCurrentState() {
+         return kb ? kb.getState() : {
+           type: null,
+           parameters: null,
+           state: null,
+           isActive: !1
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L216` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/115.js#L357) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/115.js#L216)

```diff
-   6495: (FF, cF, IF) => {
+   6805: (bb, Lb, Qb) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L219-L228` → after: `L361-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L361-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/115.js#L361-L370) · [Before (L219-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/115.js#L219-L228)

```diff
-       C: () => CF,
-       F: () => SF,
-       H: () => uF,
-       L: () => iF,
-       P: () => eF,
-       b: () => MF,
-       d: () => tF,
-       h: () => aF,
-       i: () => xF,
-       m: () => JF,
+       E: () => ab,
+       G: () => Sb,
+       K: () => rb,
+       N: () => gb,
+       c: () => Pb,
+       f: () => Nb,
+       g: () => Mb,
+       j: () => pb,
+       k: () => ib,
+       n: () => xb,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L230-L232` → after: `L372-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/115.js#L372-L373) · [Before (L230-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/115.js#L230-L232)

```diff
-       r: () => VF,
-       t: () => RF,
-       x: () => DF
+       s: () => sb,
+       w: () => Jb
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L234` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/115.js#L375) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/115.js#L234)

```diff
-     var KF = IF(6499);
+     var Yb = Qb(6811);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L243` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/115.js#L384) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/115.js#L243)

```diff
-       AF = null !== FF && void 0 !== FF ? FF : sF
+       Hb = null !== bb && void 0 !== bb ? bb : Vb
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L335` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/115.js#L476) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/115.js#L335)

```diff
-       const AF = (0, KF.g)(cF),
+       const Hb = (0, Yb.j)(Lb),
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L367` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/115.js#L508) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/115.js#L367)

```diff
-   6523: (FF, cF, IF) => {
+   6824: (bb, Lb, Qb) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L370-L372` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/115.js#L511) · [Before (L370-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/115.js#L370-L372)

```diff
-       g: () => AF,
-       h: () => uF,
-       j: () => KF,
+       i: () => Hb,
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L647` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/115.js#L825) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/115.js#L647)

```diff
-   44096: (FF, cF, IF) => {
+   6832: (bb, Lb, Qb) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L649-L670` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/115.js#L827) · [Before (L649-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/115.js#L649-L670)

```diff
-       c: () => uF,
-       f: () => AF,
-       j: () => sF
-     });
-     let KF = null;
- 
-     function sF(FF) {
-       KF = FF
-     }
- 
-     function AF(FF) {
-       KF === FF && (KF = null)
-     }
- 
-     function uF() {
-       var FF;
- ... (6 more removed lines; see GitHub link above)
+       b: () => rb,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L674-L675` → after: `L831-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/115.js#L831-L832) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/115.js#L674-L675)

```diff
-     var KF = IF(3736),
-       sF = IF(3740);
+     var Yb = Qb(3789),
+       Vb = Qb(3796);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L686` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/115.js#L843) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/115.js#L686)

```diff
-           sF !== cF && (cF = sF, FF(KF.h.UiCapture, KF.x.Keyboard, 0, 0, sF ? KF.x.Keyboard : 0))
+           Vb !== Lb && (Lb = Vb, bb(Yb.f.UiCapture, Yb.t.Keyboard, 0, 0, Vb ? Yb.t.Keyboard : 0))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L710` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/115.js#L867) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/115.js#L710)

```diff
-       bF.set(KF, (null !== (IF = bF.get(KF)) && void 0 !== IF ? IF : 0) & ~FF | cF & FF);
+       fb.set(Yb, (null !== (Qb = fb.get(Yb)) && void 0 !== Qb ? Qb : 0) & ~bb | Lb & bb);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L713-L718` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/115.js#L870) · [Before (L713-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/115.js#L713-L718)

```diff
-       return (0, sF.I)(FF, AF & FF)
-     }
-   },
-   39930: (FF, cF, IF) => {
-     function KF(FF) {
-       return FF.includes("Leaf Bed")
+       return (0, Vb.x)(bb, Hb & bb)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/116.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/116.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L2)

```diff
- export const ids = [116];
+ export const ids = [11, 15, 16, 18, 19, 21, 23, 25, 26, 29, 32, 116];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L4-L31` → after: `L5-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L5-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L5-L290) · [Before (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L4-L31)

```diff
-   6512: (FF, cF, IF) => {
-     IF.d(cF, {
-       $b: () => ZF,
-       A: () => fF,
-       Ab: () => qF,
-       Db: () => dF,
-       E: () => uF,
-       Gb: () => jF,
-       Hb: () => nF,
-       I: () => iF,
-       Ib: () => UF,
-       Lb: () => XF,
-       M: () => KF,
-       N: () => AF,
-       Nb: () => HF,
-       P: () => RF,
- ... (12 more removed lines; see GitHub link above)
+   42939: (bb, Lb, Qb) => {
+     var Yb = {
+       "./bedwars/bedwarsClient": 42947,
+       "./bridgeBattle/bridgeBattleClient": 43055,
+       "./buildAFactory2/buildAFactory2Client": 42076,
+       "./carDash/carDashClient": 43059,
+       "./classic/classicClient": 43068,
+       "./classic/smp2/smp2Client": 43070,
+       "./clutch/clutchClient": 43091,
+       "./containmentBreach/containmentBreachClient": 43096,
+       "./cooking/cookingClient": 43228,
+       "./defusal/defusalClient": 43233,
+       "./frontline/frontlineClient": 43236,
+       "./goalRush/goalRushClient": 43251,
+       "./greenville/greenvilleClient": 43254,
+       "./hideseek/hideseekClient": 43305,
+ ... (270 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L33` → after: `L292-L28680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L292-L28680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L292-L28680) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L33)

```diff
-       fc: () => hF,
+       f: () => Vb
+     });
+     const Yb = 6e3;
+ 
+     function Vb(bb, Lb) {
+       return [Math.floor(bb[0] / Lb) * Lb, Math.floor(bb[1] / Lb) * Lb, Math.floor(bb[2] / Lb) * Lb]
+     }
+ 
+     function Hb(bb) {
+       const Lb = (null !== bb && void 0 !== bb ? bb : "").match(/-?\d+(?:\.\d+)?/g);
+       return Lb && Lb.length >= 3 ? [Number(Lb[0]), Number(Lb[1]), Number(Lb[2])] : null
+     }
+ 
+     function Sb(bb, Lb) {
+       return bb === Lb ? String(bb) : `${bb}-${Lb}`
+     }
+ ... (28373 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L35-L41` → after: `L28682-L28683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R28682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L28682-L28683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L28682-L28683) · [Before (L35-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L35-L41)

```diff
-       gb: () => pF,
-       h: () => gF,
-       ic: () => mF,
-       jb: () => oF,
-       l: () => tF,
-       lc: () => DF,
-       mc: () => LF,
+       j: () => Hb,
+       m: () => Vb,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L43-L149` → after: `L28685-L28690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R28685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L28685-L28690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L28685-L28690) · [Before (L43-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L43-L149)

```diff
-       nb: () => BF,
-       nc: () => NF,
-       qb: () => zF,
-       r: () => YF,
-       rc: () => sF,
-       sc: () => WF,
-       t: () => eF,
-       tb: () => aF,
-       wb: () => PF,
-       x: () => wF,
-       y: () => MF,
-       yb: () => TF
-     });
-     const KF = 32,
-       sF = 33.333333333333336,
-       AF = {
- ... (91 more removed lines; see GitHub link above)
+       p: () => mb,
+       q: () => Ab,
+       r: () => fb
+     });
+     const Yb = 16,
+       Vb = 256,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L151-L157` → after: `L28692-L28698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R28692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L28692-L28698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L28692-L28698) · [Before (L151-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L151-L157)

```diff
-         Edit: 0,
-         Sent: 1,
-         Done: 2,
-         Failed: 3,
-         Shown: 4,
-         Replaced: 5,
-         Emptied: 6
+         position: 0,
+         time: 3,
+         direction: 4,
+         lifeTime: 7,
+         size: 8,
+         seed: 9,
+         colour: 12
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L159-L160` → after: `L28700-L28701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R28700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L28700-L28701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L28700-L28701) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L159-L160)

```diff
-       SF = 6,
-       VF = 1,
+       Sb = 16,
+       rb = 256,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L162-L351` → after: `L28703-L28713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R28703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L28703-L28713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L28703-L28713) · [Before (L162-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L162-L351)

```diff
-         SetCamDir: 0,
-         Forced: 1,
-         ScriptedTake: 2,
-         ScriptedPose: 3,
-         ScriptedRelease: 4
-       },
-       RF = {
-         KeyDown: 1,
-         KeyUp: 2,
-         MouseMove: 3,
-         MouseDown: 4,
-         MouseUp: 5,
-         Wheel: 6,
-         TouchStart: 7,
-         TouchMove: 8,
-         TouchEnd: 9,
- ... (174 more removed lines; see GitHub link above)
+         gravity: 0,
+         colorCount: 3,
+         colorDead: 4,
+         velocityCount: 8,
+         remapCount: 9,
+         ramp: 10,
+         colorPositions: 12,
+         color1: 12 + Yb,
+         color2: 12 + 5 * Yb,
+         Xk: 12 + 9 * Yb,
+         remap: 12 + 13 * Yb
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L353-L640` → after: `L28715-L28719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R28715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L28715-L28719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L28715-L28719) · [Before (L353-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L353-L640)

```diff
-       nF = 2,
-       ZF = {
-         UiText: 0,
-         Environment: 6,
-         Hud: 12,
-         Count: 19
-       },
-       jF = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShi … [truncated]
-       NF = {
-         SkyTable: 600,
-         SkyImagesReady: 601,
-         SkyTableHeaderBytes: 8,
-         SkyTableEntryBytes: 92,
-         SkyImagesReadyBytes: 32,
-         KindNone: 0,
-         KindCustom: 1,
- ... (272 more removed lines; see GitHub link above)
+       mb = 12 + 17 * Yb,
+       Ab = [fb.colorCount, fb.velocityCount, fb.remapCount, fb.ramp]
+   },
+   42378: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L642-L652` → after: `L28721-L28987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R28721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L28721-L28987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L28721-L28987) · [Before (L642-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L642-L652)

```diff
-       cc: () => sF.i,
-       ce: () => XF,
-       dc: () => SF,
-       dd: () => kF,
-       eb: () => KF.E,
-       fb: () => KF.I,
-       g: () => BF,
-       ge: () => dF,
-       hb: () => GF,
-       hc: () => Ac,
-       hd: () => LF,
+       e: () => lb
+     });
+     var Yb = Qb(40659),
+       Vb = Qb(40620),
+       Hb = Qb(40811),
+       Sb = Qb(42385);
+     class rb {
+       constructor(bb) {
+         this.capacity = bb, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
+         const Lb = Math.max(1, bb);
+         this.records = new Float32Array(Lb * Sb.g), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(Lb).fill(-1 / 0)
+       }
+       restart() {
+         this.cursor = 0, this.highWater = 0
+       }
+       clear() {
+ ... (251 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L654-L659` → after: `L28989-L28990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R28989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L28989-L28990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L28989-L28990) · [Before (L654-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L654-L659)

```diff
-       jd: () => KF.lc,
-       k: () => Gc,
-       kb: () => VF,
-       kc: () => KF.tb,
-       ke: () => TF,
-       le: () => bF,
+       j: () => mb,
+       l: () => zb,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L661-L667` → after: `L28992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R28992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L28992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L28992) · [Before (L661-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L661-L667)

```diff
-       md: () => KF.mc,
-       nb: () => KF.M,
-       ob: () => KF.N,
-       oc: () => KF.wb,
-       oe: () => yF,
-       pb: () => UF,
-       pd: () => KF.rc,
+       p: () => lb,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L669-L693` → after: `L28994-L29003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R28994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L28994-L29003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L28994-L29003) · [Before (L669-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L669-L693)

```diff
-       qc: () => KF.yb,
-       r: () => KF.h,
-       rb: () => ic,
-       re: () => Sc,
-       sd: () => AF,
-       tc: () => KF.Ab,
-       ub: () => rF,
-       v: () => Yc,
-       vb: () => KF.P,
-       vc: () => KF.Db,
-       vd: () => JF,
-       ve: () => YF,
-       wb: () => nF,
-       wc: () => KF.Ib,
-       wd: () => rc,
-       y: () => xF,
- ... (9 more removed lines; see GitHub link above)
+       r: () => Pb,
+       u: () => ib,
+       y: () => Ab
+     });
+     var Yb = Qb(43488);
+     const Vb = 6144,
+       Hb = 64;
+     let Sb = !0;
+     const rb = new WeakMap;
+     let fb = !0;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L696` → after: `L29006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R29006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L29006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L29006) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L696)

```diff
-       return crypto.getRandomValues(new Uint32Array(iF))
+       return fb
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L719` → after: `L29010-L29168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R29010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L29010-L29168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L29010-L29168) · [Before (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L719)

```diff
-       return (FF.nametagsHidden ? fF.NametagsHidden : 0) | (FF.crouchToggle ? fF.CrouchToggle : 0) | (FF.bhopDisabled ? fF.BhopDisabled : 0) | (FF.disableBobbing ? fF.DisableBobbing : 0) | (FF.hitFreezeOff ? fF.HitFreezeOff : 0) | (FF.hitFreezeFull ? fF.HitFreezeFull : 0) | (null … [truncated]
+       fb = bb
+     }
+ 
+     function Fb(bb) {
+       return rb.get(bb)
+     }
+ 
+     function wb(bb, Lb) {
+       Lb ? rb.set(bb, Lb) : rb.delete(bb)
+     }
+     const Xb = new WeakMap;
+     let Gb = 0;
+ 
+     function Tb(bb) {
+       return Xb.get(bb)
+     }
+ ... (143 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L759-L763` → after: `L29185-L29203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R29185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L29185-L29203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L29185-L29203) · [Before (L759-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L759-L763)

```diff
-         off: 0,
-         lit: QF.CellLight,
-         all: QF.CellLight | QF.CellLightUnlit
-       } [FF.cellLight];
-       return (FF.showFog ? QF.ShowFog : 0) | (FF.lighting ? QF.Lighting : 0) | (FF.chunkFade ? QF.ChunkFade : 0) | cF
+           x: 1 / 0,
+           y: 1 / 0,
+           z: 1 / 0
+         },
+         Yb = {
+           x: -1 / 0,
+           y: -1 / 0,
+           z: -1 / 0
+         };
+       for (let Vb = 0; Vb + 2 < Lb.length; Vb += 3) {
+         const bb = Lb[Vb],
+           Hb = Lb[Vb + 1],
+           Sb = Lb[Vb + 2];
+         Qb.x = Math.min(Qb.x, bb), Qb.y = Math.min(Qb.y, Hb), Qb.z = Math.min(Qb.z, Sb), Yb.x = Math.max(Yb.x, bb), Yb.y = Math.max(Yb.y, Hb), Yb.z = Math.max(Yb.z, Sb)
+       }
+       return {
+ ... (3 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L765-L802` → after: `L29205-L29215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R29205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L29205-L29215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L29205-L29215) · [Before (L765-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L765-L802)

```diff
-     const pF = {
-         ResetFirst: 1,
-         AdStart: 2,
-         PreventMovement: 4,
-         AdEnd: 8,
-         PayloadMaxBytes: 1 << 20
-       },
-       fF = {
-         NametagsHidden: 1,
-         CrouchToggle: 2,
-         BhopDisabled: 4,
-         DisableBobbing: 8,
-         EzTowering: 16,
-         EzBridging: 32,
-         ShowChunkBorders: 64,
-         TouchWalk: 128,
- ... (22 more removed lines; see GitHub link above)
+   },
+   42398: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Hb,
+       g: () => Vb,
+       j: () => fb,
+       n: () => Fb
+     });
+     var Yb = Qb(40736);
+     const Vb = 0,
+       Hb = 3,
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L804-L809` → after: `L29217-L29223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R29217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L29217-L29223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L29217-L29223) · [Before (L804-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L804-L809)

```diff
-       qF = {
-         Resume: 1
-       },
-       PF = {
-         Held: 1
-       };
+       rb = new Map([
+         [Vb, Yb.b.ALPHA_ONEONE],
+         [1, Yb.b.ALPHA_COMBINE],
+         [2, Yb.b.ALPHA_ADD],
+         [Hb, Yb.b.ALPHA_MULTIPLY],
+         [-1, Yb.b.ALPHA_SUBTRACT]
+       ]);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L811-L812` → after: `L29225-L29235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R29225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L29225-L29235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L29225-L29235) · [Before (L811-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L811-L812)

```diff
-     function TF(FF, cF) {
-       return (FF | cF << 8) >>> 0
+     function fb(bb) {
+       var Lb;
+       return null !== (Lb = rb.get(bb)) && void 0 !== Lb ? Lb : bb
+     }
+     const mb = [Hb, 2],
+       Ab = new Map;
+ 
+     function Fb(bb) {
+       if (bb === Sb) return mb;
+       let Lb = Ab.get(bb);
+       return Lb || (Lb = [bb], Ab.set(bb, Lb)), Lb
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L816` → after: `L29251-L29255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R29251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L29251-L29255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L29251-L29255) · [Before (L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L816)

```diff
-       return 255 & FF
+       const Lb = JSON.stringify(bb),
+         Qb = Hb.get(Lb);
+       if (void 0 !== Qb) return Qb;
+       const Yb = Hb.size + 1;
+       return Hb.set(Lb, Yb), Sb.set(Yb, bb), Yb
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L820` → after: `L29259-L29267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R29259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L29259-L29267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L29259-L29267) · [Before (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L820)

```diff
-       return FF >>> 8
+       return void 0 === bb ? void 0 : Sb.get(bb)
+     }
+ 
+     function mb(bb, Lb) {
+       const Qb = fb(bb);
+       if (!Qb) throw new Error(`No shader pack code ${bb} for a ${Lb} program`);
+       if (Qb.program !== Lb) throw new Error(`Shader pack code ${bb} is ${Qb.program} code, for a ${Lb} program`);
+       if (Qb.strict && Qb.hooks.vertex) throw new Error(`Shader pack code ${bb} is strict and has a vertex hook, which strict mode never runs`);
+       return Qb
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L824` → after: `L29271-L29273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R29271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L29271-L29273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L29271-L29273) · [Before (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L824)

```diff
-       return FF + 3 & -4
+       if (!bb.skyCells) return bb.moduleCode;
+       const Lb = bb.skyCellReach ? `${Vb.e.reach.declaration}\n` : "";
+       return `${Vb.e.declaration}\n${Lb}${bb.moduleCode}`
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L826-L845` → after: `L29275-L29317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R29275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L29275-L29317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L29275-L29317) · [Before (L826-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L826-L845)

```diff
-     const lF = 16777216,
-       HF = 20;
-     const OF = 8,
-       UF = 8,
-       hF = 16777216,
-       mF = {
-         JobResult: 1,
-         WorkerStarted: 2,
-         WorkerLost: 3,
-         WorldgenResult: 4,
-         WorldgenStarted: 5,
-         WorldgenLost: 6
-       },
-       nF = {
-         Ok: 0,
-         Refused: 1,
- ... (4 more removed lines; see GitHub link above)
+ 
+     function Fb(bb, Lb, Qb) {
+       if ("off" === Lb) return null;
+       const Vb = "strict" === Lb,
+         Hb = bb.find((bb => bb.key.strict === Vb && bb.key.program === Qb));
+       return !Hb || (0, Yb.n)(Hb) ? null : {
+         strict: Vb,
+         program: Qb,
+         code: Ab(Hb),
+         hooks: {
+           ...Hb.hooks
+         },
+         sceneDepth: Hb.sceneDepth,
+         sunShadow: Hb.sunShadow,
+         airShadow: Hb.airShadow,
+         sky: Hb.sky,
+ ... (27 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L847-L849` → after: `L29319-L29442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R29319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L29319-L29442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L29319-L29442) · [Before (L847-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L847-L849)

```diff
-       jF = {
-         Lost: 0,
-         Gone: 1
+       Sb = 128,
+       rb = 64,
+       fb = 5,
+       mb = 16 + 32 * fb;
+ 
+     function Ab(bb) {
+       return [Math.floor(bb[0]) - Vb[0], Math.floor(bb[1]) - Vb[1], Math.floor(bb[2]) - Vb[2]]
+     }
+ 
+     function Fb(bb, Lb) {
+       const Qb = Yb,
+         Vb = {
+           lo: [0, 0, 0],
+           size: [Qb[0], Qb[1], Qb[2]]
+         };
+       if (!bb) return [Vb];
+ ... (108 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L852-L856` → after: `L29489-L29535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R29489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L29489-L29535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L29489-L29535) · [Before (L852-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L852-L856)

```diff
-         Init: 1,
-         Mesh: 2,
-         WorldgenSeed: 3,
-         Generate: 4,
-         Retire: 5
+         starter_path: {
+           title: "Starter Path",
+           steps: [{
+             key: "sell",
+             goal: "sell",
+             text: "Sell your dirt at Instant Sell",
+             icon: "Dirt"
+           }, {
+             key: "portal",
+             goal: "portal",
+             text: "Jump into the portal to go out into the world",
+             icon: "Compass"
+           }, {
+             key: "logs",
+             goal: "logs",
+             amount: 4,
+ ... (31 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L860` → after: `L29539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R29539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L29539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L29539) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L860)

```diff
-       return FF === NF.WorldgenSeed || FF === NF.Generate
+       return "logs" === bb.goal ? bb.amount : 1
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L862-L939` → after: `L29541-L29568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R29541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L29541-L29568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L29541-L29568) · [Before (L862-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L862-L939)

```diff
-     const EF = 4,
-       gF = 99,
-       WF = {
-         PAIRS_MAX: 16,
-         FIXED_WORDS: 2,
-         PAIR_WORDS: 2,
-         WORDS_MAX: 34
-       },
-       vF = {
-         BYTES: 12,
-         WEBGPU: 1,
-         GL: 2,
-         WEBGPU_LOSSES_MAX: 2,
-         LOST: 0,
-         PIPELINE_FAILED: 1,
-         RESTORE_LOST: 2
- ... (62 more removed lines; see GitHub link above)
+     const rb = [{
+       title: "Starter Path done!",
+       text: "+100 gold. The world is yours.",
+       icon: "Gold Coin"
+     }, {
+       title: "Starter kit",
+       text: "A pickaxe, an axe and food to get you going",
+       icon: "Wood Pickaxe"
+     }, {
+       title: "Come back tomorrow",
+       text: `A free ${Vb} is waiting for you`,
+       icon: Vb
+     }, {
+       title: "Welcome back!",
+       text: `Here's your ${Vb}`,
+       icon: Vb
+ ... (12 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L942-L944` → after: `L29571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R29571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L29571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L29571) · [Before (L942-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L942-L944)

```diff
-       for (const [cF, IF] of Object.entries(KF.n))
-         if (IF === FF) return cF;
-       return `Unknown${FF}`
+       return Yb && Hb(bb), bb
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L948-L957` → after: `L29575-L29577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R29575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L29575-L29577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L29575-L29577) · [Before (L948-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L948-L957)

```diff
-       return {
-         status: FF[KF.N.Status],
-         lastError: FF[KF.N.LastError],
-         lastErrorDetail: FF[KF.N.LastErrorDetail],
-         errorCount: FF[KF.N.ErrorCount],
-         frameIndex: FF[KF.N.FrameIndex],
-         tickIndex: FF[KF.N.TickIndex],
-         renderPending: FF[KF.N.RenderPending],
-         firstView: FF[KF.N.FirstView],
-         chunksCancelled: FF[KF.N.ChunksCancelled]
+       if ("object" === typeof bb && null !== bb && !Object.isFrozen(bb)) {
+         Object.freeze(bb);
+         for (const Lb of Object.keys(bb)) Hb(bb[Lb])
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L961` → after: `L29581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R29581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L29581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L29581) · [Before (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L961)

```diff
-   6499: (FF, cF, IF) => {
+   42919: (bb, Lb, Qb) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L965` → after: `L39005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R39005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L39005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L39005) · [Before (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L965)

```diff
-       g: () => sF
+       f: () => Vb
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L967` → after: `L39007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R39007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L39007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L39007) · [Before (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L967)

```diff
-     var KF = IF(6506);
+     const Yb = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((bb => [bb, `${bb}_block`])));
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L970` → after: `L39010-L39011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R39010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L39010-L39011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L39010-L39011) · [Before (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L970)

```diff
-       return "none" !== FF
+       var Lb;
+       return null !== (Lb = Yb.get(bb)) && void 0 !== Lb ? Lb : bb
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L973-L981` → after: `L39021-L39055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R39021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L39021-L39055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L39021-L39055) · [Before (L973-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L973-L981)

```diff
-     function AF(FF, cF) {
-       if (!FF) return "none";
-       switch (cF) {
-         case KF.fb.Drawn:
-           return "drawn";
-         case KF.fb.Paced:
-           return "paced";
-         default:
-           return "skipped"
+     function Hb() {
+       const bb = () => (0, Yb.D)();
+       return {
+         memoryBytes: () => (0, Yb.w)().buffer.byteLength,
+         reserveUpFront: Lb => bb().EF(Lb),
+         reserveAhead: Lb => bb().fA(Lb),
+         setCeiling: Lb => {
+           bb().OF(Lb)
+         },
+         lowWater: () => Vb[bb().xf()] ?? "none",
+         stats: () => function(bb) {
+           const Lb = new Uint32Array((0, Yb.w)().buffer, bb, 17),
+             Qb = bb => Lb[bb] ?? 0,
+             Vb = bb => ({
+               upFront: Qb(bb),
+               ahead: Qb(bb + 1),
+ ... (19 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L986` → after: `L39090-L39094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R39090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L39090-L39094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/116.js#L39090-L39094) · [Before (L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/116.js#L986)

```diff
-       return "drawn" === FF
+       return !bb.hooks.vertex && !bb.hooks.surface && !bb.hooks.light
+     }
+ 
+     function Ab(bb, Lb) {
+       return "off" !== Lb && (null === bb || bb.some((bb => bb.key.strict === ("strict" === Lb) && !mb(bb))))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/117.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/117.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L4` → after: `L4-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L4-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L4-L110) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L4)

```diff
-   39309: (FF, cF, IF) => {
+   42812: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Sb,
+       h: () => Vb
+     });
+     var Yb = Qb(42085);
+     const Vb = {
+         now: () => performance.now(),
+         after: (bb, Lb) => {
+           const Qb = setTimeout(Lb, bb);
+           return () => {
+             clearTimeout(Qb)
+           }
+         }
+       },
+       Hb = Yb.f / Yb.k * 1e3 + 200;
+ ... (91 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L9-L10` → after: `L114-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L114-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L114-L122) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L9-L10)

```diff
-       l: () => bF,
-       m: () => VF
+       l: () => Yb
+     });
+     const Vb = 4,
+       Hb = 3
+   },
+   42859: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Vb,
+       h: () => Hb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L12-L14` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L124-L125) · [Before (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L12-L14)

```diff
-     var KF = IF(750),
-       sF = IF(2044),
-       AF = IF(6512);
+     var Yb = Qb(445);
+     const Vb = new Set(["bedwars", "bridgeBattle", "buildAFactory2", "carDash", "classic", "clutch", "containmentBreach", "cooking", "defusal", "frontline", "goalRush", "greenville", "hideseek", "luckyBedwars", "murderMystery", "ninetyNineNights", "oneBlock", "plots", "pvpCiv", " … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L16-L35` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L127-L128) · [Before (L16-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L16-L35)

```diff
-       constructor(FF, cF) {
-         this.width = FF, this.capacity = cF, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(FF * cF)
-       }
-       push(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const IF = this.data,
-           KF = this.next * this.width;
-         for (let sF = 0; sF < this.width; sF++) IF[KF + sF] = FF[cF + sF];
-         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
-       }
-       rows() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1 / 0;
-         const IF = [],
-           KF = (this.next - this.size + this.capacity) % this.capacity;
-         for (let sF = 0; sF < this.size; sF++) {
- ... (4 more removed lines; see GitHub link above)
+       constructor(bb) {
+         this.importGame = bb, this.loads = new Map, this.loaded = new Map
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L37-L38` → after: `L130-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L130-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L130-L147) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L37-L38)

```diff
-       lines() {
-         return this.rows().map((FF => FF.join(",")))
+       load(bb) {
+         const Lb = (0, Yb.dc)(bb);
+         if (!Vb.has(Lb)) return Promise.resolve(void 0);
+         let Qb = this.loads.get(Lb);
+         return Qb || (Qb = this.importGame(Lb).then((bb => {
+           const Qb = bb.default;
+           if ("function" !== typeof Qb) throw new Error(`${Lb}'s client code has no default-exported factory`);
+           return this.loaded.set(Lb, Qb), Qb
+         })).catch((bb => {
+           throw this.loads.delete(Lb), bb
+         })), this.loads.set(Lb, Qb)), Qb
+       }
+       loadedFactory(bb) {
+         const Lb = (0, Yb.dc)(bb);
+         if (!Vb.has(Lb)) return;
+         const Qb = this.loaded.get(Lb);
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L41-L74` → after: `L150-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L150-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L150-L168) · [Before (L41-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L41-L74)

```diff
-     const iF = 16,
-       bF = {
-         idle: 0,
-         SG: 1,
-         kN: 2,
-         zN: 3,
-         dB: 4
-       },
-       oF = {
-         none: 0,
-         skipped: 1,
-         paced: 2,
-         drawn: 3
-       },
-       rF = {
-         lockGained: 1,
- ... (18 more removed lines; see GitHub link above)
+   },
+   42856: (bb, Lb, Qb) => {
+     function Yb(bb, Lb) {
+       return Object.values({
+         ...bb,
+         ...Lb
+       }).filter((bb => null !== bb))
+     }
+     Qb.d(Lb, {
+       e: () => Yb
+     })
+   },
+   43518: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Sb
+     });
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L77` → after: `L171-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L171-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L171-L176) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L77)

```diff
-       return "js" === FF ? rF.jsClient : rF.wasmClient
+       if (bb === Yb.e) return 0;
+       const Lb = (0, Hb.c)(bb);
+       if (void 0 !== Lb && Lb <= Vb.MAX_BLOCK_ID) return Lb;
+       const Qb = (0, Hb.c)(bb.split("|")[0]);
+       if (void 0 !== Qb && Qb <= Vb.MAX_BLOCK_ID && (0, Vb.rootMetaDescOf)(Qb) === bb) return Qb;
+       throw new Error(`Invalid block name. You sent ${bb}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L80-L81` → after: `L185-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L185-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L185-L192) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L80-L81)

```diff
-       constructor() {
-         this.steps = new uF(iF, GF), this.events = new uF(QF.length, GF), this.frames = new uF(YF.length, GF), this.cameraSets = new uF(AF.g, 256), this.changes = new uF(BF.length, 256)
+       constructor(bb) {
+         this.screen = bb, this.hidesHud = !1
+       }
+       show(bb, Lb) {
+         this.screen.setFade(bb.colour, bb.alpha), this.screen.setLetterbox(!0 === Lb.letterbox, bb.alpha < 1), this.setHudHidden(!0 === Lb.hideHud)
+       }
+       clear() {
+         this.screen.clear(), this.setHudHidden(!1)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L84` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L237) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L84)

```diff
-     const VF = new class {
+     class rb {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L86` → after: `L239-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L239-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L239-L242) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L86)

```diff
-         this.rings = null, this.sample = new Float64Array(QF.length), this.startedClient = null, this.startedAtMs = 0
+         this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.fR = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
+           colour: Yb.f,
+           alpha: 0
+         }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L88-L89` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L244-L245) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L88-L89)

```diff
-       get client() {
-         return this.startedClient
+       getScreen() {
+         return this.screen
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L91-L92` → after: `L247-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L247-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L247-L251) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L91-L92)

```diff
-       start(FF, cF) {
-         this.startedClient = FF, this.startedAtMs = performance.now(), null !== this.rings ? this.change(JF(FF)) : cF && this.allocate()
+       fadeOut(bb) {
+         !this.isGoingOut() && this.sinceTurnMs < Yb.m.minFadeTurnMs ? this.waiting = {
+           turn: "out",
+           transition: bb
+         } : (this.waiting = null, this.startOut(bb))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L94-L95` → after: `L253-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L253-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L253-L257) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L94-L95)

```diff
-       lockGained() {
-         this.allocate(), this.change(rF.lockGained)
+       fadeIn(bb) {
+         this.isGoingOut() ? this.sinceTurnMs < Yb.m.minFadeTurnMs ? this.waiting = {
+           turn: "in",
+           minMs: bb
+         } : (this.waiting = null, this.startIn(bb)) : this.waiting = null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L97-L98` → after: `L259-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L259-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L259-L265) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L97-L98)

```diff
-       allocate() {
-         null === this.rings && (this.rings = new SF, null !== this.startedClient && this.changeAt(this.startedAtMs, JF(this.startedClient), 1))
+       advance(bb) {
+         const Lb = this.waiting;
+         if (null === Lb) return this.step(bb);
+         const Qb = Yb.m.minFadeTurnMs - this.sinceTurnMs;
+         if (Qb > bb) return this.step(bb);
+         const Vb = this.step(Qb);
+         return this.waiting = null, "out" === Lb.turn ? this.startOut(Lb.transition) : this.startIn(Lb.minMs), this.step(bb - Qb) || Vb
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L100-L102` → after: `L267-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L267-L268) · [Before (L100-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L100-L102)

```diff
-       step(FF, cF) {
-         var IF;
-         FF[cF + 6] !== bF.dB && (null === (IF = this.rings) || void 0 === IF || IF.steps.push(FF, cF))
+       isGoingOut() {
+         return "out" === this.phase || "hold" === this.phase
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L104-L130` → after: `L270-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L270-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L270-L335) · [Before (L104-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L104-L130)

```diff
-       cameraSet(FF, cF) {
-         var IF;
-         null === (IF = this.rings) || void 0 === IF || IF.cameraSets.push(FF, cF)
-       }
-       mouseMove(FF, cF) {
-         const IF = this.rings;
-         if (null === IF) return;
-         const KF = this.sample;
-         KF[0] = FF.timeStamp, KF[1] = performance.now(), KF[2] = FF.movementX, KF[3] = FF.movementY, KF[4] = cF ? 1 : 0, IF.events.push(KF)
-       }
-       frame(FF, cF, IF, KF) {
-         const sF = this.rings;
-         if (null === sF || KF === oF.none) return;
-         const AF = this.sample;
-         AF[0] = performance.now(), AF[1] = FF, AF[2] = cF, AF[3] = IF, AF[4] = KF, sF.frames.push(AF)
-       }
- ... (11 more removed lines; see GitHub link above)
+       startOut(bb) {
+         ("in" === this.phase || null === this.phase && this.clearMs < Yb.m.minFadeTurnMs) && (this.sinceTurnMs = 0), this.phase = "out", 0 === this.screen.alpha && (this.screen.colour = bb.colour), this.outMs = bb.outMs, this.holdMs = bb.holdMs, this.inMs = bb.inMs
+       }
+       startIn(bb) {
+         this.isGoingOut() && (this.sinceTurnMs = 0), this.phase = "in", this.inMs = Math.max(bb, this.inMs)
+       }
+       step(bb) {
+         const Lb = this.screen;
+         this.sinceTurnMs += bb, null === this.phase && (this.clearMs += bb);
+         let Qb = !1,
+           Vb = bb;
+         if ("out" === this.phase) {
+           const Yb = (1 - Lb.alpha) * this.outMs;
+           if (Lb.alpha = Sb(Lb.alpha, 1, bb, this.outMs), Lb.alpha < 1) return !1;
+           this.phase = "hold", this.fR = 0, Vb = Math.max(0, bb - Yb), Qb = !0
+         }
+ ... (50 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L132-L133` → after: `L337-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L337-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L337-L348) · [Before (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L132-L133)

```diff
-         const IF = this.rings;
-         return [`look records (${this.startedClient}): ${kF.join(",")}`, ...null !== (FF = null === IF || void 0 === IF ? void 0 : IF.steps.lines()) && void 0 !== FF ? FF : [], `mousemove events: ${QF.join(",")}`, ...null !== (cF = null === IF || void 0 === IF ? void 0 : IF.event … [truncated]
+         this.placeGoal(null !== (Yb = this.settings.fov) && void 0 !== Yb ? Yb : this.IF.getBaseFov()), this.goal[4] = (0, Vb.x)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
+         const Sb = null !== (Hb = this.settings.smoothMs) && void 0 !== Hb ? Hb : 400;
+         !this.started || Sb < 1 ? (Xb(this.goal, this.smoothed), this.Xk.fill(0), this.started = !0) : Tb(this.smoothed, this.Xk, this.goal, Sb, bb), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, Vb.i)(this.smoothed[5]), Lb.apply(this.angles, Qb);
+         const rb = (0, Vb.h)(Qb.heading, Qb.pitch, this.forward);
+         for (let Vb = 0; Vb < 3; Vb++) Qb.position[Vb] = this.smoothed[Vb] - rb[Vb] * this.smoothed[3];
+         Qb.fov = Gb(this.settings, this.IF)
+       }
+       continueFrom(bb) {
+         bb instanceof kb && (Xb(bb.goal, this.goal), Xb(bb.smoothed, this.smoothed), Xb(bb.Xk, this.Xk), this.framedTargets = bb.framedTargets, this.started = bb.started)
+       }
+       reset() {
+         this.Xk.fill(0), this.started = !1
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L135` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L350) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L135)

```diff
-       toJson(FF, cF) {
+       placeGoal(bb) {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L137-L172` → after: `L352-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L352-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L352-L360) · [Before (L137-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L137-L172)

```diff
-         const sF = FF - 6e4,
-           AF = this.rings,
-           uF = function(FF, cF) {
-             var IF;
-             let KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const AF = null !== (IF = null === FF || void 0 === FF ? void 0 : FF.rows(KF, sF)) && void 0 !== IF ? IF : [];
-             return {
-               columns: cF,
-               fromMs: 0 === AF.length ? null : AF[0][KF],
-               rows: AF
-             }
-           };
-         return {
-           version: KF.e,
-           client: null !== (IF = this.startedClient) && void 0 !== IF ? IF : "not started",
-           savedAt: (new Date).toISOString(),
- ... (20 more removed lines; see GitHub link above)
+         let Qb = 0;
+         for (const Ab of this.settings.targets) {
+           const bb = this.targets.currentAimPoint(Ab);
+           bb && (0, fb.i)(bb, this.pointAt(Qb++))
+         }
+         if (Qb > 0) this.framedTargets = !0;
+         else if (!this.framedTargets) {
+           const bb = this.targets.aimPoint(this.IF.localPlayerId);
+           bb && (0, fb.i)(bb, this.pointAt(Qb++))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L175-L179` → after: `L381-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L381-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L381-L385) · [Before (L175-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L175-L179)

```diff
-       save(FF) {
-         const cF = JSON.stringify(this.toJson(performance.now(), FF));
-         (0, sF.d)(new Blob([cF], {
-           type: "application/json"
-         }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
+       withinDistances(bb) {
+         return Math.min(this.furthestDistance, Math.max(this.closestDistance, bb))
+       }
+       pointAt(bb) {
+         return bb === this.points.length && this.points.push([0, 0, 0]), this.points[bb]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L182-L197` → after: `L388-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L388-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L388-L432) · [Before (L182-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L182-L197)

```diff
-   },
-   39302: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       LOOK_DEBUG_HEADER: () => rF,
-       endLookDebugTake: () => JF,
-       noteLookDroppedCopy: () => SF,
-       saveLookCapture: () => VF,
-       startLookDebug: () => BF
-     });
-     var KF = IF(6512),
-       sF = IF(4290),
-       AF = IF(2240);
-     const uF = new Map(Object.entries(KF.l).map((FF => {
-       let [cF, IF] = FF;
-       return [IF, cF]
-     })));
+     class ib {
+       constructor(bb) {
+         this.limits = bb, this.yawOffset = 0, this.pitchOffset = 0, this.Vk = 0, this.pointedAt = null
+       }
+       continueFrom(bb) {
+         this.limits && (this.yawOffset = bb.yawOffset, this.pitchOffset = bb.pitchOffset, this.Vk = bb.Vk)
+       }
+       update(bb, Lb) {
+         const Qb = this.limits;
+         if (!Qb) return;
+         const Yb = Number.isFinite(Lb.Qv) ? Lb.Qv : 0,
+           Vb = Number.isFinite(Lb.bR) ? Lb.bR : 0;
+         if (Lb.pointedAt) this.Vk = 0, this.pointedAt = {
+           heading: Lb.pointedAt.heading,
+           pitch: Lb.pointedAt.pitch
+         };
+ ... (29 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L200` → after: `L435-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L435-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L435-L446) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L200)

```diff
-       return (0, AF.C)(FF).toFixed(1)
+       return Math.sqrt(bb[0] * bb[0] + bb[1] * bb[1] + bb[2] * bb[2])
+     }
+ 
+     function Nb(bb, Lb, Qb, Yb, Vb) {
+       const Hb = Vb * Vb,
+         Sb = Hb * Vb;
+       return (2 * Sb - 3 * Hb + 1) * bb + (Sb - 2 * Hb + Vb) * Lb + (-2 * Sb + 3 * Hb) * Qb + (Sb - Hb) * Yb
+     }
+ 
+     function sb(bb, Lb, Qb, Yb, Vb) {
+       const Hb = Vb * Vb;
+       return (6 * Hb - 6 * Vb) * bb + (3 * Hb - 4 * Vb + 1) * Lb + (-6 * Hb + 6 * Vb) * Qb + (3 * Hb - 2 * Vb) * Yb
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L204` → after: `L450-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L450-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L450-L453) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L204)

```diff
-       return `camera set by ${uF.get(FF[cF+1])}: heading ${`${iF(FF[cF+2])} -> ${iF(FF[cF+4])}`} deg, pitch ${`${iF(FF[cF+3])} -> ${iF(FF[cF+5])}`} deg, at ${FF[cF].toFixed(1)} ms`
+       const Qb = Lb[0] - bb[0],
+         Yb = Lb[1] - bb[1],
+         Vb = Lb[2] - bb[2];
+       return Math.sqrt(Qb * Qb + Yb * Yb + Vb * Vb)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L209-L210` → after: `L456-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L456-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L456-L498) · [Before (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L209-L210)

```diff
-     function GF(FF) {
-       return Number.isFinite(FF) ? String(Math.round(10 * FF) / 10) : String(FF)
+     function zb(bb, Lb, Qb, Yb, Vb, Hb) {
+       for (let Sb = 0; Sb < 3; Sb++) Hb[Sb] = Vb ? bb[Sb] * Yb : Qb[Sb] - Lb[Sb];
+       return Vb && function(bb, Lb) {
+         const Qb = lb(bb);
+         if (Qb > Lb) {
+           const Yb = Lb / Qb;
+           bb[0] *= Yb, bb[1] *= Yb, bb[2] *= Yb
+         }
+       }(Hb, 3 * xb(Lb, Qb)), Hb
+     }
+ 
+     function Pb(bb, Lb, Qb, Yb) {
+       for (let Vb = 0; Vb < 3; Vb++) Yb[Vb] = 6 * (Lb[Vb] - bb[Vb]) - 2 * Qb[Vb];
+       if (lb(Yb) < ab)
+         for (let Vb = 0; Vb < 3; Vb++) Yb[Vb] = Lb[Vb] - bb[Vb];
+       return Yb
+ ... (27 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L214` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L502) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L214)

```diff
-       return Number.isFinite(FF) ? FF.toFixed(1) : String(FF)
+       return Math.abs(bb.pitch) >= Vb.b
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L217-L218` → after: `L505-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L505-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L505-L545) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L217-L218)

```diff
-       constructor() {
-         this.frames = 0, this.looked = 0, this.idle = 0, this.kN = 0, this.pastLimit = 0, this.lockSkips = 0, this.dB = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
+       constructor(bb, Lb, Qb, Yb, Vb) {
+         this.nodes = bb, this.prevNodes = Qb, this.nextNodes = Yb, this.tangents = void 0, this.derivative = [0, 0, 0], this.beforeAngles = {
+           heading: 0,
+           pitch: 0
+         }, this.fromAngles = {
+           heading: 0,
+           pitch: 0
+         }, this.toAngles = {
+           heading: 0,
+           pitch: 0
+         }, this.afterAngles = {
+           heading: 0,
+           pitch: 0
+         }, this.borrowedAngles = {
+           heading: 0,
+           pitch: 0
+ ... (25 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L220-L221` → after: `L547-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L547-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L547-L555) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L220-L221)

```diff
-       moved() {
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.kN > 0 || this.dropped > 0 || this.cameraSets > 0
+       rawNodeAngles(bb, Lb, Qb, Yb) {
+         const Hb = this.nodes[bb].keyframe;
+         if (Hb.lookDirection) return (0, Vb.n)(Hb.lookDirection, Yb), "aim";
+         if (void 0 !== Hb.lookAt) {
+           const bb = Qb(Hb.lookAt);
+           if (bb) return (0, Vb.r)(Lb, bb, Yb), "aim"
+         }
+         const Sb = this.tangents[bb];
+         return Sb ? ((0, Vb.l)(Sb, Yb), "tangent") : "none"
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L223-L224` → after: `L557-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L557-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L557-L562) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L223-L224)

```diff
-       unlooked() {
-         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
+       liveTangent(bb, Lb) {
+         const Qb = this.nodes[bb.index].position,
+           Yb = this.nodes[bb.toIndex].position,
+           Hb = this.derivative;
+         for (let Vb = 0; Vb < 3; Vb++) Hb[Vb] = sb(Qb[Vb], bb.fromTangent[Vb], Yb[Vb], bb.toTangent[Vb], bb.u);
+         return lb(Hb) > 1e-9 ? ((0, Vb.n)(Hb, Lb), !0) : !(xb(Qb, Yb) < ab) && ((0, Vb.n)(Pb(Qb, Yb, bb.u < .5 ? bb.toTangent : bb.fromTangent, Hb), Lb), !0)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L226-L227` → after: `L564-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L564-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L564-L575) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L226-L227)

```diff
-       inputWorthLogging() {
-         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
+       nodeTangent(bb, Lb, Qb) {
+         var Yb;
+         const Hb = bb[Qb];
+         if (lb(Hb) > 1e-9) return (0, Vb.n)(Hb, {
+           heading: 0,
+           pitch: 0
+         });
+         const Sb = null !== (Yb = this.restDirectionTo(Qb, Qb + 1, bb, Lb)) && void 0 !== Yb ? Yb : this.restDirectionTo(Qb, Qb - 1, bb, Lb);
+         return Sb ? (0, Vb.n)(Sb, {
+           heading: 0,
+           pitch: 0
+         }) : null
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L229-L230` → after: `L577-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L577-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L577-L582) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L229-L230)

```diff
-       hasEvent() {
-         return this.kN > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
+       restDirectionTo(bb, Lb, Qb, Yb) {
+         const Vb = this.nodes[bb],
+           Hb = this.nodes[Lb];
+         if (!Hb || xb(Vb.position, Hb.position) < ab) return null;
+         const [Sb, rb] = Lb > bb ? [Vb, Hb] : [Hb, Vb], fb = zb(Qb[Lb], Sb.position, rb.position, rb.timeMs - Sb.timeMs, Yb, [0, 0, 0]);
+         return Pb(Sb.position, rb.position, fb, [0, 0, 0])
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L234-L264` → after: `L597-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L597-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L597-L613) · [Before (L234-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L234-L264)

```diff
-       constructor() {
-         var FF = this;
-         this.topicOn = (0, sF.o)("look"), this.remote = (0, sF.r)(), this.tally = new QF, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(cF) {
-           let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-           if (oF.m.step(cF, IF), !FF.topicOn) return;
-           const KF = cF[IF],
-             sF = cF[IF + 1],
-             AF = cF[IF + 2],
-             uF = cF[IF + 3],
-             iF = cF[IF + 4],
-             bF = cF[IF + 5],
-             rF = cF[IF + 6],
-             QF = cF[IF + 7],
-             YF = cF[IF + 8],
-             zF = cF[IF + 9],
-             BF = FF.tally;
- ... (15 more removed lines; see GitHub link above)
+       constructor(bb, Lb, Qb) {
+         if (this.smooth = Lb, this.nodes = void 0, this.velocities = void 0, this.prevNodes = void 0, this.nextNodes = void 0, this.prevGaps = void 0, this.nextGaps = void 0, this.loopMs = void 0, this.aim = void 0, this.segment = {
+             index: 0,
+             toIndex: 0,
+             u: 0,
+             segmentMs: 0,
+             curved: !1,
+             beforeIndex: -1,
+             afterIndex: -1,
+             beforeMs: 0,
+             afterMs: 0,
+             fromTangent: [0, 0, 0],
+             toTangent: [0, 0, 0]
+           }, 0 === bb.length) throw new Error("A camera path needs at least one keyframe");
+         for (let Hb = 1; Hb < bb.length; Hb++)
+           if (!(bb[Hb].timeMs > bb[Hb - 1].timeMs)) throw new Error("Camera path keyframe times must strictly increase");
+ ... (1 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L266-L294` → after: `L615-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L615-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L615-L619) · [Before (L266-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L266-L294)

```diff
-           const IF = null !== document.pointerLockElement;
-           if (oF.m.mouseMove(FF, IF), !this.topicOn) return;
-           const KF = this.tally,
-             {
-               movementX: sF,
-               movementY: AF
-             } = FF;
-           KF.events++, KF.pointers.set(this.pointerType, (null !== (cF = KF.pointers.get(this.pointerType)) && void 0 !== cF ? cF : 0) + 1);
-           const uF = Math.max(Math.abs(sF), Math.abs(AF));
-           KF.eventMax = Math.max(KF.eventMax, uF), uF > 0 && ("touch" !== this.pointerType || this.pointerMoved) && KF.pointerMoves++, uF >= 200 && (KF.bigEvents++, this.eventOutlier(`big mousemove (${sF}, ${AF}) at ${kF(FF.timeStamp)} ms, lock ${IF?"nu":"free"}`))
-         }, this.onLockChange = () => {
-           const FF = document.pointerLockElement;
-           FF ? oF.m.lockGained() : oF.m.change(oF.e.lockLost), this.topicOn && (0, sF.i)("look", `pointer lock ${FF?`gained (${FF.tagName.toLowerCase()})`:"lost"} at ${kF(performance.now())} ms`)
-         }, this.onLockError = () => {
-           oF.m.change(oF.e.lockError), this.topicOn && (0, sF.i)("look", `pointer lock request failed at ${kF(performance.now())} ms`)
-         }, this.onVisibility = () => {
- ... (13 more removed lines; see GitHub link above)
+           return {
+             timeMs: bb.timeMs,
+             position: [...bb.position],
+             keyframe: bb,
+             easing: (0, Hb.o)(null !== (Lb = bb.easing) && void 0 !== Lb ? Lb : "linear")
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L296-L300` → after: `L621-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L621-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L621-L698) · [Before (L296-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L296-L300)

```diff
-           const cF = FF.looked > 0 ? FF.dtSum / FF.looked : NaN,
-             IF = [`${FF.frames} frames (${FF.looked} looked, ${FF.idle} idle${"wasm"===oF.m.client?`, ${FF.dB} carried`:""})`, `dt avg ${kF(cF)} min ${kF(FF.dtMin)} max ${kF(FF.dtMax)}, ${FF.longFrames} long`, `${FF.events} mousemoves (max ${GF(FF.eventMax)} px, ${FF.bigEvents} b … [truncated]
-           FF.dropped > 0 && IF.push(`${FF.dropped} doubled spike copies dropped`), FF.cameraSets > 0 && IF.push(`${FF.cameraSets} camera sets`), FF.cameraSetsLost > 0 && IF.push(`${FF.cameraSetsLost} camera set records lost`), FF.lost > 0 && IF.push(`${FF.lost} records lost`), FF … [truncated]
-           const KF = [];
-           FF.events > 0 && KF.push(`moves by pointer: ${Array.from(FF.pointers,(FF=>{let[cF,IF]=FF;return`${cF} ${IF}`})).join(", ")}`), "wasm" === oF.m.client && KF.push(`menu ${FF.menuFrames}, frozen ${FF.frozenFrames}, lockless ${FF.locklessFrames} frames`, `moves dropped: unp … [truncated]
+         }));
+         const Yb = this.nodes[0],
+           Vb = this.nodes[this.nodes.length - 1],
+           Sb = Qb && this.nodes.length > 1;
+         Sb && !Mb(Yb.keyframe, Vb.keyframe) && this.nodes.push({
+           ...Yb,
+           timeMs: Vb.timeMs + (Vb.timeMs - Yb.timeMs) / (this.nodes.length - 1)
+         }), this.loopMs = Sb ? this.nodes[this.nodes.length - 1].timeMs - Yb.timeMs : 0, this.prevNodes = this.nodes.map(((bb, Lb) => this.neighbour(Lb, -1))), this.nextNodes = this.nodes.map(((bb, Lb) => this.neighbour(Lb, 1))), this.prevGaps = this.prevNodes.map(((bb, Lb) => bb … [truncated]
+           const Qb = this.prevNodes[Lb],
+             Yb = this.nextNodes[Lb];
+           return function(bb, Lb, Qb, Yb, Vb, Hb) {
+             if (Hb[0] = 0, Hb[1] = 0, Hb[2] = 0, !bb && !Qb) return Hb;
+             const Sb = null !== bb && void 0 !== bb ? bb : gb(null !== Qb && void 0 !== Qb ? Qb : Lb, Lb),
+               rb = null !== Qb && void 0 !== Qb ? Qb : gb(null !== bb && void 0 !== bb ? bb : Lb, Lb),
+               fb = bb ? Yb : Vb,
+               mb = Qb ? Vb : Yb,
+ ... (62 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L303-L308` → after: `L703-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L703-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L703-L833) · [Before (L303-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L303-L308)

```diff
-       start(FF, cF) {
-         if (oF.m.start(FF, null !== document.pointerLockElement), this.takes = cF, this.topicOn) {
-           const {
-             screen: cF
-           } = window;
-           (0, sF.i)("look", `start: ${FF} client, dpr ${window.devicePixelRatio}, screen ${cF.width}x${cF.height}, pointer lock ${document.pointerLockElement?"nu":"free"}`)
+     }
+ 
+     function jb(bb, Lb, Qb) {
+       return null !== Qb && Number.isFinite(Qb) ? (bb.set(Lb, Qb), Qb) : bb.get(Lb)
+     }
+     class Ib {
+       constructor(bb) {
+         this.IF = bb, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = Lb => bb.getEntityPosition(Lb), this.readAimP … [truncated]
+       }
+       aimPoint(bb) {
+         return "string" !== typeof bb ? (0, fb.q)(bb, 3) ? bb : null : this.resolve(bb, this.readAimPoint, this.lastAimPoints)
+       }
+       currentAimPoint(bb) {
+         const Lb = "string" === typeof bb ? this.IF.getEntityAimPoint(bb) : bb;
+         return Lb && (0, fb.q)(Lb, 3) ? Lb : null
+       }
+ ... (115 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L310-L319` → after: `L835-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L835-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L835-L845) · [Before (L310-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L310-L319)

```diff
-         if (!this.started) {
-           if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
-               capture: !0,
-               passive: !0
-             }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilityc … [truncated]
-             for (const FF of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(FF, this.onPointer, {
-               capture: !0,
-               passive: !0
-             });
-           this.topicOn && !this.remote && (0, sF.f)("look", (() => oF.m.dumpText()))
+         if (wb) {
+           const Lb = this.targets.lookHeading(mb),
+             Qb = this.targets.pitch(mb),
+             Yb = 1 - Math.exp(-bb / 50),
+             Hb = (0, Vb.s)(this.eyeHeading + (0, Vb.w)(this.eyeHeading, Lb) * Yb),
+             Sb = this.eyePitch + (Qb - this.eyePitch) * Yb,
+             rb = mb !== this.IF.localPlayerId && Number.isFinite(Hb) && Number.isFinite(Sb) && !Xb;
+           this.eyeHeading = rb ? Hb : (0, Vb.s)(Lb), this.eyePitch = rb ? Sb : Qb, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
+         } else {
+           var sb;
+           this.eyeHeading = NaN, this.eyePitch = NaN, Cb(Nb, rb.lookDirection, null !== (sb = rb.lookAt) && void 0 !== sb ? sb : mb, this.targets, this.base)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L322-L324` → after: `L849-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L849-L850) · [Before (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L322-L324)

```diff
-       outlier(FF) {
-         const cF = this.tally;
-         cF.outliers >= 20 ? cF.suppressed++ : (cF.outliers++, (0, sF.i)("look", FF))
+       continueFrom(bb) {
+         bb instanceof ub && (0, Yb.v)(bb.settings.target, this.settings.target) && ((0, Vb.l)(bb.base, this.base), (0, fb.i)(bb.goal, this.goal), (0, fb.i)(bb.lastFeet, this.lastFeet), this.foundFeet = bb.foundFeet, (0, fb.i)(bb.smoothed, this.smoothed), (0, fb.i)(bb.Xk, this.Xk) … [truncated]
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L326-L328` → after: `L852-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L852-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L852-L853) · [Before (L326-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L326-L328)

```diff
-       eventOutlier(FF) {
-         const cF = this.tally;
-         cF.eventLines >= 10 ? cF.suppressed++ : (cF.eventLines++, (0, sF.i)("look", FF))
+       reset(bb) {
+         tb(this.base, bb), this.Xk.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L330-L340` → after: `L855-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L855-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L855-L878) · [Before (L330-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L330-L340)

```diff
-       takeRecords() {
-         if (null === this.takes) return;
-         const FF = this.takes.look();
-         if (FF.length >= rF) {
-           this.counted(oF.e.stepsLost, FF[0]), this.counted(oF.e.droppedCopies, FF[1]);
-           for (let cF = rF; cF + oF.h <= FF.length; cF += oF.h) this.record(FF, cF)
-         }
-         const cF = this.takes.cameraSets();
-         if (cF.length >= KF.e) {
-           this.counted(oF.e.cameraSetsLost, cF[0]);
-           for (let FF = KF.e; FF + KF.g <= cF.length; FF += KF.g) oF.m.cameraSet(cF, FF), this.topicOn && (this.tally.cameraSets++, this.outlier(bF(cF, FF)))
+       pullIn(bb, Lb, Qb) {
+         const Yb = this.targets.aimPoint(bb),
+           Vb = Qb.position,
+           Hb = Yb ? xb(Yb, Vb) : NaN;
+         if (!Yb || !(Hb > 0)) return this.pull.reset(), 1;
+         const Sb = this.toCamera;
+         for (let fb = 0; fb < 3; fb++) Sb[fb] = (Vb[fb] - Yb[fb]) / Hb;
+         const rb = this.pull.update(function(bb, Lb, Qb, Yb) {
+           const Vb = bb.raycastTerrain(Lb, Qb, Yb);
+           return null !== Vb && Number.isFinite(Vb) ? Math.min(Yb, Math.max(0, Vb - .2)) : Yb
+         }(this.IF, Yb, Sb, Hb), Hb, Sb, Lb);
+         if (rb >= Hb) return 1;
+         for (let fb = 0; fb < 3; fb++) Vb[fb] = Yb[fb] + Sb[fb] * rb;
+         return rb / Hb
+       }
+       placeGoal(bb, Lb) {
+ ... (8 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L343-L344` → after: `L888-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L888-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L888-L891) · [Before (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L343-L344)

```diff
-       droppedCopy() {
-         this.counted(oF.e.droppedCopies, 1)
+       update(bb, Lb, Qb) {
+         this.elapsedMs += bb;
+         const Yb = Gb(this.settings, this.IF);
+         this.sampler ? this.sampler.sample(this.elapsedMs, this.resolveTarget, Yb, this.base) : this.base.fov = Yb, (0, fb.i)(this.base.position, Qb.position), Qb.fov = this.base.fov, Lb.apply(this.base, Qb)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L346-L350` → after: `L893-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L893-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L893-L894) · [Before (L346-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L346-L350)

```diff
-       counted(FF, cF) {
-         if (0 === cF) return;
-         if (oF.m.change(FF, cF), !this.topicOn) return;
-         const IF = this.tally;
-         FF === oF.e.droppedCopies ? IF.dropped += cF : FF === oF.e.stepsLost ? IF.lost += cF : IF.cameraSetsLost += cF
+       continueFrom(bb) {
+         bb instanceof cb && (0, Yb.v)(bb.settings.keyframes, this.settings.keyframes) && (this.elapsedMs = bb.elapsedMs, (0, fb.e)(bb.base, this.base))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L352-L353` → after: `L896-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L896-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L896-L897) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L352-L353)

```diff
-       endTake() {
-         this.takeRecords(), this.takes = null
+       reset(bb) {
+         tb(this.base, bb), Number.isFinite(this.elapsedMs) || (this.elapsedMs = 0)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L358-L360` → after: `L901-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L901-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L901-L902) · [Before (L358-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L358-L360)

```diff
-     function BF(FF) {
-       let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       return zF ??= new YF, zF.start(FF, cF), zF.record
+     function yb(bb, Lb) {
+       return (0, Yb.y)(bb, Lb)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L362-L365` → after: `L904-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L904-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L904-L927) · [Before (L362-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L362-L365)

```diff
- 
-     function JF() {
-       var FF;
-       null === (FF = zF) || void 0 === FF || FF.endTake()
+     class Wb {
+       constructor(bb, Lb, Qb) {
+         var Yb;
+         this.settings = bb, this.IF = Lb, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
+         const Vb = null !== Qb && Qb.settings.mode === bb.mode,
+           Hb = Vb ? Qb.pose : Lb.getDefaultPose();
+         this.pose = (0, fb.e)(Hb, (0, fb.l)()), this.lastGoodPose = (0, fb.e)(Vb ? Qb.lastGoodPose : Hb, (0, fb.l)()), this.look = new ib(bb.playerLook), this.targets = null !== (Yb = null === Qb || void 0 === Qb ? void 0 : Qb.targets) && void 0 !== Yb ? Yb : new Ib(Lb);
+         const Sb = (0, fb.e)(Hb, (0, fb.l)());
+         Vb && Qb.look.unapply(Sb, Sb), this.mode = function(bb, Lb, Qb, Yb) {
+           switch (bb.mode) {
+             case "fixed":
+               return new qb(bb, Lb, Qb, Yb);
+             case "follow":
+               return new ub(bb, Lb, Qb, Yb);
+             case "path":
+               return new cb(bb, Lb, Qb, Yb);
+ ... (8 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L368-L370` → after: `L930-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L930-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L930-L931) · [Before (L368-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L368-L370)

```diff
-     function SF() {
-       var FF;
-       null === (FF = zF) || void 0 === FF || FF.droppedCopy()
+     function Db(bb) {
+       return [0, 0, bb[2], bb[3]]
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L372-L382` → after: `L933-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L933-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L933-L1024) · [Before (L372-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L372-L382)

```diff
-     async function VF(FF) {
-       var cF;
-       null === (cF = zF) || void 0 === cF || cF.takeRecords();
-       const {
-         clientHintsRead: KF,
-         debugDeviceLines: sF
-       } = await IF.e(38).then((() => IF(36188)));
-       await KF, oF.m.save({
-         ...FF,
-         device: sF()
-       })
+     class Ub {
+       constructor(bb) {
+         this.IF = bb, this.settings = {
+           mode: "default"
+         }, this.pending = null, this.fade = new rb, this.shot = null, this.blend = null, this.mixed = (0, fb.l)(), this.output = (0, fb.l)(), this.hasOutput = !1, this.loadingPositions = [], this.loadingSlots = Array.from({
+           length: 3
+         }, (() => [0, 0, 0]))
+       }
+       setSettings(bb) {
+         const Lb = (0, mb.c)(bb);
+         if ((0, Yb.v)(Lb, this.pending ? this.pending.settings : this.settings)) return;
+         const Qb = yb(this.settings, Lb);
+         if (void 0 !== Lb.transition && !Qb) return this.pending = {
+           settings: Lb,
+           shot: "default" === Lb.mode ? null : new Wb(Lb, this.IF, null)
+         }, void this.fade.fadeOut(Lb.transition);
+ ... (76 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L385` → after: `L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L1027) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L385)

```diff
-   6512: (FF, cF, IF) => {
+   42873: (bb, Lb, Qb) => {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L387-L412` → after: `L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L1029) · [Before (L387-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L387-L412)

```diff
-       $b: () => ZF,
-       A: () => fF,
-       Ab: () => qF,
-       Db: () => dF,
-       E: () => uF,
-       Gb: () => jF,
-       Hb: () => nF,
-       I: () => iF,
-       Ib: () => UF,
-       Lb: () => XF,
-       M: () => KF,
-       N: () => AF,
-       Nb: () => HF,
-       P: () => RF,
-       Qb: () => yF,
-       S: () => vF,
- ... (10 more removed lines; see GitHub link above)
+       b: () => Vb,
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L414-L419` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/117.js#L1031) · [Before (L414-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/117.js#L414-L419)

```diff
-       fc: () => hF,
-       g: () => SF,
-       gb: () => pF,
-       h: () => gF,
-       ic: () => mF,
-       jb: () => oF,
+       i: () => Sb,
```
