# Changed — Bundle Modifications Report (Part 005 / 085)

- **Updated at**: `2026-12-09T00:35 JST`
- **Part**: `5 / 85` (**265** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 004](part-004.md) · [Part 006 →](part-006.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/112.js` (c6caxy.bad429cd → i61msn.7a9e44af · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/112.js` (162 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295)

#### 45. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1338-L1347` → after: `L6735-L6874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6735-L6874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L6735-L6874) · [Before (L1338-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L1338-L1347)

```diff
- 
-         function nL(bb) {
-           let {
-             children: Lb
-           } = bb;
-           return (0, pb.jsx)("div", {
-             className: "StudioStatsBarChartFilters",
-             onMouseDownCapture: ZL,
-             onTouchEndCapture: ZL,
-             children: Lb
+         return null !== (RP = AP) && void 0 !== RP ? RP : cJ(PP)
+       }(iA, FP) : {
+         text: ""
+       }), [iA, FP]),
+       mA = function(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bP;
+         const RP = fA();
+         return rJ(!1), kJ(!1), aJ((AP => [...AP, {
+           ...PP,
+           id: RP,
+           target: JP
+         }])), RP
+       },
+       OA = PP => PP.target.key === bP.key,
+       rA = (PP, JP) => {
+         aJ((RP => RP.map((RP => RP.id === PP ? {
+ ... (124 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1350-L1388` → after: `L6877-L6980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6877-L6980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L6877-L6980) · [Before (L1350-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L1350-L1388)

```diff
- 
-         function vL(bb) {
-           let {
-             title: Lb,
-             hoverInfo: Qb,
-             anchorId: Vb,
-             status: Hb,
-             filters: Sb,
-             data: rb,
-             colour: fb,
-             formatValue: mb,
-             allowDecimals: Ab = !1,
-             pickedValues: Fb,
-             onPickedValuesChange: wb,
-             openedLabel: Xb = null,
-             openedId: Tb = 0
- ... (23 more removed lines; see GitHub link above)
+         const mJ = {
+             lookups: ZP,
+             lookupRound: nP,
+             worldCodeFiles: DP,
+             viewedPaths: hP
+           },
+           OJ = {
+             retry: cP,
+             retryShown: JP,
+             chatGpt: null === TJ || void 0 === TJ ? void 0 : TJ.chatGpt,
+             retryOptions: {
+               check: IJ,
+               about: SP,
+               planStep: GP,
+               wordsOnly: wP,
+               useFree: FP,
+ ... (88 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1390-L1392` → after: `L6982-L7009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R6982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L6982-L7009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L6982-L7009) · [Before (L1390-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L1390-L1392)

```diff
-               if (void 0 !== Qb) {
-                 if (oL(Qb)) return Qb;
-                 console.warn(`StudioStatsBarChart got ${Lb.length} filters for data nested more deeply`)
+             };
+           let mP = null;
+           if (BP && !MP && !CP) {
+             const PP = Date.now();
+             oR(PP), iJ({
+               phase: "checking",
+               startedAt: PP,
+               playingThrough: RP,
+               keyModel: AP
+             });
+             const JP = await Yf({
+               ...IJ ? {
+                 request: cP
+               } : {},
+               code: (0, HP.d)(zP, (0, WP.o)(BP.model.callFormat)),
+               schematicId: PJ
+ ... (12 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1394-L1421` → after: `L7011-L7050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7011-L7050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L7011-L7050) · [Before (L1394-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L1394-L1421)

```diff
-             }(rb, sb) : void 0,
-             zb = kb("general:default"),
-             Pb = (0, Yb.useMemo)((() => void 0 === xb ? [] : function(bb, Lb) {
-               bb.labels.length !== bb.values.length && console.warn(`StudioStatsBarChart got ${bb.labels.length} labels for ${bb.values.length} values, drawing the shorter`);
-               const Qb = Math.min(bb.labels.length, bb.values.length);
-               return bb.labels.slice(0, Qb).map(((Qb, Yb) => ({
-                 label: "" === Qb ? Lb : Qb,
-                 raw: Qb,
-                 value: bb.values[Yb]
-               }))).filter((bb => 0 !== bb.value))
-             }(xb, zb)), [xb, zb]),
-             gb = (0, Yb.useMemo)((() => function(bb, Lb) {
-               const Qb = Lb.trim().toLowerCase();
-               return "" === Qb ? bb : bb.filter((bb => bb.label.toLowerCase().includes(Qb)))
-             }(Pb, ib)), [Pb, ib]),
-             {
- ... (12 more removed lines; see GitHub link above)
+             });
+             if ("ok" !== JP.safety) return void IP(JP, {
+               input: zP,
+               responder: "key",
+               promptVersion: "",
+               safetyScores: JP.scores
+             });
+             mP = JP.scores
+           }
+           const rP = new Map,
+             XP = PP => {
+               var JP;
+               const RP = `${PP.format} ${PP.nativeTools}`,
+                 AP = null !== (JP = rP.get(RP)) && void 0 !== JP ? JP : (0, HP.c)(qs(), zP, PP);
+               return rP.set(RP, AP), AP
+             },
+ ... (24 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1423-L1454` → after: `L7052-L7099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7052-L7099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L7052-L7099) · [Before (L1423-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L1423-L1454)

```diff
-               const Sb = Vb.level,
-                 {
-                   yAxisTicks: rb,
-                   canZoomIn: fb
-                 } = (0, Yb.useMemo)((() => {
-                   const Qb = bb.map((bb => bb.value)),
-                     Yb = Math.max(0, ...Qb),
-                     Vb = (0, VL.u)(Yb / Sb, Lb),
-                     Hb = (0, VL.u)(Yb / (2 * Sb), Lb);
-                   if (void 0 === Vb || void 0 === Hb) return {
-                     yAxisTicks: Vb,
-                     canZoomIn: !1
-                   };
-                   const rb = Hb[Hb.length - 1];
-                   return {
-                     yAxisTicks: Vb,
- ... (16 more removed lines; see GitHub link above)
+               const sP = yJ < 0 ? DJ : DJ.slice(0, yJ),
+                 SP = sP.findLastIndex((PP => "assistant" === PP.role && !PP.isNotice && !PP.leftOut && OA(PP))),
+                 GP = sP[SP],
+                 wP = sP.findIndex((PP => PP.id === aP)),
+                 jP = sP.slice(0, Math.max(0, SP)).findLastIndex((PP => "user" === PP.role)),
+                 vP = void 0 === xP && (void 0 === aP || wP >= 0 && wP < SP && wP >= jP) && void 0 !== GP && function(PP) {
+                   return void 0 === PP || "free" === PP ? "botXd" : "object" === typeof PP && !0 === PP.isSuperBot ? "superBotXd" : null
+                 }(GP.answeredBy) === PP,
+                 yP = (0, WP.x)(AP),
+                 pP = (0, HP.c)(qs(), zP, yP, {
+                   docsInTurn: !0
+                 }),
+                 LP = (0, HP.f)(zP, yP.format),
+                 ZP = "deepseek" === yP.format ? {
+                   Wp: (0, HP.c)(qs(), zP, yP, {
+                     docsInTurn: !0,
+ ... (32 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1456-L1465` → after: `L7101-L7153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7101-L7153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L7101-L7153) · [Before (L1456-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L1456-L1465)

```diff
-                   }), (0, pb.jsx)(FL, {
-                     small: !0,
-                     icon: "plus",
-                     label: Qb("Zoom In"),
-                     disabled: !fb,
-                     onClick: () => {
-                       Hb({
-                         points: bb,
-                         level: 2 * Sb
-                       })
+                   }
+                   const yP = Date.now(),
+                     zP = "system" === (null === (SP = RP[0]) || void 0 === SP ? void 0 : SP.role) ? RP[0].content : "",
+                     pP = JSON.stringify((0, WP.t)(AP)),
+                     xP = null !== fP && fP.bot === PP && fP.system === zP && fP.toolsJson === pP,
+                     LP = null !== GP && void 0 !== GP ? GP : RP[RP.length - 1],
+                     HP = lP && lP.length > 0 ? {
+                       toolResults: lP
+                     } : {},
+                     ZP = {
+                       ...wP ? {
+                         request: wP
+                       } : {},
+                       ...IP ? {
+                         code: IP
+                       } : {},
+ ... (37 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1467` → after: `L7155-L7187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7155-L7187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L7155-L7187) · [Before (L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L1467)

```diff
-                   })]
+                   }
+                   if ("answered" !== nP.outcome) return "newChat" === nP.outcome ? {
+                     kind: "failed"
+                   } : {
+                     kind: nP.outcome,
+                     ..."status" in nP ? {
+                       status: nP.status
+                     } : {}
+                   };
+                   const DP = (0, WP.y)(JP, nP.answer, nP.reasoning, nP.toolCalls, nP.isCutShort);
+                   return null === DP ? {
+                     kind: "failed"
+                   } : {
+                     kind: "answered",
+                     reply: {
+                       ...DP,
+ ... (17 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1469-L1487` → after: `L7189-L7192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7189-L7192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L7189-L7192) · [Before (L1469-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L1469-L1487)

```diff
-               }
-             }(gb, Ab),
-             Mb = void 0 === Jb ? (0, VL.C)(gb.map((bb => ({
-               dateMs: 0,
-               value: bb.value
-             }))), mb, Ab) : (0, VL.B)(Jb, mb),
-             ob = (0, pb.jsxs)(nL, {
-               children: [(0, pb.jsx)(eb.d, {
-                 className: "StudioStatsBarChartNameFilter",
-                 placeholderText: kb("Filter by name"),
-                 onValueChange: ab
-               }), lb.map(((bb, Lb) => function(bb) {
-                 return bb.length > 0
-               }(bb) ? (0, pb.jsx)(Rb.e, {
-                 options: bb,
-                 value: Nb[Lb],
- ... (3 more removed lines; see GitHub link above)
+               } catch (DP) {
+                 if (cJ.signal.aborted) throw DP;
+                 console.warn(`AI Helper: ${AP.name} couldn't be reached`, DP), nP = {
+                   kind: "failed"
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1489-L1499` → after: `L7194-L7211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7194-L7211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L7194-L7211) · [Before (L1489-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L1489-L1499)

```diff
-               }, Lb) : null))]
-             }),
-             jb = {
-               fileNameParts: [Lb, ...Nb.map((bb => {
-                 var Lb;
-                 return null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.label) && void 0 !== Lb ? Lb : ""
-               }))],
-               getTable: () => [
-                 [kb("Name"), Lb], ...gb.map((bb => [bb.label, bb.value]))
-               ],
-               disabled: 0 === gb.length
+               }
+               if ("answered" === nP.kind || "refused" === nP.kind || "blocked" === nP.kind) {
+                 const JP = {
+                   input: zP,
+                   responder: "superBotXd" === PP ? "super_bot_xd" : "bot_xd",
+                   model: AP.name,
+                   promptVersion: KP(pP),
+                   safetyScores: nP.scores
+                 };
+                 return "answered" === nP.kind ? (cR.current = nP.chat, {
+                   ...nP.reply,
+                   sent: JP
+                 }) : ("refused" === nP.kind ? IP(nP, JP) : kP(nP, JP), "stopped")
+               }
+               return cR.current = null, {
+                 failure: nP.kind,
+ ... (2 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1501-L1618` → after: `L7213-L7224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7213-L7224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L7213-L7224) · [Before (L1501-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L1501-L1618)

```diff
-           return (0, pb.jsx)(pL, {
-             title: Lb,
-             hoverInfo: Qb,
-             anchorId: Vb,
-             status: Hb,
-             hasData: Pb.length > 0,
-             headerActions: ob,
-             csvExport: jb,
-             footerActions: Kb,
-             className: "StudioStatsBarChart",
-             children: (0, pb.jsx)(DL, {
-               points: gb,
-               colour: fb,
-               formatValue: mb,
-               allowDecimals: Ab,
-               yAxisWidth: Mb,
- ... (102 more removed lines; see GitHub link above)
+           let VP, wJ, xJ, nJ, TJ = FP || hR.m.getState().keys.length > 0 ? "free" : void 0,
+             YJ = !1;
+           if (void 0 !== OP) nJ = null, VP = {
+             answer: Gf(OP.reply)
+           }, wJ = "simple", TJ = "pastedFromChatGpt", (0, lf.b)();
+           else if (BP) {
+             const JP = {
+               format: (0, WP.o)(BP.model.callFormat),
+               nativeTools: !0 === BP.model.nativeTools
+             };
+             wJ = JP.format;
+             const fP = [...XP(JP)];
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1620-L1672` → after: `L7226-L7264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7226-L7264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L7226-L7264) · [Before (L1620-L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L1620-L1672)

```diff
-             return function(bb, Lb) {
-               var Qb;
-               const Yb = bb.find((bb => bb.value === Lb));
-               return null !== (Qb = null !== Yb && void 0 !== Yb ? Yb : bb[0]) && void 0 !== Qb ? Qb : null
-             }(bb, null !== (Qb = Nb[Lb]) && void 0 !== Qb ? Qb : null)
-           })), gb = [];
-           for (const Yb of Pb) null !== Yb && gb.push(Yb.value);
-           const Jb = gb.length === Pb.length ? function(bb, Lb) {
-             let Qb = bb;
-             for (const Yb of Lb) {
-               if (void 0 === Qb) return [];
-               if (Array.isArray(Qb)) return console.warn(`StudioDropoffChart got ${Lb.length} filters for vertical labels nested less deeply`), [];
-               Qb = Qb[Yb]
-             }
-             return void 0 === Qb ? [] : Array.isArray(Qb) ? Qb : (console.warn(`StudioDropoffChart got ${Lb.length} filters for vertical labels nested more deeply`), [])
-           }(kb, gb) : [];
- ... (37 more removed lines; see GitHub link above)
+             if (nJ = {
+                 input: zP,
+                 responder: "key",
+                 model: BP.model.name,
+                 promptVersion: KP(fP),
+                 safetyScores: mP
+               }, void 0 !== LP) "" !== LP && fP.push({
+               role: "assistant",
+               content: LP
+             }), fP.push({
+               role: "user",
+               content: (0, DR.g)(null === hJ || void 0 === hJ || null === (dJ = hJ.cutShort) || void 0 === dJ ? void 0 : dJ.cutCall)
+             });
+             iJ({
+               phase: "thinking",
+               startedAt: PP,
+ ... (23 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1674-L1682` → after: `L7266-L7270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7266-L7270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L7266-L7270) · [Before (L1674-L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L1674-L1682)

```diff
-                   minute: Lb,
-                   percent: null !== (Qb = null === fb || void 0 === fb ? void 0 : fb.percent) && void 0 !== Qb ? Qb : null,
-                   sessions: null !== (Yb = null === fb || void 0 === fb ? void 0 : fb.sessions) && void 0 !== Yb ? Yb : null,
-                   comparisonValue: null !== (rb = null === mb || void 0 === mb ? void 0 : mb.p50) && void 0 !== rb ? rb : null,
-                   comparisonBand: Ab ? [mb.p20, mb.p80] : null,
-                   lineValues: Sb.map((bb => {
-                     var Qb, Yb;
-                     return null !== (Qb = null === (Yb = bb.get(Lb)) || void 0 === Yb ? void 0 : Yb.percent) && void 0 !== Qb ? Qb : null
-                   }))
+                   request: RP,
+                   written: JP.written,
+                   cutCall: JP.cutCall,
+                   keyId: PP.id,
+                   modelId: PP.model.id
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1685-L1701` → after: `L7355-L7389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7355-L7389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L7355-L7389) · [Before (L1685-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L1685-L1701)

```diff
-             }(fb, null !== Ab && void 0 !== Ab ? Ab : null, ib, ob),
-             Ib = void 0 !== Fb && jb.some((bb => null !== bb.comparisonValue)),
-             Eb = Ib && jb.some((bb => null !== bb.comparisonBand));
-           let Ob;
-           ib.length > 0 ? Ob = (0, pb.jsx)(KL, {
-             seriesLabel: null !== fb ? wb : void 0,
-             seriesColour: Mb,
-             comparisonLabel: Ib ? Fb : void 0,
-             comparisonIsBand: Eb,
-             lines: ib
-           }) : Ib && void 0 !== wb && (Ob = (0, pb.jsx)(KL, {
-             seriesLabel: wb,
-             seriesColour: Mb,
-             comparisonLabel: Fb,
-             comparisonIsBand: Eb
-           }));
- ... (1 more removed lines; see GitHub link above)
+             }(MJ) : [],
+             uJ = EJ.length > 0 ? {
+               ...BJ,
+               changes: BJ.changes.map((PP => ({
+                 ...PP,
+                 after: jR(PP.after, EJ)
+               })))
+             } : BJ,
+             PR = uJ.changes.filter((PP => HJ && (0, pP.d)(PP.path))).map((PP => ({
+               ...PP,
+               path: (0, pP.f)(PP.path)
+             }))),
+             JR = uJ.changes.filter((PP => !HJ || !(0, pP.d)(PP.path))),
+             RR = PR.length > 0 ? {
+               ...uJ,
+               changes: JR,
+ ... (19 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1703-L1744` → after: `L7391-L7449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7391-L7449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L7391-L7449) · [Before (L1703-L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L1703-L1744)

```diff
-               fileNameParts: [Vb],
-               getTable: () => [
-                 [lb("Minute"), ...null !== fb ? [null !== wb && void 0 !== wb ? wb : Vb, lb("Sessions")] : [], ...Bb.map((bb => bb.label)), ...Ib ? NL(lb, Fb, Eb) : [], ...Jb.length > 0 ? [lb("Labels")] : []], ...jb.map((bb => [bb.minute, ...null !== fb ? [bb.percent, bb.sessions … [truncated]
-                   var Yb;
-                   return null !== Lb.curve ? [null !== (Yb = bb.lineValues[Qb]) && void 0 !== Yb ? Yb : null] : []
-                 })), ...Ib ? sL(bb, Eb) : [], ...Jb.length > 0 ? [LQ(Jb, bb.minute)] : []]))
-               ]
-             };
-           return (0, pb.jsx)(pL, {
-             title: Vb,
-             hoverInfo: Hb,
-             anchorId: Sb,
-             status: rb,
-             hasData: jb.length > 0,
-             headerActions: Kb,
-             filters: ab,
- ... (26 more removed lines; see GitHub link above)
+               request: cP,
+               shown: JP,
+               userEntryId: WJ,
+               options: {
+                 check: !1,
+                 about: SP,
+                 planStep: GP,
+                 wordsOnly: wP,
+                 useFree: FP,
+                 isAutoFix: jP,
+                 autoFixRound: AJ,
+                 failedEdits: [...(null !== gP && void 0 !== gP ? gP : []).map(Os), ...zR],
+                 ...mJ,
+                 lookupRound: nP + 1,
+                 lookupOf: WJ,
+                 insertsInto: iP
+ ... (43 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1746-L1879` → after: `L7451-L7452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7451-L7452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L7451-L7452) · [Before (L1746-L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L1746-L1879)

```diff
-                 children: [(0, pb.jsx)(yb.d, {
-                   stroke: QL.grid,
-                   strokeOpacity: .3,
-                   strokeDasharray: "3 3",
-                   vertical: !1
-                 }), (0, pb.jsx)(Wb.c, {
-                   dataKey: "minute",
-                   type: "number",
-                   domain: [0, ob],
-                   tickFormatter: bb => (0, VL.q)(bb, ob),
-                   stroke: QL.axis,
-                   pF: {
-                     fontSize: 11
-                   },
-                   minTickGap: 24
-                 }), (0, pb.jsx)(Db.c, {
- ... (118 more removed lines; see GitHub link above)
+                 lookedAt: aR || void 0
+               } : {}
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1881-L1883` → after: `L7454-L7550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7454-L7550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L7454-L7550) · [Before (L1881-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L1881-L1883)

```diff
-             dropoffCurve: null === Qb ? null : {
-               maxBucketMinute: Qb.maxBucketMinute,
-               survivalPercents: Qb.points.map((bb => SQ(bb.percent)))
+             kR = ZJ && void 0 !== xP ? (UJ = xP, tJ = FR, aJ((PP => PP.map((PP => PP.id === UJ ? {
+               ...tJ,
+               id: UJ,
+               target: PP.target
+             } : PP)))), UJ) : mA(FR),
+             qR = RR.inPlace && qP && !sR && !VP.isCutShort && !VP.hasCallsFromReasoning,
+             eR = qR && await EA({
+               id: kR,
+               changes: RR.changes
+             }, SP);
+           !RR.inPlace || sR || eR || rA(kR, {
+             editedInPlace: void 0
+           });
+           const dR = 0 === RR.changes.length && 0 === yR.length && 0 === gR.length && 0 === PR.length && 0 === RR.worldCode.length;
+           if (SR && void 0 !== FR.note && ((eR || sR || dR) && !cJ.signal.aborted ? bf({
+               id: kR,
+ ... (81 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1885` → after: `L7552-L7582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7552-L7582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L7552-L7582) · [Before (L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L1885)

```diff
-             scope: null
+             opensPath: PP.path,
+             ...CR ? {
+               replaced: CR,
+               until: Date.now() + us
+             } : {}
+           }))), ...PP]));
+           const tR = SR && lR && !!jJ && HJ && 0 === PR.length && (pR || "switchToWorldCode" === (null === BR || void 0 === BR ? void 0 : BR.kind) && !wP);
+           if (tR && QR) aJ((PP => PP.map((PP => PP.id === kR && RR.worldCode.length > 0 ? {
+             ...PP,
+             worldCode: RR.worldCode
+           } : PP)))), mA({
+             role: "assistant",
+             text: PS(RR.worldCode.length > 0),
+             changes: [],
+             status: "offered",
+             isNotice: !0
+ ... (15 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1887-L1895` → after: `L7584-L7590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7584-L7590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L7584-L7590) · [Before (L1887-L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L1887-L1895)

```diff
-         }
- 
-         function AQ(bb) {
-           return {
-             dateMs: bb.dateMs,
-             plays: SQ(bb.plays),
-             uniquePlayers: SQ(bb.uniquePlayers),
-             avgSessionMs: SQ(bb.avgSessionMs),
-             sessionsPerPlayer: SQ(bb.sessionsPerPlayer)
+           const bR = !!JJ && 0 === PR.length && !tR && ("switchToWorldCode" === (null === BR || void 0 === BR ? void 0 : BR.kind) || SR && RR.worldCode.length > 0);
+           if (bR) {
+             const PP = "switchToWorldCode" === (null === BR || void 0 === BR ? void 0 : BR.kind) ? BR.request : null;
+             Af(null !== PP && void 0 !== PP ? PP : RR.worldCode.length > 0 ? jS(RR.worldCode) : "", {
+               leavesChangeBehind: QR,
+               hasWorldCodePart: RR.worldCode.length > 0
+             })
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1897-L1923` → after: `L7592-L7620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7592-L7620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L7592-L7620) · [Before (L1897-L1923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L1897-L1923)

```diff
-         }
- 
-         function FQ(bb) {
-           const Lb = bb.plays.data.length,
-             Qb = Date.parse(`${bb.endDay}T00:00:00Z`),
-             Yb = bb.plays.data.map(((Yb, Vb) => ({
-               dateMs: Qb - (Lb - 1 - Vb) * fQ,
-               plays: Yb,
-               uniquePlayers: bb.uniquePlayers.data[Vb],
-               avgSessionMs: bb.sessionMs.data[Vb],
-               sessionsPerPlayer: bb.rankingWindow.sessionsPerPlayer
-             }))),
-             Vb = bb.dropoffCurve;
-           return {
-             endDay: bb.endDay,
-             kind: "percentiles",
- ... (11 more removed lines; see GitHub link above)
+           if (eR && AR.length > 0 && AJ < 3 && (!(bR || MR || tR) || QR) && (rA(kR, {
+               warningsSentBack: !0
+             }), GR((PP => [{
+               id: fA(),
+               text: (0, uR.H)(AR),
+               shown: 1 === AR.length ? "Fix this line" : "Fix these lines",
+               check: !1,
+               isAutoFix: !0,
+               autoFixRound: AJ + 1,
+               replaced: CR,
+               until: Date.now() + us
+             }, ...PP]))), SR && yR.length > 0 && (eR || 0 === RR.changes.length && !VP.isCutShort && !sR && !VP.hasCallsFromReasoning) && !mR && 0 === AR.length && 0 === HR.length && 0 === gR.length && AJ < 3 && !bR && !MR && !tR && GR((PP => [{
+               id: fA(),
+               text: uR.s,
+               shown: Es,
+               replaced: CR,
+ ... (13 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1925-L1951` → after: `L7622-L7632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7622-L7632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L7622-L7632) · [Before (L1925-L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L1925-L1951)

```diff
-         }
- 
-         function wQ(bb) {
-           const Lb = (0, VL.e)(bb.ccu.data.length, bb);
-           return bb.ccu.data.map(((bb, Qb) => ({
-             dateMs: Lb[Qb],
-             band: bb
-           })))
-         }
- 
-         function XQ(bb) {
-           const Lb = (0, VL.e)(bb.ccu.data.length, bb);
-           return bb.ccu.data.map(((bb, Qb) => ({
-             dateMs: Lb[Qb],
-             band: SQ(bb)
-           })))
- ... (11 more removed lines; see GitHub link above)
+         } catch (VJ) {
+           if (cJ.signal.aborted) cR.current = null, mA({
+             role: "assistant",
+             text: "Stopped.",
+             changes: [],
+             status: "offered",
+             isNotice: !0,
+             isCalm: !0,
+             ...OJ.chatGpt ? OJ : {}
+           });
+           else {
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1953-L1954` → after: `L7634-L7644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7634-L7644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L7634-L7644) · [Before (L1953-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L1953-L1954)

```diff
-             const Yb = Qb.get(bb.dateMs);
-             return {
+             const PP = VJ instanceof WP.e ? VJ.reason : "failed",
+               JP = VJ instanceof WP.e ? VJ.why : void 0,
+               RP = "unavailable" === PP && null === dP && void 0 === JP ? (0, uP.B)(uP.T.getState()) : null,
+               AP = ("checkUnavailable" === PP || ("busy" === PP || "unavailable" === PP) && (!vJ || void 0 !== JP)) && rJ,
+               fP = null !== JP && void 0 !== JP ? JP : AP && "checkUnavailable" !== PP ? "Bot.xd doesn't seem to be working right now." : (0, WP.w)(PP);
+             mA({
+               role: "assistant",
+               text: null === RP ? fP : `${fP} ${RP}`,
+               changes: [],
+               status: "offered",
+               isNotice: !0,
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1956-L1957` → after: `L7646-L7719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7646-L7719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L7646-L7719) · [Before (L1956-L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L1956-L1957)

```diff
-               comparisonValue: null !== (Lb = null === Yb || void 0 === Yb ? void 0 : Yb.p50) && void 0 !== Lb ? Lb : null,
-               comparisonBand: void 0 === Yb ? null : GQ(Yb)
+               isFreeUnavailable: "unavailable" === PP || void 0,
+               isCheckUnavailable: "checkUnavailable" === PP || void 0,
+               chatGpt: null !== (MJ = OJ.chatGpt) && void 0 !== MJ ? MJ : AP ? {
+                 reply: ""
+               } : void 0,
+               retryAt: "busy" === PP ? Date.now() + 6e4 : void 0
+             }), oR(Date.now())
+           }
+         } finally {
+           NR.current = null, iJ(null), FJ.requestEnded(WJ)
+         }
+         var UJ, tJ
+       }, kA = (PP, JP, RP, AP) => {
+         const fP = function(PP, JP) {
+           return "refused" === PP.problem ? null : {
+             notice: PP.problem,
+ ... (58 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1986-L1992` → after: `L7722-L7759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7722-L7759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L7722-L7759) · [Before (L1986-L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L1986-L1992)

```diff
-         }
- 
-         function lQ(bb, Lb) {
-           const {
-             p20: Qb,
-             p50: Yb,
-             p80: Vb
+         } else(0, WR.d)().then((PP => {
+           null !== PP && eA.current()
+         }))
+       }, eA = (0, AP.useRef)(qA);
+     eA.current = qA;
+     const dA = (0, AP.useRef)(FA);
+     dA.current = FA;
+     const KA = (0, AP.useRef)(mA);
+     KA.current = mA;
+     const BA = (0, AP.useRef)(null),
+       [QA, CA] = (0, AP.useState)(null),
+       MA = SR.filter((PP => void 0 === PP.followUp));
+ 
+     function UA(PP, JP, RP) {
+       if (YJ) {
+         if (SR.length < 3) {
+ ... (22 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1994` → after: `L7761-L7770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7761-L7770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L7761-L7770) · [Before (L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L1994)

```diff
-           return null === bb || null === Qb || null === Yb || null === Vb ? null : bb >= Vb ? "topFifth" : bb >= Yb ? "aboveMedian" : bb >= Qb ? "belowMedian" : "bottomFifth"
+           return (null !== (JP = FP[RP]) && void 0 !== JP ? JP : "") === AP
+         }))) {
+         var SP;
+         const PP = (null !== (SP = AP.until) && void 0 !== SP ? SP : 0) - Date.now();
+         if (PP <= 0) return void GR(fP);
+         const JP = setTimeout((() => {
+           GR((PP => [...PP]))
+         }), PP);
+         return () => {
+           clearTimeout(JP)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1996-L2154` → after: `L7772-L7793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7772-L7793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L7772-L7793) · [Before (L1996-L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L1996-L2154)

```diff
-         const NQ = {
-             currentPlayers: "studio-current-players",
-             playersOverTime: "studio-players-over-time",
-             ranks: "studio-ranks",
-             rankingMetrics: "studio-ranking-metrics",
-             historicalMetrics: "studio-historical-metrics",
-             totalPlays: "studio-total-plays",
-             averageSessionLength: "studio-average-session-length",
-             sessionsPerPlayer: "studio-sessions-per-player",
-             sessionDropoff: "studio-session-dropoff",
-             playersStillPlaying: "studio-players-still-playing",
-             eventCount: "studio-event-count",
-             eventsPerGame: "studio-events-per-game",
-             playersPerEvent: "studio-players-per-event",
-             eventTimes: "studio-event-times",
-             eventFlow: "studio-event-flow",
- ... (143 more removed lines; see GitHub link above)
+       }
+       if (void 0 !== AP.opensPath && AP.opensPath !== kP) {
+         var GP;
+         (null === (GP = BA.current) || void 0 === GP ? void 0 : GP.id) !== AP.id && (BA.current = {
+           id: AP.id,
+           until: Date.now() + 3e3
+         }, KA.current({
+           role: "assistant",
+           text: Uf(AP.opensPath),
+           changes: [],
+           status: "offered",
+           isNotice: !0,
+           isCalm: !0
+         }), tP(AP.opensPath, 1));
+         const PP = BA.current.until - Date.now();
+         if (PP > 0) {
+ ... (6 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2156-L2158` → after: `L7795-L7860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7795-L7860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L7795-L7860) · [Before (L2156-L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2156-L2158)

```diff
-         const PQ = new Map(sQ.map((bb => [zQ(bb.label), bb])));
- 
-         function gQ(bb) {
+       }
+       const lP = null !== (RP = AP.followUp) && void 0 !== RP ? RP : {
+         ...void 0 === AP.shown ? {} : {
+           check: AP.check,
+           wordsOnly: AP.wordsOnly,
+           isSelfContained: AP.isSelfContained,
+           isAutoFix: AP.isAutoFix,
+           autoFixRound: AP.autoFixRound
+         },
+         useFree: AP.useFree
+       };
+       Us(lP) && (0, uP.s)(uP.T.getState()) ? QA !== AP.id && (CA(AP.id), (0, lJ.g)()) : (GR(fP), dA.current(AP.text, AP.shown, lP))
+     }), [YJ, SR, kR, FP, DJ, kP, tP, oA, QA]);
+     const tA = (0, AP.useRef)(UA);
+     tA.current = UA, (0, AP.useEffect)((() => {
+       if (pJ) {
+ ... (50 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2160-L2163` → after: `L7862-L7879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7862-L7879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L7862-L7879) · [Before (L2160-L2163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2160-L2163)

```diff
-           return null !== (Lb = sQ.find((Lb => Lb.key === bb))) && void 0 !== Lb ? Lb : null
-         }
- 
-         function JQ(bb) {
+           const AP = null === (RP = JP.findLast((JP => "user" === JP.role && JP.id < PP.id))) || void 0 === RP ? void 0 : RP.planStep;
+           return AP ? JP.map((PP => {
+             var JP;
+             return PP.id === AP.planId ? {
+               ...PP,
+               planDone: Math.max(null !== (JP = PP.planDone) && void 0 !== JP ? JP : 0, AP.index + 1)
+             } : PP
+           })) : JP
+         })), SA.current = Date.now(), !0
+       }, uA = !YJ && 0 === kR && (0 === SR.length || SR[0].id === QA), Pf = (0, AP.useRef)((() => Promise.resolve(!0)));
+     Pf.current = async () => {
+       var PP;
+       const JP = nJ.pendingApply;
+       if (!JP || JP.targetKey !== bP.key) return !0;
+       const RP = DJ.find((PP => PP.id === JP.entryId));
+       if (!RP || "offered" !== RP.status) return nJ.pendingApply = void 0, !0;
+ ... (2 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2165-L2202` → after: `L7881-L7951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7881-L7951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L7881-L7951) · [Before (L2165-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2165-L2202)

```diff
-           return null !== (Lb = PQ.get(zQ(bb))) && void 0 !== Lb ? Lb : null
-         }
- 
-         function eQ(bb, Lb) {
-           return bb.label.replace("{{days}}", String(Lb))
-         }
-         const KQ = /^[.,;:!?]+/,
-           pQ = /(?:^|\s)(?:and|or|with|to|for|of|in|on|by|at|from|than|the|a|an|your)$/i;
- 
-         function MQ(bb) {
-           return "game" === bb.type ? bb.gameAnalyticsId : null
-         }
-         const oQ = (0, Yb.createContext)(null);
-         var jQ = Qb(8409);
-         const IQ = [7, 30, 90, 365],
-           EQ = 7,
- ... (22 more removed lines; see GitHub link above)
+           return (null !== (JP = GA.current[PP.path]) && void 0 !== JP ? JP : "") === PP.before
+         }));
+       if (Date.now() > JP.until) return nJ.pendingApply = void 0, fP && mA({
+         role: "assistant",
+         text: "That change couldn't go in. Press Apply to try again.",
+         changes: [],
+         status: "offered",
+         isNotice: !0
+       }), !0;
+       if (!fP || VA.current.has(RP.id)) return !1;
+       const sP = await EA({
+         id: RP.id,
+         changes: AP,
+         isPartial: void 0 !== JP.picked
+       }, As(RP.id), {
+         tryAgainLater: !0
+ ... (55 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2205-L2231` → after: `L8125-L8214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8125-L8214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L8125-L8214) · [Before (L2205-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2205-L2231)

```diff
- 
-         function CQ(bb) {
-           let {
-             change: Lb
-           } = bb;
-           const {
-             t: Qb
-           } = (0, Gb.F)();
-           return null === Lb.value ? (0, pb.jsx)("div", {
-             className: "StudioMetricCardChange"
-           }) : "unchanged" === Lb.value.direction ? (0, pb.jsx)("div", {
-             className: "StudioMetricCardChange",
-             children: Qb("studio:metricNoChangeVsPrevious", {
-               days: Lb.comparisonDays
-             })
-           }) : (0, pb.jsxs)("div", {
- ... (11 more removed lines; see GitHub link above)
+       } catch (AP) {
+         console.error("World Code AI: couldn't forget a note", AP), rA(PP.id, {
+           forgetStatus: void 0
+         })
+       }
+     }, Df = (0, AP.useCallback)((PP => PP.flatMap((PP => is(qs(), PP, HJ)))), [HJ]), Tf = (0, AP.useRef)({}), hf = (0, AP.useRef)({}), af = (0, AP.useRef)(Promise.resolve()), Of = (0, AP.useRef)([]), rf = (0, AP.useRef)(new Map), Xf = (0, AP.useRef)(new Map), of = (0, AP.useRef)( … [truncated]
+       JR.current = !1, Of.current = [], rf.current = new Map, Xf.current = new Map, of.current = null, Tf.current = {}, hf.current = {}, AR(null)
+     }, Ff = async () => {
+       if (!RR) return;
+       const PP = GA.current,
+         JP = function(PP, JP, RP) {
+           return Object.entries(JP).flatMap((JP => {
+             var AP;
+             let [fP, sP] = JP;
+             const SP = RP[fP];
+             if (void 0 === SP) return [];
+ ... (74 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2233-L2258` → after: `L8216-L8261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8216-L8261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L8216-L8261) · [Before (L2233-L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2233-L2258)

```diff
-         const qQ = {
-           topFifth: "studio:comparisonPlacementTopFifth",
-           aboveMedian: "studio:comparisonPlacementAboveMedian",
-           belowMedian: "studio:comparisonPlacementBelowMedian",
-           bottomFifth: "studio:comparisonPlacementBottomFifth"
-         };
- 
-         function uQ(bb) {
-           let {
-             comparison: Lb
-           } = bb;
-           const {
-             t: Qb
-           } = (0, Gb.F)();
-           if (null === Lb.formattedValue) return (0, pb.jsx)("div", {
-             className: "StudioMetricCardComparison"
- ... (10 more removed lines; see GitHub link above)
+       else df(PP.id, "declined")
+     }, Ps = PP => {
+       var JP;
+       const RP = null === (JP = DJ.find((JP => JP.id === PP))) || void 0 === JP ? void 0 : JP.target.key;
+       return DJ.findLast((JP => "user" === JP.role && JP.id < PP && JP.target.key === RP))
+     }, Rs = PP => {
+       var JP;
+       return null === (JP = Ps(PP)) || void 0 === JP ? void 0 : JP.asked
+     }, As = PP => {
+       var JP, RP;
+       const AP = Ps(PP);
+       return null !== (JP = null !== (RP = null === AP || void 0 === AP ? void 0 : AP.about) && void 0 !== RP ? RP : null === AP || void 0 === AP ? void 0 : AP.text) && void 0 !== JP ? JP : "a change"
+     }, fs = DJ.filter(OA), ss = null === (LP = fs[fs.length - 1]) || void 0 === LP ? void 0 : LP.id, Ss = null !== (ZP = null === (nP = fs.findLast((PP => "user" === PP.role))) || void 0 === nP ? void 0 : nP.id) && void 0 !== ZP ? ZP : 0, Gs = fs.length < DJ.length, ls = fs[fs.le … [truncated]
+       var RP;
+       FA(null !== (RP = PP.retry) && void 0 !== RP ? RP : "", PP.retryShown, {
+         ...PP.retryOptions,
+ ... (30 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2261-L2266` → after: `L8264-L8269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8264-L8269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L8264-L8269) · [Before (L2261-L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2261-L2266)

```diff
-           const Vb = Lb.change;
-           if (null === Vb || "unchanged" === Vb.direction) return (0, pb.jsx)("div", {
-             className: "StudioMetricCardComparison",
-             children: Qb("studio:metricVsComparison", {
-               label: Lb.label,
-               value: Lb.formattedValue
+         }),
+         noticeActions: (PP, JP, RP) => ({
+           notice: RP.notice,
+           onRetry: () => {
+             fP(JP, {
+               retryOf: PP
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2268-L2282` → after: `L8271-L8335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8271-L8335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L8271-L8335) · [Before (L2268-L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2268-L2282)

```diff
-           });
-           const Hb = "up" === Vb.direction;
-           return (0, pb.jsxs)("div", {
-             className: Sb()("StudioMetricCardComparison", {
-               StudioMetricCardComparisonAhead: Hb,
-               StudioMetricCardComparisonBehind: !Hb
-             }),
-             children: [(0, pb.jsx)(Nb.b, {
-               name: Hb ? "caret-up" : "caret-down"
-             }), Qb("studio:metricVsComparisonWithChange", {
-               percent: Vb.percent,
-               label: Lb.label,
-               value: Lb.formattedValue
-             })]
-           })
+           },
+           onUseFree: () => {
+             fP(JP, {
+               useFree: !0,
+               retryOf: PP
+             })
+           },
+           onCheckKey: sP
+         })
+       }
+     }({
+       entries: fs,
+       busy: !!YJ,
+       send: (PP, JP) => {
+         let {
+           useFree: RP,
+ ... (49 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2284-L2326` → after: `L8337-L8502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8337-L8502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L8337-L8502) · [Before (L2284-L2326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2284-L2326)

```diff
- 
-         function cQ(bb) {
-           let {
-             icon: Lb,
-             iconImage: Qb,
-             className: Yb,
-             label: Vb,
-             value: Hb,
-             hoverInfo: rb,
-             change: fb,
-             comparison: mb,
-             isPlaceholder: Ab = !1
-           } = bb;
-           return (0, pb.jsxs)("div", {
-             className: Sb()("StudioMetricCard", Yb, {
-               StudioMetricCardPlaceholder: Ab
- ... (27 more removed lines; see GitHub link above)
+       }
+       const PP = setTimeout((() => {
+         oR(Date.now())
+       }), Math.max(0, (Ts - rR - 1) % 6e4 + 1 - (Date.now() - rR)));
+       return () => {
+         clearTimeout(PP)
+       }
+     }), [Ts, hs, rR]);
+     const Ys = ps ? `${ps.id}/${ps.model.id}` : null;
+     (0, AP.useEffect)((() => {
+       QJ(!1)
+     }), [Ys]);
+     const Ws = Object.values(FP).some((PP => "" !== PP.trim())),
+       os = OJ || FJ || qJ || null !== dJ,
+       ks = "aiAnswer" === qf || ("aiNotes" === qf || "aiGameSettings" === qf || "aiGear" === qf) && os ? qf : "aiPanel",
+       xS = (0, AP.useRef)(null),
+ ... (150 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2329-L2378` → after: `L8505-L8543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8505-L8543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L8505-L8543) · [Before (L2329-L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2329-L2378)

```diff
-         }
- 
-         function yQ(bb) {
-           var Lb, Qb, Vb, Hb, Sb, rb, Ab, Fb, wb, Xb, kb, ib;
-           let {
-             game: ab,
-             comparisonSelection: sb,
-             comparisonStats: xb
-           } = bb;
-           const {
-             t: zb
-           } = (0, Gb.F)(), {
-             userContext: Pb,
-             isUserContextUpdating: gb
-           } = (0, Tb.e)(), Jb = (0, Yb.useContext)(oQ), [eb, Kb] = (0, Yb.useState)({
-             status: "loading"
- ... (34 more removed lines; see GitHub link above)
+         })]
+       }), (0, SP.jsxs)("div", {
+         className: "WorldCodeAiMessages",
+         ref: RA,
+         role: os ? void 0 : "log",
+         "aria-live": os ? void 0 : "polite",
+         children: [OJ && (0, SP.jsx)(lA, {
+           snapshots: WJ,
+           files: FP,
+           now: rR,
+           onRestore: qP && !YJ ? PP => {
+             (async PP => {
+               const JP = GA.current,
+                 RP = sA(PP, JP);
+               if (0 === RP.length) return;
+               if (!await BP(RP)) return;
+ ... (23 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2380-L2393` → after: `L8545-L8578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8545-L8578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L8545-L8578) · [Before (L2380-L2393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2380-L2393)

```diff
-             })), () => {
-               bb = !0
-             }
-           }), [gb, ab.gameAnalyticsId, Ob, hb, Pb]);
-           const ub = function(bb, Lb) {
-               const {
-                 userContext: Qb,
-                 isUserContextUpdating: Vb
-               } = (0, Tb.e)(), [Hb, Sb] = (0, Yb.useState)("loading"), [rb, fb] = (0, Yb.useState)(null), mb = MQ(bb);
-               return (0, Yb.useEffect)((() => {
-                 if (Vb) return;
-                 let bb = !1;
-                 return Sb("loading"), fb(null), (null === mb ? Cb.b.getCustomGameBaselineCcu(Qb, Lb).then(wQ) : Cb.b.getGameCcu(Qb, mb, Lb).then(XQ)).then((Lb => {
-                   bb || (fb(Lb), Sb("loaded"))
+             })(PP)
+           } : void 0
+         }), qJ && (0, SP.jsx)(If, {
+           files: FP,
+           before: RR,
+           onWrite: qP ? (PP, JP, RP) => {
+             const AP = af.current.then((async () => {
+               var AP, fP, sP, SP;
+               const GP = GA.current,
+                 lP = Tf.current[PP],
+                 wP = void 0 !== lP && (null !== (AP = GP[PP]) && void 0 !== AP ? AP : "") === hf.current[PP] ? {
+                   ...GP,
+                   [PP]: lP
+                 } : GP,
+                 IP = nA(null !== (fP = wP[PP]) && void 0 !== fP ? fP : "", JP, RP);
+               if (null === IP) return !1;
+ ... (18 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2395-L2452` → after: `L8580-L8590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8580-L8590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L8580-L8590) · [Before (L2395-L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2395-L2452)

```diff
-                   console.error("Failed to load studio comparison ccu", Lb), bb || Sb("error")
-                 })), () => {
-                   bb = !0
-                 }
-               }), [Vb, mb, Lb, Qb]), {
-                 ccuStatus: Hb,
-                 ccuPoints: rb
-               }
-             }(sb, Ob),
-             cb = "loaded" === eb.status ? eb.stats : null,
-             yb = (0, Yb.useMemo)((() => cb ? (0, VL.R)(cb) : []), [cb]),
-             Wb = xb.data,
-             Db = (0, Yb.useMemo)((() => {
-               const bb = (0, VL.G)(yb, jb);
-               return {
-                 plays: TQ((0, VL.O)(bb, "plays"), kQ(Wb, jb, "plays")),
- ... (42 more removed lines; see GitHub link above)
+                   console.error("World Code AI: couldn't rename a version of the code", PP)
+                 }))
+               } else {
+                 JR.current = !0;
+                 const PP = Date.now();
+                 of.current = Ns.add(EP, yP, wP, PP).then((JP => {
+                   var RP;
+                   return mJ(JP), null === (RP = JP.find((JP => JP.at === PP && JP.label === yP))) || void 0 === RP ? void 0 : RP.id
+                 })).catch((PP => {
+                   console.error("World Code AI: couldn't keep a version of the code", PP)
+                 })), AR(wP)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2454-L2467` → after: `L8592-L8650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8592-L8650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L8592-L8650) · [Before (L2454-L2467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2454-L2467)

```diff
-             },
-             TL = "customGamePercentiles" === sb.type ? zb("studio:comparisonCustomGamePercentiles") : sb.name,
-             kL = null === Wb ? void 0 : TL;
-           let iL = kL;
-           void 0 !== kL && "percentiles" === (null === Wb || void 0 === Wb ? void 0 : Wb.kind) && (iL = zb("studio:comparisonCurrentWindow", {
-             label: TL,
-             days: AL
-           }));
-           const aL = (bb, Lb, Qb) => {
-               if (null !== Lb && null !== Lb.p50) return {
-                 label: TL,
-                 formattedValue: Qb(Lb.p50),
-                 placement: lQ(bb, Lb),
-                 change: (0, VL.y)(bb, Lb.p50)
+               return Of.current.includes(gP) || Of.current.push(gP), hf.current[PP] = null !== (SP = wP[PP]) && void 0 !== SP ? SP : "", Tf.current[PP] = IP, SA.current = Date.now(), !0
+             }));
+             return af.current = AP.catch((() => !1)), AP
+           } : void 0,
+           onTryIt: RR ? () => {
+             PA(QP, Math.max(0, SA.current + 600 - Date.now()))
+           } : void 0,
+           onUndo: RR && qP ? () => {
+             Ff()
+           } : void 0
+         }), "settings" === dJ && (0, SP.jsx)(XR, {
+           allowEdits: VJ,
+           onAllowEditsChange: qP ? PP => {
+             EJ(PP),
+               function(PP) {
+                 try {
+ ... (43 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2469-L2496` → after: `L8652-L8739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8652-L8739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L8652-L8739) · [Before (L2469-L2496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2469-L2496)

```diff
-             },
-             lL = (bb, Lb) => {
-               var Qb, Yb;
-               return aL(null !== (Qb = null === db || void 0 === db ? void 0 : db[bb]) && void 0 !== Qb ? Qb : null, null !== (Yb = null === Wb || void 0 === Wb ? void 0 : Wb.ranking[bb]) && void 0 !== Yb ? Yb : null, Lb)
-             };
-           return (0, pb.jsx)("div", {
-             className: "StudioMetricsTab AnimFadeIn",
-             children: (0, pb.jsxs)("div", {
-               className: "StudioMetricsTabBody",
-               children: [(0, pb.jsx)(tQ, {
-                 title: zb("studio:sectionCurrentPlayers"),
-                 id: NQ.currentPlayers,
-                 children: (0, pb.jsx)("div", {
-                   className: "StudioMetricsCharts",
-                   children: (0, pb.jsx)(ML, {
-                     title: zb("studio:chartCcu"),
- ... (12 more removed lines; see GitHub link above)
+             });
+           var ZP;
+           return void 0 === PP.logTitle && (!PP.isNotice || "assistant" !== PP.role || "" === PP.text || void 0 !== PP.retry || PP.keyNotice || PP.undoFiles || PP.failedEdits || PP.cutShort || PP.question || PP.worldCode || 0 !== PP.changes.length) ? (0, SP.jsxs)(AP.Fragment, {
+             children: [pP && (0, SP.jsx)(SS, {
+               target: PP.target,
+               isOpen: zP
+             }), (0, SP.jsxs)("div", {
+               className: sP()("WorldCodeAiEntry", `WorldCodeAiEntry-${PP.role}`, {
+                 "WorldCodeAiEntry-elsewhere": !zP,
+                 WorldCodeAiNotice: PP.isNotice,
+                 "WorldCodeAiNotice-calm": PP.isNotice && PP.isCalm,
+                 "WorldCodeAiNotice-past": PP.isNotice && void 0 !== PP.retry && (PP.id !== ss || !!iA)
+               }),
+               children: [xP && HP, LP ? null : PP.isNotice && void 0 !== PP.retry && (PP.id !== ss || iA) ? (0, SP.jsx)("p", {
+                 children: IS(PP)
+               }) : PP.keyNotice ? (0, SP.jsxs)(SP.Fragment, {
+ ... (72 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2498` → after: `L8741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L8741) · [Before (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2498)

```diff
-                         Bb(bb)
+                         nf(PP, !0)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2500-L2502` → after: `L8743-L8754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8743-L8754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L8743-L8754) · [Before (L2500-L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2500-L2502)

```diff
-                       children: zb(BQ[bb])
-                     }, bb)))
-                   })
+                       children: "Forget it"
+                     }), (0, SP.jsx)("button", {
+                       className: "WorldCodeAiLinkButton",
+                       onClick: () => {
+                         nf(PP, !1)
+                       },
+                       children: "Keep it"
+                     })]
+                   })]
+                 }) : (0, SP.jsx)("span", {
+                   className: "WorldCodeAiHint",
+                   children: "forgotten" === PP.forgetStatus ? "Taken out of AI notes." : "Kept in AI notes."
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2504-L2511` → after: `L8756-L8834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8756-L8834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L8756-L8834) · [Before (L2504-L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2504-L2511)

```diff
-               }), null !== ab.ranks && ab.ranks.length > 0 && (0, pb.jsxs)(tQ, {
-                 title: zb("studio:sectionRanks"),
-                 id: NQ.ranks,
-                 children: [(0, pb.jsx)("div", {
-                   className: "StudioMetricsBanner",
-                   children: (0, pb.jsx)("div", {
-                     children: zb("studio:rankingMetricsBanner", {
-                       range: fL
+               }), PP.changes.length > 0 && (0, SP.jsx)(sS, {
+                 entry: PP,
+                 defaultOpen: !PP.byItself,
+                 elsewhere: zP ? void 0 : PP.target,
+                 isOutOfDate: zP && !VA.current.has(PP.id) && PP.changes.some((PP => {
+                   var JP;
+                   return (null !== (JP = FP[PP.path]) && void 0 !== JP ? JP : "") !== PP.before
+                 })),
+                 canEdit: zP ? qP : !!jJ && (!PP.target.codeBlock || PP.target.canChangePos),
+                 request: Rs(PP.id),
+                 onApply: JP => {
+                   zP ? EA(JP ? {
+                     id: PP.id,
+                     changes: JP,
+                     isPartial: !0
+                   } : PP, As(PP.id)) : ((PP, JP) => {
+ ... (63 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2514-L2535` → after: `L8860-L8886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8860-L8886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L8860-L8886) · [Before (L2514-L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2514-L2535)

```diff
-                 }), (0, pb.jsx)("div", {
-                   className: "StudioMetricsGrid",
-                   children: ab.ranks.map((bb => {
-                     let {
-                       rankCategory: Lb,
-                       rank: Qb
-                     } = bb;
-                     const Yb = function(bb, Lb) {
-                         return "bloxd" === bb ? Lb("studio:rankCategoryAllGames") : "playerSchematic" === bb ? Lb("studio:rankCategoryCustomGames") : (0, mb.kb)(bb)
-                       }(Lb, zb),
-                       Vb = null === Qb ? void 0 : jQ.e[Qb];
-                     return (0, pb.jsx)(cQ, {
-                       icon: "trophy",
-                       iconImage: Vb,
-                       className: void 0 !== Vb ? `StudioMetricCardTopRank StudioMetricCardTopRank${Qb}` : void 0,
-                       label: Yb,
- ... (6 more removed lines; see GitHub link above)
+                 }
+               }), zP && PP.offerExport && (0, SP.jsx)("button", {
+                 className: "WorldCodeAiSecondaryButton WorldCodeAiSaveGame",
+                 onClick: () => {
+                   rA(PP.id, {
+                     offerExport: !1
+                   }), Rf("offered" === PP.status && PP.changes.length > 0)
+                 },
+                 children: "Save my game"
+               }), PP.plan && (0, SP.jsx)(yA, {
+                 steps: PP.plan,
+                 built: null !== (lP = PP.planBuilt) && void 0 !== lP ? lP : 0,
+                 done: null !== (wP = PP.planDone) && void 0 !== wP ? wP : 0,
+                 onBuild: zP && !YJ && qP ? JP => {
+                   var RP;
+                   const AP = null !== (RP = PP.plan) && void 0 !== RP ? RP : [];
+ ... (11 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2537-L2575` → after: `L8888-L8930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8888-L8930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L8888-L8930) · [Before (L2537-L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2537-L2575)

```diff
-                 })]
-               }), (0, pb.jsx)(tQ, {
-                 title: zb("studio:sectionRankingMetrics", {
-                   days: rL
-                 }),
-                 id: NQ.rankingMetrics,
-                 children: (0, pb.jsxs)("div", {
-                   className: "StudioMetricsGrid",
-                   children: [(0, pb.jsx)(cQ, {
-                     icon: "joystick",
-                     label: zb("studio:metricAvgDailyPlays"),
-                     value: db && null !== db.avgDailyPlays ? (0, fb.N)(Math.round(db.avgDailyPlays)) : "-",
-                     hoverInfo: zb("studio:metricAvgDailyPlaysInfo", {
-                       range: fL
-                     }),
-                     change: GL("avgDailyPlays"),
- ... (23 more removed lines; see GitHub link above)
+                 } : void 0
+               }), zP && PP.note && PP.noteStatus && !(PP.wentBack && "saved" === PP.noteStatus) && (0, SP.jsx)(jA, {
+                 note: PP.note,
+                 status: PP.noteStatus,
+                 isPartLeftOut: "offered" === PP.status && gR.has(PP.id),
+                 defaultOpen: !PP.byItself || "asked" === PP.noteStatus,
+                 onAnswer: JP => {
+                   bf(PP, JP)
+                 }
+               }, "asked" === PP.noteStatus ? "asked" : "jg"), !xP && HP, PP.lookups && (0, SP.jsx)(wS, {
+                 lookups: PP.lookups.lookups,
+                 defaultOpen: !PP.lookedAt,
+                 isElsewhere: !zP
+               }), zP && PP.lookups && !PP.lookedAt && (0, SP.jsx)("div", {
+                 className: "WorldCodeAiLookups",
+                 children: (0, SP.jsx)("button", {
+ ... (27 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2577-L2583` → after: `L8932-L8948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8932-L8948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L8932-L8948) · [Before (L2577-L2583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2577-L2583)

```diff
-               }), (0, pb.jsxs)(tQ, {
-                 title: zb("studio:sectionHistoricalMetrics"),
-                 id: NQ.historicalMetrics,
-                 children: [(0, pb.jsx)("div", {
-                   className: "StudioMetricsRangeTabs",
-                   children: IQ.map((bb => (0, pb.jsx)(lb.ab, {
-                     active: jb === bb,
+               }), PP.worldCode && (0, SP.jsx)(GS, {
+                 code: PP.worldCode.join("\n"),
+                 defaultOpen: !PP.byItself,
+                 isElsewhere: !zP,
+                 onSwitch: zP && JJ ? () => {
+                   var JP;
+                   JJ(jS(null !== (JP = PP.worldCode) && void 0 !== JP ? JP : []))
+                 } : void 0
+               }), zP && "ask" === PP.trial && PP.id > Ss && dP <= (null !== (gP = PP.trialErrors) && void 0 !== gP ? gP : 0) && (0, SP.jsxs)("div", {
+                 className: "WorldCodeAiTrial",
+                 children: [(0, SP.jsx)("span", {
+                   children: "Did your world do what you wanted?"
+                 }), (0, SP.jsxs)("div", {
+                   className: "WorldCodeAiTrialButtons",
+                   children: [(0, SP.jsx)("button", {
+                     ref: gA,
+ ... (1 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2585` → after: `L8950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L8950) · [Before (L2585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2585)

```diff
-                       Ib(bb)
+                       zf(PP.id, "worked")
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2587-L2597` → after: `L8952-L8954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8952-L8954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L8952-L8954) · [Before (L2587-L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2587-L2597)

```diff
-                     children: zb("studio:lastNDays", {
-                       days: bb
-                     })
-                   }, bb)))
-                 }), "error" === eb.status && (0, pb.jsxs)("div", {
-                   className: "StudioMetricsChartsError",
-                   children: [(0, pb.jsx)(Nb.b, {
-                     name: "face-dizzy"
-                   }), (0, pb.jsx)("div", {
-                     children: eb.message
-                   }), (0, pb.jsx)(lb.e, {
+                     children: "Yes"
+                   }), (0, SP.jsx)("button", {
+                     className: "WorldCodeAiSecondaryButton",
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2599` → after: `L8956-L8957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8956-L8957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L8956-L8957) · [Before (L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2599)

```diff
-                       qb((bb => bb + 1))
+                       var JP;
+                       zf(PP.id, "notQuite"), sR("It didn't work because "), null === (JP = AA.current) || void 0 === JP || JP.focus()
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2601-L2643` → after: `L8959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L8959) · [Before (L2601-L2643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2601-L2643)

```diff
-                     children: zb("general:tryAgain")
-                   })]
-                 }), (0, pb.jsxs)("div", {
-                   className: "StudioMetricsCharts",
-                   children: [(0, pb.jsx)(ML, {
-                     title: zb("studio:metricTotalPlays"),
-                     hoverInfo: zb("studio:chartPlaysInfo"),
-                     anchorId: NQ.totalPlays,
-                     status: YL,
-                     points: Db.plays,
-                     interval: "1d",
-                     colour: QL.plays,
-                     formatValue: fb.N,
-                     markers: LL,
-                     seriesLabel: ab.name,
-                     comparisonLabel: kL
- ... (27 more removed lines; see GitHub link above)
+                     children: "Not quite"
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2646-L2653` → after: `L8962-L8982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8962-L8982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L8962-L8982) · [Before (L2646-L2653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2646-L2653)

```diff
-               }), (0, pb.jsxs)(tQ, {
-                 title: zb("studio:sectionSessionDropoff"),
-                 id: NQ.sessionDropoff,
-                 children: [(0, pb.jsx)("div", {
-                   className: "StudioMetricsBanner",
-                   children: (0, pb.jsx)("div", {
-                     children: zb("studio:sessionDropoffBanner", {
-                       range: mL
+               }), zP && "worked" === PP.trial && PP.id > Ss && (0, SP.jsxs)("div", {
+                 className: "WorldCodeAiTrial",
+                 children: [(0, SP.jsx)("span", {
+                   children: "Nice! What next?"
+                 }), (0, SP.jsx)(Ms, {
+                   requests: Qs,
+                   onPick: PP => {
+                     FA(PP, void 0, {
+                       asked: null
+                     })
+                   }
+                 })]
+               }), zP && "notQuite" === PP.trial && PP.id > Ss && (0, SP.jsxs)("div", {
+                 className: "WorldCodeAiTrial WorldCodeAiTrial-wrong",
+                 children: [(0, SP.jsx)("span", {
+                   children: "What went wrong? Pick one, or say it in your own words below."
+ ... (5 more added lines; see GitHub link above)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2656-L2693` → after: `L8992-L9033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R8992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L8992-L9033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L8992-L9033) · [Before (L2656-L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2656-L2693)

```diff
-                 }), (0, pb.jsxs)("div", {
-                   className: "StudioMetricsGrid",
-                   children: [(0, pb.jsx)(cQ, {
-                     icon: "door-open",
-                     label: zb("studio:metricStayedSessions", {
-                       minutes: VL.j
-                     }),
-                     value: null === FL ? "-" : (0, VL.o)(FL),
-                     hoverInfo: zb("studio:metricStayedSessionsInfo", {
-                       minutes: VL.j,
-                       range: mL
-                     }),
-                     comparison: aL(FL, null !== (Ab = null === Rb || void 0 === Rb ? void 0 : Rb.percentStayedSessions) && void 0 !== Ab ? Ab : null, VL.o),
-                     isPlaceholder: null === FL
-                   }), (0, pb.jsx)(cQ, {
-                     icon: "hourglass",
- ... (22 more removed lines; see GitHub link above)
+                 }
+               }), "assistant" === PP.role && "object" === typeof PP.answeredBy && 0 === PP.changes.length && !PP.worldCode && !PP.cutShort && PP.id === ss && !YJ && (0, WP.m)(PP.text) && (0, SP.jsx)(Ms, {
+                 requests: Bs,
+                 onPick: () => {
+                   FA("You said what you'd change but made no change. Make it now, with the code in full.", "Make the change", {
+                     asked: null
+                   })
+                 }
+               }), PP.keyNotice && void 0 !== PP.retry && PP.id === ss && !YJ && (0, SP.jsx)(ZR, {
+                 ...Ls(PP.id, PP.retry, PP.keyNotice)
+               }), void 0 !== PP.retry && !PP.keyNotice && PP.id === ss && !YJ && (0, SP.jsxs)("div", {
+                 className: "WorldCodeAiRetry",
+                 children: [PP.needsSafetyCheck && (0, SP.jsx)("button", {
+                   ...yR.e,
+                   className: "WorldCodeAiSecondaryButton",
+                   onClick: () => {
+ ... (26 more added lines; see GitHub link above)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2695-L2696` → after: `L9035-L9036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9035-L9036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L9035-L9036) · [Before (L2695-L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2695-L2696)

```diff
-                 }), (0, pb.jsx)("div", {
-                   className: "StudioMetricsCharts",
+                 }), PP.chatGpt && (0, SP.jsx)("div", {
+                   className: "WorldCodeAiRetryChatGpt",
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2698-L2709` → after: `L9038-L9072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9038-L9072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L9038-L9072) · [Before (L2698-L2709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2698-L2709)

```diff
-                     title: zb("studio:chartSessionDropoff"),
-                     hoverInfo: zb("studio:chartSessionDropoffInfo", {
-                       range: mL
-                     }),
-                     anchorId: NQ.playersStillPlaying,
-                     status: HL,
-                     curve: nb,
-                     headerActions: XL,
-                     seriesLabel: ab.name,
-                     comparisonCurve: null !== (ib = null === Wb || void 0 === Wb ? void 0 : Wb.dropoffCurve) && void 0 !== ib ? ib : null,
-                     comparisonLabel: kL,
-                     onMinuteClick: null !== Jb && void 0 !== Jb ? Jb : void 0
+                     paste: PP.chatGpt,
+                     onChange: JP => {
+                       rA(PP.id, (PP => {
+                         let {
+                           chatGpt: RP
+                         } = PP;
+                         return {
+                           chatGpt: RP && JP(RP)
+                         }
+                       }))
+                     },
+                     request: () => {
+                       var JP;
+                       return {
+                         request: null !== (JP = PP.retry) && void 0 !== JP ? JP : "",
+                         files: GA.current,
+ ... (19 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2713-L2766` → after: `L9076-L9124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9076-L9124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L9076-L9124) · [Before (L2713-L2766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2713-L2766)

```diff
-             })
-           })
-         }
-         const WQ = "_bloxd",
-           DQ = {
-             eventsPerPlayerPerMinute: 20,
-             positionsPerPlayerPerMinute: 120,
-             maxEventTypeLength: 64,
-             maxEventValueLength: 128,
-             maxGameCategoryIdLength: 128,
-             maxGameCategories: 20,
-             maxEventTypesPerCategory: 20,
-             maxEventValuesPerType: 50,
-             maxGameDistinctPositions: 1e5,
-             maxRoomDistinctPositions: 2e4
-           };
- ... (38 more removed lines; see GitHub link above)
+             })]
+           }, PP.id) : (0, SP.jsxs)(AP.Fragment, {
+             children: [pP && (0, SP.jsx)(SS, {
+               target: PP.target,
+               isOpen: zP
+             }), PP.lookups && (0, SP.jsx)(wS, {
+               lookups: PP.lookups.lookups,
+               words: PP.text,
+               defaultOpen: !PP.lookedAt,
+               isElsewhere: !zP
+             }), !PP.lookups && (0, SP.jsx)(GP, {
+               title: null !== (ZP = PP.logTitle) && void 0 !== ZP ? ZP : PP.isCalm ? "Update" : "Problem",
+               summary: void 0 === PP.logTitle ? PP.text : void 0,
+               isCalm: PP.isCalm || "user" === PP.role,
+               isElsewhere: !zP,
+               children: (0, SP.jsx)("p", {
+ ... (33 more added lines; see GitHub link above)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2768-L2809` → after: `L9126-L9155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9126-L9155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L9126-L9155) · [Before (L2768-L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2768-L2809)

```diff
-             })),
-             Hb = Object.keys(bb),
-             Sb = [...new Set(Object.values(bb).flatMap((bb => Object.keys(bb))))].filter((bb => bb !== Qb)),
-             rb = Object.fromEntries(Object.entries(bb).map((bb => {
-               let [Qb, Yb] = bb;
-               return [Qb, Object.fromEntries(Object.entries(Yb).map((bb => {
-                 let [Qb, Yb] = bb;
-                 const Vb = Object.entries(Yb).sort(((bb, Lb) => {
-                   let [Qb] = bb, [Yb] = Lb;
-                   return Qb.localeCompare(Yb)
-                 }));
-                 return [Qb, {
-                   labels: Vb.map((bb => {
-                     let [Lb] = bb;
-                     return Lb
-                   })),
- ... (26 more removed lines; see GitHub link above)
+             }, PP)))]
+           }), (0, SP.jsxs)("p", {
+             className: "WorldCodeAiPrivacy",
+             children: [ps ? CJ ? `Bloxd's safety check first makes sure your request is about your game, then it goes with your code to ${ps.model.name} with your key.` : `Your request goes with your code to ${ps.model.name} with your key, without Bloxd's safety check.` : Hs ? "d … [truncated]
+           }), !ps && (0, SP.jsxs)("p", {
+             className: "WorldCodeAiPrivacy",
+             children: ["Want a stronger AI?", " ", (0, SP.jsx)("button", {
+               className: "WorldCodeAiKeyLearnMore",
+               onClick: zs,
+               children: "Add your own API key"
+             })]
+           })]
+         }), !os && YJ && (0, SP.jsx)("div", {
+           className: "WorldCodeAiEntry WorldCodeAiEntry-assistant WorldCodeAiBusyEntry",
+           children: (0, SP.jsxs)("div", {
+             className: "WorldCodeAiBusy",
+ ... (14 more added lines; see GitHub link above)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2811-L2813` → after: `L9157-L9178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9157-L9178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L9157-L9178) · [Before (L2811-L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2811-L2813)

```diff
-             })).catch((bb => {
-               console.error(Vb, bb), Lb || Sb({
-                 status: "error"
+             }), (0, SP.jsx)("button", {
+               className: "WorldCodeAiSecondaryButton WorldCodeAiStop",
+               onClick: TS,
+               children: "Stop"
+             })]
+           })
+         }), !os && !YJ && ER && (0, SP.jsx)("div", {
+           className: "WorldCodeAiEntry WorldCodeAiEntry-assistant WorldCodeAiBusyEntry",
+           children: (0, SP.jsxs)("div", {
+             className: "WorldCodeAiBusy",
+             role: "status",
+             children: [(0, SP.jsx)("span", {
+               className: "WorldCodeAiSpinner"
+             }), (0, SP.jsx)("span", {
+               className: "WorldCodeAiBusyText",
+               children: (0, SP.jsx)(GP, {
+ ... (6 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2815-L2857` → after: `L9180-L9290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9180-L9290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L9180-L9290) · [Before (L2815-L2857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2815-L2857)

```diff
-             })), () => {
-               Lb = !0
-             }
-           }), [Qb, ...Lb]), Hb
-         }
- 
-         function RQ() {
-           for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
-           return Lb.some((bb => "error" === bb.status)) ? "error" : Lb.some((bb => "loading" === bb.status)) ? "loading" : "ready"
-         }
-         const dQ = .8;
- 
-         function bY(bb, Lb) {
-           return bb > Lb ? "reached" : bb >= Lb * dQ ? "near" : null
-         }
- 
- ... (27 more removed lines; see GitHub link above)
+             }), (0, SP.jsx)("button", {
+               className: "WorldCodeAiSecondaryButton WorldCodeAiStop",
+               onClick: Zf,
+               children: "Stop"
+             })]
+           })
+         }), !os && MA.map(((PP, JP) => {
+           var RP, AP;
+           return (0, SP.jsxs)("div", {
+             className: "WorldCodeAiEntry WorldCodeAiEntry-user WorldCodeAiQueued",
+             children: [(0, SP.jsx)("p", {
+               children: null !== (RP = PP.shown) && void 0 !== RP ? RP : PP.text
+             }), (0, SP.jsxs)("span", {
+               className: "WorldCodeAiQueuedNote",
+               children: [PP.id === QA ? "Pick Bot.xd to send it" : null !== (AP = Fs[JP]) && void 0 !== AP ? AP : "In line", (0, SP.jsx)("button", {
+                 className: "WorldCodeAiLinkButton",
+ ... (95 more added lines; see GitHub link above)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2859-L2863` → after: `L9292-L9328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9292-L9328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L9292-L9328) · [Before (L2859-L2863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2859-L2863)

```diff
-               Qb = LY(Qb, bY(Lb.size, DQ.maxGameCategories));
-               for (const Vb of Lb.values()) Qb = LY(Qb, bY(Vb, DQ.maxEventTypesPerCategory));
-               return {
-                 events: Qb,
-                 positions: bY(bb.distinctPositions, DQ.maxGameDistinctPositions)
+             }), (0, SP.jsx)(gP.j, {
+               className: "WorldCodeAiSend",
+               ariaLabel: "Send",
+               disabled: "" === fR.trim() || !!YJ && SR.length >= 3,
+               onClick: qA,
+               children: (0, SP.jsx)(vP.b, {
+                 name: "arrow-up"
+               })
+             })]
+           })
+         })
+       }), (0, SP.jsx)(QR, {
+         step: "aiModelChip",
+         children: (0, SP.jsx)("div", {
+           className: sP()("WorldCodeAiLimit", YJ && "WorldCodeAiLimit-busy"),
+           children: (0, SP.jsx)(tR, {
+ ... (21 more added lines; see GitHub link above)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2865-L2891` → after: `L9330-L9331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9330-L9331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L9330-L9331) · [Before (L2865-L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2865-L2891)

```diff
-             }(fb.data),
-             Ab = [{
-               key: "events",
-               level: mb.events
-             }, {
-               key: "positions",
-               level: mb.positions
-             }].filter((bb => {
-               let {
-                 level: Lb
-               } = bb;
-               return null !== Lb
-             }));
-           return (0, pb.jsx)(pb.Fragment, {
-             children: Ab.map((bb => {
-               let {
- ... (11 more removed lines; see GitHub link above)
+               return null
+             })()
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2893-L2930` → after: `L9333-L9467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9333-L9467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L9333-L9467) · [Before (L2893-L2930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2893-L2930)

```diff
-         }
-         const YY = "All Game Categories",
-           VY = 120,
-           HY = 200,
-           SY = 500;
- 
-         function rY(bb) {
-           return JSON.stringify([bb.game_category_id, bb.event_type, bb.event_value])
-         }
- 
-         function fY(bb, Lb) {
-           const Qb = new Map,
-             Yb = new Map;
-           bb.forEach((bb => {
-             Qb.set(bb, 0), Yb.set(bb, [])
-           })), Lb.forEach((bb => {
- ... (22 more removed lines; see GitHub link above)
+         })
+       })]
+     });
+     return (0, SP.jsx)(QR, {
+       step: ks,
+       onPrevious: "aiPanel" === ks ? UP : void 0,
+       children: hS
+     })
+   })),
+   LS = xS
+ }, 57527: (PP, JP, RP) => {
+   RP.d(JP, {
+     e: () => wP,
+     g: () => IP
+   });
+   var AP = RP(1826),
+ ... (119 more added lines; see GitHub link above)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2932-L2946` → after: `L9469-L9495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9469-L9495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L9469-L9495) · [Before (L2932-L2946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2932-L2946)

```diff
-           return Lb = Math.imul(Lb ^ Lb >>> 16, 2246822507) ^ Math.imul(Qb ^ Qb >>> 13, 3266489909), Qb = Math.imul(Qb ^ Qb >>> 16, 2246822507) ^ Math.imul(Lb ^ Lb >>> 13, 3266489909), (4294967296 * (2097151 & Qb) + (Lb >>> 0)).toString(36)
-         }
-         var AY = Qb(1694),
-           FY = Qb(5878),
-           wY = Qb(1790),
-           XY = Qb(5178),
-           GY = Qb(8436),
-           TY = Qb(8440);
- 
-         function kY(bb) {
-           return rY(bb)
-         }
- 
-         function iY(bb, Lb) {
-           return kY(bb) === kY(Lb)
+         }),
+         disableExitButton: !0,
+         middleScreenPopupContainerClassName: lP.b
+       })))
+     };
+     pP((() => sP.showCustomPopup({
+       body: sP => (0, wP.jsx)(SP, {
+         kind: PP,
+         typedGems: fP,
+         onGetHyperRank: () => {
+           sP(), vP("superRank")
+         },
+         onNotEnoughGems: IP,
+         onUseBotXd: () => {
+           sP(), AP.T.unpick(), null === JP || void 0 === JP || JP()
+         },
+ ... (11 more added lines; see GitHub link above)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2948-L2954` → after: `L9497-L9771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9497-L9771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L9497-L9771) · [Before (L2948-L2954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2948-L2954)

```diff
- 
-         function aY(bb) {
-           return {
-             game_category_id: bb.game_category_id,
-             event_type: bb.event_type,
-             event_value: bb.event_value
-           }
+       }),
+       middleScreenPopupContainerClassName: lP.b
+     })))
+   }
+ 
+   function LP() {
+     return null !== zP && (zP.tearDownNotification(), zP = null, !0)
+   }
+ 
+   function HP() {
+     xP("topUp", void 0).catch((PP => {
+       console.warn("AI Helper: the top-up popup couldn't be opened", PP)
+     }))
+   }
+   async function ZP(PP) {
+     if (yP) return !0;
+ ... (259 more added lines; see GitHub link above)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2956-L2958` → after: `L9773-L9827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9773-L9827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L9773-L9827) · [Before (L2956-L2958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2956-L2958)

```diff
- 
-         function lY(bb) {
-           return "" === bb.event_value ? bb.event_type : `${bb.event_type}: ${bb.event_value}`
+         return JP
+       }
+     },
+     LP = ["simple", "qwenXml"];
+ 
+   function HP(PP) {
+     return "deepseek" === PP ? "simple" : PP
+   }
+ 
+   function ZP(PP) {
+     const JP = HP(PP),
+       RP = LP.filter((PP => PP !== JP));
+     return [xP[JP], ...PP === JP ? [] : [xP[PP]], ...RP.map((PP => xP[PP])), lP, IP]
+   }
+ }, 43917: (PP, JP, RP) => {
+   RP.d(JP, {
+ ... (39 more added lines; see GitHub link above)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2960-L2963` → after: `L9829-L10046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R9829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L9829-L10046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L9829-L10046) · [Before (L2960-L2963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2960-L2963)

```diff
- 
-         function NY(bb) {
-           var Lb;
-           return null !== (Lb = bb.alias) && void 0 !== Lb ? Lb : lY(bb)
+         lP = wP + 1
+       }
+       fP.push(...sP.values()), sP = GP
+     }
+     return fP.push(...sP.values()), fP.sort(((PP, JP) => PP.z0 - JP.z0 || PP.x0 - JP.x0)).map((PP => `x${SP(PP.x0,PP.x1)} z${SP(PP.z0,PP.z1)} ${PP.name}`))
+   }
+ 
+   function lP(PP, JP, RP, fP) {
+     let sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : AP;
+     const lP = [PP[0] + JP - 1, PP[1] + JP - 1, PP[2] + JP - 1],
+       wP = null !== fP && fP.every(((JP, RP) => Math.floor(JP) >= PP[RP] && Math.floor(JP) <= lP[RP])),
+       IP = [`The chunk from ${PP.join(" ")} to ${lP.join(" ")}. Each line is one layer (y), with boxes of one block: x from-to, z from-to, then the block. Air is left out.`];
+     null !== fP && IP.push(`The player's feet are at ${fP.map(Math.floor).join(" ")}, ${wP?"in this chunk":"outside this chunk"}.`);
+     const gP = [];
+     for (let AP = PP[1]; AP <= lP[1]; AP++) {
+       const fP = GP(PP, JP, AP, RP).join("; "),
+ ... (202 more added lines; see GitHub link above)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2965-L2967` → after: `L10048-L10248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R10048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L10048-L10248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L10048-L10248) · [Before (L2965-L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2965-L2967)

```diff
- 
-         function sY(bb, Lb) {
-           return null === fY(bb, Lb)
+         sP.forEach(AP)
+       };
+     return AP(JP), RP
+   }
+ 
+   function TP(PP, JP, RP, AP) {
+     const fP = JP.trim().includes("\n") ? null : nP(JP),
+       sP = RP.trim().includes("\n") ? null : nP(RP);
+     if (null === fP || null === sP || 0 === fP.length || fP.length !== sP.length) return null;
+     const SP = fP.flatMap(((PP, JP) => {
+         const RP = sP[JP];
+         return PP.text === RP.text ? [] : [{
+           at: JP,
+           token: PP,
+           into: RP
+         }]
+ ... (185 more added lines; see GitHub link above)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2970-L2980` → after: `L10310-L10455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R10310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L10310-L10455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L10310-L10455) · [Before (L2970-L2980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2970-L2980)

```diff
-             name: {
-               fontSize: 12,
-               fontWeight: 700
-             },
-             detail: {
-               fontSize: 11,
-               fontWeight: 400
-             },
-             value: {
-               fontSize: 11,
-               fontWeight: 400
+           ...PP,
+           question: AP
+         };
+         if (!/^[[{]/.test(AP)) return fP;
+         try {
+           const JP = JSON.parse(AP),
+             RP = Array.isArray(JP) ? JP[0] : JP;
+           if ("string" === typeof RP) {
+             const AP = Array.isArray(JP) ? JP.slice(1).filter((PP => "string" === typeof PP)) : [];
+             return {
+               ...PP,
+               question: RP,
+               ...AP.length > 0 && void 0 === PP.choices ? {
+                 choices: AP.join("\n")
+               } : {}
+             }
+ ... (130 more added lines; see GitHub link above)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2983-L3026` → after: `L10458-L10611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R10458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L10458-L10611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L10458-L10611) · [Before (L2983-L3026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L2983-L3026)

```diff
-           zY = 3,
-           PY = 10,
-           gY = 8,
-           JY = 64,
-           eY = 200,
-           KY = 11,
-           pY = 700,
-           MY = 6,
-           oY = 18,
-           jY = 3,
-           IY = 2,
-           EY = 14,
-           OY = 3,
-           BY = 8,
-           hY = 2 * OY + 2,
-           tY = 8,
- ... (28 more removed lines; see GitHub link above)
+           RP = ZP ? {
+             ...JP,
+             call: ZP
+           } : JP;
+         OP.add(oP(RP)), qP(RP)
+       },
+       kP = [],
+       qP = PP => {
+         const JP = oP(PP);
+         kP.length < QP && !kP.some((PP => oP(PP) === JP)) && kP.push(PP)
+       },
+       CP = [],
+       MP = [],
+       bP = [],
+       EP = new Map,
+       RJ = new Map,
+ ... (138 more added lines; see GitHub link above)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L3028-L3058` → after: `L10613-L10631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R10613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L10613-L10631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L10613-L10631) · [Before (L3028-L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L3028-L3058)

```diff
-               return Yb.push(Vb), Yb
-             }(bb, eY, (bb => Qb(bb, Yb, Vb))).map((bb => ({
-               text: bb,
-               kind: Lb
-             })))
-           };
-           return [...Yb(NY(bb), "name"), ...void 0 === bb.alias ? [] : Yb(lY(bb), "detail"), ..."" === bb.game_category_id ? [] : Yb(bb.game_category_id, "detail"), {
-             text: Lb,
-             kind: "value"
-           }]
-         }
- 
-         function WY(bb) {
-           if (0 === bb.length) return 0;
-           return bb.reduce(((bb, Lb) => bb + Lb), 0) + hY * (bb.length - 1)
-         }
- ... (15 more removed lines; see GitHub link above)
+             }
+           } else nP(JP.name, void 0 === GP ? null : YP(GP), "missingArgs")
+         } else if ("replace_function" === JP.name || "insert_code" === JP.name) {
+           var kJ, qJ, eJ;
+           const PP = void 0 === GP ? null : YP(GP),
+             RP = "replace_function" === JP.name ? JP.args.name : JP.args.after,
+             AP = void 0 === RP ? void 0 : (0, IP.d)(RP),
+             fP = null === PP ? "" : null !== (kJ = zP[PP]) && void 0 !== kJ ? kJ : "",
+             sP = void 0 === HP ? "" : GJ(HP),
+             SP = null === PP ? void 0 : zJ.get(PP),
+             lP = "replace_function" === JP.name && void 0 !== SP && void 0 !== AP && fJ.test(AP) && (0, cP.s)(SP.prefab.code).has(AP),
+             wP = null === PP || void 0 === HP || void 0 === RP ? null : lP ? null !== (qJ = null === (eJ = (0, cP.h)(fP, sP, {
+               owner: "extra",
+               runsLast: !0
+             })) || void 0 === eJ ? void 0 : eJ.text) && void 0 !== qJ ? qJ : null : "replace_function" === JP.name ? (0, IP.p)(fP, RP, sP) : (0, IP.h)(fP, RP, sP);
+           null === PP || null === wP ? nP(JP.name, PP, (0, XP.g)(JP) ? "brokenCode" : "missingArgs") : uP(sP, fP) ? nP(JP.name, PP, "placeholder") : "replace_function" === JP.name && mP(PP) && (0, IP.r)(fP, null !== RP && void 0 !== RP ? RP : "", sP) ? (nP(JP.name, PP, "unread",  … [truncated]
+ ... (3 more added lines; see GitHub link above)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L3060-L3118` → after: `L10633-L10644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R10633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L10633-L10644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L10633-L10644) · [Before (L3060-L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L3060-L3118)

```diff
-           const Yb = function() {
-               const bb = document.createElement("canvas").getContext("2d"),
-                 Lb = getComputedStyle(document.body).fontFamily;
-               return (Qb, Yb, Vb) => null === bb ? Qb.length * Yb * .65 : (bb.font = `${Vb} ${Yb}px ${Lb}`, bb.measureText(Qb).width)
-             }(),
-             Vb = new Map;
-           bb.nodes.forEach((bb => {
-             const Lb = kY(bb);
-             Vb.has(Lb) && console.warn(`StudioEventGraph got two nodes for ${Lb}; drawing the last`), Vb.set(Lb, bb)
-           }));
-           const Hb = [];
-           bb.edges.forEach((bb => {
-             const Lb = kY(bb.from),
-               Qb = kY(bb.to);
-             Vb.has(Lb) && Vb.has(Qb) ? Lb === Qb ? console.warn(`StudioEventGraph got an edge from ${Lb} to itself, which it cannot draw`) : Hb.push({
-               edge: bb,
- ... (43 more removed lines; see GitHub link above)
+           const PP = !0 === (null === (dJ = hP._meta) || void 0 === dJ ? void 0 : dJ.appliesAtOnce) ? null !== lP && void 0 !== lP ? lP : SP : void 0 === GP ? null : YP(GP),
+             RP = null === PP ? "" : null !== (KJ = zP[PP]) && void 0 !== KJ ? KJ : "",
+             fP = (0, XP.g)(JP) && void 0 !== vP,
+             sP = fP ? (0, LP.j)(RP, vP) : null,
+             wP = null === sP && void 0 !== vP && vP.includes("\\n") ? (0, LP.j)(RP, (0, XP.r)(vP)) : null,
+             gP = null !== sP && void 0 !== sP ? sP : wP,
+             jP = null !== wP ? (0, XP.r)(null !== xP && void 0 !== xP ? xP : "") : null !== xP && void 0 !== xP ? xP : "",
+             yP = null !== wP && void 0 !== vP ? (0, XP.r)(vP) : null !== vP && void 0 !== vP ? vP : "",
+             HP = null === gP || void 0 === vP ? jP : (0, LP.t)(RP.slice(gP.from, gP.to), (0, LP.p)(RP, gP, yP, jP), (0, LP.n)(RP.slice(gP.to)));
+           if (null === PP || null === gP) nP(JP.name, PP, fP ? "noMatch" : "missingArgs", {
+             closest: fP ? (0, LP.h)(RP, vP) : null,
+             functions: WP(PP) ? (0, IP.s)(RP) : []
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L3120-L3137` → after: `L10646-L10650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R10646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L10646-L10650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L10646-L10650) · [Before (L3120-L3137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L3120-L3137)

```diff
-           const Gb = [];
-           Vb.forEach(((bb, Lb) => {
-             const Qb = yY(bb, bb.valueText, Yb),
-               Vb = Math.max(...Qb.map((bb => {
-                 let {
-                   text: Lb,
-                   kind: Qb
-                 } = bb;
-                 return Yb(Lb, xY[Qb].fontSize, xY[Qb].fontWeight)
-               }))),
-               Hb = Qb.reduce(((bb, Lb) => {
-                 let {
-                   kind: Qb
-                 } = Lb;
-                 return bb + xY[Qb].fontSize
-               }), 0) + (Qb.length - 1) * zY;
- ... (2 more removed lines; see GitHub link above)
+           else if (uP(HP, RP.slice(gP.from, gP.to))) nP(JP.name, PP, "placeholder");
+           else {
+             var BJ;
+             const fP = WP(PP) ? (0, IP.m)(RP, gP.from, gP.to, null !== vP && void 0 !== vP ? vP : "", jP) : null,
+               sP = hJ.slice(AP + 1).every((PP => {
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L3139-L3140` → after: `L10652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R10652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L10652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L10652) · [Before (L3139-L3140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L3139-L3140)

```diff
-                   text: Lb,
-                   kind: Qb
+                   args: JP
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L3142-L3265` → after: `L10654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R10654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L10654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L10654) · [Before (L3142-L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L3142-L3265)

```diff
-                 const {
-                   fontSize: Yb
-                 } = xY[Qb], Vb = Sb + Yb / 2;
-                 return Sb += Yb + zY, {
-                   text: Lb,
-                   kind: Qb,
-                   offsetY: Vb
-                 }
-               })),
-               fb = WY(wb(Ab(Lb))),
-               mb = WY(wb(Fb(Lb))),
-               Tb = {
-                 key: Lb,
-                 node: bb,
-                 textLines: rb,
-                 centreX: 0,
- ... (108 more removed lines; see GitHub link above)
+                 return void 0 === JP.search
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L3267-L3294` → after: `L10656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R10656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L10656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L10656) · [Before (L3267-L3294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L3267-L3294)

```diff
-               const Gb = Fb.centreX - Fb.width / 2,
-                 kb = gb[Lb];
-               return Xb.push({
-                 x1: Fb.centreX - zb(Fb.centreX) - BY,
-                 x2: Gb - BY + .5,
-                 y: kb
-               }), {
-                 edge: Sb,
-                 fromKey: fb,
-                 toKey: mb,
-                 strokeWidth: rb[Lb],
-                 runs: Xb,
-                 tipX: Gb,
-                 tipY: kb,
-                 labelText: Tb[Lb],
-                 labelCentreX: null !== (Qb = wb.x) && void 0 !== Qb ? Qb : 0,
- ... (12 more removed lines; see GitHub link above)
+             zP[PP] = null !== (BJ = null !== fP && void 0 !== fP ? fP : sP ? TP(RP, yP, jP, gP) : null) && void 0 !== BJ ? BJ : RP.slice(0, gP.from) + HP + RP.slice(gP.to), pP.add(PP), sJ(PP, JP.args.why, HP)
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L3297-L3432` → after: `L10659-L10694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R10659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L10659-L10694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L10659-L10694) · [Before (L3297-L3432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L3297-L3432)

```diff
-         const nY = {
-           name: "StudioEventGraphNodeName",
-           detail: "StudioEventGraphNodeDetail",
-           value: "StudioEventGraphNodeValue"
-         };
- 
-         function vY(bb) {
-           let {
-             layout: Lb,
-             view: Qb,
-             hover: Yb,
-             edgeDraftFromKey: Vb,
-             draftPath: Hb,
-             draftTarget: rb,
-             isDraftTargetValid: fb,
-             onItemPointerEnter: mb,
- ... (120 more removed lines; see GitHub link above)
+         DP = DP.replace(JP.source, "")
+       }
+     }
+     if (ZP = void 0, DP = xP((0, XP.n)(DP), hJ.length > 0), 0 === hJ.length) {
+       var QJ, CJ;
+       const JP = [...PP.matchAll(JJ)],
+         RP = 1 === JP.length ? JP[0][1] : null,
+         AP = null !== (QJ = null !== lP && void 0 !== lP ? lP : SP) && void 0 !== QJ ? QJ : "index.js",
+         fP = null !== (CJ = zP[AP]) && void 0 !== CJ ? CJ : "";
+       if (null !== RP && ZJ(null, RP)) TJ(RP), DP = DP.replace(JP[0][0], "");
+       else if (null !== RP && SJ.test(RP) && !uP(RP, fP) && ! function(PP, JP) {
+           const RP = PJ(JP);
+           return RP.length >= 10 && 2 * (0, LP.d)(PJ(PP), RP) < RP.length
+         }(RP, fP)) {
+         const PP = dP(lJ(RP));
+         WP(AP) && DJ(AP, PP, void 0) || (zP[AP] = PP, pP.add(AP)), DP = DP.replace(JP[0][0], "")
+ ... (20 more added lines; see GitHub link above)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L3434-L3447` → after: `L10696-L10864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R10696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L10696-L10864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L10696-L10864) · [Before (L3434-L3447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L3434-L3447)

```diff
- 
-         function RY(bb) {
-           let {
-             isFullscreen: Lb,
-             onClick: Qb
-           } = bb;
-           const {
-             t: Yb
-           } = (0, Gb.F)();
-           return (0, wY.i)() ? (0, pb.jsx)(FL, {
-             icon: Lb ? "compress" : "expand",
-             label: Yb(Lb ? "Exit Fullscreen" : "Fullscreen"),
-             onClick: Qb
-           }) : null
+       }
+       bP.push(...JP.renames)
+     }
+     for (const AP of yJ) {
+       const PP = AP.problems.length > 0 ? ` Kept as it was: ${AP.problems.join("; ")}.` : "",
+         JP = AP.fixed.length > 0 ? ` Names changed to real ones: ${AP.fixed.join(", ")}.` : "";
+       DP += `\n\nThis uses the ready-made ${AP.title}.${JP}${PP}${AP.setup?` ${AP.setup}`:""}`
+     }
+     for (const {
+         from: AP,
+         to: fP
+       }
+       of bP) DP += `\n\nI renamed \`${AP}\` to \`${fP}\`, the name World Code calls.`;
+     const bJ = [];
+     for (const AP of pP) {
+       var VJ;
+ ... (153 more added lines; see GitHub link above)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L3449-L3451` → after: `L10866-L11011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R10866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L10866-L11011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L10866-L11011) · [Before (L3449-L3451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L3449-L3451)

```diff
- 
-         function dY(bb, Lb, Qb) {
-           return bb + (Lb - bb) * Qb
+         fP().forEachChild(sP, (PP => {
+           AP(PP, !1)
+         }))
+       };
+     for (const fP of JP.statements) AP(fP, !0);
+     return {
+       functions: RP,
+       hasErrors: gP(JP)
+     }
+   }
+ 
+   function vP(PP) {
+     return jP(PP).functions
+   }
+ 
+   function yP(PP) {
+ ... (130 more added lines; see GitHub link above)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L3453-L3539` → after: `L11013-L11985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R11013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L11013-L11985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L11013-L11985) · [Before (L3453-L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L3453-L3539)

```diff
- 
-         function bV(bb, Lb, Qb) {
-           const Yb = Lb.nodes.map((Lb => {
-               var Yb;
-               const Vb = null !== (Yb = bb.nodesByKey.get(Lb.key)) && void 0 !== Yb ? Yb : Lb;
-               return {
-                 ...Lb,
-                 centreX: dY(Vb.centreX, Lb.centreX, Qb),
-                 centreY: dY(Vb.centreY, Lb.centreY, Qb),
-                 width: dY(Vb.width, Lb.width, Qb),
-                 height: dY(Vb.height, Lb.height, Qb)
-               }
-             })),
-             Vb = bb => JSON.stringify([bb.fromKey, bb.toKey]),
-             Hb = new Map(bb.edges.map((bb => [Vb(bb), bb]))),
-             Sb = Lb.edges.map((Yb => {
- ... (71 more removed lines; see GitHub link above)
+       }
+     }
+     return AP ? {
+       ...AP,
+       isOnly: !0
+     } : null
+   }
+ 
+   function lP(PP, JP) {
+     var RP;
+     if ("" === JP.trim()) return null;
+     const lP = AP(PP),
+       wP = function(PP) {
+         return PP.split("\n").map((PP => PP.trim())).filter(((PP, JP, RP) => "" !== PP || JP > 0 && JP < RP.length - 1))
+       }(JP),
+       IP = GP(lP, wP, (PP => PP.trim()));
+ ... (957 more added lines; see GitHub link above)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L3542-L3553` → after: `L11999-L12007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R11999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L11999-L12007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L11999-L12007) · [Before (L3542-L3553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L3542-L3553)

```diff
-         const LV = 12,
-           QV = 4,
-           YV = 500;
- 
-         function VV(bb, Lb, Qb, Yb, Vb) {
-           const Hb = Math.min(QV, Math.max(Vb, bb.scale * Lb)),
-             Sb = Hb / bb.scale;
-           return {
-             x: Qb - (Qb - bb.x) * Sb,
-             y: Yb - (Yb - bb.y) * Sb,
-             scale: Hb
-           }
+       }
+       const lP = fP().isVariableStatement(RP) ? RP.declarationList.declarations.flatMap((PP => yP(PP.name))) : [];
+       if (zP(RP)) {
+         return {
+           kind: "config",
+           names: ["CONFIG", ...lP.filter((PP => "CONFIG" !== PP))],
+           from: sP,
+           to: RP.getEnd(),
+           node: RP
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L3555-L3559` → after: `L12009-L12160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R12009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L12009-L12160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L12009-L12160) · [Before (L3555-L3559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L3555-L3559)

```diff
- 
-         function HV(bb, Lb) {
-           return {
-             x: (bb.x - Lb.x) / Lb.scale,
-             y: (bb.y - Lb.y) / Lb.scale
+       }
+       if (fP().isVariableStatement(RP)) return {
+         kind: "variable",
+         names: lP,
+         from: sP,
+         to: RP.getEnd(),
+         node: RP
+       };
+       if (fP().isClassDeclaration(RP) && RP.name) return {
+         kind: "function",
+         names: [RP.name.text],
+         from: sP,
+         to: RP.getEnd(),
+         node: RP
+       };
+       const wP = null === (AP = vP(RP)) || void 0 === AP ? void 0 : AP.name.text;
+ ... (136 more added lines; see GitHub link above)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L3561-L3580` → after: `L12162-L12173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R12162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L12162-L12173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L12162-L12173) · [Before (L3561-L3580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L3561-L3580)

```diff
-         }
- 
-         function SV(bb, Lb) {
-           const [Qb, Vb] = (0, Yb.useState)(null), [Hb, Sb] = (0, Yb.useState)(null), [rb, fb] = (0, Yb.useState)(1), mb = (0, Yb.useRef)(null), Ab = (0, Yb.useRef)({
-             layout: null,
-             view: null
-           });
-           (0, Yb.useLayoutEffect)((() => {
-             const Lb = Ab.current,
-               Qb = mb.current;
-             if (mb.current = null, null === Lb.layout || null === Lb.view || null === bb || ! function(bb, Lb) {
-                 return Lb.nodes.some((Lb => bb.nodesByKey.has(Lb.key)))
-               }(Lb.layout, bb)) return Vb(null), void Sb(null);
-             const Yb = null === Qb ? void 0 : Lb.layout.nodesByKey.get(Qb),
-               Hb = null === Qb ? void 0 : bb.nodesByKey.get(Qb);
-             let rb = Lb.view;
- ... (4 more removed lines; see GitHub link above)
+           return RP
+         }(vP, AP),
+         sP = PP => {
+           if (!fP().isFunctionLike(PP) && ! function(PP, JP, RP) {
+               if (!fP().isIfStatement(PP) || !fP().isReturnStatement(PP.thenStatement) || !PP.thenStatement.expression) return !1;
+               const AP = PP.thenStatement.expression;
+               return fP().isIdentifier(AP) && JP.has(AP.text) && PP.expression.getText(RP).startsWith(`${AP.text} `)
+             }(PP, RP, JP)) {
+             if (fP().isReturnStatement(PP) && !PP.expression) yP.push({
+               from: PP.getStart(JP),
+               to: PP.getEnd(),
+               text: `return ${YP}`
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L3582-L3624` → after: `L12175-L12181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R12175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L12175-L12181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L12175-L12181) · [Before (L3582-L3624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L3582-L3624)

```diff
-             const Fb = Lb.layout,
-               wb = bb.nodes.length === Fb.nodes.length && bb.nodes.every((bb => Fb.nodesByKey.has(bb.key)));
-             Vb((bb => null === bb && null === Qb && wb ? null : rb)), Sb({
-               from: Lb.layout,
-               fromView: Lb.view,
-               startMs: performance.now()
-             }), fb(0)
-           }), [bb]), (0, Yb.useEffect)((() => {
-             if (null === Hb) return;
-             let bb = 0;
-             const Lb = () => {
-               const Qb = (performance.now() - Hb.startMs) / YV;
-               Qb >= 1 ? Sb(null) : (fb(Qb), bb = requestAnimationFrame(Lb))
-             };
-             return bb = requestAnimationFrame(Lb), () => {
-               cancelAnimationFrame(bb)
- ... (27 more removed lines; see GitHub link above)
+             else if (fP().isReturnStatement(PP) && PP.expression) {
+               const AP = WP(PP.expression, RP);
+               AP && yP.push({
+                 from: AP.getStart(JP),
+                 to: AP.getEnd(),
+                 text: `${AP.text} !== undefined ? ${AP.text} : ${YP}`
+               })
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L3626-L3639` → after: `L12183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R12183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L12183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L12183) · [Before (L3626-L3639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L3626-L3639)

```diff
-           })), {
-             view: wb,
-             minScale: Xb,
-             isFitted: null === Qb,
-             drawnLayout: kb,
-             drawnView: ib,
-             moveView: Vb,
-             fitView: () => {
-               Vb(null)
-             },
-             zoomAboutCentre: bb => {
-               null !== wb && Vb(VV(wb, bb, Lb.width / 2, Lb.height / 2, Xb))
-             },
-             editAnchorKey: mb
+             fP().forEachChild(PP, sP)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L3641-L3645` → after: `L12185-L12272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R12185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L12185-L12272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L12185-L12272) · [Before (L3641-L3645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L3641-L3645)

```diff
-         }
-         const rV = .002,
-           fV = 4;
- 
-         function mV(bb) {
+         };
+       vP.statements.forEach(sP);
+       const SP = vP.statements[vP.statements.length - 1];
+       if (!SP || !fP().isReturnStatement(SP) && !fP().isThrowStatement(SP)) {
+         const RP = vP.getEnd() - 1,
+           AP = SP ? HP(PP, SP.getStart(JP)) : `${PP.slice(LP(PP,jP.getStart(JP)),jP.getStart(JP)).replace(/\S.*$/,"")}\t`,
+           fP = PP.slice(LP(PP, RP), RP),
+           sP = /^\s*$/.test(fP) ? `${AP}return ${YP}\n${fP}` : `\n${AP}return ${YP}\n`;
+         yP.push({
+           from: /^\s*$/.test(fP) ? LP(PP, RP) : RP,
+           to: RP,
+           text: sP
+         })
+       }
+     }
+     const oP = fP().isBlock(vP) ? [...vP.statements] : [],
+ ... (72 more added lines; see GitHub link above)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L3647-L3692` → after: `L12274-L12321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R12274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L12274-L12321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L12274-L12321) · [Before (L3647-L3692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L3647-L3692)

```diff
-           let {
-             layout: Qb,
-             viewState: Vb,
-             svgElement: Hb,
-             isEditing: Sb,
-             onAddEdge: rb,
-             onRemoveEdge: fb,
-             onRemoveNode: mb
-           } = bb;
-           const {
-             view: Ab,
-             minScale: Fb,
-             drawnLayout: wb,
-             drawnView: Xb,
-             moveView: Gb,
-             editAnchorKey: Tb
- ... (30 more removed lines; see GitHub link above)
+           const RP = "config" === PP.kind ? zP(PP.node) : null;
+           return (null !== (JP = null === RP || void 0 === RP ? void 0 : RP.properties) && void 0 !== JP ? JP : []).flatMap((PP => {
+             const JP = xP(PP);
+             return null === JP ? [] : [JP]
+           }))
+         }))
+       }
+     }
+     const IP = wP(PP),
+       jP = wP(JP);
+     if (IP.hasErrors || jP.hasErrors) return null;
+     const vP = pP(PP, IP.file),
+       yP = pP(JP, jP.file),
+       HP = new Set(vP.flatMap((PP => PP.names))),
+       iP = new Set(HP),
+       WP = [],
+ ... (32 more added lines; see GitHub link above)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L3694-L3711` → after: `L12323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R12323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L12323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L12323) · [Before (L3694-L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L3694-L3711)

```diff
-             },
-             jb = null === wb || null === Nb ? null : function(bb, Lb, Qb) {
-               var Yb;
-               return null !== (Yb = bb.nodes.find((bb => Math.abs(Lb - bb.centreX) <= bb.width / 2 && Math.abs(Qb - bb.centreY) <= bb.height / 2))) && void 0 !== Yb ? Yb : null
-             }(wb, Nb.toX, Nb.toY),
-             Ib = null !== jb && jb.key !== (null === Nb || void 0 === Nb ? void 0 : Nb.fromKey) ? jb : null,
-             Eb = null !== Qb && null !== Nb && null !== Ib && function(bb, Lb, Qb) {
-               return Lb !== Qb && (!bb.edges.some((bb => bb.fromKey === Lb && bb.toKey === Qb)) && !sY(bb.nodes.map((bb => bb.key)), [...bb.edges, {
-                 fromKey: Lb,
-                 toKey: Qb
-               }]))
-             }(Qb, Nb.fromKey, Ib.key);
-           let Ob = null;
-           const Bb = null === Nb || null === wb || void 0 === wb ? void 0 : wb.nodesByKey.get(Nb.fromKey);
-           if (null !== Nb && void 0 !== Bb) {
-             const bb = Bb.centreX + Bb.width / 2,
- ... (2 more removed lines; see GitHub link above)
+             } else gP.push(ZP(AP, LP, sP)), IP.push(PP)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L3713-L3728` → after: `L12325-L12327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R12325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L12325-L12327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L12325-L12327) · [Before (L3713-L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L3713-L3728)

```diff
-           const hb = (bb, Lb) => {
-             var Yb, Vb;
-             xb.current.delete(bb.pointerId);
-             const Hb = (null === (Yb = Pb.current) || void 0 === Yb ? void 0 : Yb.pointerId) === bb.pointerId ? null === Qb || void 0 === Qb ? void 0 : Qb.nodesByKey.get(Pb.current.key) : void 0;
-             if ((null === (Vb = Pb.current) || void 0 === Vb ? void 0 : Vb.pointerId) === bb.pointerId && (Pb.current = null), Lb && void 0 !== Hb && null !== Qb && (Tb.current = function(bb, Lb) {
-                 var Qb;
-                 const Yb = bb.edges.find((bb => bb.toKey === Lb));
-                 if (void 0 !== Yb) return Yb.fromKey;
-                 const Vb = bb.edges.find((bb => bb.fromKey === Lb));
-                 return null !== (Qb = null === Vb || void 0 === Vb ? void 0 : Vb.toKey) && void 0 !== Qb ? Qb : null
-               }(Qb, Hb.key), null === mb || void 0 === mb || mb(aY(Hb.node))), null !== Nb && Nb.pointerId === bb.pointerId) {
-               const bb = null === Qb || void 0 === Qb ? void 0 : Qb.nodesByKey.get(Nb.fromKey);
-               return Lb && Eb && void 0 !== bb && null !== Ib && (Tb.current = bb.key, null === rb || void 0 === rb || rb(aY(bb.node), aY(Ib.node))), void sb(null)
-             }
-             const Sb = zb.current;
-             null !== Sb && Sb.pointerId === bb.pointerId && (zb.current = null, Lb && (Tb.current = kY(Sb.from), null === fb || void 0 === fb || fb(aY(Sb.from), aY(Sb.to)))), 0 === xb.current.size && lb(!1)
+           if (0 === gP.length) return {
+             edits: wP,
+             settings: IP
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L3730-L3819` → after: `L12329-L12342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R12329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L12329-L12342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L12329-L12342) · [Before (L3730-L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L3730-L3819)

```diff
-           return {
-             hover: kb,
-             isPanning: ab,
-             edgeDraftFromKey: null !== (Lb = null === Nb || void 0 === Nb ? void 0 : Nb.fromKey) && void 0 !== Lb ? Lb : null,
-             draftTarget: Ib,
-             isDraftTargetValid: Eb,
-             draftPath: Ob,
-             canAddEdges: gb,
-             canRemoveEdges: Jb,
-             canRemoveNodes: eb,
-             cancelGesture: Kb,
-             onItemPointerEnter: bb => {
-               ab || ib(bb)
-             },
-             onItemPointerLeave: () => {
-               ib(null)
- ... (74 more removed lines; see GitHub link above)
+           const vP = RP.getEnd() - 1,
+             yP = RP.properties[RP.properties.length - 1];
+           if (!PP.slice(RP.getStart(JP), vP).includes("\n")) {
+             const PP = RP.properties.map((PP => {
+               const RP = jP.get(PP);
+               return fP().isPropertyAssignment(PP) && void 0 !== RP ? `\t${PP.name.getText(JP)}: ${RP},` : `\t${PP.getText(JP)},`
+             }));
+             return {
+               edits: [{
+                 from: RP.getStart(JP),
+                 to: RP.getEnd(),
+                 text: `{\n${[...PP,...gP].join("\n")}\n}`
+               }],
+               settings: IP
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L3822-L3858` → after: `L12345-L12355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R12345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L12345-L12355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L12345-L12355) · [Before (L3822-L3858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L3822-L3858)

```diff
-         }
-         const AV = 1.4;
- 
-         function FV(bb) {
-           let {
-             title: Lb,
-             hoverInfo: Qb,
-             status: Vb,
-             graph: Hb,
-             headerActions: rb,
-             filters: fb,
-             onAddEdge: mb,
-             onRemoveEdge: Ab,
-             onRemoveNode: Fb,
-             emptyMessage: wb,
-             emptyEditingMessage: Xb = wb,
- ... (21 more removed lines; see GitHub link above)
+           const zP = void 0 !== yP && !RP.properties.hasTrailingComma,
+             pP = LP(PP, vP),
+             HP = PP.slice(pP, vP);
+           if ("" === HP.trim()) return zP && wP.push({
+             from: yP.getEnd(),
+             to: yP.getEnd(),
+             text: ","
+           }), wP.push({
+             from: pP,
+             to: pP,
+             text: `${gP.join("\n")}\n`
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L3860-L3999` → after: `L12357-L12407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R12357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L12357-L12407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L12357-L12407) · [Before (L3860-L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L3860-L3999)

```diff
-             hover: Cb,
-             isPanning: qb
-           } = tb;
-           (0, Yb.useLayoutEffect)((() => {
-             jb(null)
-           }), [sb]), (0, Yb.useEffect)((() => {
-             if (null === xb) return;
-             const bb = new ResizeObserver((bb => {
-               const Lb = bb[0].contentRect;
-               eb({
-                 width: Lb.width,
-                 height: Lb.height
-               })
-             }));
-             return bb.observe(xb), () => {
-               bb.disconnect()
- ... (124 more removed lines; see GitHub link above)
+             edits: wP,
+             settings: IP
+           };
+           const nP = pP + HP.trimEnd().length,
+             DP = zP && yP.getEnd() === nP;
+           return zP && !DP && wP.push({
+             from: yP.getEnd(),
+             to: yP.getEnd(),
+             text: ","
+           }), wP.push({
+             from: nP,
+             to: vP,
+             text: `${DP?",":""}\n${gP.join("\n")}\n`
+           }), {
+             edits: wP,
+             settings: IP
+ ... (35 more added lines; see GitHub link above)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4001-L4003` → after: `L12409-L14900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R12409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L12409-L14900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L12409-L14900) · [Before (L4001-L4003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4001-L4003)

```diff
-         const wV = {
-           nodes: [],
-           edges: []
+         if (!SP && !0 !== RP.chainCallbacks) {
+           iP.has(JP) || (kP(AP, fP), rP.push(JP), iP.add(JP));
+           continue
+         }
+         const lP = `${TP(sP)}${DP(JP)}`,
+           yP = gP(wP.node);
+         if (null === yP || void 0 === yP || !yP.nameNode) continue;
+         if (!iP.has(lP)) {
+           const PP = yP.nameNode.getStart(jP.file) - wP.from,
+             JP = yP.nameNode.getEnd() - wP.from;
+           kP(AP.slice(0, PP) + lP + AP.slice(JP), fP), rP.push(lP), iP.add(lP)
+         }
+         const zP = aP(yP.pg).map(((PP, JP) => null !== PP && void 0 !== PP ? PP : `arg${JP}`));
+         if (!SP) {
+           const PP = `${lP}(${zP.join(", ")})`,
+             RP = `${TP(sP)}Result`;
+ ... (2476 more added lines; see GitHub link above)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4005-L4021` → after: `L14902-L14934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R14902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L14902-L14934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L14902-L14934) · [Before (L4005-L4021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4005-L4021)

```diff
- 
-         function XV(bb, Lb) {
-           return bb.nodes.length < VY && !GV(Lb) && !bb.nodes.some((bb => iY(bb, Lb)))
-         }
- 
-         function GV(bb) {
-           return [bb.game_category_id, bb.event_type, bb.event_value].some((bb => bb.length > SY))
-         }
- 
-         function TV(bb, Lb) {
-           let Qb = bb;
-           return Lb.forEach((bb => {
-             XV(Qb, bb) && (Qb = {
-               ...Qb,
-               nodes: [...Qb.nodes, bb]
-             })
- ... (1 more removed lines; see GitHub link above)
+       for (const GP of [...SP].reverse()) {
+         var zP;
+         const PP = null !== (zP = gP(GP)) && void 0 !== zP ? zP : "",
+           JP = AP(RP, PP),
+           fP = null === JP ? yP(GP) : void 0;
+         if (fP) {
+           const JP = fP.named ? `item: ${JSON.stringify(fP.item)}` : `item: ${JSON.stringify(fP.item)}, name: ${JSON.stringify(PP)}`;
+           IP.unshift(`"${PP}" isn't an item, so it is a ${fP.item}${fP.named?"":` named "${PP}"`}`), wP = `${wP.slice(0,fP.property.getStart()-lP)}${JP}${wP.slice(fP.property.getEnd()-lP)}`
+         } else null === JP ? jP.unshift(`"${PP}"`) : JP !== PP && (IP.unshift(`"${PP}" is "${JP}"`), wP = `${wP.slice(0,GP.getStart()-lP)}${JSON.stringify(JP)}${wP.slice(GP.getEnd()-lP)}`)
+       }
+       if (jP.length > 0) return {
+         problem: `${jP.join(", ")} ${1===jP.length?"item"===RP?"isn't an":"isn't a":"aren't"} ${RP} name${1===jP.length?"":"s"}, so ${PP.key} kept ${PP.value}`
+       };
+       return {
+         value: wP,
+         ...IP.length > 0 ? {
+ ... (17 more added lines; see GitHub link above)
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4023-L4025` → after: `L14936-L14992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R14936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L14936-L14992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L14936-L14992) · [Before (L4023-L4025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4023-L4025)

```diff
- 
-         function kV(bb) {
-           return bb.nodes.filter((Lb => !bb.edges.some((bb => iY(bb.from, Lb) || iY(bb.to, Lb)))))
+       }
+     }
+     return {
+       value: fP.getText()
+     }
+   }
+   const zP = AP,
+     pP = new Map([
+       ["parkour", "parkour, obbies and races to a finish"],
+       ["pvp", "fighting other players: arenas, kills, last one standing"],
+       ["teams", "teams against each other"],
+       ["survival", "surviving mobs, zombies and waves"],
+       ["tag", "tag, infection, hide and seek: one side chases the other"],
+       ["economy", "coins, shops, upgrades and saved progress"],
+       ["rounds", "lobbies, countdowns and rounds that start and end"],
+       ["building", "building and changing blocks"],
+ ... (41 more added lines; see GitHub link above)
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4027-L4028` → after: `L14994-L15018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R14994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L14994-L15018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L14994-L15018) · [Before (L4027-L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4027-L4028)

```diff
- 
-         function iV(bb) {
+       };
+     for (const fP of PP) AP(fP);
+     return JP
+   }
+   const DP = 200,
+     TP = 60,
+     hP = 4;
+ 
+   function aP(PP, JP) {
+     const RP = PP => PP.replace(/\s+/g, ""),
+       AP = new RegExp(`function ${JP.name}\\s*\\([^)]*\\)\\s*\\{`).exec(PP);
+     return !!AP && RP(JP.code).includes(RP(PP.slice(AP.index, AP.index + DP)).slice(0, TP))
+   }
+ 
+   function YP(PP) {
+     let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Set;
+ ... (9 more added lines; see GitHub link above)
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4030-L4032` → after: `L15020-L15086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R15020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L15020-L15086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L15020-L15086) · [Before (L4030-L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4030-L4032)

```diff
-           return {
-             ...bb,
-             nodes: bb.nodes.filter((bb => !Lb.includes(bb)))
+           return null !== fP && !JP.has(AP) && (!PP.has(AP) || aP(RP, fP))
+         }));
+       let GP = !1;
+       for (const JP of nP(SP)) {
+         const lP = (0, sP.h)(RP, JP.code, {
+           owner: JP.group,
+           chainCallbacks: !0
+         });
+         lP && lP.text !== RP && (RP = lP.text, GP = !0, PP.has(JP.name) || AP.push(...fP.c.filter((PP => PP.group === JP.group && SP.includes(PP.name))).map((PP => PP.name))))
+       }
+       if (!GP) break
+     }
+     return {
+       text: RP,
+       added: [...new Set(AP)]
+     }
+ ... (51 more added lines; see GitHub link above)
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4035-L4047` → after: `L15092-L15213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R15092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L15092-L15213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L15092-L15213) · [Before (L4035-L4047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4035-L4047)

```diff
- 
-         function aV(bb) {
-           if ("object" !== typeof bb || null === bb) return null;
-           const {
-             game_category_id: Lb,
-             event_type: Qb,
-             event_value: Yb
-           } = bb;
-           return "string" !== typeof Lb || "string" !== typeof Qb || "string" !== typeof Yb ? null : {
-             game_category_id: Lb,
-             event_type: Qb,
-             event_value: Yb
-           }
+         return {
+           values: AP,
+           problems: fP,
+           fixed: sP
+         }
+       }({
+         ...JP,
+         settings: [...JP.settings, ...fP]
+       }, RP, AP),
+       GP = fP.filter((PP => SP.values.has(PP.key))),
+       lP = (0, sP.h)(PP, ZP({
+         ...JP,
+         settings: [...JP.settings, ...GP]
+       }, SP.values), {
+         owner: JP.name,
+         overrides: new Set(SP.values.keys()),
+ ... (106 more added lines; see GitHub link above)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4049-L4059` → after: `L15215-L15711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R15215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L15215-L15711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L15215-L15711) · [Before (L4049-L4059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4049-L4059)

```diff
- 
-         function lV(bb, Lb) {
-           const Qb = bb => ({
-             shape: null,
-             error: bb
-           });
-           let Yb;
-           try {
-             Yb = JSON.parse(bb)
-           } catch {
-             return Qb(Lb("This file isn't an event flow layout: it isn't valid JSON."))
+       })),
+       lP = new Set(GP.flatMap((PP => {
+         let {
+           own: JP
+         } = PP;
+         return JP.flatMap(IP)
+       })));
+     for (const {
+         text: SP,
+         found: IP,
+         own: jP
+       }
+       of GP) {
+       for (const sP of (0, AP.s)(SP)) JP.has(sP) ? RP.add(sP) : fP.add(sP);
+       const PP = [...jP, ...IP.filter((PP => "playerCommand" !== PP.name && lP.has(PP.name))).map((PP => SP.slice(PP.from, PP.to)))],
+         GP = PP.length > 0 || !/\bplayerCommand\b/.test(SP) ? PP : [SP];
+ ... (481 more added lines; see GitHub link above)
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4061-L4079` → after: `L15713-L15740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R15713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L15713-L15740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L15713-L15740) · [Before (L4061-L4079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4061-L4079)

```diff
-           const {
-             nodes: Vb,
-             edges: Hb
-           } = "object" === typeof Yb && null !== Yb ? Yb : {};
-           if (!Array.isArray(Vb) || !Array.isArray(Hb)) return Qb(Lb("This file isn't an event flow layout: it has no events or arrows."));
-           const Sb = [],
-             rb = new Set;
-           for (const Ab of Vb) {
-             const bb = aV(Ab);
-             if (null === bb) return Qb(Lb("This file isn't an event flow layout: an event is missing its category, type or value."));
-             if (GV(bb)) return Qb(Lb("studioEventFlow:importNameTooLong"));
-             const Yb = Ab.alias;
-             if (void 0 !== Yb && "string" !== typeof Yb) return Qb(Lb("This file isn't an event flow layout: an event's alias isn't text."));
-             const Vb = kY(bb);
-             if (rb.has(Vb)) return Qb(Lb("This file isn't an event flow layout: it holds the same event twice."));
-             rb.add(Vb), Sb.push("string" === typeof Yb ? {
- ... (3 more removed lines; see GitHub link above)
+         },
+         required: ["path", "content"]
+       },
+       annotations: {
+         readOnlyHint: !1,
+         destructiveHint: !0,
+         idempotentHint: !0,
+         openWorldHint: !1
+       }
+     }, {
+       name: "edit_file",
+       title: "Change part of a file",
+       description: "Changes one part of a file: the lines in search become the lines in replace",
+       inputSchema: {
+         type: "object",
+         properties: {
+ ... (12 more added lines; see GitHub link above)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4081-L4100` → after: `L15742-L15769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R15742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L15742-L15769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L15742-L15769) · [Before (L4081-L4100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4081-L4100)

```diff
-           const fb = [],
-             mb = [];
-           for (const Ab of Hb) {
-             const {
-               from: bb,
-               to: Yb
-             } = "object" === typeof Ab && null !== Ab ? Ab : {}, Vb = aV(bb), Hb = aV(Yb);
-             if (null === Vb || null === Hb) return Qb(Lb("This file isn't an event flow layout: an arrow is missing its start or end."));
-             const Sb = kY(Vb),
-               Fb = kY(Hb);
-             if (!rb.has(Sb) || !rb.has(Fb)) return Qb(Lb("This file isn't an event flow layout: an arrow leads to or from an event that isn't in it."));
-             if (Sb === Fb) return Qb(Lb("This file isn't an event flow layout: an arrow leads from an event to itself."));
-             if (mb.some((bb => bb.fromKey === Sb && bb.toKey === Fb))) return Qb(Lb("This file isn't an event flow layout: it holds the same arrow twice."));
-             fb.push({
-               from: Vb,
-               to: Hb
- ... (4 more removed lines; see GitHub link above)
+         },
+         required: ["path", "search", "replace"]
+       },
+       annotations: {
+         readOnlyHint: !1,
+         destructiveHint: !0,
+         idempotentHint: !1,
+         openWorldHint: !1
+       }
+     }, {
+       name: "replace_function",
+       title: "Replace a function",
+       description: "Replaces one whole function or callback, found by its name, with new code; adds it at the end when the file has none by that name",
+       inputSchema: {
+         type: "object",
+         properties: {
+ ... (12 more added lines; see GitHub link above)
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4102-L4110` → after: `L15771-L15798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R15771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L15771-L15798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L15771-L15798) · [Before (L4102-L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4102-L4110)

```diff
-           return Sb.length > VY || fb.length > HY ? Qb(Lb("studioEventFlow:importTooLarge", {
-             maxNodes: VY,
-             maxEdges: HY
-           })) : sY(Array.from(rb), mb) ? Qb(Lb("This file isn't an event flow layout: its arrows lead round in a loop.")) : {
-             shape: {
-               nodes: Sb,
-               edges: fb
-             },
-             error: null
+         },
+         required: ["path", "name", "code"]
+       },
+       annotations: {
+         readOnlyHint: !1,
+         destructiveHint: !0,
+         idempotentHint: !0,
+         openWorldHint: !1
+       }
+     }, {
+       name: "insert_code",
+       title: "Add new code",
+       description: "Adds new code to a file without changing any code already there",
+       inputSchema: {
+         type: "object",
+         properties: {
+ ... (12 more added lines; see GitHub link above)
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4112-L4139` → after: `L15800-L15847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R15800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L15800-L15847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L15800-L15847) · [Before (L4112-L4139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4112-L4139)

```diff
-         }
-         const NV = {
-           sketchError: .02,
-           minPlayers: 10,
-           minDominance: .85,
-           minLeadDeviations: 3,
-           maxTieShare: .5,
-           minWeight: .05,
-           minShareOfStrongest: .1,
-           minSharedSuccessorShare: .8,
-           nextNameMinDominance: .6,
-           nextNameMinLeadDeviations: 1,
-           similarNameMinDominance: .75,
-           similarNameMinLeadDeviations: 2
-         };
- 
- ... (12 more removed lines; see GitHub link above)
+         },
+         required: ["path", "after", "code"]
+       },
+       annotations: {
+         readOnlyHint: !1,
+         destructiveHint: !1,
+         idempotentHint: !1,
+         openWorldHint: !1
+       }
+     }, {
+       name: "use_prefab",
+       title: "Use a ready-made game",
+       description: "Puts a prefab (ready-made, tested code for a game or a feature) into a file, with its settings filled in. The code goes in by itself and fits around the code already there",
+       inputSchema: {
+         type: "object",
+         properties: {
+ ... (32 more added lines; see GitHub link above)
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4141-L4225` → after: `L15849-L15872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R15849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L15849-L15872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L15849-L15872) · [Before (L4141-L4225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4141-L4225)

```diff
-           const Sb = (Lb, Qb) => Math.min(PV(bb.before, Lb, Qb), Hb[Lb][Qb]),
-             rb = Vb.map((bb => bb >= Qb.minPlayers)),
-             fb = (bb, Lb) => {
-               const Yb = Hb[bb][Lb],
-                 Vb = Math.max(0, Yb - Sb(Lb, bb)),
-                 rb = Math.max(0, Yb - Sb(bb, Lb)),
-                 fb = Math.max(0, Sb(bb, Lb) + Sb(Lb, bb) - Yb);
-               return Vb + rb < Qb.minPlayers || fb > Qb.maxTieShare * Math.max(Yb, 1) ? null : {
-                 pairPlayers: Yb,
-                 strictlyBefore: Vb,
-                 strictlyAfter: rb
-               }
-             },
-             mb = (bb, Qb) => {
-               const Yb = Lb[bb],
-                 Vb = Lb[Qb];
- ... (69 more removed lines; see GitHub link above)
+         },
+         required: ["code"]
+       },
+       annotations: {
+         readOnlyHint: !1,
+         destructiveHint: !1,
+         idempotentHint: !0,
+         openWorldHint: !1
+       }
+     }, {
+       name: "edit_code_in_place",
+       title: "Change my code now",
+       description: "Changes one part of the code open in the editor straight away, as the Apply button does: the lines in search become the lines in replace",
+       inputSchema: {
+         type: "object",
+         properties: {
+ ... (8 more added lines; see GitHub link above)
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4227-L4238` → after: `L15874-L15910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R15874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L15874-L15910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L15874-L15910) · [Before (L4227-L4238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4227-L4238)

```diff
-         }
- 
-         function zV(bb, Lb) {
-           return "next" === bb ? {
-             minDominance: Lb.nextNameMinDominance,
-             minLeadDeviations: Lb.nextNameMinLeadDeviations
-           } : "similar" === bb ? {
-             minDominance: Lb.similarNameMinDominance,
-             minLeadDeviations: Lb.similarNameMinLeadDeviations
-           } : {
-             minDominance: Lb.minDominance,
-             minLeadDeviations: Lb.minLeadDeviations
+         },
+         required: ["search", "replace"]
+       },
+       annotations: {
+         readOnlyHint: !1,
+         destructiveHint: !0,
+         idempotentHint: !1,
+         openWorldHint: !1
+       },
+       _meta: {
+         appliesAtOnce: !0
+       }
+     }, {
+       name: "export_game",
+       title: "Save my game",
+       description: "Saves the world and its code as the creator's custom game, by sending //export in chat. Only this call saves: an answer that says it saved without it saves nothing",
+ ... (21 more added lines; see GitHub link above)
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4240-L4255` → after: `L15912-L15938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R15912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L15912-L15938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L15912-L15938) · [Before (L4240-L4255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4240-L4255)

```diff
-         }
- 
-         function PV(bb, Lb, Qb) {
-           var Yb, Vb;
-           return Math.max(0, null !== (Yb = null === (Vb = bb[Lb]) || void 0 === Vb ? void 0 : Vb[Qb]) && void 0 !== Yb ? Yb : 0)
-         }
- 
-         function gV(bb, Lb, Qb) {
-           const Yb = new Set([Lb]),
-             Vb = [Lb];
-           for (; Vb.length > 0;) {
-             const Lb = Vb.pop();
-             if (Lb === Qb) return !0;
-             bb[Lb].forEach((bb => {
-               Yb.has(bb) || (Yb.add(bb), Vb.push(bb))
-             }))
+         },
+         required: []
+       },
+       annotations: {
+         readOnlyHint: !1,
+         destructiveHint: !1,
+         idempotentHint: !0,
+         openWorldHint: !1
+       }
+     }, {
+       name: "ask_creator",
+       title: "Ask you a question",
+       description: "Asks the creator one multiple-choice question instead of changing code, only when the request is too unclear to build anything sensible. Never asks for personal details",
+       inputSchema: {
+         type: "object",
+         properties: {
+ ... (11 more added lines; see GitHub link above)
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4257-L4293` → after: `L15940-L15958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R15940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L15940-L15958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L15940-L15958) · [Before (L4257-L4293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4257-L4293)

```diff
-           return !1
-         }
- 
-         function JV(bb, Lb, Qb) {
-           const Yb = bb.map(((Lb, Qb) => function(bb, Lb) {
-               const Qb = new Set,
-                 Yb = [Lb];
-               for (; Yb.length > 0;) bb[Yb.pop()].forEach((bb => {
-                 Qb.has(bb) || (Qb.add(bb), Yb.push(bb))
-               }));
-               return Qb
-             }(bb, Qb))),
-             Vb = bb.map((bb => {
-               const Lb = Array.from(bb);
-               return new Set(Lb.filter((bb => !Lb.some((Lb => Lb !== bb && Yb[Lb].has(bb))))))
-             }));
- ... (21 more removed lines; see GitHub link above)
+         },
+         required: ["question", "choices"]
+       },
+       annotations: {
+         readOnlyHint: !0,
+         destructiveHint: !1,
+         idempotentHint: !0,
+         openWorldHint: !1
+       }
+     }, {
+       name: "plan",
+       title: "Plan a big request in steps",
+       description: "Splits a big request into 2 to 5 small steps instead of building it all at once. The creator builds and tries them one at a time. Writes no code: never in the same answer as a change",
+       inputSchema: {
+         type: "object",
+         properties: {
+ ... (3 more added lines; see GitHub link above)
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4295-L4333` → after: `L15960-L15978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R15960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L15960-L15978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L15960-L15978) · [Before (L4295-L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4295-L4333)

```diff
-           return null === Hb ? null : Hb.arrow
-         }
- 
-         function eV(bb, Lb, Qb) {
-           const Yb = Lb.nodes.map(aY),
-             Vb = Lb.edges.map((bb => ({
-               from: aY(bb.from),
-               to: aY(bb.to)
-             }))),
-             Hb = Yb.map(rY),
-             Sb = function(bb, Lb) {
-               const Qb = new Map;
-               bb.forEach((bb => {
-                 Qb.set(bb, [])
-               })), Lb.forEach((bb => {
-                 var Lb;
- ... (23 more removed lines; see GitHub link above)
+         },
+         required: ["steps"]
+       },
+       annotations: {
+         readOnlyHint: !0,
+         destructiveHint: !1,
+         idempotentHint: !0,
+         openWorldHint: !1
+       }
+     }, {
+       name: "remember",
+       title: "Remember something about your game",
+       description: "Suggests one short note about the creator's game (its idea, rules, or names in it) to keep in AI notes, which goes with every later request. The creator says yes or no before it is kept. Never personal details",
+       inputSchema: {
+         type: "object",
+         properties: {
+ ... (3 more added lines; see GitHub link above)
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4336-L4358` → after: `L16240-L16626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R16240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L16240-L16626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L16240-L16626) · [Before (L4336-L4358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4336-L4358)

```diff
- 
-         function KV(bb, Lb) {
-           const Qb = new Map;
-           return Lb.nodes.forEach((Lb => {
-             const Yb = bb.resultKeys[Lb.nodeIndex];
-             void 0 !== Yb && Qb.set(Yb, {
-               playerCount: Lb.playerCount,
-               relativeError: Lb.relativeError,
-               medianFirstPlaytimeMs: Lb.medianFirstPlaytimeMs,
-               incomingEdges: new Map(Lb.incomingEdges.map((Lb => [bb.nodeKeys[Lb.fromNodeIndex], {
-                 playerCount: Lb.playerCount,
-                 relativeError: Lb.relativeError,
-                 medianDeltaMs: Lb.medianDeltaMs
-               }])))
-             })
-           })), Qb
- ... (7 more removed lines; see GitHub link above)
+       }(RP.args)) return;
+     const AP = null === (JP = /"path"\s*:\s*"((?:[^"\\]|\\.)*)"/.exec(RP.args)) || void 0 === JP ? void 0 : JP[1];
+     return {
+       name: RP.name || "write_file",
+       path: AP
+     }
+   }
+   const zP = 1e4,
+     pP = 3e5,
+     xP = 16e3;
+   async function LP(PP, JP, RP, AP) {
+     if ("custom" !== PP && !(0, sP.g)(JP)) throw new Error(`AI key request to an unknown host for ${PP}`);
+     const fP = await fetch(JP, {
+       ...RP,
+       credentials: "omit",
+       referrerPolicy: "no-referrer",
+ ... (371 more added lines; see GitHub link above)
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4361-L4375` → after: `L16652-L16668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R16652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L16652-L16668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L16652-L16668) · [Before (L4361-L4375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4361-L4375)

```diff
- 
-         function MV(bb, Lb, Qb) {
-           const Yb = new Map;
-           return bb.nodeKeys.forEach(((Vb, Hb) => {
-             const Sb = Lb.get(bb.resultKeys[Hb]);
-             if (void 0 !== Sb) return void Yb.set(Vb, {
-               ...Sb,
-               isStale: !1
-             });
-             const rb = Qb.get(Vb);
-             void 0 !== rb && Yb.set(Vb, {
-               ...rb,
-               isStale: !0
-             })
-           })), Yb
+     }
+   }
+   class lP {
+     constructor(PP, JP, RP) {
+       this.provider = PP, this.baseUrl = JP, this.key = RP
+     }
+     async check(PP) {
+       return (0, sP.C)(sP.n, PP, (async PP => {
+         var JP;
+         const RP = await (0, sP.r)(this.provider, `${this.baseUrl}/models`, {
+           headers: this.headers()
+         }, PP);
+         return {
+           models: (null !== (JP = (await RP.json()).data) && void 0 !== JP ? JP : []).map((PP => ({
+             id: PP.id,
+             name: PP.name
+ ... (1 more added lines; see GitHub link above)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4377-L4382` → after: `L16670-L16700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R16670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L16670-L16700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L16670-L16700) · [Before (L4377-L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4377-L4382)

```diff
- 
-         function oV(bb) {
-           const Lb = new Set(bb.nodes.map((bb => bb.game_category_id)));
-           return bb => {
-             const Qb = lY(bb);
-             return Lb.size > 1 ? `${bb.game_category_id} / ${Qb}` : Qb
+       }))
+     }
+     async ask(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       return (0, sP.C)(sP.k, RP.signal, (async AP => {
+         var SP;
+         const lP = await (0, sP.r)(this.provider, `${this.baseUrl}/chat/completions`, {
+           method: "POST",
+           headers: this.headers(),
+           body: JSON.stringify({
+             model: PP,
+             messages: JP,
+             ["openai" === this.provider ? "max_completion_tokens" : "max_tokens"]: sP.u,
+             stream: !0,
+             ...GP("openai", RP)
+           })
+ ... (15 more added lines; see GitHub link above)
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4385-L4391` → after: `L16756-L16799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R16756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L16756-L16799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L16756-L16799) · [Before (L4385-L4391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4385-L4391)

```diff
- 
-         function jV(bb, Lb) {
-           const Qb = bb => {
-             const Qb = Lb.get(rY(bb));
-             return void 0 === Qb || Qb.isStale ? null : Qb
-           };
-           return bb.edges.map((bb => {
+       }))
+     }
+     async ask(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const AP = JP.filter((PP => "system" === PP.role)).map((PP => PP.content)).join("\n\n"),
+         SP = (0, sP.i)(JP).map((PP => ({
+           role: PP.role,
+           content: PP.content
+         })));
+       return (0, sP.C)(sP.k, RP.signal, (async JP => {
+         var lP;
+         const wP = await (0, sP.r)("anthropic", `${this.baseUrl}/messages`, {
+           method: "POST",
+           headers: this.headers(),
+           body: JSON.stringify({
+             model: PP,
+ ... (28 more added lines; see GitHub link above)
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4393-L4422` → after: `L16801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R16801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L16801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L16801) · [Before (L4393-L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4393-L4422)

```diff
-             return {
-               edge: bb,
-               fromCounts: Qb(bb.from),
-               edgeCounts: null !== (Lb = null === (Yb = Qb(bb.to)) || void 0 === Yb ? void 0 : Yb.incomingEdges.get(rY(bb.from))) && void 0 !== Lb ? Lb : null
-             }
-           }))
-         }
-         const IV = 300;
- 
-         function EV(bb, Lb) {
-           return "" === bb ? Lb("general:default") : bb === WQ ? Lb("studioBloxdCategory:label") : bb
-         }
-         const OV = {
-           gameCategory: null,
-           eventType: null,
-           eventValue: null
- ... (14 more removed lines; see GitHub link above)
+             jP ||= "refusal" === (null === (TP = SP.delta) || void 0 === TP ? void 0 : TP.stop_reason), vP ||= "max_tokens" === (null === (hP = SP.delta) || void 0 === hP ? void 0 : hP.stop_reason)
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4424-L4429` → after: `L16803-L16844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R16803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L16803-L16844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L16803-L16844) · [Before (L4424-L4429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4424-L4429)

```diff
-         }
- 
-         function hV(bb, Lb) {
-           return null === bb ? [] : Object.keys(bb).sort().map((bb => ({
-             value: bb,
-             label: Lb(bb)
+           null === (fP = RP.onProgress) || void 0 === fP || fP.call(RP, {
+             model: PP,
+             answer: IP,
+             isCalling: yP.size > 0
+           })
+         }));
+         const zP = [...yP.values()];
+         return (0, sP.h)(PP, {
+           answer: IP,
+           reasoning: gP,
+           uwP: jP,
+           isCutShort: vP,
+           nativeCalls: zP
+         }, RP.callFormat, RP.continueFrom)
+       }))
+     }
+ ... (26 more added lines; see GitHub link above)
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4432-L4465` → after: `L16847-L16896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R16847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L16847-L16896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L16847-L16896) · [Before (L4432-L4465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4432-L4465)

```diff
- 
-         function tV(bb, Lb, Qb, Yb) {
-           var Vb;
-           const Hb = bb.find((bb => bb.value === Lb));
-           return void 0 !== Hb ? Hb : Qb && null !== Lb ? {
-             value: Lb,
-             label: Yb(Lb)
-           } : null !== (Vb = bb[0]) && void 0 !== Vb ? Vb : null
-         }
- 
-         function CV(bb) {
-           var Lb, Qb;
-           let {
-             events: Vb,
-             picks: Hb,
-             onPicksChange: Sb,
- ... (18 more removed lines; see GitHub link above)
+       }))
+     }
+     async ask(PP, JP) {
+       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const AP = JP.filter((PP => "system" === PP.role)).map((PP => ({
+           text: PP.content
+         }))),
+         SP = (0, sP.i)(JP).map((PP => ({
+           role: "assistant" === PP.role ? "model" : "user",
+           parts: [{
+             text: PP.content
+           }]
+         })));
+       return (0, sP.C)(sP.k, RP.signal, (async JP => {
+         var lP;
+         const wP = await (0, sP.r)("gemini", `${this.baseUrl}/models/${encodeURIComponent(PP)}:streamGenerateContent?alt=sse`, {
+ ... (34 more added lines; see GitHub link above)
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4468-L4552` → after: `L16899-L16902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R16899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L16899-L16902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L16899-L16902) · [Before (L4468-L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4468-L4552)

```diff
-           const sb = rb || null !== Xb,
-             xb = (0, Yb.useMemo)((() => hV(Vb, ab)), [Vb, ab]),
-             zb = (0, Yb.useMemo)((() => tV(xb, Nb.gameCategory, sb, ab)), [xb, Nb.gameCategory, sb, ab]),
-             Pb = null === zb ? null : null !== (Lb = null === Vb || void 0 === Vb ? void 0 : Vb[zb.value]) && void 0 !== Lb ? Lb : null,
-             gb = (0, Yb.useMemo)((() => hV(Pb, ib)), [Pb, ib]),
-             Jb = (0, Yb.useMemo)((() => tV(gb, Nb.eventType, sb, ib)), [gb, Nb.eventType, sb, ib]),
-             eb = null === Jb ? null : null !== (Qb = null === Pb || void 0 === Pb ? void 0 : Pb[Jb.value]) && void 0 !== Qb ? Qb : null,
-             Kb = (0, Yb.useMemo)((() => hV(eb, ib)), [eb, ib]),
-             Mb = (0, Yb.useMemo)((() => tV(Kb, Nb.eventValue, rb, ib)), [Kb, Nb.eventValue, rb, ib]);
-           let ob = null;
-           null !== zb && null !== Jb && null !== Mb && (ob = {
-             gameCategory: zb.value,
-             eventType: Jb.value,
-             eventValue: Mb.value
-           });
-           const jb = null === zb || null === Jb ? [] : Kb.map((bb => ({
- ... (69 more removed lines; see GitHub link above)
+           jP ||= void 0 !== (null === (fP = SP.promptFeedback) || void 0 === fP ? void 0 : fP.blockReason) || "SAFETY" === (null === GP || void 0 === GP ? void 0 : GP.finishReason) || "PROHIBITED_CONTENT" === (null === GP || void 0 === GP ? void 0 : GP.finishReason), vP ||= "MAX_ … [truncated]
+             model: PP,
+             answer: IP,
+             isCalling: yP.length > 0
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4554-L4556` → after: `L16904-L17058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R16904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L16904-L17058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L16904-L17058) · [Before (L4554-L4556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4554-L4556)

```diff
-         }
- 
-         function qV(bb) {
+         })), (0, sP.h)(PP, {
+           answer: IP,
+           reasoning: gP,
+           uwP: jP,
+           isCutShort: vP,
+           nativeCalls: yP
+         }, RP.callFormat, RP.continueFrom)
+       }))
+     }
+     headers() {
+       return {
+         "x-goog-api-key": this.key,
+         "Content-Type": "application/json"
+       }
+     }
+   }
+ ... (139 more added lines; see GitHub link above)
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4558-L4560` → after: `L17060-L17066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R17060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L17060-L17066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L17060-L17066) · [Before (L4558-L4560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4558-L4560)

```diff
-             game_category_id: bb.gameCategory,
-             event_type: bb.eventType,
-             event_value: bb.eventValue
+             ...PP,
+             ...!1 === (null === JP || void 0 === JP ? void 0 : JP.nativeTools) ? {
+               nativeTools: !1
+             } : {},
+             ...null !== JP && void 0 !== JP && JP.typed ? {
+               typed: !0
+             } : {}
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4562-L4569` → after: `L17068-L17342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R17068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L17068-L17342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L17068-L17342) · [Before (L4562-L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4562-L4569)

```diff
-         }
-         const uV = .01,
-           cV = .1;
- 
-         function yV(bb) {
-           return Math.min(1, bb).toLocaleString(void 0, {
-             style: "percent",
-             maximumFractionDigits: 0
+         })), ...AP.models.filter((PP => PP.typed && !JP.some((JP => JP.id === PP.id))))],
+         sP = this.state.selected,
+         SP = (null === sP || void 0 === sP ? void 0 : sP.keyId) === PP && !fP.some((PP => PP.id === sP.modelId)),
+         GP = (0, vP.c)(fP);
+       return this.update({
+         keys: this.state.keys.map((JP => JP.id === PP ? {
+           ...JP,
+           models: fP
+         } : JP)),
+         selected: SP ? GP ? {
+           keyId: PP,
+           modelId: GP.id
+         } : null : sP
+       }), !0
+     }
+     stopNativeTools(PP, JP) {
+ ... (259 more added lines; see GitHub link above)
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4571-L4665` → after: `L17344-L17351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R17344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L17344-L17351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L17344-L17351) · [Before (L4571-L4665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4571-L4665)

```diff
-         }
- 
-         function WV(bb) {
-           let {
-             gameName: Lb,
-             gameAnalyticsId: Qb,
-             enabled: Vb,
-             playerTotalsState: Hb,
-             includesPlayersFromBeforeTracking: Sb,
-             setIncludesPlayersFromBeforeTracking: rb,
-             shape: mb,
-             setShape: Ab,
-             picks: Fb,
-             onPicksChange: wb,
-             openedEvent: Xb = null
-           } = bb;
- ... (79 more removed lines; see GitHub link above)
+         }, JP);
+       case "table":
+         return (0, sP.jsxs)("table", {
+           children: [(0, sP.jsx)("thead", {
+             children: (0, sP.jsx)("tr", {
+               children: PP.header.map(((PP, JP) => (0, sP.jsx)("th", {
+                 children: lP(PP)
+               }, JP)))
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4667-L5112` → after: `L17353-L17358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R17353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L17353-L17358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L17353-L17358) · [Before (L4667-L5112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L4667-L5112)

```diff
-           }), [Qb]);
-           const gb = mb.nodes[0],
-             Jb = void 0 === gb ? null : {
-               gameCategory: gb.game_category_id,
-               eventType: gb.event_type,
-               hoverInfo: kb("studioEventFlow:lockedInfo")
-             },
-             eb = null !== Jb && mb.nodes.some((bb => bb.game_category_id !== Jb.gameCategory || bb.event_type !== Jb.eventType)),
-             Kb = mb.nodes.some((bb => bb.game_category_id === YY)),
-             Mb = CV({
-               events: (0, Yb.useMemo)((() => "loaded" !== Hb.status ? null : Object.fromEntries(Object.entries(Hb.data).filter((bb => {
-                 let [Lb] = bb;
-                 return Lb !== YY && Lb !== WQ
-               })))), [Hb]),
-               picks: Fb,
-               onPicksChange: wb,
- ... (430 more removed lines; see GitHub link above)
+           }), (0, sP.jsx)("tbody", {
+             children: PP.rows.map(((PP, JP) => (0, sP.jsx)("tr", {
+               children: PP.map(((PP, JP) => (0, sP.jsx)("td", {
+                 children: lP(PP)
+               }, JP)))
+             }, JP)))
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L5114-L32736` → after: `L17360-L17797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R17360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L17360-L17797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/112.js#L17360-L17797) · [Before (L5114-L32736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/112.js#L5114-L32736)

```diff
-         }
- 
-         function aH(bb, Lb) {
-           return [Lb, bb("Median"), bb("25th percentile"), bb("75th percentile")]
-         }
- 
-         function lH(bb) {
-           var Lb, Qb, Yb;
-           return [null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.median) && void 0 !== Lb ? Lb : null, null !== (Qb = null === bb || void 0 === bb ? void 0 : bb.p25) && void 0 !== Qb ? Qb : null, null !== (Yb = null === bb || void 0 === bb ? void 0 : bb.p75) && void 0  … [truncated]
-         }
- 
-         function NH(bb) {
-           const Lb = bb.flatMap((bb => null === bb.point ? [] : [bb.point]));
-           return function(bb, Lb) {
-             var Qb, Yb;
-             const Vb = Math.min(...Lb),
- ... (27607 more removed lines; see GitHub link above)
+         }, JP);
+       case "rule":
+         return (0, sP.jsx)("hr", {}, JP)
+     }
+   }
+ 
+   function gP(PP) {
+     let {
+       markdown: JP
+     } = PP, RP = 0;
+     return (0, sP.jsx)("div", {
+       className: "StudioAiAnswerText",
+       children: (0, fP.F)(JP).map(((PP, JP) => {
+         if ("list" !== PP.kind || !PP.ordered) return RP = 0, IP(PP, JP);
+         const fP = RP + 1;
+         return RP += PP.items.length, (0, sP.jsx)(AP.Fragment, {
+ ... (422 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/113.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/113.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L4-L4576` → after: `L4-L32742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L4-L32742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/113.js#L4-L32742) · [Before (L4-L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/113.js#L4-L4576)

```diff
-   6786: (bb, Lb, Qb) => {
-     Qb.r(Lb), Qb.d(Lb, {
-       default: () => Yb
-     });
-     const Yb = String.raw`export interface GameApi {
- 		/** The ID of the player running the code.
- 		 *
- 		 * Lobby code usually has nobody running it, so this is null.
- 		 */
- 		myId: string | null
- 		/** The position of the code block or press to code board */
- 		thisPos: [number, number, number]
- 		/** The owner of the current custom lobby */
- 		lobbyOwnerId: string | null
- 		/**
-  * Get position of a player / entity.
- ... (4557 more removed lines; see GitHub link above)
+     8567: (PP, JP, RP) => {
+       RP.d(JP, {
+         d: () => LP
+       });
+       var AP = RP(71),
+         fP = RP(1784),
+         sP = RP(1843),
+         SP = RP(2753),
+         GP = RP(1357),
+         lP = RP(1797),
+         wP = RP(1673),
+         IP = RP(1706),
+         gP = RP(1337),
+         jP = RP.n(gP),
+         vP = RP(8562),
+         yP = RP(1536);
+ ... (32723 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/114.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/114.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/114.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/114.js#L4-L6)

```diff
-   40007: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       b: () => kL
+   6815: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       default: () => AP
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L8-L28943` → after: `L8-L4572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L8-L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/114.js#L8-L4572) · [Before (L8-L28943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/114.js#L8-L28943)

```diff
-     var Yb = Qb(73),
-       Vb = Qb(2415),
-       Hb = Qb(40009),
-       Sb = Qb.n(Hb),
-       rb = Qb(6116),
-       fb = Qb(2367),
-       mb = Qb(1804),
-       Ab = Qb(111),
-       Fb = Qb(787),
-       wb = Qb(445),
-       Xb = Qb(1385),
-       Gb = Qb.n(Xb),
-       Tb = Qb(23),
-       kb = Qb(1729),
-       ib = Qb(2025),
-       ab = Qb(2169),
- ... (28920 more removed lines; see GitHub link above)
+     const AP = String.raw`export interface GameApi {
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/115.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/115.js` (70 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L4)

```diff
-   6799: (bb, Lb, Qb) => {
+   40264: (PP, JP, RP) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L6-L7)

```diff
-       b: () => Nb,
-       e: () => ib
+       b: () => bP
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L9-L50` → after: `L8-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L8-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L8-L43) · [Before (L9-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L9-L50)

```diff
-     var Yb = Qb(1660),
-       Vb = Qb(30);
-     var Hb = Qb(445);
-     var Sb = Qb(745);
-     var rb = Qb(3789),
-       fb = Qb(6805),
-       mb = Qb(6824),
-       Ab = Qb(6832);
-     class Fb {
-       constructor(bb, Lb, Qb, Yb, Vb, Hb) {
-         this.id = bb, this.type = Lb, this.parameters = Qb, this.tearDownNotification = Yb, this.onDonePromise = Vb, this.resolveRequest = Hb
-       }
-     }
-     const wb = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
-     class Xb {
-       constructor(bb, Lb, Qb, Yb, Vb, Hb) {
- ... (26 more removed lines; see GitHub link above)
+     var AP = RP(71),
+       fP = RP(2404),
+       sP = RP(40267),
+       SP = RP.n(sP),
+       GP = RP(6177),
+       lP = RP(2359),
+       wP = RP(1781),
+       IP = RP(115),
+       gP = RP(805),
+       jP = RP(457),
+       vP = RP(1337),
+       yP = RP.n(vP),
+       zP = RP(16),
+       pP = RP(1706),
+       xP = RP(1993),
+       LP = RP(2160),
+ ... (20 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L52-L53` → after: `L45-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L45-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L45-L58) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L52-L53)

```diff
-       async waitUntilDone() {
-         await this.onDonePromise
+       keyboardUp() {
+         if (!this.saved) {
+           this.saved = {
+             x: window.scrollX,
+             y: window.scrollY,
+             viewportTop: window.visualViewport.offsetTop,
+             viewportLeft: window.visualViewport.offsetLeft
+           };
+           for (const PP of oP) window.addEventListener(PP, this.countTouches, {
+             capture: !0,
+             passive: !0
+           })
+         }
+         this.due = !1, this.settled = !1
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L55-L56` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L60-L61) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L55-L56)

```diff
-       getState() {
-         return this.implementation.getState()
+       keyboardDown() {
+         this.putBack()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L58-L59` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L63-L64) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L58-L59)

```diff
-       tearDown() {
-         this.isCompleted = !0, this.cleanup(), this.implementation.tearDown()
+       keyboardSettled() {
+         this.saved && (this.settled = !0, this.putBack())
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L61-L97` → after: `L66-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L66-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L66-L80) · [Before (L61-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L61-L97)

```diff
-     }
-     const Gb = new Yb.c,
-       Tb = new Map;
-     let kb = null;
-     const ib = {
-       progressBar: class {
-         constructor(bb, Lb, Qb) {
-           var Yb, Vb, Hb, Sb;
-           this.resolveRequest = Lb, this.tearDownNotification = Qb, this.progress = 0, this.VQ = void 0, this.SQ = void 0, this.rQ = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
-           const rb = bb;
-           this.VQ = null !== (Yb = rb.VQ) && void 0 !== Yb ? Yb : .075, this.SQ = null !== (Vb = rb.SQ) && void 0 !== Vb ? Vb : 1, this.progress = null !== (Hb = rb.YQ) && void 0 !== Hb ? Hb : 30, this.rQ = null !== (Sb = rb.rQ) && void 0 !== Sb && Sb, this.parameters = rb
-         }
-         handleMouseInput(bb) {
-           bb && !this.isCompleted && (this.clickCount++, this.progress += this.SQ, this.progress >= 100 && this.complete(!0))
-         }
-         handleTick() {
- ... (21 more removed lines; see GitHub link above)
+       putBack() {
+         if (!this.saved) return;
+         if (this.touchesDown > 0) return void(this.due = !0);
+         this.due = !1;
+         const {
+           x: PP,
+           y: JP,
+           viewportTop: RP,
+           viewportLeft: AP
+         } = this.saved, fP = window.visualViewport;
+         if (window.scrollX === PP && window.scrollY === JP && fP.offsetTop === RP && fP.offsetLeft === AP || window.scrollTo(PP, JP), this.settled) {
+           this.saved = null, this.settled = !1;
+           for (const PP of oP) window.removeEventListener(PP, this.countTouches, {
+             capture: !0
+           })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L99-L101` → after: `L82-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L82-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L82-L100) · [Before (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L99-L101)

```diff
-       },
-       timedClick: class {
-         constructor(bb, Lb, Qb) {
+       }
+     };
+     rP.d.onRelease((() => {
+       NP.keyboardSettled()
+     }));
+     var cP = RP(11127),
+       FP = RP(11125),
+       kP = RP(1219),
+       qP = RP(1536);
+     const eP = 8,
+       dP = 256;
+ 
+     function KP() {
+       const {
+         t: PP
+       } = (0, mP.A)(), [JP, RP] = (0, AP.useState)(!1), [fP, sP] = (0, AP.useState)(0), [SP, GP] = (0, AP.useState)(null), lP = (0, AP.useRef)(null), wP = (0, AP.useRef)(null), IP = (0, cP.o)();
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L103` → after: `L102-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L102-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L102-L110) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L103)

```diff
-           this.resolveRequest = Lb, this.tearDownNotification = Qb, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = bb, this.timeWindowMs = null !== (Yb = this.parameters.AQ) && void … [truncated]
+           PP.target instanceof Node && null !== (JP = lP.current) && void 0 !== JP && JP.contains(PP.target) || RP(!1)
+         };
+         return document.addEventListener("pointerdown", PP, {
+           capture: !0,
+           passive: !0
+         }), () => {
+           document.removeEventListener("pointerdown", PP, {
+             capture: !0
+           })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L105-L107` → after: `L112-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L112-L119) · [Before (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L105-L107)

```diff
-         handleMouseInput(bb) {
-           if (!bb || this.isCompleted) return;
-           Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
+       }), [JP]), (0, AP.useEffect)((() => {
+         const PP = fP - performance.now();
+         if (!JP || PP <= 0) return;
+         const RP = setTimeout((() => {
+           sP(0)
+         }), PP);
+         return () => {
+           clearTimeout(RP)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L109-L111` → after: `L121-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L121-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L121-L141) · [Before (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L109-L111)

```diff
-         handleTick() {
-           if (this.isCompleted) return;
-           Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
+       }), [JP, fP]), (0, AP.useLayoutEffect)((() => {
+         var PP;
+         const RP = wP.current,
+           AP = lP.current;
+         if (!JP || !RP || !AP) return void GP(null);
+         const fP = () => {
+           const PP = AP.getBoundingClientRect(),
+             JP = window.innerWidth - eP - PP.left;
+           RP.style.maxWidth = `${JP>=dP?JP:window.innerWidth-2*eP}px`;
+           const fP = Math.max(eP, Math.min(PP.left, window.innerWidth - eP - RP.offsetWidth));
+           GP({
+             above: PP.bottom + RP.offsetHeight + eP > window.innerHeight && PP.top > window.innerHeight - PP.bottom,
+             shiftPx: fP - PP.left
+           })
+         };
+         fP();
+ ... (5 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L113-L114` → after: `L143-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L143-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L143-L242) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L113-L114)

```diff
-         complete(bb) {
-           this.isCompleted = !0, this.resolveRequest(bb)
+       }), [JP]);
+       const gP = fP > performance.now();
+       return (0, qP.jsxs)("div", {
+         ref: lP,
+         className: "QuickChat",
+         children: [(0, qP.jsx)("button", {
+           type: "button",
+           className: yP()("QuickChatIconWrapper SmallTextLight", {
+             Open: JP
+           }),
+           "aria-label": PP("touchKeys:quickChat"),
+           "aria-expanded": JP,
+           ...(0, iP.f)((() => {
+             RP(!JP), sP(FP.f.nextClaimMs())
+           }), "pointerup"),
+           children: (0, qP.jsx)(pP.b, {
+ ... (84 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L116-L124` → after: `L244-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L244-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L244-L300) · [Before (L116-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L116-L124)

```diff
-         getState() {
-           const bb = Date.now() - this.startTime,
-             Lb = Math.max(0, this.timeWindowMs - bb);
-           return {
-             type: this.type,
-             parameters: this.parameters,
-             state: {
-               timeRemaining: Lb,
-               AQ: this.timeWindowMs
+       }), [EP]);
+       const [uP, PJ] = (0, AP.useState)(!1), [JJ, RJ] = (0, AP.useState)(!1), AJ = (0, AP.useRef)(uP), fJ = (0, AP.useRef)(null), sJ = (0, AP.useRef)(!1), SJ = (0, AP.useRef)(null), GJ = (0, AP.useRef)(null), lJ = (0, AP.useRef)(null), wJ = (0, AP.useRef)(vJ);
+       wJ.current = vJ;
+       const IJ = (0, WP.j)();
+ 
+       function gJ() {
+         DP.current = !1, nP(!1), GJ.current.blur()
+       }
+ 
+       function jJ(PP) {
+         AJ.current = PP, PJ(PP)
+       }
+ 
+       function vJ() {
+         const PP = GJ.current.value;
+         GJ.current.value = "", yJ(PP)
+ ... (41 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L126-L187` → after: `L302-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L302-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L302-L305) · [Before (L126-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L126-L187)

```diff
-             isActive: !0
-           }
-         }
-         tearDown() {
-           this.tearDownNotification()
-         }
-       },
-       gravityBar: class {
-         constructor(bb, Lb, Qb) {
-           var Yb;
-           this.resolveRequest = Lb, this.tearDownNotification = Qb, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirect … [truncated]
-           const Vb = bb;
-           this.parameters = {
-             ...Vb,
-             TQ: Hb.b.clamp(Vb.TQ, .05, 1)
-           }, this.progress = null !== (Yb = Vb.YQ) && void 0 !== Yb ? Yb : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
- ... (46 more removed lines; see GitHub link above)
+             AP = () => {
+               clearTimeout(fJ.current), fJ.current = setTimeout((() => {
+                 jJ(!1), pJ()
+               }), 4e3)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L189` → after: `L307-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L307-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L307-L371) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L189)

```diff
-             isActive: !0
+             sP = () => {
+               document.pointerLockElement ? (nP(!1), RJ(!0), sJ.current = !1, jJ(!1), pJ()) : RJ(!1)
+             };
+           bP.current.addEventListener("pointermove", (PP => {
+             "touch" === PP.pointerType || sJ.current || document.pointerLockElement || (sJ.current = !0, clearTimeout(fJ.current))
+           })), bP.current.addEventListener("pointerleave", (PP => {
+             "touch" !== PP.pointerType && (sJ.current = !1, AJ.current && AP())
+           })), bP.current.addEventListener("pointerdown", (PP => {
+             "touch" === PP.pointerType || document.pointerLockElement || (sJ.current = !0, RP())
+           })), bP.current.addEventListener("wheel", (PP => {
+             document.pointerLockElement || PP.deltaY >= 0 && Math.abs(bP.current.scrollTop) < 1 || (RP(), sJ.current || (fJ.current = setTimeout((() => {
+               jJ(!1)
+             }), 4e3)))
+           }), {
+             passive: !0
+           }), bP.current.addEventListener("touchstart", RP), bP.current.addEventListener("touchend", AP), bP.current.addEventListener("touchcancel", AP), document.addEventListener("pointerlockchange", sP);
+ ... (49 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L191-L217` → after: `L373-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L373-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L373-L390) · [Before (L191-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L191-L217)

```diff
-         }
-         tearDown() {
-           this.tearDownNotification()
-         }
-       },
-       precisionBar: class {
-         constructor(bb, Lb, Qb) {
-           var Yb, Vb, Sb, rb, fb;
-           this.resolveRequest = Lb, this.tearDownNotification = Qb, this.startTime = void 0, this.speed = void 0, this.xQ = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
-           const mb = bb;
-           this.parameters = {
-             ...mb,
-             speed: null !== (Yb = mb.speed) && void 0 !== Yb ? Yb : .5,
-             xQ: Hb.b.clamp(mb.xQ, .05, 1),
-             label: null !== (Vb = mb.label) && void 0 !== Vb ? Vb : [{
-               str: "Click when the marker is within the green zone."
- ... (11 more removed lines; see GitHub link above)
+         }), []), (0, HP.o)(GJ, {
+           open: () => {
+             nP(!0)
+           },
+           close: () => {
+             gJ()
+           },
+           submit: () => {
+             "" !== GJ.current.value && vJ(), gJ()
+           },
+           stepHistory: () => {
+             zJ(1, !0)
+           },
+           sendLine: PP => {
+             yJ(PP), gJ()
+           },
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L220-L235` → after: `L571-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L571-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L571-L580) · [Before (L220-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L220-L235)

```diff
-         handleTick() {
-           this.isCompleted || this.updateMarkerPosition()
-         }
-         updateMarkerPosition() {
-           const bb = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
-           this.markerPosition = bb <= .5 ? 2 * bb : 2 - 2 * bb
-         }
-         complete(bb) {
-           this.isCompleted = !0, this.resolveRequest(bb)
-         }
-         getState() {
-           return this.updateMarkerPosition(), {
-             type: this.type,
-             parameters: this.parameters,
-             state: {
-               markerPosition: this.markerPosition
+       }), null !== oP && eP.push({
+         icon: "flag",
+         text: qP ? "general:reportGameMessage" : "general:report",
+         onClick: () => {
+           GP.m.lg("OpenReportMenu", {
+             playerEId: null,
+             playerName: void 0,
+             GI: {
+               text: (0, SP.e)(RP.content),
+               hiddenFromReplay: RP.hiddenFromReplay
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L237-L264` → after: `L582-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L582-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L582-L583) · [Before (L237-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L237-L264)

```diff
-             isActive: !0
-           }
-         }
-         tearDown() {
-           this.tearDownNotification()
-         }
-       },
-       rhythmClick: class {
-         constructor(bb, Lb, Qb) {
-           this.resolveRequest = Lb, this.tearDownNotification = Qb, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = bb, this.shrinkStartT … [truncated]
-         }
-         handleMouseInput(bb) {
-           if (!bb || this.isCompleted) return;
-           const Lb = this.getOuterCircleProgress();
-           if (Lb <= this.parameters.eQ && Lb >= -this.parameters.eQ) {
-             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.gQ) return void this.complete(!0)
- ... (12 more removed lines; see GitHub link above)
+             serverChatMsgId: oP
+           })
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L266-L278` → after: `L585-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L585-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L585-L632) · [Before (L266-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L266-L278)

```diff
-         complete(bb) {
-           this.isCompleted = !0, this.resolveRequest(bb)
-         }
-         getState() {
-           return {
-             type: this.type,
-             parameters: this.parameters,
-             state: {
-               outerCircleProgress: this.getOuterCircleProgress(),
-               successes: this.successes,
-               gQ: this.parameters.gQ,
-               misses: this.misses,
-               lastClickResult: this.lastClickResult
+       });
+       const dP = XP && void 0 !== mP ? (0, HP.c)(FP, mP, cP) : [];
+       return (0, TP.jsxs)("div", {
+         ref: aP,
+         className: sP()("MessageWrapper", {
+           ChatMsgSelectWrapper: WP,
+           Still: YP
+         }),
+         "data-replay-hidden": RP.hiddenFromReplay ? "" : void 0,
+         onContextMenu: NP ? PP => {
+           (0, pP.c)(aP, PP, {
+             ...(0, zP.j)(WP, mP),
+             showLocation: !1,
+             status: null,
+             extraActions: eP,
+             moderationActions: (0, ZP.d)(mP),
+ ... (32 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L280` → after: `L634-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L634-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L634-L756) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L280)

```diff
-             isActive: !0
+             show: NP && "blocked" !== FP
+           }]
+         }), (0, TP.jsx)(jP.d, {
+           text: RP.content,
+           friendBadgeFor: OP ? mP : void 0
+         }, RP.clientChatMsgId)]
+       }, RP.clientChatMsgId)
+     }))
+   },
+   40760: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => gP,
+       f: () => IP
+     });
+     var AP = RP(71),
+       fP = RP(1337),
+ ... (107 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L283-L284` → after: `L759-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L759-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L759-L798) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L283-L284)

```diff
-         tearDown() {
-           this.tearDownNotification()
+       });
+     async function lP() {
+       return null !== await SP.refresh() ? SP.get() : null === SP.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await GP.ask(), SP.get())
+     }
+   },
+   40742: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => fP
+     });
+     var AP = RP(40709);
+     class fP {
+       constructor(PP, JP) {
+         this.accept = PP, this.popup = JP, this.isAsking = !1, this.closePopup = null
+       }
+       async ask() {
+         if (this.isAsking) return !1;
+ ... (24 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L289-L294` → after: `L817-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L817-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L817-L856) · [Before (L289-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L289-L294)

```diff
-     function ab() {
-       (0, Ab.i)(rb.t.Qte, kb ? rb.t.Qte : 0), kb ? Vb.i.YF("qteStateUpdated", kb.getState()) : Vb.i.YF("qteStateUpdated", {
-         type: null,
-         typeSpecificParameters: null,
-         isActive: !1
-       })
+     function fP(PP, JP, RP) {
+       return {
+         key: PP,
+         label: `Code block at ${JP.join(", ")}`,
+         codeBlock: !0,
+         pos: JP,
+         canChangePos: RP
+       }
+     }
+   },
+   40795: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => AP,
+       d: () => sP,
+       f: () => SP,
+       h: () => fP
+ ... (24 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L297-L298` → after: `L859-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L859-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L859-L875) · [Before (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L297-L298)

```diff
-       constructor(bb, Lb) {
-         this.resultPromise = bb, this.tearDownQTE = Lb
+       constructor(PP) {
+         this.storageKey = PP, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = PP => (this.listen(), this.listeners.add(PP), () => {
+           this.listeners.delete(PP)
+         })
+       }
+       get() {
+         var PP, JP;
+         return null === this.player ? null : null !== (PP = null !== (JP = this.unsaved.get(this.player)) && void 0 !== JP ? JP : this.readAnswers()[this.player]) && void 0 !== PP ? PP : null
+       }
+       getPlayer() {
+         return this.player
+       }
+       async refresh() {
+         this.listen();
+         const PP = this.accountChanges,
+           JP = await GP().catch((PP => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, PP), null)));
+ ... (1 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L300-L302` → after: `L877-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L877-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L877-L881) · [Before (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L300-L302)

```diff
-       static create(bb, Lb, Qb) {
-         const Yb = Promise.race([bb, Lb]);
-         return new lb(Yb, Qb)
+       set(PP) {
+         null !== this.player ? (sP.h.setItem(this.storageKey, {
+           ...this.readAnswers(),
+           [this.player]: PP
+         }) ? this.unsaved.delete(this.player) : this.unsaved.set(this.player, PP), this.notify()) : console.warn(`AI Helper: ${this.storageKey} answered before the player was known`)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L304-L305` → after: `L883-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L883-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L883-L885) · [Before (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L304-L305)

```diff
-       async getResult() {
-         return await this.resultPromise
+       readAnswers() {
+         const PP = sP.h.getItem(this.storageKey);
+         return null !== PP && "object" === typeof PP ? PP : {}
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L309-L333` → after: `L928-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L928-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L928-L937) · [Before (L309-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L309-L333)

```diff
-       static queueQTE(bb, Lb, Qb) {
-         let Yb, Vb;
-         const Hb = new Promise((bb => {
-             Yb = bb
-           })),
-           Sb = new Promise((bb => {
-             Vb = () => {
-               bb("qteTornDown")
-             }
-           })),
-           rb = Promise.race([Hb, Sb]).then((() => {})),
-           fb = new Fb(bb, Lb, Qb, Vb, rb, Yb);
-         return Tb.set(bb, fb), Gb.enqueue(fb), kb || this.processNextQTE(), lb.create(Hb, Sb, Vb)
-       }
-       static async processNextQTE() {
-         if (kb || Gb.sF()) return void(Gb.sF() && kb && (kb = null, ab()));
- ... (9 more removed lines; see GitHub link above)
+       constructor(PP, JP, RP) {
+         let AP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this.storageKey = PP, this.defaultValue = JP, this.parse = RP, this.canChange = AP, this.value = null, this.listeners = new Set, this.get = () => {
+           if (!this.canChange) return this.defaultValue;
+           var PP;
+           null === this.value && (this.value = null !== (PP = this.parse(fP.h.getItem(this.storageKey))) && void 0 !== PP ? PP : this.defaultValue);
+           return this.value
+         }, this.set = PP => {
+           this.value = PP, fP.h.setItem(this.storageKey, PP);
+           for (const JP of this.listeners) JP(PP)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L342-L347` → after: `L940-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L940-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L940-L942) · [Before (L342-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L342-L347)

```diff
-       static getCurrentState() {
-         return kb ? kb.getState() : {
-           type: null,
-           parameters: null,
-           state: null,
-           isActive: !1
+       subscribe(PP) {
+         return this.listeners.add(PP), () => {
+           this.listeners.delete(PP)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L350-L354` → after: `L945-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L945-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L945-L997) · [Before (L350-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L350-L354)

```diff
-       static reset() {
-         kb && (kb.tearDown(), kb = null), Tb.forEach(((bb, Lb) => {
-           this.cancelQTE(Lb)
-         })), Gb.emptyQueue(), Tb.clear(), ab()
-       }
+     }
+ 
+     function GP(PP) {
+       return "boolean" === typeof PP ? PP : null
+     }
+     const lP = new SP("codeEditorLightMode", !1, GP),
+       wP = new SP("codeEditorAiHints", !0, GP),
+       IP = new SP("codeEditorAiKeySafetyCheck", !0, GP, sP.featureFlags.isOwnTopLevelSite);
+ 
+     function gP(PP) {
+       const [JP, RP] = (0, AP.useState)(PP.get);
+       return (0, AP.useEffect)((() => {
+         const JP = PP.subscribe(RP);
+         return RP(PP.get()), JP
+       }), [PP]), [JP, PP.set]
+     }
+ ... (37 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L357` → after: `L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L1000) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L357)

```diff
-   6805: (bb, Lb, Qb) => {
+   40725: (PP, JP, RP) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L360-L361` → after: `L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L1003) · [Before (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L360-L361)

```diff
-       B: () => Kb,
-       E: () => ab,
+       D: () => XP,
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L363-L364` → after: `L1005-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1005-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L1005-L1007) · [Before (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L363-L364)

```diff
-       K: () => rb,
-       N: () => gb,
+       H: () => aP,
+       I: () => rP,
+       b: () => yP,
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L366-L367` → after: `L1009-L28354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1009-L28354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L1009-L28354) · [Before (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L366-L367)

```diff
-       f: () => Nb,
-       g: () => Mb,
+       e: () => zP,
+       i: () => iP,
+       k: () => GP,
+       l: () => IP,
+       o: () => vP,
+       r: () => pP,
+       u: () => ZP,
+       v: () => WP,
+       w: () => YP
+     });
+     var AP = RP(3859),
+       fP = RP(40718);
+     const sP = "bloxd-world-code-directory-sync",
+       SP = "handles",
+       GP = "[INVALID SCHEMATIC PLACEHOLDER]";
+ 
+ ... (27330 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L370` → after: `L28357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28357) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L370)

```diff
-       n: () => xb,
+       l: () => jP,
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L372-L373` → after: `L28359-L28361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28359-L28361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28359-L28361) · [Before (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L372-L373)

```diff
-       s: () => sb,
-       w: () => Jb
+       p: () => pP,
+       q: () => xP,
+       s: () => yP
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L375-L381` → after: `L28363-L28390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28363-L28390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28363-L28390) · [Before (L375-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L375-L381)

```diff
-     var Yb = Qb(6811);
-     const Vb = {
-       lockPointer: () => !1,
-       unlockPointer: () => {},
-       leaveGame: () => {}
-     };
-     let Hb = Vb;
+     const AP = 30,
+       fP = 4;
+     let sP = 0,
+       SP = [],
+       GP = !1,
+       lP = !1,
+       wP = Number.NEGATIVE_INFINITY,
+       IP = [];
+ 
+     function gP() {
+       0 === sP && (GP = !1, lP = !1), sP++;
+       let PP = !1;
+       return () => {
+         PP || (PP = !0, sP--)
+       }
+     }
+ ... (12 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L384` → after: `L28393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28393) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L384)

```diff
-       Hb = null !== bb && void 0 !== bb ? bb : Vb
+       PP && (lP = !0)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L401-L402` → after: `L28401-L28414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28401-L28414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28401-L28414) · [Before (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L401-L402)

```diff
-       return fb.add(bb), () => {
-         fb.delete(bb)
+       GP = PP
+     }
+ 
+     function pP() {
+       return sP > 0
+     }
+ 
+     function xP(PP) {
+       return !(sP + SP.length > 0 && (GP || PP - wP < 1e3 / Math.min(sP > 0 ? AP : 1 / 0, ...SP.map((PP => PP.fps))) - fP)) && (wP = PP, !0)
+     }
+ 
+     function LP(PP) {
+       return IP.push(PP), () => {
+         IP = IP.filter((JP => JP !== PP))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L406` → after: `L28418-L28421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28418-L28421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28418-L28421) · [Before (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L406)

```diff
-     function ab(bb, Lb) {
+     function HP() {
+       if (0 === IP.length) return;
+       const PP = IP;
+       IP = [];
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L408` → after: `L28423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28423) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L408)

```diff
-         Yb(bb)
+         RP()
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L410` → after: `L28425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28425) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L410)

```diff
-         Lb(Qb)
+         console.warn("[bloxd-previews] an after-draw callback threw", JP)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L413` → after: `L28428-L28429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28428-L28429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28428-L28429) · [Before (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L413)

```diff
- 
+   },
+   39837: (PP, JP, RP) => {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L415-L417` → after: `L28431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28431) · [Before (L415-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L415-L417)

```diff
-       return mb.add(bb), () => {
-         mb.delete(bb)
-       }
+       return "fetch" === PP || "timeout" === PP || "integrity" === PP ? "download" : "browser"
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L421-L426` → after: `L28446-L28469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28446-L28469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28446-L28469) · [Before (L421-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L421-L426)

```diff
-       const Qb = Ab < 0 ? 0 : bb - Ab;
-       Ab = bb;
-       for (const Vb of mb) try {
-         Vb(Qb)
-       } catch (Yb) {
-         Lb(Yb)
+       return "download" === PP ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === PP || "noContext" === PP || "graphicsLost" === PP ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${PP}Title`,
+         help: `wasmUnsupported:${PP}Help${JP?"App":""}`,
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+ ... (8 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L430-L432` → after: `L28473-L28476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28473-L28476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28473-L28476) · [Before (L430-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L430-L432)

```diff
-     function sb(bb) {
-       return Fb.add(bb), () => {
-         Fb.delete(bb)
+     function SP(PP, JP) {
+       return {
+         ...sP(PP, JP),
+         help: JP ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${PP}StillHelp`
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L437-L438` → after: `L28481-L28488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28481-L28488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28481-L28488) · [Before (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L437-L438)

```diff
-       return wb.add(bb), () => {
-         wb.delete(bb)
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${PP}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L443-L444` → after: `L28492-L28503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28492-L28503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28492-L28503) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L443-L444)

```diff
-     function Pb(bb) {
-       zb += bb
+     function lP(PP, JP) {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: JP ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: PP.code
+         },
+         discordLink: JP,
+         confirm: "general:reload",
+         cancel: "general:back"
+       }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L448-L449` → after: `L28507-L28515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28507-L28515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28507-L28515) · [Before (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L448-L449)

```diff
-       const bb = zb;
-       return zb = 0, bb
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
+       }
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L452-L454` → after: `L28518-L28528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28518-L28528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28518-L28528) · [Before (L452-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L452-L454)

```diff
-     function Jb(bb) {
-       return Tb.add(bb), () => {
-         Tb.delete(bb)
+     function IP(PP, JP, RP) {
+       return {
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: RP ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: PP.reason
+         },
+         discordLink: null === PP.name,
+         confirm: JP ? "general:reconnect" : PP.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L459-L460` → after: `L28550-L28553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28550-L28553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28550-L28553) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L459-L460)

```diff
-       return kb.add(bb), () => {
-         kb.delete(bb)
+       const JP = {};
+       for (const RP of SP) {
+         const AP = PP[RP];
+         void 0 !== AP && GP(RP, AP) && (JP[RP] = AP)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L464-L465` → after: `L28558-L28559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28558-L28559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28558-L28559) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L464-L465)

```diff
-     function Kb() {
-       Xb = 0, Gb = 0, Ab = -1
+     function wP(PP) {
+       return 0 === Object.keys(PP).length
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L469-L472` → after: `L28563-L28566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28563-L28566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28563-L28566) · [Before (L469-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L469-L472)

```diff
-       if ("paced" === bb) return Gb += Lb, null;
-       if ("drawn" !== bb && "skipped" !== bb) return null;
-       const Qb = Lb + Gb;
-       return Gb = 0, Qb
+       return Object.entries(PP).every((PP => {
+         let [RP, AP] = PP;
+         return JP[RP] === AP
+       }))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L475-L505` → after: `L28569-L28583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28569-L28583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28569-L28583) · [Before (L475-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L475-L505)

```diff
-     function Mb(bb, Lb, Qb, Vb) {
-       const Hb = (0, Yb.j)(Lb),
-         Sb = bb > 0 ? performance.now() : 0;
-       for (let Yb = 0; Yb < bb; Yb++)
-         for (const bb of Tb) try {
-           bb()
-         } catch (rb) {
-           Vb(rb)
-         }
-       if (bb > 0 && Pb(performance.now() - Sb), null !== Qb) {
-         for (const bb of Fb) try {
-           bb(Qb)
-         } catch (rb) {
-           Vb(rb)
-         }
-         Xb += Qb
- ... (15 more removed lines; see GitHub link above)
+     function gP(PP, JP) {
+       return IP(PP, JP) && IP(JP, PP)
+     }
+ 
+     function jP(PP, JP, RP) {
+       return PP.some(((PP, AP) => AP !== RP && !wP(PP) && gP(PP, JP)))
+     }
+   },
+   40778: (PP, JP, RP) => {
+     function AP(PP, JP) {
+       return null === PP || null === JP ? PP === JP : PP[0] === JP[0] && PP[1] === JP[1] && PP[2] === JP[2]
+     }
+ 
+     function fP(PP) {
+       return [PP[0] + .5, PP[1] + .5, PP[2] + .5]
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L508` → after: `L28590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28590) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L508)

```diff
-   6824: (bb, Lb, Qb) => {
+   8554: (PP, JP, RP) => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L512` → after: `L28596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28596) · [Before (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L512)

```diff
-       k: () => rb
+       j: () => GP
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L514-L515` → after: `L28598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28598) · [Before (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L514-L515)

```diff
-     var Yb = Qb(3789),
-       Vb = Qb(6830);
+     const AP = "cf-";
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L518-L522` → after: `L28601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28601) · [Before (L518-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L518-L522)

```diff
-       let {
-         action: Lb,
-         flags: Qb
-       } = bb;
-       return "mid-fire" === Lb && 0 !== (Qb & Yb.b.AltLeftClick)
+       return `${AP}${PP}`
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L527-L529` → after: `L28605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28605) · [Before (L527-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L527-L529)

```diff
-       return Sb.add(bb), () => {
-         Sb.delete(bb)
-       }
+       return PP.slice(AP.length)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L533-L542` → after: `L28609-L28613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28609-L28613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28609-L28613) · [Before (L533-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L533-L542)

```diff
-       const Lb = Vb.d[255 & bb];
-       if (void 0 === Lb) return;
-       const Qb = bb >>> 8 & 255,
-         Hb = {
-           action: Lb,
-           down: 0 !== (Qb & Yb.b.Down),
-           flags: Qb,
-           press: bb >>> 16
-         };
-       for (const Yb of Sb) Yb(Hb)
+       return PP.startsWith(fP("game-server-"))
+     }
+ 
+     function GP(PP) {
+       return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(PP)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L545` → after: `L28617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28617) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L545)

```diff
-   6830: (bb, Lb, Qb) => {
+   40188: (PP, JP, RP) => {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L547-L551` → after: `L28619-L28631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28619-L28631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28619-L28631) · [Before (L547-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L547-L551)

```diff
-       d: () => Vb,
-       h: () => Hb,
-       i: () => Sb,
-       k: () => Yb,
-       n: () => rb
+       b: () => fP
+     });
+     var AP = RP(143);
+ 
+     function fP(PP) {
+       var JP, RP;
+       return null !== (JP = null === (RP = (0, AP.n)(PP)) || void 0 === RP ? void 0 : RP.defaultListedVariation) && void 0 !== JP ? JP : PP
+     }
+   },
+   40704: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => lP,
+       e: () => GP
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L554-L825` → after: `L28634-L28733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28634-L28733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28634-L28733) · [Before (L554-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L554-L825)

```diff
-         Mouse1: 1,
-         Mouse2: 2,
-         Mouse3: 3,
-         "Alt+Left Click": 4,
-         F2: 5,
-         F4: 6,
-         F5: 7,
-         F8: 8,
-         F9: 9,
-         Digit0: 10,
-         Digit1: 11,
-         Digit2: 12,
-         Digit3: 13,
-         Digit4: 14,
-         Digit5: 15,
-         Digit6: 16,
- ... (256 more removed lines; see GitHub link above)
+         files: {
+           "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
+           "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
+         },
+         dependencies: [],
+         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
+         types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
+       },
+       fP = {
+         files: {
+           "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\ … [truncated]
+         },
+         dependencies: ["helpers"],
+         bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in … [truncated]
+         types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every  … [truncated]
+       },
+ ... (84 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L829` → after: `L28737-L28743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28737-L28743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28737-L28743) · [Before (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L829)

```diff
-       i: () => mb
+       g: () => SP,
+       i: () => sP,
+       j: () => wP,
+       n: () => IP,
+       q: () => yP,
+       s: () => vP,
+       u: () => jP
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L831-L833` → after: `L28745-L28746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28745-L28746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28745-L28746) · [Before (L831-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L831-L833)

```diff
-     var Yb = Qb(3789),
-       Vb = Qb(3796);
-     const Hb = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
+     var AP = RP(795);
+     const fP = ["quickjs", "ses"];
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L836` → after: `L28749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28749) · [Before (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L836)

```diff
-       return bb instanceof HTMLElement && (!!(bb.isContentEditable || bb instanceof HTMLTextAreaElement || bb instanceof HTMLSelectElement) || bb instanceof HTMLInputElement && !Hb.has(bb.type))
+       return fP.includes(PP)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L840-L843` → after: `L28753-L28841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28753-L28841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28753-L28841) · [Before (L840-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L840-L843)

```diff
-       let Lb = null;
-       const Qb = Qb => {
-           const Vb = Sb(Qb);
-           Vb !== Lb && (Lb = Vb, bb(Yb.f.UiCapture, Yb.t.Keyboard, 0, 0, Vb ? Yb.t.Keyboard : 0))
+       return PP === AP.f || PP === AP.i
+     }
+ 
+     function GP(PP, JP) {
+       return PP === AP.f && JP === AP.i || PP === AP.i && JP === AP.f
+     }
+ 
+     function lP(PP) {
+       const JP = AP.i in PP,
+         RP = AP.f in PP;
+       return JP && RP ? null : JP ? AP.i : RP ? AP.f : null
+     }
+ 
+     function wP(PP, JP, RP) {
+       const AP = `${JP}/`;
+       return PP.filter((PP => PP.startsWith(AP))).map((PP => [PP, `${RP}/${PP.slice(AP.length)}`]))
+ ... (73 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L845-L846` → after: `L28843-L28858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28843-L28858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28843-L28858) · [Before (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L845-L846)

```diff
-         Vb = bb => {
-           Qb(bb.target)
+         regular: {
+           waveform: "triangle",
+           pitchHz: 195,
+           glideSemitones: -.6,
+           durationMs: 70,
+           attackMs: 2,
+           releaseMs: 12,
+           lowpassHz: null,
+           volume: 1,
+           intonation: {
+             variationSemitones: 1.5,
+             declineSemitones: 2,
+             questionRiseSemitones: 4,
+             exclaimLiftSemitones: 2
+           },
+           syllableMs: 52
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L848-L849` → after: `L28860-L28875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28860-L28875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28860-L28875) · [Before (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L848-L849)

```diff
-         Hb = bb => {
-           Qb(bb.relatedTarget)
+         dark: {
+           waveform: "sawtooth",
+           pitchHz: 80,
+           glideSemitones: -.6,
+           durationMs: 85,
+           attackMs: 6,
+           releaseMs: 16,
+           lowpassHz: 420,
+           volume: 1.05,
+           intonation: {
+             variationSemitones: 1,
+             declineSemitones: 3.5,
+             questionRiseSemitones: 2.5,
+             exclaimLiftSemitones: 1
+           },
+           syllableMs: 64
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L851-L852` → after: `L28877-L28892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28877-L28892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28877-L28892) · [Before (L851-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L851-L852)

```diff
-         rb = () => {
-           Qb(document.activeElement)
+         "high-pitched": {
+           waveform: "triangle",
+           pitchHz: 300,
+           glideSemitones: -.8,
+           durationMs: 55,
+           attackMs: 2,
+           releaseMs: 10,
+           lowpassHz: null,
+           volume: .8,
+           intonation: {
+             variationSemitones: 2.2,
+             declineSemitones: 2,
+             questionRiseSemitones: 5,
+             exclaimLiftSemitones: 3
+           },
+           syllableMs: 44
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L854-L860` → after: `L28894-L28965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28894-L28965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28894-L28965) · [Before (L854-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L854-L860)

```diff
-         fb = {
-           capture: !0,
-           passive: !0
-         };
-       return document.addEventListener("focusin", Vb, fb), document.addEventListener("focusout", Hb, fb), document.addEventListener("keydown", rb, fb), Qb(document.activeElement), () => {
-         document.removeEventListener("focusin", Vb, fb), document.removeEventListener("focusout", Hb, fb), document.removeEventListener("keydown", rb, fb)
-       }
+         gruff: {
+           waveform: "sawtooth",
+           pitchHz: 105,
+           glideSemitones: -.8,
+           durationMs: 75,
+           attackMs: 4,
+           releaseMs: 14,
+           lowpassHz: 900,
+           volume: .85,
+           intonation: {
+             variationSemitones: 1.2,
+             declineSemitones: 3,
+             questionRiseSemitones: 3,
+             exclaimLiftSemitones: 2
+           },
+           syllableMs: 58
+ ... (56 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L864-L870` → after: `L28968-L28994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R28968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L28968-L28994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/115.js#L28968-L28994) · [Before (L864-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/115.js#L864-L870)

```diff
-     function mb(bb, Lb) {
-       var Qb;
-       let Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
-       fb.set(Yb, (null !== (Qb = fb.get(Yb)) && void 0 !== Qb ? Qb : 0) & ~bb | Lb & bb);
-       let Hb = 0;
-       for (const Vb of fb.values()) Hb |= Vb;
-       return (0, Vb.x)(bb, Hb & bb)
+     function GP(PP, JP, RP) {
+       return Math.min(RP, Math.max(JP, PP))
+     }
+ 
+     function lP(PP) {
+       const JP = GP(PP.durationMs, 10, 500),
+         RP = GP(PP.attackMs, 0, JP),
+         {
+           intonation: fP
+         } = PP;
+       return {
+         waveform: AP.includes(PP.waveform) ? PP.waveform : "sine",
+         pitchHz: GP(PP.pitchHz, 20, 4e3),
+         glideSemitones: GP(PP.glideSemitones, -24, 24),
+         durationMs: JP,
+         attackMs: RP,
+ ... (11 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/116.js` (c6caxy.bad429cd → i61msn.7a9e44af)

- **File**: `bundles/preprod.bloxd.io/chunks/js/116.js` (78 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L3)

```diff
- export const ids = [11, 15, 16, 18, 19, 21, 23, 25, 26, 29, 32, 116];
+ export const ids = [116];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L5-L288` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L4) · [Before (L5-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L5-L288)

```diff
-   42939: (bb, Lb, Qb) => {
-     var Yb = {
-       "./bedwars/bedwarsClient": 42947,
-       "./bridgeBattle/bridgeBattleClient": 43055,
-       "./buildAFactory2/buildAFactory2Client": 42076,
-       "./carDash/carDashClient": 43059,
-       "./classic/classicClient": 43068,
-       "./classic/smp2/smp2Client": 43070,
-       "./clutch/clutchClient": 43091,
-       "./containmentBreach/containmentBreachClient": 43096,
-       "./cooking/cookingClient": 43228,
-       "./defusal/defusalClient": 43233,
-       "./frontline/frontlineClient": 43236,
-       "./goalRush/goalRushClient": 43251,
-       "./greenville/greenvilleClient": 43254,
-       "./hideseek/hideseekClient": 43305,
- ... (268 more removed lines; see GitHub link above)
+   6825: (PP, JP, RP) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L292-L807` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L7) · [Before (L292-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L292-L807)

```diff
-       f: () => Vb
-     });
-     const Yb = 6e3;
- 
-     function Vb(bb, Lb) {
-       return [Math.floor(bb[0] / Lb) * Lb, Math.floor(bb[1] / Lb) * Lb, Math.floor(bb[2] / Lb) * Lb]
-     }
- 
-     function Hb(bb) {
-       const Lb = (null !== bb && void 0 !== bb ? bb : "").match(/-?\d+(?:\.\d+)?/g);
-       return Lb && Lb.length >= 3 ? [Number(Lb[0]), Number(Lb[1]), Number(Lb[2])] : null
-     }
- 
-     function Sb(bb, Lb) {
-       return bb === Lb ? String(bb) : `${bb}-${Lb}`
-     }
- ... (500 more removed lines; see GitHub link above)
+       h: () => xP
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L809` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L9) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L809)

```diff
-     var Yb = Qb(6887),
+     var AP = RP(1627),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L811-L962` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L11-L16) · [Before (L811-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L811-L962)

```diff
-     const Hb = .25,
-       Sb = .85,
-       rb = .02,
-       fb = .01;
- 
-     function mb(bb, Lb, Qb, Yb, Vb, Hb, rb) {
-       const {
-         waveform: fb,
-         pitchHz: mb,
-         attackMs: Ab,
-         releaseMs: Fb,
-         lowpassHz: wb
-       } = Qb, Xb = Vb + Yb.durationMs / 1e3, Gb = mb * 2 ** (Yb.semitones / 12), Tb = bb.createOscillator();
-       Tb.type = fb, Tb.frequency.setValueAtTime(Gb, Vb), Tb.frequency.exponentialRampToValueAtTime(Gb * 2 ** (Yb.glideSemitones / 12), Xb);
-       const kb = Vb + Math.min(Ab, Yb.durationMs) / 1e3,
-         ib = bb.createGain();
- ... (136 more removed lines; see GitHub link above)
+     var sP = RP(457);
+     var SP = RP(766);
+     var GP = RP(3827),
+       lP = RP(6833),
+       wP = RP(6859),
+       IP = RP(6872);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L964-L1337` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L18-L19) · [Before (L964-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L964-L1337)

```diff
-       constructor() {
-         this.shown = null, this.needed = null, this.neededSince = 0
-       }
-       update(bb) {
-         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-         const Qb = this.shown;
-         return bb !== this.needed && (this.needed = bb, this.neededSince = Lb, null === bb && (this.shown = null)), this.shown !== this.needed && Lb - this.neededSince > 200 && (this.shown = this.needed), this.shown !== Qb
-       }
-     }
- 
-     function kb(bb) {
-       return [{
-         translationKey: `touchKeys:${bb}`
-       }]
-     }
-     const ib = {
- ... (358 more removed lines; see GitHub link above)
+       constructor(PP, JP, RP, AP, fP, sP) {
+         this.id = PP, this.type = JP, this.parameters = RP, this.tearDownNotification = AP, this.onDonePromise = fP, this.resolveRequest = sP
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L1340-L1370` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L22) · [Before (L1340-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L1340-L1370)

```diff
- 
-     function FL(bb) {
-       return bb.flatMap((bb => {
-         var Lb;
-         return "string" === typeof bb ? [bb] : [bb.nodeName, ...FL(null !== (Lb = bb.children) && void 0 !== Lb ? Lb : [])]
-       }))
-     }
- 
-     function wL(bb, Lb, Qb) {
-       Lb.name = `${Qb}SkeletalVehicleMat`;
-       const Yb = (0, Jb.cb)(Lb);
-       (0, Jb.K)(Yb), (0, VL.c)(Lb, (() => {
-         (0, YL.d)(Yb, bb), (0, cb.c)(Yb, !0)
-       })), (0, VL.g)(Lb)
-     }
-     const XL = {
- ... (15 more removed lines; see GitHub link above)
+     const jP = new Set(["primary-fire", "alt-fire", "TouchDig", "TouchInteract", "TouchBoost"]);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L1372-L2428` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L24-L25) · [Before (L1372-L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L1372-L2428)

```diff
-       constructor() {
-         this.bloxd = void 0, this.gw = void 0
-       }
-       static sourcesFor(bb) {
-         const Lb = TL.sourcesByScene.get(bb);
-         if (Lb) return Lb;
-         const Qb = {
-           boxes: new Map,
-           particleEmitter: null
-         };
-         return TL.sourcesByScene.set(bb, Qb), (0, Db.f)(bb, (() => {
-           for (const bb of [...Qb.boxes.values(), Qb.particleEmitter]) null === bb || void 0 === bb || bb._rebuild()
-         })), Qb
-       }
-       init(bb) {
-         this.bloxd = bb, this.gw = bb.gw;
- ... (1041 more removed lines; see GitHub link above)
+       constructor(PP, JP, RP, AP, fP, sP) {
+         this.id = PP, this.type = JP, this.parameters = RP, this.resolveRequest = AP, this.onDonePromise = fP, this.tearDownNotification = sP, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.i … [truncated]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L2430-L27434` → after: `L27-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L27-L30) · [Before (L2430-L27434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L2430-L27434)

```diff
-         for (let bb = 0; bb < 6; bb++)
-           if (!Object.is(Yb[bb], Lb[6 * Qb + bb])) return !1
-       }
-       return !0
-     }
- 
-     function DQ(bb, Lb) {
-       Lb.length = 0;
-       for (const Qb of bb)
-         for (let bb = 0; bb < 6; bb++) Lb.push(Qb[bb])
-     }
- 
-     function UQ(bb) {
-       return bb === (0 | bb)
-     }
-     const ZQ = new Uint8Array(0);
- ... (24989 more removed lines; see GitHub link above)
+         if (!SP) throw console.error(`No QTE implementation registered for type: ${JP}`), new Error(`No QTE implementation registered for type: ${JP}`);
+         this.implementation = new SP(RP, (PP => {
+           this.isCompleted = !0, this.resolveRequest(PP)
+         }), this.tearDownNotification), this.setupInputHandlers()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L27436-L27438` → after: `L32-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L32-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L32-L46) · [Before (L27436-L27438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L27436-L27438)

```diff
-       async encode() {
-         const bb = this.recording();
-         return null === bb ? null : (0, WQ.f)(bb)
+       setupInputHandlers() {
+         this.mouseSub = fP.m.subscribe("QTEMouseState", (PP => {
+           let {
+             isDown: JP
+           } = PP;
+           this.isCompleted || this.implementation.handleMouseInput(JP)
+         })), this.stopInputActions = (0, wP.g)((PP => {
+           this.isCompleted || !jP.has(PP.action) && !(0, wP.f)(PP) || this.implementation.handleMouseInput(PP.down)
+         })), this.tickSub = fP.m.subscribe("noaTick", (PP => {
+           if (this.isCompleted) return;
+           const JP = PP / 1e3;
+           this.implementation.handleTick(JP)
+         })), this.stopShellTicks = (0, lP.u)((() => {
+           this.isCompleted || this.implementation.handleTick(GP.n / 1e3)
+         }))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L27440` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L48) · [Before (L27440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L27440)

```diff
-       fileHandle() {
+       cleanup() {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L27442-L27447` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L50) · [Before (L27442-L27447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L27442-L27447)

```diff
-         return null !== (bb = null === (Lb = this.replayer()) || void 0 === Lb ? void 0 : Lb.getFileHandle()) && void 0 !== bb ? bb : null
-       }
-       markSaved(bb) {
-         var Lb;
-         let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         null === (Lb = this.replayer()) || void 0 === Lb || Lb.markSaved(bb, Qb)
+         this.mouseSub && (fP.m.unsubscribe(this.mouseSub), this.mouseSub = null), null === (PP = this.stopInputActions) || void 0 === PP || PP.call(this), this.stopInputActions = null, null === (JP = this.stopShellTicks) || void 0 === JP || JP.call(this), this.stopShellTicks = nu … [truncated]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L27449-L27451` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L52-L53) · [Before (L27449-L27451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L27449-L27451)

```diff
-       recording() {
-         var bb, Lb;
-         return null !== (bb = null === (Lb = this.replayer()) || void 0 === Lb ? void 0 : Lb.getRecording()) && void 0 !== bb ? bb : null
+       async waitUntilDone() {
+         await this.onDonePromise
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L27453-L27455` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L55-L56) · [Before (L27453-L27455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L27453-L27455)

```diff
-       replayer() {
-         var bb;
-         return null === (bb = (0, Jb.e)().client) || void 0 === bb ? void 0 : bb.gameReplayer
+       getState() {
+         return this.implementation.getState()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L27457-L27488` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L58-L59) · [Before (L27457-L27488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L27457-L27488)

```diff
-     }
-     var ZQ = Qb(2436),
-       nQ = Qb(10920);
-     var vQ = Qb(42765),
-       RQ = Qb(39945);
-     const dQ = ["replayViewer|uiRefresh", "replayViewer|replayLoaded"];
- 
-     function bY() {
-       var bb, Lb;
-       return null === (bb = (0, Jb.e)()) || void 0 === bb || null === (Lb = bb.client) || void 0 === Lb ? void 0 : Lb.gameReplayer
-     }
- 
-     function LY() {
-       var bb, Lb;
-       return null === (bb = (0, Jb.e)()) || void 0 === bb || null === (Lb = bb.client) || void 0 === Lb ? void 0 : Lb.gameRecorder
-     }
- ... (16 more removed lines; see GitHub link above)
+       tearDown() {
+         this.isCompleted = !0, this.cleanup(), this.implementation.tearDown()
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L27492-L27583` → after: `L66-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L66-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L66-L71) · [Before (L27492-L27583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L27492-L27583)

```diff
-       states: {
-         ...bQ,
-         ...AQ,
-         ...Rb,
-         ...lQ,
-         ...BQ,
-         ...pL,
-         ...{
-           replay: function() {
-             let bb = null;
-             const Lb = () => {
-               var Lb;
-               const Qb = bY(),
-                 Yb = null !== (Lb = null === Qb || void 0 === Qb ? void 0 : Qb.getRecording()) && void 0 !== Lb ? Lb : null;
-               return Qb && null !== Yb ? (bb = (0, Wb.r)(bb, {
-                 id: VY(Yb),
- ... (76 more removed lines; see GitHub link above)
+       progressBar: class {
+         constructor(PP, JP, RP) {
+           var AP, fP, sP, SP;
+           this.resolveRequest = JP, this.tearDownNotification = RP, this.progress = 0, this.af = void 0, this.Yf = void 0, this.Wf = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
+           const GP = PP;
+           this.af = null !== (AP = GP.af) && void 0 !== AP ? AP : .075, this.Yf = null !== (fP = GP.Yf) && void 0 !== fP ? fP : 1, this.progress = null !== (sP = GP.hf) && void 0 !== sP ? sP : 30, this.Wf = null !== (SP = GP.Wf) && void 0 !== SP && SP, this.parameters = GP
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L27585-L27593` → after: `L73-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L73-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L73-L97) · [Before (L27585-L27593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L27585-L27593)

```diff
-       },
-       events: {
-         ...QQ,
-         ...FQ,
-         ...NQ,
-         ...ML,
-         ...{
-           replayUiActionRequested: (0, Wb.c)("replayViewer|uiActionRequested"),
-           replayViewerRequested: (0, Wb.c)("replayViewer|requested")
+         handleMouseInput(PP) {
+           PP && !this.isCompleted && (this.clickCount++, this.progress += this.Yf, this.progress >= 100 && this.complete(!0))
+         }
+         handleTick() {
+           if (!this.isCompleted)
+             if (this.progress -= this.af, this.Wf && this.progress <= 0) this.complete(!1);
+             else if (this.progress <= 0) this.progress = 0;
+           else if (this.progress >= 100) return void this.complete(!0)
+         }
+         complete(PP) {
+           this.isCompleted = !0, this.resolveRequest(PP)
+         }
+         getState() {
+           return {
+             type: this.type,
+             parameters: this.parameters,
+ ... (9 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L27596-L27721` → after: `L100-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L100-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L100-L126) · [Before (L27596-L27721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L27596-L27721)

```diff
-       commands: {
-         ...VQ,
-         ...wQ,
-         ...bL,
-         ...zQ,
-         ...HQ,
-         ...gQ,
-         ...KQ,
-         ...qb,
-         ...XQ,
-         ...tQ,
-         ...JL,
-         ...{
-           replayAction(bb) {
-             var Lb;
-             null === (Lb = bY()) || void 0 === Lb || Lb.handleAction(bb)
- ... (110 more removed lines; see GitHub link above)
+       timedClick: class {
+         constructor(PP, JP, RP) {
+           var AP;
+           this.resolveRequest = JP, this.tearDownNotification = RP, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = PP, this.timeWindowMs = null !== (AP = this.parameters.rf) && void … [truncated]
+         }
+         handleMouseInput(PP) {
+           if (!PP || this.isCompleted) return;
+           Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
+         }
+         handleTick() {
+           if (this.isCompleted) return;
+           Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
+         }
+         complete(PP) {
+           this.isCompleted = !0, this.resolveRequest(PP)
+         }
+ ... (11 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L27723-L27725` → after: `L128-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L128-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L128-L131) · [Before (L27723-L27725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L27723-L27725)

```diff
-         },
-         ...oL,
-         ...Ib
+         }
+         tearDown() {
+           this.tearDownNotification()
+         }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L27727-L27729` → after: `L133-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L133-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L133-L194) · [Before (L27727-L27729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L27727-L27729)

```diff
-       queries: {
-         ...db,
-         ...uQ
+       gravityBar: class {
+         constructor(PP, JP, RP) {
+           var AP;
+           this.resolveRequest = JP, this.tearDownNotification = RP, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirect … [truncated]
+           const fP = PP;
+           this.parameters = {
+             ...fP,
+             kf: sP.b.clamp(fP.kf, .05, 1)
+           }, this.progress = null !== (AP = fP.hf) && void 0 !== AP ? AP : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
+         }
+         handleMouseInput(PP) {
+           this.isMouseDown = PP
+         }
+         handleTick(PP) {
+           this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(PP))
+         }
+ ... (46 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L27731-L27808` → after: `L196-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L196-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L196-L211) · [Before (L27731-L27808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L27731-L27808)

```diff
-       lookups: {
-         ...hQ,
-         ...{
-           replayCamera() {
-             var bb;
-             if (null === (bb = bY()) || void 0 === bb || !bb.getRecording()) return null;
-             const {
-               camera: Lb
-             } = (0, Jb.i)(), Qb = Lb.KJ(), Yb = Lb.HQb();
-             return {
-               position: [Qb[0], Qb[1], Qb[2]],
-               direction: [Yb[0], Yb[1], Yb[2]]
-             }
-           },
-           leaveGameReloadsPage: () => (0, Jb.e)().client.leaveGameReloadsPage()
-         },
- ... (62 more removed lines; see GitHub link above)
+       precisionBar: class {
+         constructor(PP, JP, RP) {
+           var AP, fP, SP, GP, lP;
+           this.resolveRequest = JP, this.tearDownNotification = RP, this.startTime = void 0, this.speed = void 0, this.Cf = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
+           const wP = PP;
+           this.parameters = {
+             ...wP,
+             speed: null !== (AP = wP.speed) && void 0 !== AP ? AP : .5,
+             Cf: sP.b.clamp(wP.Cf, .05, 1),
+             label: null !== (fP = wP.label) && void 0 !== fP ? fP : [{
+               str: "Click when the marker is within the green zone."
+             }],
+             icon: null !== (SP = wP.icon) && void 0 !== SP ? SP : null,
+             scale: null !== (GP = wP.scale) && void 0 !== GP ? GP : 1,
+             rotation: null !== (lP = wP.rotation) && void 0 !== lP ? lP : 0
+           }, this.speed = this.parameters.speed, this.Cf = this.parameters.Cf, this.startTime = Date.now()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L27810-L27859` → after: `L213-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L213-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L213-L218) · [Before (L27810-L27859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L27810-L27859)

```diff
-       }
-       move(bb, Lb, Qb) {
-         const Yb = this.interactTouches.get(bb);
-         Yb && Math.hypot(Lb - Yb.startX, Qb - Yb.startY) > 10 && (Yb.dragged = !0)
-       }
-       lift(bb, Lb, Qb, Yb) {
-         const Vb = this.interactTouches.get(bb);
-         return Vb ? (this.move(bb, Lb, Qb), this.interactTouches.delete(bb), (0, iY.i)(!1), Vb.qte || Vb.dragged || this.interact(), !0) : this.release(bb, Yb)
-       }
-       release(bb, Lb) {
-         if (this.interactTouches.delete(bb) || this.boostTouches.delete(bb)) return (0, iY.i)(!1), !0;
-         const Qb = this.touchCodes.get(bb);
-         if (void 0 === Qb) return !1;
-         this.touchCodes.delete(bb);
-         for (const Yb of this.touchCodes.values())
-           if (Yb === Qb) return !0;
- ... (34 more removed lines; see GitHub link above)
+         handleMouseInput(PP) {
+           if (PP) {
+             this.updateMarkerPosition();
+             const PP = Math.abs(this.markerPosition - .5) <= this.Cf / 2;
+             this.complete(PP)
+           }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L27861-L28108` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L220-L221) · [Before (L27861-L28108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L27861-L28108)

```diff
-       }
-       interact() {
-         var bb;
-         void 0 !== XL(wL((0, Jb.i)())) && (this.aimAtCentre(), null === (bb = NY()) || void 0 === bb || bb._performAltAction(), zY())
-       }
-     }
-     var gY = Qb(40035);
-     var JY = Qb(11061);
-     let eY = null,
-       KY = !1,
-       pY = !1,
-       MY = null,
-       oY = !1,
-       jY = !1,
-       IY = !1;
- 
- ... (232 more removed lines; see GitHub link above)
+         handleTick() {
+           this.isCompleted || this.updateMarkerPosition()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L28110-L28161` → after: `L223-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L223-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L223-L241) · [Before (L28110-L28161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L28110-L28161)

```diff
-       }((() => pY));
-       pY && (0, Jb.i)().jVb(!0);
-       const Yb = aL.b.subscribe("canCrouch", (bb => {
-           !1 === bb && tY(!1, !1)
-         })),
-         Vb = (0, cb.j)(JY.d, (() => {
-           (0, wY.updateTouchMoveSpeed)((0, Jb.i)())
-         }));
-       MY = () => {
-         Qb(), Yb(), Vb(), hY(0, 0);
-         const bb = (0, Jb.i)();
-         Lb.touchJump = !1, bb.OE.zHb(bb.i_).jumping = !1, tY(!1, !1), qY(!1), Lb.isTouchscreen = !1
-       }
-     }
-     var yY, WY;
-     const DY = [1, "b", 0, 7, 3, 32, "g", 5, 6, 127, 8, 255, "length", "undefined", void 0, 118, "d", 78, "a", 63, "fromCodePoint", 12, "push", 117, 2, 199, "c", 9, 91, 65, 153, 8191, 88, 13, 14, 48, 198, 227, 102, "f", 217, 128, "n", !0, 177, "i", 174, 10, 185, 116, 4, !1, 121,  … [truncated]
- ... (36 more removed lines; see GitHub link above)
+         updateMarkerPosition() {
+           const PP = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
+           this.markerPosition = PP <= .5 ? 2 * PP : 2 - 2 * PP
+         }
+         complete(PP) {
+           this.isCompleted = !0, this.resolveRequest(PP)
+         }
+         getState() {
+           return this.updateMarkerPosition(), {
+             type: this.type,
+             parameters: this.parameters,
+             state: {
+               markerPosition: this.markerPosition
+             },
+             isActive: !0
+           }
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L28163-L28175` → after: `L243-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L243-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L243-L246) · [Before (L28163-L28175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L28163-L28175)

```diff
-     }()), (() => {
-       if (DY[43]) {
-         function bb(...bb) {
-           for (nY(bb[DY[12]] = DY[0], bb[DY[18]] = ':yw~!;,5[=?]>smAErRPS1(z/97@LaQfK.dqh{pVU"J&_eb`3%4Dg20)iNBltxjCZF*v6$}8+#XncMYWHk^u|IGo<TO', bb[DY[24]] = "" + (bb[DY[2]] || ""), bb[DY[26]] = bb[DY[24]].length, bb[DY[35]] = [], bb[DY[29]] = DY[2], bb[-DY[30]] = DY[2], bb[DY[3 … [truncated]
-             if (bb[DY[27]] = bb[DY[18]].indexOf(bb[DY[24]][bb[DY[25]]]), bb[DY[27]] !== -DY[0])
-               if (bb[DY[3]] < DY[2]) bb[DY[3]] = bb[DY[27]];
-               else {
-                 nY(bb[DY[3]] += bb[DY[27]] * DY[28], bb[DY[29]] |= bb[DY[3]] << bb[-DY[30]], bb[-DY[30]] += (bb[DY[3]] & DY[31]) > DY[32] ? DY[33] : DY[34]);
-                 do {
-                   nY(bb[DY[35]].push(bb[DY[29]] & DY[11]), bb[DY[29]] >>= DY[10], bb[-DY[30]] -= DY[10])
-                 } while (bb[-DY[30]] > DY[3]);
-                 bb[DY[3]] = -DY[0]
-               } return bb[DY[3]] > -DY[0] && bb[DY[35]].push((bb[DY[29]] | bb[DY[3]] << bb[-DY[30]]) & DY[11]), UY(bb[DY[35]])
+       },
+       rhythmClick: class {
+         constructor(PP, JP, RP) {
+           this.resolveRequest = JP, this.tearDownNotification = RP, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = PP, this.shrinkStartT … [truncated]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L28177-L28179` → after: `L248-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L248-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L248-L254) · [Before (L28177-L28179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L28177-L28179)

```diff
- 
-         function Lb(...Lb) {
-           return Lb[DY[12]] = DY[0], typeof yY[Lb[DY[2]]] === DY[13] ? yY[Lb[DY[2]]] = bb(WY[Lb[DY[2]]]) : yY[Lb[DY[2]]]
+         handleMouseInput(PP) {
+           if (!PP || this.isCompleted) return;
+           const JP = this.getOuterCircleProgress();
+           if (JP <= this.parameters.bf && JP >= -this.parameters.bf) {
+             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.Uf) return void this.complete(!0)
+           } else this.handleMiss();
+           this.shrinkStartTime = Date.now()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L28181-L28253` → after: `L256-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L256-L257) · [Before (L28181-L28253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L28181-L28253)

```diff
-         let Qb = DY[51];
-         nY(setInterval((() => {
-           if (!Qb && (0, Jb[DY[45]])()) {
-             function bb(...bb) {
-               for (nY(bb[DY[12]] = DY[0], bb[DY[0]] = 'mXecPufCAhLKMIrvaN}lTj|JnZ`w#idx"Uky:@*+oG186tsgB$[H.S/RQ0FD3%=YpbO>^EV;qW<)5z4,!9{27&?(_]~', bb[-DY[36]] = "" + (bb[DY[2]] || ""), bb[DY[26]] = bb[-DY[36]].length, bb[DY[40]] = [], bb[-DY[38]] = DY[2], bb[DY[39]] = DY[2], bb … [truncated]
-                 if (bb[DY[37]] = bb[DY[0]].indexOf(bb[-DY[36]][bb[DY[10]]]), bb[DY[37]] !== -DY[0])
-                   if (bb[DY[6]] < DY[2]) bb[DY[6]] = bb[DY[37]];
-                   else {
-                     nY(bb[DY[6]] += bb[DY[37]] * DY[28], bb[-DY[38]] |= bb[DY[6]] << bb[DY[39]], bb[DY[39]] += (bb[DY[6]] & DY[31]) > DY[32] ? DY[33] : DY[34]);
-                     do {
-                       nY(bb[DY[40]].push(bb[-DY[38]] & DY[11]), bb[-DY[38]] >>= DY[10], bb[DY[39]] -= DY[10])
-                     } while (bb[DY[39]] > DY[3]);
-                     bb[DY[6]] = -DY[0]
-                   } return bb[DY[6]] > -DY[0] && bb[DY[40]].push((bb[-DY[38]] | bb[DY[6]] << bb[DY[39]]) & DY[11]), UY(bb[DY[40]])
-             }
- 
- ... (57 more removed lines; see GitHub link above)
+         handleMiss() {
+           this.misses++, this.lastClickResult = !1, !(0, SP.J)(this.parameters.Vf) && this.misses > this.parameters.Vf ? this.complete(!1) : this.shrinkStartTime = Date.now()
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L28255-L28257` → after: `L259-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L259-L261) · [Before (L28255-L28257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L28255-L28257)

```diff
- 
-         function Lb(...Lb) {
-           return Lb[DY[12]] = DY[0], typeof yY[Lb[DY[2]]] === DY[13] ? yY[Lb[DY[2]]] = bb(WY[Lb[DY[2]]]) : yY[Lb[DY[2]]]
+         handleTick() {
+           if (this.isCompleted) return;
+           this.getOuterCircleProgress() < -this.parameters.bf && this.handleMiss()
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L28259-L28266` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L263-L264) · [Before (L28259-L28266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L28259-L28266)

```diff
- 
-         function Qb() {
-           console.log((function(bb) {
-             var Lb, Qb, Yb, Vb, Hb = bb.length;
-             for (nY(Lb = [], Qb = DY[2]), Yb = DY[2]; Yb < Hb; Yb++) Lb.push(Yb !== DY[2] && bb[Yb] > bb[Yb - DY[0]] ? Lb[Yb - DY[0]] + DY[0] : DY[0]);
-             for (Vb = Hb - DY[0]; Vb >= DY[2]; Vb--) Vb !== Hb - DY[0] && bb[Vb] > bb[Vb + DY[0]] && (Lb[Vb] = Math.max(Lb[Vb], Lb[Vb + DY[0]] + DY[0])), Qb += Lb[Vb];
-             return Qb
-           }))
+         getOuterCircleProgress() {
+           return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.tf
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L28268-L28365` → after: `L266-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L266-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L266-L269) · [Before (L28268-L28365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L28268-L28365)

```diff
-         Lb(145) + "6" in ZY && Qb();
-         let Yb = DY[51];
-         nY(setInterval((() => {
-           if (!Yb && (0, Jb[DY[45]])()) {
-             function bb(...bb) {
-               for (nY(bb[DY[12]] = DY[0], bb[DY[18]] = 'A;BI(S*T`W13H=[Z.C:+X$f!@8GRosj{unaDwyieVJ}dt<]5E/h#7k6&2>vb_YzOL,4P0^m%g9c~prF|?")xlKNMUqQ', bb[DY[1]] = "" + (bb[DY[2]] || ""), bb[DY[4]] = bb[DY[1]].length, bb[DY[61]] = [], bb[-DY[48]] = DY[2], bb[-DY[60]] = DY[2], bb[-D … [truncated]
-                 if (bb[DY[59]] = bb[DY[18]].indexOf(bb[DY[1]][bb[DY[58]]]), bb[DY[59]] !== -DY[0])
-                   if (bb[-DY[57]] < DY[2]) bb[-DY[57]] = bb[DY[59]];
-                   else {
-                     nY(bb[-DY[57]] += bb[DY[59]] * DY[28], bb[-DY[48]] |= bb[-DY[57]] << bb[-DY[60]], bb[-DY[60]] += (bb[-DY[57]] & DY[31]) > DY[32] ? DY[33] : DY[34]);
-                     do {
-                       nY(bb[DY[61]].push(bb[-DY[48]] & DY[11]), bb[-DY[48]] >>= DY[10], bb[-DY[60]] -= DY[10])
-                     } while (bb[-DY[60]] > DY[3]);
-                     bb[-DY[57]] = -DY[0]
-                   } return bb[-DY[57]] > -DY[0] && bb[DY[61]].push((bb[-DY[48]] | bb[-DY[57]] << bb[-DY[60]]) & DY[11]), UY(bb[DY[61]])
-             }
- ... (82 more removed lines; see GitHub link above)
+         complete(PP) {
+           this.isCompleted = !0, this.resolveRequest(PP)
+         }
+         getState() {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L28367-L28373` → after: `L271-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L271-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L271-L280) · [Before (L28367-L28373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L28367-L28373)

```diff
-             renderDistance: null !== (Qb = null === rb || void 0 === rb ? void 0 : rb.aU[0]) && void 0 !== Qb ? Qb : null,
-             renderDistanceVertical: null !== (Yb = null === rb || void 0 === rb ? void 0 : rb.aU[1]) && void 0 !== Yb ? Yb : null,
-             knownChunks: null !== (Vb = null === rb || void 0 === rb ? void 0 : rb.ZT.count()) && void 0 !== Vb ? Vb : null,
-             liveParticleSystems: null !== (Hb = null === Sb || void 0 === Sb ? void 0 : Sb.eF.vSb()) && void 0 !== Hb ? Hb : null,
-             joinsInPage: Lb,
-             ...(0, RY.d)(),
-             ...(0, dY.c)(bb)
+             type: this.type,
+             parameters: this.parameters,
+             state: {
+               outerCircleProgress: this.getOuterCircleProgress(),
+               successes: this.successes,
+               Uf: this.parameters.Uf,
+               misses: this.misses,
+               lastClickResult: this.lastClickResult
+             },
+             isActive: !0
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L28449-L28475` → after: `L283-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L283-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L283-L285) · [Before (L28449-L28475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L28449-L28475)

```diff
-     }());
-     const PV = atob(sV(98) + sV(99) + sV(100) + "Vy"),
-       gV = atob(sV(NV[29]) + sV(102) + sV(103)),
-       JV = atob(sV(NV[6]) + sV(105) + sV(106) + "Q="),
-       eV = atob(sV(107) + sV(NV[27]) + sV(NV[28])),
-       KV = atob(sV(110) + sV(NV[27]) + sV(NV[28])),
-       pV = atob(sV(NV[29]) + sV(111)),
-       MV = atob(sV(112) + "g="),
-       oV = atob(sV(113) + "h0");
- 
-     function jV() {
-       jV = function() {}
-     }
-     setInterval(((...bb) => {
-       function Lb(...bb) {
-         return bb[NV[12]] = NV[0], typeof FV[bb[NV[2]]] === NV[17] ? FV[bb[NV[2]]] = function(...bb) {
- ... (11 more removed lines; see GitHub link above)
+         tearDown() {
+           this.tearDownNotification()
+         }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L28477-L28523` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L287) · [Before (L28477-L28523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L28477-L28523)

```diff
-       bb[NV[12]] = NV[2], Lb(114) + "7" in zV && function(...bb) {
-         jV(bb[NV[12]] = NV[2], bb[NV[13]] = function(...Lb) {
-           return jV(Lb[NV[12]] = NV[1], Lb[NV[15]] = [], Lb[NV[14]] = Lb[NV[2]].length, Lb[NV[2]].sort(((bb, Lb) => bb - Lb)), bb[NV[4]](Lb[NV[15]], [], NV[2], Lb[NV[14]], Lb[NV[2]], Lb[NV[0]])), Lb[NV[15]]
-         }, bb[NV[4]] = function(...Lb) {
-           if (jV(Lb[NV[12]] = NV[20], Lb[NV[38]] = NV[39]), !(Lb[NV[7]] < NV[2])) {
-             if (Lb[NV[7]] === NV[2]) return Lb[NV[2]].push(Lb[NV[0]]);
-             for (Lb[NV[13]] = Lb[NV[1]]; Lb[NV[13]] < Lb[NV[14]] && !(Lb[NV[9]][Lb[NV[13]]] > Lb[NV[7]]); Lb[NV[13]]++) Lb[NV[13]] > Lb[NV[1]] && Lb[NV[9]][Lb[NV[13]]] === Lb[NV[9]][Lb[NV[13]] - NV[0]] || jV(Lb[NV[38]] = Array.from(Lb[NV[0]]), Lb[NV[38]].push(Lb[NV[9]][Lb[NV[13]] … [truncated]
-           }
-         }, console.log(bb[NV[13]]))
-       }(), bb[NV[15]] = NV[18];
-       const {
-         [Lb(115) + Lb(116)]: Qb, [Lb(117) + Lb(118) + Lb(119) + Lb(120)]: Vb, [Lb(121) + Lb(122)]: rb
-       } = (0, gb[NV[16]])();
-       if (!(0, Jb[NV[16]])() || Qb === NV[39]) return;
-       const fb = (0, Jb[NV[16]])()[Lb(123)][Lb(124)]();
-       if (fb === NV[39]) return;
- ... (31 more removed lines; see GitHub link above)
+     };
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L28526-L28660` → after: `L290-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L290-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L290-L293) · [Before (L28526-L28660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L28526-L28660)

```diff
-       Hb.j.setItem(Yb.Ob, Hb.j.getItem(Yb.Ob) + 1), (0, Vb.is99NightsCrazyGamesBundle)() && Hb.j.setItem(Yb.Mb, Hb.j.getItem(Yb.Mb) + 1)
-     }
-   },
-   42876: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       d: () => Hb
-     });
-     var Yb = Qb(30),
-       Vb = Qb(2383);
- 
-     function Hb(bb) {
-       var Lb, Qb;
-       const Hb = (0, Vb.j)(null !== (Lb = null === (Qb = Vb.p.toggleFreeCam) || void 0 === Qb ? void 0 : Qb[0]) && void 0 !== Lb ? Lb : null);
-       Yb.i.YF("showBottomMessage", {
-         message: `Free Camera ${bb?"Enabled":"Disabled"}${Hb?` - Press ${Hb} to toggle`:""}`,
-         timeoutLength: 2e3,
- ... (119 more removed lines; see GitHub link above)
+       (0, IP.f)(GP.q.Qte, pP ? GP.q.Qte : 0), pP ? fP.m.lg("qteStateUpdated", pP.getState()) : fP.m.lg("qteStateUpdated", {
+         type: null,
+         typeSpecificParameters: null,
+         isActive: !1
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L28728-L28762` → after: `L297-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L297-L298) · [Before (L28728-L28762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L28728-L28762)

```diff
-       constructor(bb) {
-         this.capacity = bb, this.records = void 0, this.recordBits = void 0, this.deaths = void 0, this.cursor = 0, this.highWater = 0, this.uploadFrom = -1, this.uploadTo = 0, this.wrapTo = 0;
-         const Lb = Math.max(1, bb);
-         this.records = new Float32Array(Lb * Sb.g), this.recordBits = new Uint32Array(this.records.buffer), this.deaths = new Float64Array(Lb).fill(-1 / 0)
-       }
-       restart() {
-         this.cursor = 0, this.highWater = 0
-       }
-       clear() {
-         this.deaths.fill(-1 / 0), this.restart(), this.uploadFrom = -1, this.wrapTo = 0
-       }
-       freeSlot(bb) {
-         const Lb = this.capacity;
-         for (let Qb = 0; Qb < Lb; Qb++) {
-           const Qb = this.cursor;
-           if (this.cursor = Qb + 1 === Lb ? 0 : Qb + 1, this.deaths[Qb] <= bb) return Qb
- ... (19 more removed lines; see GitHub link above)
+       constructor(PP, JP) {
+         this.resultPromise = PP, this.tearDownQTE = JP
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L28764-L28765` → after: `L300-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L300-L302) · [Before (L28764-L28765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L28764-L28765)

```diff
-       drawCount() {
-         return this.highWater
+       static create(PP, JP, RP) {
+         const AP = Promise.race([PP, JP]);
+         return new HP(AP, RP)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L28767-L28768` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L304-L305) · [Before (L28767-L28768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L28767-L28768)

```diff
-       drawStart() {
-         return this.cursor < this.highWater ? this.cursor : 0
+       async getResult() {
+         return await this.resultPromise
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L28776-L28926` → after: `L309-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L309-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L309-L321) · [Before (L28776-L28926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L28776-L28926)

```diff
-       constructor() {
-         this.particleEmitterType = new Ab.d, this.texture = null, this.blendMode = Fb.g, this.emitRate = 10, this.manualEmitCount = -1, this.minLifeTime = 1, this.maxLifeTime = 1, this.minEmitPower = 1, this.maxEmitPower = 1, this.minSize = 1, this.maxSize = 1, this.updateSpeed = … [truncated]
-       }
-       get direction1() {
-         var bb;
-         return null !== (bb = Xb(this).direction1) && void 0 !== bb ? bb : Vb.jG.Zero()
-       }
-       set direction1(bb) {
-         const Lb = Xb(this);
-         Lb.direction1 && (Lb.direction1 = bb)
-       }
-       get direction2() {
-         var bb;
-         return null !== (bb = Xb(this).direction2) && void 0 !== bb ? bb : Vb.jG.Zero()
-       }
-       set direction2(bb) {
- ... (135 more removed lines; see GitHub link above)
+       static queueQTE(PP, JP, RP) {
+         let AP, fP;
+         const sP = new Promise((PP => {
+             AP = PP
+           })),
+           SP = new Promise((PP => {
+             fP = () => {
+               PP("qteTornDown")
+             }
+           })),
+           GP = Promise.race([sP, SP]).then((() => {})),
+           lP = new gP(PP, JP, RP, fP, GP, AP);
+         return zP.set(PP, lP), yP.enqueue(lP), pP || this.processNextQTE(), HP.create(sP, SP, fP)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L28928-L28929` → after: `L323-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L323-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L323-L335) · [Before (L28928-L28929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L28928-L28929)

```diff
-       drawTime() {
-         return this.time - this.epoch
+       static async processNextQTE() {
+         if (pP || yP.ig()) return void(yP.ig() && pP && (pP = null, LP()));
+         const PP = await yP.dequeue();
+         if (!zP.has(PP.id)) return void await this.processNextQTE();
+         zP.delete(PP.id);
+         const JP = new vP(PP.id, PP.type, PP.parameters, PP.resolveRequest, PP.onDonePromise, PP.tearDownNotification);
+         pP = JP, LP();
+         try {
+           await JP.waitUntilDone()
+         } catch (RP) {
+           console.error("Error while waiting for QTE to resolve:", RP.stack)
+         }
+         pP === JP && (pP.cleanup(), pP = null, LP()), await this.processNextQTE()
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L28931-L28932` → after: `L337-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L337-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L337-L340) · [Before (L28931-L28932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L28931-L28932)

```diff
-       nYb(bb, Lb) {
-         this.emitterValue && Nb(this.emitterValue) ? (this.shift[0] -= bb[0], this.shift[1] -= bb[1], this.shift[2] -= bb[2]) : this.worldOffset.set(-Lb[0], -Lb[1], -Lb[2])
+       static cancelQTE(PP) {
+         if (pP && pP.id === PP) return pP.tearDown(), pP = null, LP(), void this.processNextQTE();
+         const JP = zP.get(PP);
+         JP && (zP.delete(PP), JP.tearDownNotification())
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L28934-L28961` → after: `L342-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L342-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L342-L347) · [Before (L28934-L28961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L28934-L28961)

```diff
-       spawn(bb) {
-         var Lb, Qb;
-         const Hb = this.emitterValue,
-           rb = Nb(Hb) ? Hb.getWorldMatrix() : Vb.Matrix.TranslationToRef(Hb.x, Hb.y, Hb.z, this.emitterMatrix);
-         rb.invertToRef(this.inverseEmitterMatrix);
-         const {
-           position: fb,
-           direction: mb
-         } = this.spawned, Ab = this.spawned, Fb = this.ring, wb = this.liveUntil <= this.time;
-         wb && (this.epoch = this.time, this.shift[0] = this.shift[1] = this.shift[2] = 0, Fb.restart());
-         const {
-           records: Xb,
-           recordBits: Gb
-         } = Fb, Tb = Sb.j, kb = null === (Lb = this.getColorGradients()) || void 0 === Lb ? void 0 : Lb[0], ib = kb ? kb.color1 : this.color1, ab = kb ? null !== (Qb = kb.color2) && void 0 !== Qb ? Qb : kb.color1 : this.color2;
-         for (let Vb = 0; Vb < bb; Vb++) {
-           const bb = Fb.freeSlot(this.time);
- ... (12 more removed lines; see GitHub link above)
+       static getCurrentState() {
+         return pP ? pP.getState() : {
+           type: null,
+           parameters: null,
+           state: null,
+           isActive: !1
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L28964-L28977` → after: `L350-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L350-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L350-L354) · [Before (L28964-L28977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L28964-L28977)

```diff
-     }
- 
-     function ib() {}
-     const ab = 5;
- 
-     function lb(bb, Lb) {
-       const Qb = [];
-       let Yb = 0;
-       for (const Vb of bb) Vb.isReady() || (Yb++, Qb.length < ab && Qb.push(`${Lb} particle system ${Vb.name}`));
-       return Yb > Qb.length && Qb.push(`${Yb-Qb.length} more ${Lb} particle systems`), Qb
-     }
- 
-     function Nb(bb) {
-       return void 0 !== bb.position
+       static reset() {
+         pP && (pP.tearDown(), pP = null), zP.forEach(((PP, JP) => {
+           this.cancelQTE(JP)
+         })), yP.emptyQueue(), zP.clear(), LP()
+       }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L28980` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L357) · [Before (L28980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L28980)

```diff
-   43483: (bb, Lb, Qb) => {
+   6833: (PP, JP, RP) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L28983` → after: `L360-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L360-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L360-L363) · [Before (L28983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L28983)

```diff
-       F: () => Nb,
+       G: () => LP,
+       H: () => SP,
+       L: () => GP,
+       M: () => aP,
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L28985-L28986` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L365-L366) · [Before (L28985-L28986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L28985-L28986)

```diff
-       e: () => Hb,
-       f: () => ab,
+       c: () => ZP,
+       g: () => OP,
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L28989-L28993` → after: `L369-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L369-L370) · [Before (L28989-L28993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L28989-L28993)

```diff
-       j: () => mb,
-       l: () => zb,
-       m: () => Fb,
-       p: () => lb,
-       q: () => gb,
+       k: () => DP,
+       n: () => HP,
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L28998-L29021` → after: `L375-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L375-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L375-L381) · [Before (L28998-L29021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L28998-L29021)

```diff
-     var Yb = Qb(43488);
-     const Vb = 6144,
-       Hb = 64;
-     let Sb = !0;
-     const rb = new WeakMap;
-     let fb = !0;
- 
-     function mb() {
-       return fb
-     }
- 
-     function Ab(bb) {
-       fb = bb
-     }
- 
-     function Fb(bb) {
- ... (8 more removed lines; see GitHub link above)
+     var AP = RP(6837);
+     const fP = {
+       lockPointer: () => !1,
+       unlockPointer: () => {},
+       leaveGame: () => {}
+     };
+     let sP = fP;
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L29024` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L384) · [Before (L29024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L29024)

```diff
-       return Xb.get(bb)
+       sP = null !== PP && void 0 !== PP ? PP : fP
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L29030-L29114` → after: `L390-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L390-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L390-L398) · [Before (L29030-L29114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L29030-L29114)

```diff
- 
-     function ib(bb, Lb) {
-       void 0 === Lb ? Xb.delete(bb) : Xb.set(bb, Lb), Gb++
-     }
-     class ab {
-       constructor() {
-         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vb;
-         this.slots = bb, this.visible = void 0, this.recorded = void 0, this.keys = void 0, this.used = 0, this.sZ = new Set, this.coords = void 0, this.zA = void 0, this.free = [], this.pending = [], this.top = 1, this.recordedCount = 0, this.visibleCount = 0, this.updates = 0,  … [truncated]
-         const Lb = Math.min(bb, 64);
-         this.visible = new Uint8Array(Lb).fill(1), this.recorded = new Uint8Array(Lb).fill(1), this.keys = new Float64Array(Lb).fill(-1), this.coords = new Int32Array(3 * Lb), this.zA = new Uint8Array(Lb)
-       }
-       gC(bb) {
-         const Lb = bb._objectCullSlot;
-         if (void 0 !== Lb) return Lb;
-         let Qb = this.free.pop();
-         return void 0 === Qb && (Qb = this.top < this.slots ? this.top++ : 0, this.top > this.zA.length && this.grow()), 0 !== Qb && (this.zA[Qb] = 1, this.recorded[Qb] = 0, this.coords[3 * Qb] = bb.i, this.coords[3 * Qb + 1] = bb.j, this.coords[3 * Qb + 2] = bb.k, this.keys[Qb]  … [truncated]
- ... (69 more removed lines; see GitHub link above)
+     const lP = new Set,
+       wP = new Set;
+     let IP = -1;
+     const gP = new Set,
+       jP = new Set;
+     let vP = 0,
+       yP = 0;
+     const zP = new Set,
+       pP = new Set;
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L29117-L29146` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L401-L402) · [Before (L29117-L29146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L29117-L29146)

```diff
-       var Lb;
-       return null === (Lb = bb.KT) || void 0 === Lb ? void 0 : Lb.mYb
-     }
- 
-     function Nb(bb, Lb, Qb, Yb, Vb, Hb) {
-       let Sb = 0,
-         rb = !1,
-         fb = 0,
-         mb = 0,
-         Ab = 0;
-       for (let Fb = 0; Fb < Qb; Fb++) {
-         const Qb = Lb[Fb];
-         1 === Yb[bb[Fb]] && (rb && Ab - mb <= Vb || (rb && (Hb[2 * Sb] = fb, Hb[2 * Sb + 1] = mb - fb, Sb++), rb = !0, fb = Ab), mb = Qb), Ab = Qb
-       }
-       if (rb) {
-         if (0 === Sb && 0 === fb && mb === Ab) return -1;
- ... (14 more removed lines; see GitHub link above)
+       return lP.add(PP), () => {
+         lP.delete(PP)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L29152-L29166` → after: `L406-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L406-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L406-L410) · [Before (L29152-L29166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L29152-L29166)

```diff
-     function zb(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
-       const rb = (Qb.x + Yb.x) / 2,
-         fb = (Qb.y + Yb.y) / 2,
-         mb = (Qb.z + Yb.z) / 2,
-         Ab = (Yb.x - Qb.x) / 2,
-         Fb = (Yb.y - Qb.y) / 2,
-         wb = (Yb.z - Qb.z) / 2;
-       for (let Xb = 0; Xb < 3; Xb++) {
-         const Qb = 0 === Xb ? Vb : 1 === Xb ? Hb : Sb,
-           Yb = bb[Lb + Xb],
-           Gb = bb[Lb + 4 + Xb],
-           Tb = bb[Lb + 8 + Xb],
-           kb = Yb * rb + Gb * fb + Tb * mb + bb[Lb + 12 + Xb],
-           ib = Math.abs(Yb) * Ab + Math.abs(Gb) * Fb + Math.abs(Tb) * wb;
-         if (!(kb - ib >= Qb - xb && kb + ib <= Qb + 1 + xb)) return !1
+     function LP(PP, JP) {
+       for (const AP of lP) try {
+         AP(PP)
+       } catch (RP) {
+         JP(RP)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L29181-L29202` → after: `L415-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L415-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L415-L416) · [Before (L29181-L29202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L29181-L29202)

```diff
-       if (!bb.computeWorldMatrix(!0).isIdentity()) return null;
-       const Lb = bb.getVerticesData("position");
-       if (!Lb || Lb.length < 3) return null;
-       const Qb = {
-           x: 1 / 0,
-           y: 1 / 0,
-           z: 1 / 0
-         },
-         Yb = {
-           x: -1 / 0,
-           y: -1 / 0,
-           z: -1 / 0
-         };
-       for (let Vb = 0; Vb + 2 < Lb.length; Vb += 3) {
-         const bb = Lb[Vb],
-           Hb = Lb[Vb + 1],
- ... (6 more removed lines; see GitHub link above)
+       return wP.add(PP), () => {
+         wP.delete(PP)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L29225-L29227` → after: `L420-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L420-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L420-L427) · [Before (L29225-L29227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L29225-L29227)

```diff
-     function fb(bb) {
-       var Lb;
-       return null !== (Lb = rb.get(bb)) && void 0 !== Lb ? Lb : bb
+     function ZP(PP, JP) {
+       const RP = IP < 0 ? 0 : PP - IP;
+       IP = PP;
+       for (const fP of wP) try {
+         fP(RP)
+       } catch (AP) {
+         JP(AP)
+       }
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L29233-L29235` → after: `L431-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L431-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L431-L433) · [Before (L29233-L29235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L29233-L29235)

```diff
-       if (bb === Sb) return mb;
-       let Lb = Ab.get(bb);
-       return Lb || (Lb = [bb], Ab.set(bb, Lb)), Lb
+       return gP.add(PP), () => {
+         gP.delete(PP)
+       }
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L29251-L29255` → after: `L437-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L437-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L437-L439) · [Before (L29251-L29255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L29251-L29255)

```diff
-       const Lb = JSON.stringify(bb),
-         Qb = Hb.get(Lb);
-       if (void 0 !== Qb) return Qb;
-       const Yb = Hb.size + 1;
-       return Hb.set(Lb, Yb), Sb.set(Yb, bb), Yb
+       return jP.add(PP), () => {
+         jP.delete(PP)
+       }
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L29259` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L444) · [Before (L29259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L29259)

```diff
-       return void 0 === bb ? void 0 : Sb.get(bb)
+       TP += PP
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L29262-L29267` → after: `L447-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L447-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L447-L449) · [Before (L29262-L29267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L29262-L29267)

```diff
-     function mb(bb, Lb) {
-       const Qb = fb(bb);
-       if (!Qb) throw new Error(`No shader pack code ${bb} for a ${Lb} program`);
-       if (Qb.program !== Lb) throw new Error(`Shader pack code ${bb} is ${Qb.program} code, for a ${Lb} program`);
-       if (Qb.strict && Qb.hooks.vertex) throw new Error(`Shader pack code ${bb} is strict and has a vertex hook, which strict mode never runs`);
-       return Qb
+     function aP() {
+       const PP = TP;
+       return TP = 0, PP
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L29271-L29298` → after: `L453-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L453-L454) · [Before (L29271-L29298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L29271-L29298)

```diff
-       if (!bb.skyCells) return bb.moduleCode;
-       const Lb = bb.skyCellReach ? `${Vb.e.reach.declaration}\n` : "";
-       return `${Vb.e.declaration}\n${Lb}${bb.moduleCode}`
-     }
- 
-     function Fb(bb, Lb, Qb) {
-       if ("off" === Lb) return null;
-       const Vb = "strict" === Lb,
-         Hb = bb.find((bb => bb.key.strict === Vb && bb.key.program === Qb));
-       return !Hb || (0, Yb.n)(Hb) ? null : {
-         strict: Vb,
-         program: Qb,
-         code: Ab(Hb),
-         hooks: {
-           ...Hb.hooks
-         },
- ... (12 more removed lines; see GitHub link above)
+       return zP.add(PP), () => {
+         zP.delete(PP)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L29325-L29345` → after: `L459-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L459-L460) · [Before (L29325-L29345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L29325-L29345)

```diff
-       return [Math.floor(bb[0]) - Vb[0], Math.floor(bb[1]) - Vb[1], Math.floor(bb[2]) - Vb[2]]
-     }
- 
-     function Fb(bb, Lb) {
-       const Qb = Yb,
-         Vb = {
-           lo: [0, 0, 0],
-           size: [Qb[0], Qb[1], Qb[2]]
-         };
-       if (!bb) return [Vb];
-       const Hb = [];
-       for (let Yb = 0; Yb < 3; Yb++) {
-         const Sb = Lb[Yb] - bb[Yb];
-         if (Math.abs(Sb) >= Qb[Yb]) return [Vb];
-         if (0 === Sb) continue;
-         const rb = [0, 0, 0],
- ... (5 more removed lines; see GitHub link above)
+       return pP.add(PP), () => {
+         pP.delete(PP)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L29366-L29370` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L464-L465) · [Before (L29366-L29370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L29366-L29370)

```diff
-     function Gb(bb) {
-       const Lb = Math.hypot(bb[0], bb[1], bb[2]);
-       if (Lb < 1e-4) return [...Xb];
-       const Qb = bb[1] >= 0 ? 1 : -1;
-       return [Qb * bb[0] / Lb, Qb * bb[1] / Lb, Qb * bb[2] / Lb]
+     function WP() {
+       vP = 0, yP = 0, IP = -1
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L29392-L29398` → after: `L469-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L469-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L469-L472) · [Before (L29392-L29398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L29392-L29398)

```diff
-       Vb(Lb, 0, bb[3] + bb[2], bb[7] + bb[6], bb[11] + bb[10], bb[15] + bb[14]), Vb(Lb, 4, bb[3] - bb[2], bb[7] - bb[6], bb[11] - bb[10], bb[15] - bb[14]), Vb(Lb, 8, bb[3] + bb[0], bb[7] + bb[4], bb[11] + bb[8], bb[15] + bb[12]), Vb(Lb, 12, bb[3] - bb[0], bb[7] - bb[4], bb[11] -  … [truncated]
-     }
- 
-     function Vb(bb, Lb, Qb, Yb, Vb, Hb) {
-       const Sb = Math.sqrt(Qb * Qb + Yb * Yb + Vb * Vb);
-       let rb = 0;
-       0 !== Sb && (rb = 1 / Sb), bb[Lb] = Qb * rb, bb[Lb + 1] = Yb * rb, bb[Lb + 2] = Vb * rb, bb[Lb + 3] = Hb * rb
+       if ("paced" === PP) return yP += JP, null;
+       if ("drawn" !== PP && "skipped" !== PP) return null;
+       const RP = JP + yP;
+       return yP = 0, RP
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L29401-L29406` → after: `L475-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L475-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L475-L490) · [Before (L29401-L29406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L29401-L29406)

```diff
-     function Hb(bb, Lb, Qb, Yb, Vb) {
-       for (let Hb = 0; Hb < 24; Hb += 4) {
-         const Sb = bb[Hb],
-           rb = bb[Hb + 1],
-           fb = bb[Hb + 2];
-         if (Sb * (Sb >= 0 ? Lb + Vb : Lb) + rb * (rb >= 0 ? Qb + Vb : Qb) + fb * (fb >= 0 ? Yb + Vb : Yb) + bb[Hb + 3] < 0) return !1
+     function OP(PP, JP, RP, fP) {
+       const sP = (0, AP.k)(JP),
+         SP = PP > 0 ? performance.now() : 0;
+       for (let AP = 0; AP < PP; AP++)
+         for (const PP of zP) try {
+           PP()
+         } catch (GP) {
+           fP(GP)
+         }
+       if (PP > 0 && hP(performance.now() - SP), null !== RP) {
+         for (const PP of gP) try {
+           PP(RP)
+         } catch (GP) {
+           fP(GP)
+         }
+         vP += RP
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L29408-L29441` → after: `L492-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L492-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L492-L498) · [Before (L29408-L29441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L29408-L29441)

```diff
-       return !0
-     }
-     Qb.d(Lb, {
-       b: () => Hb,
-       c: () => Yb
-     })
-   },
-   42437: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       c: () => Vb,
-       d: () => Hb,
-       e: () => Yb
-     });
-     const Yb = {
-         texture: 20,
-         declaration: "@group(3) @binding(20) var bloxdSkyCellTexture: texture_2d<f32>;",
- ... (18 more removed lines; see GitHub link above)
+       if ("drawn" === JP) {
+         const PP = vP;
+         vP = 0;
+         for (const JP of jP) try {
+           JP(PP)
+         } catch (GP) {
+           fP(GP)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L29443-L29476` → after: `L500-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L500-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L500-L505) · [Before (L29443-L29476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L29443-L29476)

```diff
-       },
-       Vb = "fn bloxdFragmentBlockPosition(position: vec3f, normal: vec3f) -> vec3i {\n\treturn vec3i();\n}\nfn bloxdShadow() -> f32 {\n\treturn f32();\n}\nfn bloxdAirShadow(t: f32) -> f32 {\n\treturn f32();\n}\nfn bloxdAirShadowSteps(offset: f32, count: u32) -> f32 {\n\treturn f3 … [truncated]
-       Hb = "@group(0) @binding(0) var bloxdSkyCellsValues: texture_2d<f32>;\n@group(0) @binding(1) var bloxdSkyCellsReachOut: texture_storage_2d<rgba16float, write>;\nvar<workgroup> bloxdSkyCellsValued: array<atomic<u32>, 124>;\nvar<workgroup> bloxdSkyCellsAlong: array<u32, 1984> … [truncated]
-   },
-   43349: (bb, Lb, Qb) => {
-     Qb.d(Lb, {
-       e: () => Sb,
-       i: () => Fb
-     });
-     var Yb = Qb(11506),
-       Vb = Qb(11523),
-       Hb = Qb(11533);
-     const Sb = [0, 0, 0, 1, 1, 1],
-       rb = (0, Vb.e)([
-         [2, 0, 2, 6, 6, 6]
-       ]),
- ... (18 more removed lines; see GitHub link above)
+       }
+       for (const AP of pP) try {
+         AP(PP, sP)
+       } catch (GP) {
+         fP(GP)
+       }
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L29479` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L508) · [Before (L29479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L29479)

```diff
-   43082: (bb, Lb, Qb) => {
+   6859: (PP, JP, RP) => {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L29486-L29536` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L514-L515) · [Before (L29486-L29536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L29486-L29536)

```diff
-     const Yb = ["starter_path", "portal_first"],
-       Vb = "Iron Pickaxe",
-       Hb = {
-         starter_path: {
-           title: "Starter Path",
-           steps: [{
-             key: "sell",
-             goal: "sell",
-             text: "Sell your dirt at Instant Sell",
-             icon: "Dirt"
-           }, {
-             key: "portal",
-             goal: "portal",
-             text: "Jump into the portal to go out into the world",
-             icon: "Compass"
-           }, {
- ... (35 more removed lines; see GitHub link above)
+     var AP = RP(3827),
+       fP = RP(6864);
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L29539` → after: `L518-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L518-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L518-L522) · [Before (L29539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L29539)

```diff
-       return "logs" === bb.goal ? bb.amount : 1
+       let {
+         action: JP,
+         flags: RP
+       } = PP;
+       return "mid-fire" === JP && 0 !== (RP & AP.b.AltLeftClick)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L29541-L29568` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L524) · [Before (L29541-L29568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L29541-L29568)

```diff
-     const rb = [{
-       title: "Starter Path done!",
-       text: "+100 gold. The world is yours.",
-       icon: "Gold Coin"
-     }, {
-       title: "Starter kit",
-       text: "A pickaxe, an axe and food to get you going",
-       icon: "Wood Pickaxe"
-     }, {
-       title: "Come back tomorrow",
-       text: `A free ${Vb} is waiting for you`,
-       icon: Vb
-     }, {
-       title: "Welcome back!",
-       text: `Here's your ${Vb}`,
-       icon: Vb
- ... (12 more removed lines; see GitHub link above)
+     const SP = new Set;
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L29571` → after: `L527-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L527-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L527-L529) · [Before (L29571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L29571)

```diff
-       return Yb && Hb(bb), bb
+       return SP.add(PP), () => {
+         SP.delete(PP)
+       }
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L29575-L29578` → after: `L533-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L533-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L533-L542) · [Before (L29575-L29578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L29575-L29578)

```diff
-       if ("object" === typeof bb && null !== bb && !Object.isFrozen(bb)) {
-         Object.freeze(bb);
-         for (const Lb of Object.keys(bb)) Hb(bb[Lb])
-       }
+       const JP = fP.b[255 & PP];
+       if (void 0 === JP) return;
+       const RP = PP >>> 8 & 255,
+         sP = {
+           action: JP,
+           down: 0 !== (RP & AP.b.Down),
+           flags: RP,
+           press: PP >>> 16
+         };
+       for (const AP of SP) AP(sP)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L29581` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L545) · [Before (L29581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L29581)

```diff
-   42919: (bb, Lb, Qb) => {
+   6864: (PP, JP, RP) => {
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L29584-L39002` → after: `L548-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L548-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L548-L825) · [Before (L29584-L39002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L29584-L39002)

```diff
-       d: () => Sb
-     });
-     var Yb = Qb(445),
-       Vb = Qb(42927);
-     const Hb = {
-       "Maple Wood Planks": [{
-         requires: [{
-           items: Yb.hd,
-           amt: 1
-         }],
-         produces: 4,
-         isStarterRecipe: !0
-       }],
-       "Aspen Wood Planks": [{
-         requires: [{
-           items: Yb.q,
- ... (9403 more removed lines; see GitHub link above)
+       c: () => sP,
+       e: () => SP,
+       i: () => AP,
+       j: () => GP
+     });
+     const AP = {
+         Mouse1: 1,
+         Mouse2: 2,
+         Mouse3: 3,
+         "Alt+Left Click": 4,
+         F2: 5,
+         F4: 6,
+         F5: 7,
+         F8: 8,
+         F9: 9,
+         Digit0: 10,
+ ... (262 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L39007` → after: `L831-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L831-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L831-L833) · [Before (L39007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L39007)

```diff
-     const Yb = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((bb => [bb, `${bb}_block`])));
+     var AP = RP(3827),
+       fP = RP(3833);
+     const sP = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L39010-L39011` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/09465153a8409f7d42b38d1d69d602d44e08cb3a...build/preprod.bloxd.io/i61msn.7a9e44af#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/i61msn.7a9e44af/bundles/preprod.bloxd.io/chunks/js/116.js#L836) · [Before (L39010-L39011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/09465153a8409f7d42b38d1d69d602d44e08cb3a/bundles/preprod.bloxd.io/chunks/js/116.js#L39010-L39011)

```diff
-       var Lb;
-       return null !== (Lb = Yb.get(bb)) && void 0 !== Lb ? Lb : bb
+       return PP instanceof HTMLElement && (!!(PP.isContentEditable || PP instanceof HTMLTextAreaElement || PP instanceof HTMLSelectElement) || PP instanceof HTMLInputElement && !sP.has(PP.type))
```
